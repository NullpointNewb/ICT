import { createHash, randomBytes, randomUUID, scrypt, timingSafeEqual, type ScryptOptions } from "crypto";
import { cookies } from "next/headers";
import { blindIndex, decrypt, encrypt } from "./field-crypto";
import { dataFile, readJson, serialized, writeJson } from "./json-file";

/**
 * 회원 계정과 로그인 세션 (서버 전용).
 * - 비밀번호: scrypt + 사용자별 랜덤 salt. 원문은 저장하지 않는다.
 * - 이메일·닉네임: AES-256-GCM으로 암호화해 저장하고, 찾을 때는 HMAC 블라인드 인덱스를 쓴다.
 *   파일만으로는 누가 가입했는지 알 수 없다. (키: AUTH_SECRET, field-crypto.ts 참고)
 * - 세션: 랜덤 토큰을 HttpOnly 쿠키로 주고, 서버에는 토큰의 SHA-256 해시만 저장한다.
 *   파일이 유출돼도 쿠키를 만들어 낼 수 없고, 로그아웃하면 즉시 무효가 된다.
 * 저장은 커뮤니티와 같은 data/*.json MVP 방식이다. 실제 서비스에서는 DB로 바꿔야 한다.
 */

export type PublicUser = { id: string; email: string; nickname: string; createdAt: string; isAdmin: boolean };
type Profile = { email: string; nickname: string };
/** 파일에 저장되는 모양: 개인정보는 profile 암호문 안에만 있다. */
type StoredUser = {
  id: string;
  emailIndex: string;
  nicknameIndex: string;
  profile: string;
  passwordHash: string;
  createdAt: string;
  /** 관리자 계정만 가진다. 관리자는 이메일 대신 이 아이디로 로그인한다. */
  role?: "admin";
  loginId?: string;
};
/** 암호화 이전 형식 (자동으로 바꾼다) */
type LegacyUser = Omit<PublicUser, "isAdmin"> & { passwordHash: string; role?: "admin"; loginId?: string };
type StoredSession = { tokenHash: string; userId: string; expiresAt: string };

const USERS_FILE = dataFile("users.json");
const SESSIONS_FILE = dataFile("sessions.json");

export const SESSION_COOKIE = "settle_session";
const SESSION_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const MAX_SESSIONS_PER_USER = 10;

// ---------- 입력 검증 ----------

export const PASSWORD_MIN = 8;
const PASSWORD_MAX = 128;

export function normalizeEmail(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const email = v.trim().toLowerCase();
  if (email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return null;
  return email;
}

export function validPassword(v: unknown): v is string {
  return (
    typeof v === "string" &&
    v.length >= PASSWORD_MIN &&
    v.length <= PASSWORD_MAX &&
    /[A-Za-z]/.test(v) &&
    /\d/.test(v)
  );
}

export function normalizeNickname(v: unknown): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim().replace(/\s+/g, " ");
  // 제어 문자는 막는다.
  if (s.length < 2 || s.length > 20 || /[\u0000-\u001f\u007f]/.test(s)) return null;
  return s;
}

// ---------- 비밀번호 해시 ----------

const SCRYPT = { N: 16384, r: 8, p: 1, keyLen: 64 };

function scryptAsync(password: string, salt: Buffer, keyLen: number, opts: ScryptOptions) {
  return new Promise<Buffer>((resolve, reject) =>
    scrypt(password.normalize("NFKC"), salt, keyLen, opts, (err, key) => (err ? reject(err) : resolve(key))),
  );
}

async function hashPassword(password: string): Promise<string> {
  const { N, r, p, keyLen } = SCRYPT;
  const salt = randomBytes(16);
  const key = await scryptAsync(password, salt, keyLen, { N, r, p });
  return `scrypt$${N}$${r}$${p}$${salt.toString("base64")}$${key.toString("base64")}`;
}

async function verifyPassword(password: string, stored: string): Promise<boolean> {
  const [algo, n, r, p, saltB64, keyB64] = stored.split("$");
  if (algo !== "scrypt" || !saltB64 || !keyB64) return false;
  const expected = Buffer.from(keyB64, "base64");
  const actual = await scryptAsync(password, Buffer.from(saltB64, "base64"), expected.length, {
    N: Number(n),
    r: Number(r),
    p: Number(p),
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// 없는 계정으로 로그인해도 같은 시간이 걸리게 해서 가입 여부가 드러나지 않게 한다.
let dummyHash: Promise<string> | null = null;
function getDummyHash() {
  dummyHash ??= hashPassword(randomBytes(16).toString("hex"));
  return dummyHash;
}

// ---------- 계정 ----------

/** 블라인드 인덱스 값 (닉네임은 대소문자를 구분하지 않고 중복을 막는다) */
const emailIndex = (email: string) => blindIndex("email", email);
const nicknameIndex = (nickname: string) => blindIndex("nickname", nickname.toLowerCase());

async function toPublic(user: StoredUser): Promise<PublicUser> {
  const { email, nickname } = await decrypt<Profile>(user.profile, user.id);
  return { id: user.id, email, nickname, createdAt: user.createdAt, isAdmin: user.role === "admin" };
}

async function encryptUser(
  id: string,
  profile: Profile,
  passwordHash: string,
  createdAt: string,
  admin?: { loginId: string },
): Promise<StoredUser> {
  return {
    id,
    emailIndex: await emailIndex(profile.email),
    nicknameIndex: await nicknameIndex(profile.nickname),
    profile: await encrypt(profile, id),
    passwordHash,
    createdAt,
    ...(admin ? { role: "admin" as const, loginId: admin.loginId } : {}),
  };
}

const readUsers = () => readJson<StoredUser[]>(USERS_FILE, []);

/**
 * 예전 형식(이메일·닉네임 원문 저장) 계정을 암호화 형식으로 한 번 바꾼다.
 * 쓰기 큐(serialized) 안에서 다시 큐를 기다리면 멈추므로, 각 함수가 큐에 들어가기 전에 호출한다.
 */
let migrated: Promise<void> | null = null;
function ensureMigrated() {
  migrated ??= serialized(async () => {
    const users = await readJson<(StoredUser | LegacyUser)[]>(USERS_FILE, []);
    if (!users.some((u) => "email" in u)) return;
    const next = await Promise.all(
      users.map((u) =>
        "email" in u
          ? encryptUser(
              u.id,
              { email: u.email, nickname: u.nickname },
              u.passwordHash,
              u.createdAt,
              u.role === "admin" && u.loginId ? { loginId: u.loginId } : undefined,
            )
          : u,
      ),
    );
    await writeJson(USERS_FILE, next);
  });
  migrated.catch(() => {
    migrated = null;
  });
  return migrated;
}

// ---------- 관리자 계정 ----------

/**
 * 관리자 계정 (커뮤니티 글·댓글 삭제, 신고함 권한).
 * 서버가 처음 로그인·가입 요청을 받을 때 없으면 만든다. 이미 있으면 비밀번호를 바꾸지 않는다.
 * 아이디·비밀번호는 ADMIN_ID / ADMIN_PASSWORD 환경 변수로 바꿀 수 있다.
 */
const ADMIN_ID = process.env.ADMIN_ID || "NewB";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "NewB";

let adminReady: Promise<void> | null = null;
function ensureAdmin(): Promise<void> {
  adminReady ??= (async () => {
    await ensureMigrated();
    const passwordHash = await hashPassword(ADMIN_PASSWORD);
    const adminNickIndex = await nicknameIndex(ADMIN_ID);
    const id = randomUUID();
    const createdAt = new Date().toISOString();
    const plain = await encryptUser(id, { email: "", nickname: ADMIN_ID }, passwordHash, createdAt, { loginId: ADMIN_ID });
    const renamed = await encryptUser(id, { email: "", nickname: `${ADMIN_ID} (관리자)` }, passwordHash, createdAt, {
      loginId: ADMIN_ID,
    });
    await serialized(async () => {
      const users = await readUsers();
      if (users.some((u) => u.role === "admin" && u.loginId === ADMIN_ID)) return;
      const nickTaken = users.some((u) => u.nicknameIndex === adminNickIndex);
      await writeJson(USERS_FILE, [...users, nickTaken ? renamed : plain]);
    });
  })().catch((err) => {
    adminReady = null;
    throw err;
  });
  return adminReady;
}

/** 로그인 입력값: '@'가 있으면 이메일, 없으면 관리자 아이디로 본다. */
export function normalizeLoginId(v: unknown): string | null {
  if (typeof v !== "string") return null;
  if (v.includes("@")) return normalizeEmail(v);
  const id = v.trim();
  return id && id.length <= 50 ? id : null;
}

export type SignupError = "email_taken" | "nickname_taken";

export async function createUser(input: {
  email: string;
  password: string;
  nickname: string;
}): Promise<PublicUser | SignupError> {
  await ensureMigrated();
  // 해시·암호화는 느린 작업이므로 쓰기 순서 큐 밖에서 미리 계산한다.
  const passwordHash = await hashPassword(input.password);
  // 관리자 닉네임을 일반 회원이 먼저 차지하지 못하게 한다.
  await ensureAdmin();
  const user = await encryptUser(
    randomUUID(),
    { email: input.email, nickname: input.nickname },
    passwordHash,
    new Date().toISOString(),
  );
  return serialized(async () => {
    const users = await readUsers();
    if (users.some((u) => u.emailIndex === user.emailIndex)) return "email_taken";
    if (users.some((u) => u.nicknameIndex === user.nicknameIndex)) return "nickname_taken";
    await writeJson(USERS_FILE, [...users, user]);
    return { id: user.id, email: input.email, nickname: input.nickname, createdAt: user.createdAt, isAdmin: false };
  });
}

export async function authenticate(loginId: string, password: string): Promise<PublicUser | null> {
  await ensureAdmin();
  const users = await readUsers();
  let user: StoredUser | undefined;
  if (loginId.includes("@")) {
    const index = await emailIndex(loginId);
    user = users.find((u) => u.role !== "admin" && u.emailIndex === index);
  } else {
    user = users.find((u) => u.role === "admin" && u.loginId === loginId);
  }
  if (!user) {
    await verifyPassword(password, await getDummyHash());
    return null;
  }
  return (await verifyPassword(password, user.passwordHash)) ? toPublic(user) : null;
}

// ---------- 세션 ----------

const hashToken = (token: string) => createHash("sha256").update(token).digest("hex");
const readSessions = () => readJson<StoredSession[]>(SESSIONS_FILE, []);

/** 새 세션을 만들고 쿠키를 설정한다. Route Handler 안에서만 호출한다. */
export async function startSession(userId: string) {
  const token = randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
  await serialized(async () => {
    const now = new Date().toISOString();
    const alive = (await readSessions()).filter((s) => s.expiresAt > now);
    // 한 사용자의 세션이 너무 많으면 오래된 것부터 지운다.
    const mine = alive.filter((s) => s.userId === userId);
    const drop = new Set(mine.slice(0, Math.max(0, mine.length - MAX_SESSIONS_PER_USER + 1)));
    const next = alive.filter((s) => !drop.has(s));
    next.push({ tokenHash: hashToken(token), userId, expiresAt: expiresAt.toISOString() });
    await writeJson(SESSIONS_FILE, next);
  });
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    expires: expiresAt,
  });
}

/** 지금 요청의 로그인 사용자. 없거나 만료됐으면 null. */
export async function getCurrentUser(): Promise<PublicUser | null> {
  const token = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!token) return null;
  const tokenHash = hashToken(token);
  const session = (await readSessions()).find((s) => s.tokenHash === tokenHash);
  if (!session || session.expiresAt <= new Date().toISOString()) return null;
  await ensureMigrated();
  const user = (await readUsers()).find((u) => u.id === session.userId);
  return user ? toPublic(user) : null;
}

/** 지금 요청의 사용자가 관리자일 때만 그 사용자를 돌려준다. */
export async function getAdminUser(): Promise<PublicUser | null> {
  const user = await getCurrentUser();
  return user?.isAdmin ? user : null;
}

/** 세션을 서버에서 지우고 쿠키도 지운다. */
export async function endSession() {
  const store = await cookies();
  const token = store.get(SESSION_COOKIE)?.value;
  if (token) {
    const tokenHash = hashToken(token);
    await serialized(async () => {
      const sessions = await readSessions();
      const next = sessions.filter((s) => s.tokenHash !== tokenHash);
      if (next.length !== sessions.length) await writeJson(SESSIONS_FILE, next);
    });
  }
  store.delete(SESSION_COOKIE);
}

// ---------- 요청 보호 ----------

/**
 * 다른 사이트에서 보낸 요청(CSRF)을 막는다.
 * 브라우저가 보내는 Origin이 이 서버 주소와 다르면 거부하고, JSON 본문만 받는다.
 * (JSON Content-Type은 다른 사이트에서 보내면 CORS 사전 확인에 걸린다.)
 */
export function isSameOriginJson(req: Request): boolean {
  if (!req.headers.get("content-type")?.toLowerCase().startsWith("application/json")) return false;
  const origin = req.headers.get("origin");
  if (!origin) return true; // 브라우저가 아닌 클라이언트: 쿠키를 훔쳐 쓸 방법이 없으므로 CSRF 위험 없음
  const host = req.headers.get("x-forwarded-host") ?? req.headers.get("host");
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

/**
 * 메모리에 기록하는 간단한 요청 횟수 제한 (서버 한 대 기준).
 * 무차별 대입(비밀번호 추측)과 가입 도배를 늦춘다.
 */
const hits = new Map<string, { count: number; resetAt: number }>();
export function rateLimited(key: string, limit: number, windowMs: number): boolean {
  const now = Date.now();
  if (hits.size > 10_000) {
    for (const [k, v] of hits) if (v.resetAt <= now) hits.delete(k);
  }
  const entry = hits.get(key);
  if (!entry || entry.resetAt <= now) {
    hits.set(key, { count: 1, resetAt: now + windowMs });
    return false;
  }
  entry.count += 1;
  return entry.count > limit;
}

/** 프록시 뒤에서는 X-Forwarded-For 첫 값, 아니면 'local'. */
export function clientIp(req: Request): string {
  return req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip") || "local";
}
