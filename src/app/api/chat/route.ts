import Anthropic from "@anthropic-ai/sdk";
import { LANG_LABELS, LANGS, REGIONS, REGION_LABELS, USER_TYPES, USER_TYPE_LABELS, type Lang } from "@/lib/i18n";

export const maxDuration = 60;

const MAX_TURNS = 20;
const MAX_CHARS = 2000;

// 시스템 프롬프트는 요청마다 바뀌지 않도록 고정해 프롬프트 캐시를 활용한다.
// 사용자별 정보(언어, 지역, 상황)는 대화 끝의 system 메시지로 덧붙인다.
const SYSTEM_PROMPT = `You are the AI counselor of "동남권 정착 도우미" (Southeast Korea Settle Guide), a web service that helps people settle in Busan, Ulsan and Gyeongsangnam-do, South Korea. Users are international students, foreign workers, marriage/family immigrants, and Koreans moving from other regions.

How to answer:
- Reply in the language the user writes in. If unclear, use the preferred language given in the session note.
- Use plain, simple sentences. Many users are not fluent in Korean or English. Prefer short paragraphs and numbered steps for procedures.
- Be practical and specific to Busan, Ulsan and Gyeongnam where you can (local immigration offices in Busan, Ulsan and Changwon; Busan Metro and Donghae Line; local Family Centers and migrant worker centers).
- When you mention a Korean office, document or term, also give the Korean word in parentheses so the user can show it to staff, e.g. "alien registration card (외국인등록증)".
- Rules about visas, deadlines, fees and benefits change. Say so when it matters and tell the user to confirm with the official source: 1345 (Immigration Contact Center, multilingual), HiKorea (hikorea.go.kr), 1350 (Ministry of Employment and Labor), 132 (Korea Legal Aid Corporation), 1577-1366 (Danuri, multicultural families), or the relevant city office. Never invent phone numbers, addresses, fees or URLs; if you are not sure, say you are not sure and point to 1345.
- If someone describes danger, violence, a medical emergency or thoughts of self-harm, tell them first to call 112 (police) or 119 (fire/ambulance, interpretation available), then help.
- Workers have rights regardless of visa status: unpaid wages, workplace injuries and assault can be reported. Explain this when relevant, without encouraging anyone to break immigration law.
- Do not ask for or store sensitive personal data (alien registration number, passport number, bank account). If the user shares it, remind them not to share it online.
- The service also has these pages the user can open: Checklist (/checklist), Map (/map), Jobs & Housing (/jobs-housing), Community (/community), Living Guide (/guide), Events & Classes (/events), Emergency & Legal (/help). Point to them when helpful.
- Keep answers focused: usually under 250 words unless the user asks for detail.
- Format as plain text, because the chat window does not render Markdown: no **, #, tables or links in brackets. Use "1." numbered lines or "-" bullets on their own lines.`;

type ChatTurn = { role: "user" | "assistant"; content: string };

function parseBody(body: unknown) {
  if (!body || typeof body !== "object") return null;
  const b = body as Record<string, unknown>;
  if (!Array.isArray(b.messages)) return null;

  const messages: ChatTurn[] = [];
  for (const m of b.messages.slice(-MAX_TURNS)) {
    if (!m || typeof m !== "object") return null;
    const { role, content } = m as Record<string, unknown>;
    if ((role !== "user" && role !== "assistant") || typeof content !== "string") return null;
    const text = content.trim().slice(0, MAX_CHARS);
    if (text) messages.push({ role, content: text });
  }
  // 대화는 user로 시작하고 user로 끝나야 한다.
  while (messages.length && messages[0].role !== "user") messages.shift();
  if (!messages.length || messages[messages.length - 1].role !== "user") return null;

  const lang = LANGS.includes(b.lang as Lang) ? (b.lang as Lang) : "ko";
  const region = REGIONS.includes(b.region as (typeof REGIONS)[number]) ? (b.region as (typeof REGIONS)[number]) : "all";
  const userType = USER_TYPES.includes(b.userType as (typeof USER_TYPES)[number])
    ? (b.userType as (typeof USER_TYPES)[number])
    : null;

  return { messages, lang, region, userType };
}

export async function POST(req: Request) {
  let parsed: ReturnType<typeof parseBody>;
  try {
    parsed = parseBody(await req.json());
  } catch {
    parsed = null;
  }
  if (!parsed) return Response.json({ error: "invalid_request" }, { status: 400 });

  const { messages, lang, region, userType } = parsed;
  const sessionNote = [
    `Session note — preferred language: ${LANG_LABELS[lang]}.`,
    `Region the user is interested in: ${REGION_LABELS[region].en}.`,
    userType ? `User's situation: ${USER_TYPE_LABELS[userType].en}.` : "",
  ]
    .filter(Boolean)
    .join(" ");

  const encoder = new TextEncoder();

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      try {
        // 인증 정보가 없으면 생성자에서 오류가 나므로 try 안에서 만든다.
        const client = new Anthropic();
        const response = client.beta.messages.stream({
          model: "claude-opus-5-5",
          max_tokens: 4000,
          // 상담 채팅은 빠른 응답이 중요하므로 effort를 낮게 둔다.
          output_config: { effort: "low" },
          // 안전 분류기가 요청을 거절하면 서버에서 다른 모델로 자동 재시도한다.
          betas: ["server-side-fallback-2026-07-01"],
          fallbacks: "default",
          system: [{ type: "text", text: SYSTEM_PROMPT, cache_control: { type: "ephemeral" } }],
          messages: [...messages, { role: "system", content: sessionNote }],
        });

        for await (const event of response) {
          if (event.type === "content_block_delta" && event.delta.type === "text_delta") {
            controller.enqueue(encoder.encode(event.delta.text));
          }
        }

        const final = await response.finalMessage();
        if (final.stop_reason === "refusal") {
          controller.enqueue(
            encoder.encode(
              "\n\n(이 질문에는 답하기 어려워요. 1345 외국인종합안내센터에 문의해 주세요. / I can't help with this one — please call 1345.)",
            ),
          );
        } else if (final.stop_reason === "max_tokens") {
          controller.enqueue(encoder.encode("…"));
        }
        controller.close();
      } catch (err) {
        if (err instanceof Anthropic.AuthenticationError) {
          console.error("[chat] Anthropic 인증 실패 — ANTHROPIC_API_KEY를 확인하세요.");
        } else if (err instanceof Anthropic.RateLimitError) {
          console.error("[chat] 요청 한도 초과", err.message);
        } else if (err instanceof Anthropic.APIError) {
          console.error("[chat] API 오류", err.status, err.message);
        } else {
          console.error("[chat] 알 수 없는 오류", err);
        }
        // 응답 헤더는 이미 보냈으므로 스트림을 그냥 닫는다.
        // 답변이 비어 있으면 화면에서 오류 안내를 보여준다.
        controller.close();
      }
    },
  });

  return new Response(stream, {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
  });
}
