import { getAdminUser, getCurrentUser, isSameOriginJson, rateLimited } from "@/lib/auth";
import { listPosts } from "@/lib/community-store";
import {
  REPORT_REASONS,
  addReport,
  countOpenReports,
  listReports,
  setReportStatus,
  type ReportReason,
} from "@/lib/reports-store";

const NO_STORE = { "Cache-Control": "no-store" };

function str(v: unknown, max: number): string | null {
  if (typeof v !== "string") return null;
  const s = v.trim();
  return s && s.length <= max ? s : null;
}

async function readBody(req: Request): Promise<Record<string, unknown> | null> {
  try {
    const body = (await req.json()) as unknown;
    return body && typeof body === "object" && !Array.isArray(body) ? (body as Record<string, unknown>) : null;
  } catch {
    return null;
  }
}

/**
 * 관리자 전용 신고함.
 * ?count=1 이면 처리 안 된 신고 수만 돌려준다(헤더 배지용).
 * 목록에는 신고 대상이 아직 남아 있는지(targetExists)를 함께 담아, 바로가기가 가능한지 알려 준다.
 */
export async function GET(req: Request) {
  if (!(await getAdminUser())) return Response.json({ error: "forbidden" }, { status: 403, headers: NO_STORE });

  if (new URL(req.url).searchParams.get("count")) {
    return Response.json({ open: await countOpenReports() }, { headers: NO_STORE });
  }

  const [reports, posts] = await Promise.all([listReports(), listPosts()]);
  const byId = new Map(posts.map((p) => [p.id, p]));
  const withState = reports.map((r) => {
    const post = byId.get(r.postId);
    const targetExists = !!post && (!r.replyId || post.replies.some((x) => x.id === r.replyId));
    return { ...r, targetExists };
  });
  return Response.json({ reports: withState }, { headers: NO_STORE });
}

/** 로그인한 회원이 글 또는 댓글을 신고한다. */
export async function POST(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });
  if (rateLimited(`report:${user.id}`, 20, 60 * 60 * 1000)) {
    return Response.json({ error: "too_many_attempts" }, { status: 429 });
  }

  const body = await readBody(req);
  if (!body) return Response.json({ error: "invalid_json" }, { status: 400 });

  const postId = str(body.postId, 100);
  const replyId = body.replyId === undefined || body.replyId === null ? undefined : str(body.replyId, 100);
  const reason = REPORT_REASONS.includes(body.reason as ReportReason) ? (body.reason as ReportReason) : null;
  const detail = typeof body.detail === "string" ? body.detail.trim().slice(0, 500) : "";
  if (!postId || replyId === null || !reason) return Response.json({ error: "invalid_report" }, { status: 400 });

  // 신고 대상이 실제로 있는지 확인하고, 신고 당시 내용을 남긴다.
  const post = (await listPosts()).find((p) => p.id === postId);
  const reply = replyId ? post?.replies.find((r) => r.id === replyId) : undefined;
  if (!post || (replyId && !reply)) return Response.json({ error: "not_found" }, { status: 404 });

  const result = await addReport({
    postId,
    ...(replyId ? { replyId } : {}),
    reason,
    detail,
    reporterId: user.id,
    reporterNickname: user.nickname,
    snapshot: {
      title: post.title,
      author: reply ? reply.author : post.author,
      body: (reply ? reply.body : post.body).slice(0, 300),
    },
  });
  if (result === "duplicate") return Response.json({ error: "already_reported" }, { status: 409 });
  return Response.json({ ok: true }, { status: 201 });
}

/** 관리자가 신고를 처리 완료로 바꾸거나 다시 연다. */
export async function PATCH(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  if (!(await getAdminUser())) return Response.json({ error: "forbidden" }, { status: 403 });

  const body = await readBody(req);
  if (!body) return Response.json({ error: "invalid_json" }, { status: 400 });
  const id = str(body.id, 100);
  const status = body.status === "open" || body.status === "resolved" ? body.status : null;
  if (!id || !status) return Response.json({ error: "invalid_request" }, { status: 400 });

  const report = await setReportStatus(id, status);
  if (!report) return Response.json({ error: "not_found" }, { status: 404 });
  return Response.json({ report });
}
