import { endSession, isSameOriginJson } from "@/lib/auth";

export async function POST(req: Request) {
  if (!isSameOriginJson(req)) return Response.json({ error: "forbidden" }, { status: 403 });
  await endSession();
  return Response.json({ ok: true });
}
