import { createCipheriv, createDecipheriv, createHmac, hkdfSync, randomBytes } from "crypto";
import { promises as fs } from "fs";
import { dataFile } from "./json-file";

/**
 * 저장 파일 안의 개인정보(이메일·닉네임)를 가리는 도구 (서버 전용).
 * - encrypt/decrypt: AES-256-GCM. 파일이 유출돼도 키 없이는 읽을 수 없고, 고치면 복호화가 실패한다.
 * - blindIndex: HMAC-SHA256. 원문 없이도 "같은 이메일인지"를 찾을 수 있게 해 준다(중복 확인·로그인).
 *
 * 키는 환경변수 AUTH_SECRET(32자 이상)에서 만든다. 운영 환경에서는 반드시 설정해야 한다.
 * 개발 중에 없으면 data/auth-secret.key 를 자동으로 만들어 쓴다(이 파일을 지우면 기존 계정을 못 읽는다).
 */

const DEV_KEY_FILE = dataFile("auth-secret.key");

type Keys = { enc: Buffer; idx: Buffer };
let keysPromise: Promise<Keys> | null = null;

async function loadSecret(): Promise<string> {
  const env = process.env.AUTH_SECRET;
  if (env) {
    if (env.length < 32) throw new Error("AUTH_SECRET은 32자 이상이어야 합니다.");
    return env;
  }
  if (process.env.NODE_ENV === "production") {
    throw new Error("AUTH_SECRET 환경변수가 없습니다. 회원 정보를 암호화하려면 설정해야 합니다.");
  }
  try {
    return (await fs.readFile(DEV_KEY_FILE, "utf8")).trim();
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") throw err;
    const secret = randomBytes(32).toString("base64url");
    await fs.mkdir(dataFile(""), { recursive: true });
    // flag "wx": 동시에 두 번 만들어도 먼저 만든 키를 덮어쓰지 않는다.
    await fs.writeFile(DEV_KEY_FILE, secret, { encoding: "utf8", flag: "wx", mode: 0o600 }).catch(async (e) => {
      if ((e as NodeJS.ErrnoException).code !== "EEXIST") throw e;
    });
    console.warn("[auth] AUTH_SECRET이 없어 개발용 키를 data/auth-secret.key 에 만들었습니다.");
    return (await fs.readFile(DEV_KEY_FILE, "utf8")).trim();
  }
}

function getKeys(): Promise<Keys> {
  keysPromise ??= loadSecret().then((secret) => {
    // 한 비밀값에서 용도별로 다른 키를 뽑아 쓴다.
    const derive = (info: string) => Buffer.from(hkdfSync("sha256", secret, "settle-auth", info, 32));
    return { enc: derive("field-encryption"), idx: derive("blind-index") };
  });
  keysPromise.catch(() => {
    keysPromise = null;
  });
  return keysPromise;
}

/** 값을 암호화한다. aad(예: 사용자 id)를 묶어서, 다른 레코드로 옮겨 붙이면 복호화가 실패한다. */
export async function encrypt(value: unknown, aad: string): Promise<string> {
  const { enc } = await getKeys();
  const iv = randomBytes(12);
  const cipher = createCipheriv("aes-256-gcm", enc, iv);
  cipher.setAAD(Buffer.from(aad));
  const ct = Buffer.concat([cipher.update(JSON.stringify(value), "utf8"), cipher.final()]);
  return ["v1", iv, cipher.getAuthTag(), ct].map((p) => (typeof p === "string" ? p : p.toString("base64url"))).join(".");
}

export async function decrypt<T>(payload: string, aad: string): Promise<T> {
  const { enc } = await getKeys();
  const [version, iv, tag, ct] = payload.split(".");
  if (version !== "v1" || !iv || !tag || !ct) throw new Error("알 수 없는 암호문 형식");
  const decipher = createDecipheriv("aes-256-gcm", enc, Buffer.from(iv, "base64url"));
  decipher.setAAD(Buffer.from(aad));
  decipher.setAuthTag(Buffer.from(tag, "base64url"));
  const pt = Buffer.concat([decipher.update(Buffer.from(ct, "base64url")), decipher.final()]);
  return JSON.parse(pt.toString("utf8")) as T;
}

/** 원문을 저장하지 않고 같은 값인지 찾기 위한 키 (kind로 이메일·닉네임 인덱스를 구분) */
export async function blindIndex(kind: string, value: string): Promise<string> {
  const { idx } = await getKeys();
  return createHmac("sha256", idx).update(`${kind}:${value}`).digest("hex");
}
