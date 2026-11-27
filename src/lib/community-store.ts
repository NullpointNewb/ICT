import { promises as fs } from "fs";
import path from "path";
import { randomUUID } from "crypto";

/**
 * 커뮤니티 게시글 저장소 (MVP용 JSON 파일).
 * 서버 한 대에서 돌리는 데모·시범 운영용이다. 실제 서비스에서는 DB로 바꿔야 한다.
 */

export const POST_CATEGORIES = ["question", "tip", "mentor", "meetup"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];
export const POST_REGIONS = ["busan", "ulsan", "gyeongnam"] as const;
export type PostRegion = (typeof POST_REGIONS)[number];

export type Reply = { id: string; author: string; body: string; createdAt: string };
export type Post = {
  id: string;
  author: string;
  country: string;
  region: PostRegion;
  category: PostCategory;
  title: string;
  body: string;
  createdAt: string;
  replies: Reply[];
};

const DATA_FILE = path.join(process.cwd(), "data", "community.json");

const SEED: Post[] = [
  {
    id: "seed-1",
    author: "Linh",
    country: "Việt Nam",
    region: "gyeongnam",
    category: "tip",
    title: "김해 외국인 거리에서 베트남 식재료 사요 / Mua đồ Việt ở Gimhae",
    body: "김해 동상동 쪽에 베트남·우즈벡·네팔 식료품점이 많아요. 일요일에 가면 사람이 많고 활기차요.\nỞ Dongsang-dong (Gimhae) có nhiều cửa hàng đồ Việt Nam, Uzbekistan, Nepal. Chủ nhật rất đông vui!",
    createdAt: "2026-11-02T10:00:00.000Z",
    replies: [
      { id: "seed-1-r1", author: "Minh", body: "Cảm ơn chị! Em mới đến Changwon, cuối tuần sẽ đi thử.", createdAt: "2026-11-03T09:00:00.000Z" },
    ],
  },
  {
    id: "seed-2",
    author: "Wei",
    country: "中国",
    region: "busan",
    category: "question",
    title: "부산대 근처 원룸 보증금 보통 얼마예요? / 釜山大附近单间押金一般多少？",
    body: "다음 학기부터 기숙사를 나가려고 해요. 장전동 근처 원룸 보증금이랑 월세 시세가 궁금해요.\n下学期打算搬出宿舍，想了解长箭洞附近单间的押金和月租行情。",
    createdAt: "2026-11-10T13:30:00.000Z",
    replies: [],
  },
  {
    id: "seed-3",
    author: "김민수",
    country: "대한민국 (서울 → 울산)",
    region: "ulsan",
    category: "mentor",
    title: "울산 이주 3년차, 질문 받아요 / 3 years in Ulsan, ask me anything",
    body: "서울에서 울산으로 직장 때문에 이사 온 지 3년 됐어요. 동네 고르기, 출퇴근, 아이 학교 등 궁금한 거 댓글로 남겨 주세요. Simple English is OK too!",
    createdAt: "2026-11-15T08:00:00.000Z",
    replies: [],
  },
];

async function readAll(): Promise<Post[]> {
  try {
    const raw = await fs.readFile(DATA_FILE, "utf8");
    return JSON.parse(raw) as Post[];
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code === "ENOENT") return SEED;
    throw err;
  }
}

async function writeAll(posts: Post[]) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  const tmp = `${DATA_FILE}.${process.pid}.tmp`;
  await fs.writeFile(tmp, JSON.stringify(posts, null, 2), "utf8");
  await fs.rename(tmp, DATA_FILE);
}

// 동시에 들어온 쓰기 요청이 서로 덮어쓰지 않도록 순서대로 처리한다.
let queue: Promise<unknown> = Promise.resolve();
function serialized<T>(task: () => Promise<T>): Promise<T> {
  const run = queue.then(task, task);
  queue = run.catch(() => undefined);
  return run;
}

export async function listPosts(): Promise<Post[]> {
  const posts = await readAll();
  return [...posts].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function addPost(input: Omit<Post, "id" | "createdAt" | "replies">): Promise<Post> {
  return serialized(async () => {
    const posts = await readAll();
    const post: Post = { ...input, id: randomUUID(), createdAt: new Date().toISOString(), replies: [] };
    await writeAll([post, ...posts].slice(0, 1000));
    return post;
  });
}

export function addReply(postId: string, input: Omit<Reply, "id" | "createdAt">): Promise<Post | null> {
  return serialized(async () => {
    const posts = await readAll();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;
    if (post.replies.length >= 200) return post;
    post.replies.push({ ...input, id: randomUUID(), createdAt: new Date().toISOString() });
    await writeAll(posts);
    return post;
  });
}
