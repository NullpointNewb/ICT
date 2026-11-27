import {
  POST_CATEGORIES,
  POST_REGIONS,
  addPost,
  addReply,
  deleteItem,
  listPosts,
  reportItem,
  type PostCategory,
  type PostRegion,
} from "@/lib/community-store";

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

/** 같은 사람의 중복 신고를 거르기 위한 키. 프록시가 넘겨준 IP를 우선하고, 없으면 브라우저별 ID를 쓴다. */
function reporterKey(req: Request, body: Record<string, unknown>): string {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || req.headers.get("x-real-ip");
  if (ip) return `ip:${ip}`;
  return `client:${str(body.reporterId, 100) ?? "anonymous"}`;
}

export async function GET() {
  return Response.json({ posts: await listPosts() });
}

export async function POST(req: Request) {
  const body = await readJson(req);
  if (!body) return Response.json({ error: "invalid_json" }, { status: 400 });

  if (body.action === "reply") {
    const postId = str(body.postId, 100);
    const author = str(body.author, 30);
    const text = str(body.body, 1000);
    if (!postId || !author || !text) return Response.json({ error: "invalid_reply" }, { status: 400 });
    const result = await addReply(postId, { author, body: text });
    if (!result) return Response.json({ error: "not_found" }, { status: 404 });
    return Response.json(result);
  }

  if (body.action === "report") {
    const postId = str(body.postId, 100);
    const replyId = str(body.replyId, 100);
    if (!postId) return Response.json({ error: "invalid_report" }, { status: 400 });
    const result = await reportItem(postId, replyId, reporterKey(req, body));
    if (!result.ok) return Response.json({ error: result.error }, { status: 404 });
    return Response.json(result.value);
  }

  const author = str(body.author, 30);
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

/** 글 또는 댓글 삭제. 작성할 때 받은 ownerToken이 있어야 한다. */
export async function DELETE(req: Request) {
  const body = await readJson(req);
  if (!body) return Response.json({ error: "invalid_json" }, { status: 400 });
  const postId = str(body.postId, 100);
  const replyId = str(body.replyId, 100);
  const token = str(body.token, 200);
  if (!postId || !token) return Response.json({ error: "invalid_delete" }, { status: 400 });

  const result = await deleteItem(postId, replyId, token);
  if (!result.ok) {
    return Response.json({ error: result.error }, { status: result.error === "forbidden" ? 403 : 404 });
  }
  return Response.json({ post: result.value });
}
