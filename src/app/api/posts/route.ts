import {
  POST_CATEGORIES,
  POST_REGIONS,
  addPost,
  addReply,
  listPosts,
  type PostCategory,
  type PostRegion,
} from "@/lib/community-store";
import { getCurrentUser } from "@/lib/auth";

function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s && s.length <= max ? s : null;
}

export async function GET() {
  return Response.json({ posts: await listPosts() });
}

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // 로그인한 사용자는 계정 닉네임으로만 글을 쓴다(다른 사람 사칭 방지). 비로그인은 기존처럼 닉네임 입력.
  const user = await getCurrentUser();
  const author = user ? user.nickname : str(body.author, 30);

  if (body.action === "reply") {
    const postId = str(body.postId, 100);
    const text = str(body.body, 1000);
    if (!postId || !author || !text) return Response.json({ error: "invalid_reply" }, { status: 400 });
    const post = await addReply(postId, { author, body: text });
    if (!post) return Response.json({ error: "not_found" }, { status: 404 });
    return Response.json({ post });
  }

  const country = str(body.country, 40) ?? "";
  const title = str(body.title, 120);
  const text = str(body.body, 3000);
  const region = POST_REGIONS.includes(body.region as PostRegion) ? (body.region as PostRegion) : null;
  const category = POST_CATEGORIES.includes(body.category as PostCategory) ? (body.category as PostCategory) : null;
  if (!author || !title || !text || !region || !category) {
    return Response.json({ error: "invalid_post" }, { status: 400 });
  }

  const post = await addPost({ author, country, region, category, title, body: text });
  return Response.json({ post }, { status: 201 });
}
