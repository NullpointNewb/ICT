import { promises as fs } from "fs";
import path from "path";

/**
 * data/ 폴더의 JSON 파일 저장소 (MVP용).
 * 서버 한 대에서 돌리는 데모·시범 운영용이다. 실제 서비스에서는 DB로 바꿔야 한다.
 */
export function dataFile(name: string) {
  return path.join(process.cwd(), "data", name);
}

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    const raw = await fs.readFile(file, "utf8");
    return JSON.parse(raw) as T;
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return fallback;
    throw err;
  }
}

export async function writeJson(file: string, data: unknown) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  const tmp = `${file}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(data, null, 2), "utf8");
  await fs.rename(tmp, file);
}

// 동시에 들어온 쓰기 요청이 서로 덮어쓰지 않도록 순서대로 처리한다.
let queue: Promise<unknown> = Promise.resolve();
export function serialized<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}
