import { createHash, randomBytes, randomUUID, timingSafeEqual } from "crypto";
import { dataFile, readJson, serialized, writeJson } from "./json-file";

/**
 * 커뮤니티 게시글 저장소 (MVP용 JSON 파일).
 * 서버 한 대에서 돌리는 데모·시범 운영용이다. 실제 서비스에서는 DB로 바꿔야 한다.
 */

export const POST_CATEGORIES = ["question", "tip", "mentor", "meetup"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];
export const POST_REGIONS = ["busan", "ulsan", "gyeongnam"] as const;
export type PostRegion = (typeof POST_REGIONS)[number];

/** 신고가 이 수 이상 쌓이면 목록에서 숨긴다. */
export const REPORT_HIDE_THRESHOLD = 5;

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

/** 파일에 저장되는 형태. 작성자 토큰 해시와 신고자 정보는 클라이언트로 내보내지 않는다. */
type Moderation = { ownerHash?: string; reporters?: string[] };
type StoredReply = Reply & Moderation;
type StoredPost = Omit<Post, "replies"> & Moderation & { replies: StoredReply[] };

const hash = (v: string) => createHash("sha256").update(v).digest("hex");
const newToken = () => randomBytes(24).toString("base64url");

function tokenMatches(ownerHash: string | undefined, token: string) {
  if (!ownerHash) return false;
  const a = Buffer.from(ownerHash, "hex");
  const b = Buffer.from(hash(token), "hex");
  return a.length === b.length && timingSafeEqual(a, b);
}

const isHidden = (item: Moderation) => (item.reporters?.length ?? 0) >= REPORT_HIDE_THRESHOLD;

const publicReply = (r: StoredReply): Reply => ({ id: r.id, author: r.author, body: r.body, createdAt: r.createdAt });

function toPublic(p: StoredPost): Post {
  return {
    id: p.id,
    author: p.author,
    country: p.country,
    region: p.region,
    category: p.category,
    title: p.title,
    body: p.body,
    createdAt: p.createdAt,
    replies: p.replies.filter((r) => !isHidden(r)).map(publicReply),
  };
}

const DATA_FILE = dataFile("community.json");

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

function readAll(): Promise<StoredPost[]> {
  return readJson<StoredPost[]>(DATA_FILE, SEED);
}

function writeAll(posts: StoredPost[]) {
  return writeJson(DATA_FILE, posts);
}

export async function listPosts(): Promise<Post[]> {
  const posts = await readAll();
  return posts
    .filter((p) => !isHidden(p))
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))
    .map(toPublic);
}

/**
 * 관리자용: 신고가 쌓여 숨겨진 글까지 모두 돌려준다 (신고함에서 대상이 남아 있는지 확인할 때).
 * 숨겨진 댓글도 포함한다.
 */
export async function listAllPostsForAdmin(): Promise<(Post & { hidden: boolean })[]> {
  const posts = await readAll();
  return posts.map((p) => ({
    ...toPublic(p),
    replies: p.replies.map(publicReply),
    hidden: isHidden(p),
  }));
}

/** 새 글을 저장하고, 삭제할 때 쓸 작성자 토큰을 함께 돌려준다 (토큰 원문은 저장하지 않는다). */
export function addPost(
  input: Omit<Post, "id" | "createdAt" | "replies">,
): Promise<{ post: Post; ownerToken: string }> {
  return serialized(async () => {
    const posts = await readAll();
    const ownerToken = newToken();
    const post: StoredPost = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      replies: [],
      ownerHash: hash(ownerToken),
    };
    await writeAll([post, ...posts].slice(0, 1000));
    return { post: toPublic(post), ownerToken };
  });
}

export function addReply(
  postId: string,
  input: Omit<Reply, "id" | "createdAt">,
): Promise<{ post: Post; reply?: Reply; ownerToken?: string } | null> {
  return serialized(async () => {
    const posts = await readAll();
    const post = posts.find((p) => p.id === postId);
    if (!post || isHidden(post)) return null;
    if (post.replies.length >= 200) return { post: toPublic(post) };
    const ownerToken = newToken();
    const reply: StoredReply = {
      ...input,
      id: randomUUID(),
      createdAt: new Date().toISOString(),
      ownerHash: hash(ownerToken),
    };
    post.replies.push(reply);
    await writeAll(posts);
    return { post: toPublic(post), reply: publicReply(reply), ownerToken };
  });
}

export type ModerationResult<T> = { ok: true; value: T } | { ok: false; error: "not_found" | "forbidden" };

/** 작성자 토큰이 맞을 때만 글(replyId 없음) 또는 댓글을 지운다. 댓글 삭제 시 갱신된 글을 돌려준다. */
export function deleteItem(
  postId: string,
  replyId: string | null,
  token: string,
): Promise<ModerationResult<Post | null>> {
  return serialized(async () => {
    const posts = await readAll();
    const idx = posts.findIndex((p) => p.id === postId);
    if (idx < 0) return { ok: false, error: "not_found" };
    const post = posts[idx];

    if (!replyId) {
      if (!tokenMatches(post.ownerHash, token)) return { ok: false, error: "forbidden" };
      posts.splice(idx, 1);
      await writeAll(posts);
      return { ok: true, value: null };
    }

    const reply = post.replies.find((r) => r.id === replyId);
    if (!reply) return { ok: false, error: "not_found" };
    if (!tokenMatches(reply.ownerHash, token)) return { ok: false, error: "forbidden" };
    post.replies = post.replies.filter((r) => r.id !== replyId);
    await writeAll(posts);
    return { ok: true, value: toPublic(post) };
  });
}

/**
 * 글 또는 댓글을 신고한다. 같은 신고자(reporterKey)의 중복 신고는 한 번만 센다.
 * 신고가 REPORT_HIDE_THRESHOLD 이상 쌓이면 목록에서 숨겨진다.
 */
export function reportItem(
  postId: string,
  replyId: string | null,
  reporterKey: string,
): Promise<ModerationResult<{ hidden: boolean }>> {
  return serialized(async () => {
    const posts = await readAll();
    const post = posts.find((p) => p.id === postId);
    if (!post) return { ok: false, error: "not_found" };
    const target: Moderation | undefined = replyId ? post.replies.find((r) => r.id === replyId) : post;
    if (!target) return { ok: false, error: "not_found" };

    const key = hash(reporterKey);
    const reporters = target.reporters ?? [];
    if (!reporters.includes(key)) {
      target.reporters = [...reporters, key].slice(0, 100);
      await writeAll(posts);
    }
    return { ok: true, value: { hidden: isHidden(target) } };
  });
}

/** 게시글 삭제 (관리자 전용 — 권한 확인은 API에서 한다). 없으면 false. */
export function deletePost(postId: string): Promise<boolean> {
  return serialized(async () => {
    const posts = await readAll();
    const next = posts.filter((p) => p.id !== postId);
    if (next.length === posts.length) return false;
    await writeAll(next);
    return true;
  });
}

/** 댓글 삭제 (관리자 전용). 삭제 후의 게시글, 없으면 null. */
export function deleteReply(postId: string, replyId: string): Promise<Post | null> {
  return serialized(async () => {
    const posts = await readAll();
    const post = posts.find((p) => p.id === postId);
    if (!post) return null;
    const replies = post.replies.filter((r) => r.id !== replyId);
    if (replies.length === post.replies.length) return null;
    post.replies = replies;
    await writeAll(posts);
    // 작성자 토큰 해시·신고자 정보가 밖으로 나가지 않게 공개용 모양으로 돌려준다.
    return toPublic(post);
  });
}
