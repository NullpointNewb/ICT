import { dataFile, readJson, serialized, writeJson } from "./json-file";
import { USER_TYPES, type UserType } from "./i18n";

/**
 * 계정별 진행현황 저장소 (서버 전용, MVP용 JSON 파일).
 * 항상 '지금 로그인한 사용자'의 id로만 읽고 쓰므로 다른 사용자의 기록에는 접근할 수 없다.
 */

export type ChatMsg = { role: "user" | "assistant"; content: string };
export type Progress = {
  checklist?: string[];
  userType?: UserType;
  chat?: ChatMsg[];
  updatedAt?: string;
};
export const PROGRESS_KEYS = ["checklist", "userType", "chat"] as const;
export type ProgressKey = (typeof PROGRESS_KEYS)[number];

const PROGRESS_FILE = dataFile("progress.json");
const readAll = () => readJson<Record<string, Progress>>(PROGRESS_FILE, {});

// ---------- 입력 검증: 정해진 키와 모양만 저장한다 ----------

function cleanChecklist(v: unknown): string[] | null {
  if (!Array.isArray(v) || v.length > 300) return null;
  if (!v.every((x) => typeof x === "string" && x.length > 0 && x.length <= 100)) return null;
  return [...new Set(v as string[])];
}

function cleanUserType(v: unknown): UserType | null {
  return USER_TYPES.includes(v as UserType) ? (v as UserType) : null;
}

const CHAT_MAX_MESSAGES = 100;
const CHAT_MAX_CHARS = 200_000;
function cleanChat(v: unknown): ChatMsg[] | null {
  if (!Array.isArray(v) || v.length > CHAT_MAX_MESSAGES) return null;
  let total = 0;
  for (const m of v) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    total += content.length;
  }
  if (total > CHAT_MAX_CHARS) return null;
  return (v as ChatMsg[]).map(({ role, content }) => ({ role, content }));
}

/** 클라이언트가 보낸 일부 진행현황을 검증한다. 하나라도 잘못되면 null. */
export function cleanPatch(input: unknown): Partial<Progress> | null {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const patch: Partial<Progress> = {};
  for (const [key, value] of Object.entries(input)) {
    if (key === "checklist") {
      const v = cleanChecklist(value);
      if (!v) return null;
      patch.checklist = v;
    } else if (key === "userType") {
      const v = cleanUserType(value);
      if (!v) return null;
      patch.userType = v;
    } else if (key === "chat") {
      const v = cleanChat(value);
      if (!v) return null;
      patch.chat = v;
    } else {
      return null;
    }
  }
  return patch;
}

// ---------- 읽기·쓰기 ----------

export async function getProgress(userId: string): Promise<Progress> {
  const all = await readAll();
  return Object.hasOwn(all, userId) ? all[userId] : {};
}

export function saveProgress(userId: string, patch: Partial<Progress>): Promise<Progress> {
  return serialized(async () => {
    const all = await readAll();
    const prev = Object.hasOwn(all, userId) ? all[userId] : {};
    const next: Progress = { ...prev, ...patch, updatedAt: new Date().toISOString() };
    all[userId] = next;
    await writeJson(PROGRESS_FILE, all);
    return next;
  });
}
