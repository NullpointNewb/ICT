import { getCurrentUser, isSameOriginJson } from "@/lib/auth";
import { cleanPatch, getProgress, saveProgress } from "@/lib/progress-store";

const NO_STORE = { "Cache-Control": "no-store" };

/**
 * 로그인한 사용자 본인의 진행현황만 읽고 쓴다.
 * 대상 사용자는 세션 쿠키로만 정해지므로 요청 본문으로 다른 사람의 기록을 고를 수 없다.
 */
export async function GET() {
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401, headers: NO_STORE });
  return Response.json({ userId: user.id, progress: await getProgress(user.id) }, { headers: NO_STORE });
}

export async function PATCH(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  if (Number(req.headers.get("content-length") ?? 0) > 512_000) {
    return Response.json({ error: "too_large" }, { status: 413 });
  }
  const user = await getCurrentUser();
  if (!user) return Response.json({ error: "unauthorized" }, { status: 401 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // 같은 브라우저에서 계정이 바뀐 직후, 이전 계정의 늦게 도착한 저장 요청이
  // 새 계정의 기록을 덮어쓰지 않도록 클라이언트가 의도한 계정과 맞는지 확인한다.
  if (body.userId !== user.id) return Response.json({ error: "user_mismatch" }, { status: 409 });

  const patch = cleanPatch(body.progress);
  if (!patch) return Response.json({ error: "invalid_progress" }, { status: 400 });

  const progress = await saveProgress(user.id, patch);
  return Response.json({ progress }, { headers: NO_STORE });
}
