"use client";

import { Bot, MessageCircle, Plus, SendHorizontal } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { useApp } from "@/lib/app-context";
import { useAccountState } from "@/lib/progress-context";
import { useHashChange } from "@/lib/use-hash";

type Msg = { role: "user" | "assistant"; content: string };
const NO_MESSAGES: Msg[] = [];

export default function ChatPage() {
  const { t, lang, region, userType } = useApp();
  // 대화 기록: 로그인하면 내 계정에, 아니면 이 브라우저에만 저장된다.
  const [messages, setMessages] = useAccountState<Msg[]>("chat", NO_MESSAGES);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [messages, error]);

  // 입력창 높이를 내용에 맞게 늘린다 (최대 5줄 정도).
  useEffect(() => {
    const el = inputRef.current;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = `${Math.min(el.scrollHeight, 140)}px`;
  }, [input]);

  async function send(text: string) {
    const question = text.trim();
    if (!question || busy) return;
    setInput("");
    setError(false);
    setBusy(true);

    const history: Msg[] = [...messages, { role: "user", content: question }];
    setMessages([...history, { role: "assistant", content: "" }]);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: history, lang, region, userType }),
      });
      if (!res.ok || !res.body) throw new Error(`HTTP ${res.status}`);

      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...history, { role: "assistant", content: answer }]);
      }
      if (!answer.trim()) throw new Error("empty answer");
    } catch {
      setError(true);
      // 실패한 빈 답변은 지우고 질문은 입력창에 돌려놓는다.
      setMessages(messages);
      setInput(question);
    } finally {
      setBusy(false);
      inputRef.current?.focus();
    }
  }

  // 통합 검색의 'AI에게 묻기'에서 들어오면(#ask=질문) 바로 질문을 보낸다.
  useHashChange((hash) => {
    if (!hash.startsWith("ask=")) return;
    window.history.replaceState(null, "", window.location.pathname);
    void send(hash.slice("ask=".length));
  });

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    void send(input);
  }

  const suggestions = t("chatSuggestions").split("|");

  return (
    <div className="flex flex-col h-[calc(100dvh-10.5rem-env(safe-area-inset-bottom))] sm:h-[calc(100dvh-12rem)] lg:h-[calc(100dvh-13rem)] min-h-[440px] max-w-3xl mx-auto">
      <div className="flex items-center gap-3 mb-3">
        <span className="w-10 h-10 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center shrink-0">
          <MessageCircle size={20} aria-hidden />
        </span>
        <h1 className="text-xl sm:text-2xl font-bold flex-1">{t("navChat")}</h1>
        {messages.length > 0 && (
          <button
            type="button"
            onClick={() => setMessages(NO_MESSAGES)}
            disabled={busy}
            className="inline-flex items-center gap-1 h-9 rounded-full border border-slate-200 bg-white px-3 text-sm hover:border-brand-200 disabled:opacity-40"
          >
            <Plus size={16} aria-hidden />
            {t("newChat")}
          </button>
        )}
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto rounded-3xl bg-white border border-slate-200/70 shadow-card p-3 sm:p-5 space-y-4"
        aria-live="polite"
      >
        <Bubble role="assistant" content={t("chatIntro")} />
        {messages.length === 0 && (
          <div className="grid gap-2 sm:grid-cols-2 pl-10">
            {suggestions.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => void send(s)}
                className="text-left text-sm rounded-2xl border border-brand-100 bg-brand-50/60 text-brand-900 px-4 py-3 hover:border-brand-500 hover:bg-brand-50 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        )}
        {messages.map((m, i) => (
          <Bubble key={i} role={m.role} content={m.content} pendingLabel={t("thinking")} />
        ))}
        {error && <p className="text-sm text-coral-600 text-center bg-coral-50 rounded-xl py-2">{t("chatError")}</p>}
      </div>

      <form
        onSubmit={onSubmit}
        className="mt-3 flex items-end gap-2 rounded-3xl bg-white border border-slate-200 shadow-card p-2 focus-within:border-brand-500 focus-within:ring-4 focus-within:ring-brand-100 transition"
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
              e.preventDefault();
              void send(input);
            }
          }}
          rows={1}
          maxLength={2000}
          placeholder={t("chatPlaceholder")}
          aria-label={t("chatPlaceholder")}
          className="flex-1 resize-none bg-transparent px-3 py-2.5 text-base leading-6 outline-none focus-visible:outline-none placeholder:text-slate-400"
        />
        <button
          type="submit"
          disabled={busy || !input.trim()}
          aria-label={t("send")}
          className="w-11 h-11 shrink-0 rounded-2xl bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-400 transition-colors"
        >
          <SendHorizontal size={20} aria-hidden />
        </button>
      </form>
      <p className="mt-2 text-xs text-slate-500 text-center">{t("chatDisclaimer")}</p>
    </div>
  );
}

function Bubble({ role, content, pendingLabel }: Msg & { pendingLabel?: string }) {
  if (role === "user") {
    return (
      <div className="flex justify-end">
        <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-br-lg bg-brand-600 text-white px-4 py-2.5 text-[15px] leading-relaxed">
          {content}
        </div>
      </div>
    );
  }
  return (
    <div className="flex gap-2 items-start">
      <span className="w-8 h-8 shrink-0 rounded-full bg-violet-100 text-violet-700 flex items-center justify-center" aria-hidden>
        <Bot size={17} />
      </span>
      <div className="max-w-[85%] whitespace-pre-wrap break-words rounded-3xl rounded-tl-lg bg-slate-100 text-slate-800 px-4 py-2.5 text-[15px] leading-relaxed">
        {content || (
          <span className="flex items-center gap-1 py-1.5" aria-label={pendingLabel}>
            <span className="typing-dot w-2 h-2 rounded-full bg-slate-400" />
            <span className="typing-dot w-2 h-2 rounded-full bg-slate-400" />
            <span className="typing-dot w-2 h-2 rounded-full bg-slate-400" />
          </span>
        )}
      </div>
    </div>
  );
}
