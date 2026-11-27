import { authenticate, clientIp, isSameOriginJson, normalizeLoginId, rateLimited, startSession } from "@/lib/auth";

const WINDOW_MS = 15 * 60 * 1000;

export async function POST(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  // 이메일 또는 관리자 아이디. (예전 클라이언트가 보내는 email 필드도 받는다)
  const loginId = normalizeLoginId(body.id ?? body.email);
  const password = typeof body.password === "string" && body.password.length <= 128 ? body.password : null;

  // IP별, 계정별로 따로 제한해서 한 계정을 노리는 공격과 여러 계정을 훑는 공격을 모두 늦춘다.
  const ipLimited = rateLimited(`login-ip:${clientIp(req)}`, 30, WINDOW_MS);
  const accountLimited = loginId ? rateLimited(`login-acct:${loginId}`, 10, WINDOW_MS) : false;
  if (ipLimited || accountLimited) return Response.json({ error: "too_many_attempts" }, { status: 429 });

  // 이메일이 없는지 비밀번호가 틀렸는지 구분하지 않는다.
  if (!loginId || !password) return Response.json({ error: "invalid_credentials" }, { status: 401 });
  const user = await authenticate(loginId, password);
  if (!user) return Response.json({ error: "invalid_credentials" }, { status: 401 });

  await startSession(user.id);
  return Response.json({ user });
}
