import {
  clientIp,
  createUser,
  isSameOriginJson,
  normalizeEmail,
  normalizeNickname,
  rateLimited,
  startSession,
  validPassword,
} from "@/lib/auth";

export async function POST(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  if (rateLimited(`signup:${clientIp(req)}`, 10, 60 * 60 * 1000)) {
    return Response.json({ error: "too_many_attempts" }, { status: 429 });
  }

  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return Response.json({ error: "invalid_json" }, { status: 400 });
  }

  const email = normalizeEmail(body.email);
  if (!email) return Response.json({ error: "invalid_email" }, { status: 400 });
  const nickname = normalizeNickname(body.nickname);
  if (!nickname) return Response.json({ error: "invalid_nickname" }, { status: 400 });
  if (!validPassword(body.password)) return Response.json({ error: "weak_password" }, { status: 400 });

  const result = await createUser({ email, nickname, password: body.password });
  if (typeof result === "string") return Response.json({ error: result }, { status: 409 });

  await startSession(result.id);
  return Response.json({ user: result }, { status: 201 });
}
