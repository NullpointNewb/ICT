import {
  POST_CATEGORIES,
  POST_REGIONS,
  addPost,
  addReply,
  deleteItem,
  deletePost,
  deleteReply,
  listPosts,
  type PostCategory,
  type PostRegion,
} from "@/lib/community-store";
import { getAdminUser, getCurrentUser, isSameOriginJson } from "@/lib/auth";
import { resolveReportsForDeleted } from "@/lib/reports-store";

function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s && s.length <= max ? s : null;
}

async function readJson(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = (await req.json()) as unknown;
    return body && typeof body === "object" ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

export async function GET() {
  return Response.json({ posts: await listPosts() });
}

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return Response.json({ error: "invalid_json" }, { status: 400 });

  // 로그인한 사용자는 계정 닉네임으로만 글을 쓴다(다른 사람 사칭 방지). 비로그인은 기존처럼 닉네임 입력.
  const user = await getCurrentUser();
  const author = user ? user.nickname : str(body.author, 30);

  if (body.action === "reply") {
    const postId = str(body.postId, 100);
    const text = str(body.body, 1000);
    if (!postId || !author || !text) return Response.json({ error: "invalid_reply" }, { status: 400 });
    const result = await addReply(postId, { author, body: text });
    if (!result) return Response.json({ error: "not_found" }, { status: 404 });
    return Response.json(result);
  }

  const country = str(body.country, 40) ?? "";
  const title = str(body.title, 120);
  const text = str(body.body, 3000);
  const region = POST_REGIONS.includes(body.region as PostRegion) ? (body.region as PostRegion) : null;
  const category = POST_CATEGORIES.includes(body.category as PostCategory) ? (body.category as PostCategory) : null;
  if (!author || !title || !text || !region || !category) {
    return Response.json({ error: "invalid_post" }, { status: 400 });
  }

  const result = await addPost({ author, country, region, category, title, body: text });
  return Response.json(result, { status: 201 });
}

/**
 * 글 또는 댓글 삭제.
 * - 관리자: 누구의 글·댓글이든 지울 수 있다.
 * - 작성자: 글·댓글을 쓸 때 받은 ownerToken이 있어야 한다.
 * 지우면 그 대상에 들어온 신고는 '삭제로 처리됨'으로 자동 정리한다.
 */
export async function DELETE(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  const body = await readJson(req);
  if (!body) return Response.json({ error: "invalid_json" }, { status: 400 });
  const postId = str(body.postId, 100);
  const replyId = str(body.replyId, 100);
  if (!postId || (body.replyId !== undefined && body.replyId !== null && !replyId)) {
    return Response.json({ error: "invalid_delete" }, { status: 400 });
  }

  if (await getAdminUser()) {
    if (replyId) {
      const post = await deleteReply(postId, replyId);
      if (!post) return Response.json({ error: "not_found" }, { status: 404 });
      await resolveReportsForDeleted(postId, replyId);
      return Response.json({ post });
    }
    if (!(await deletePost(postId))) return Response.json({ error: "not_found" }, { status: 404 });
    await resolveReportsForDeleted(postId);
    return Response.json({ post: null });
  }

  const token = str(body.token, 200);
  if (!token) return Response.json({ error: "forbidden" }, { status: 403 });
  const result = await deleteItem(postId, replyId, token);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.error === "forbidden" ? 403 : 404 });
  }
  await resolveReportsForDeleted(postId, replyId ?? undefined);
  return Response.json({ post: result.value });
}
