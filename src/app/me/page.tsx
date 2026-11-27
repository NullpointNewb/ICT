"use client";

import {
  Bot,
  ChevronRight,
  Globe,
  Headset,
  LayoutGrid,
  ListChecks,
  MapPin,
  RotateCcw,
  ShieldCheck,
  Siren,
  Trash2,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { useApp } from "@/lib/app-context";
import { useChecklistProgress } from "@/lib/checklist-progress";
import { useFavorites } from "@/lib/favorites";
import { LANG_LABELS, REGION_LABELS, USER_TYPE_LABELS } from "@/lib/i18n";
import { useAccountState } from "@/lib/progress-context";
import { usePersistentState } from "@/lib/store";
import { openPanel } from "@/lib/ui-store";
import { AVATAR } from "@/components/avatar";
import { AccountCard } from "@/components/AccountButton";
import { Sheet } from "@/components/Sheet";
import { ProgressBar } from "@/components/UserTypePicker";

type Msg = { role: "user" | "assistant"; content: string };
const NO_MESSAGES: Msg[] = [];

/** 나 (위챗의 '我' / 알리페이의 '我的'): 프로필, 내 현황, 설정 */
export default function MePage() {
  const { t, tr, lang, region, userType } = useApp();
  const { items, doneCount, percent } = useChecklistProgress();
  const fav = useFavorites();
  // AI 상담 기록은 로그인하면 계정에, 아니면 이 브라우저에 저장된다.
  const [messages] = useAccountState<Msg[]>("chat", NO_MESSAGES);
  const [, setOnboarded] = usePersistentState<boolean>("settle.onboarded", false);
  const [confirmClear, setConfirmClear] = useState(false);
  const questions = messages.filter((m) => m.role === "user").length;

  function clearDevice() {
    try {
      Object.keys(window.localStorage)
        .filter((k) => k.startsWith("settle."))
        .forEach((k) => window.localStorage.removeItem(k));
    } catch {
      // 저장소를 쓸 수 없는 환경이면 새로고침만 한다.
    }
    // 메모리에 남은 값까지 비우도록 새로고침한다 (처음 설정 화면이 다시 뜬다).
    window.location.reload();
  }

  const stats: { value: ReactNode; label: string; href: string }[] = [
    { value: `${percent}%`, label: t("progress"), href: "/checklist" },
    { value: `${doneCount}/${items.length}`, label: t("tasksDone"), href: "/checklist" },
    { value: fav.services.length, label: t("myServices"), href: "/services" },
    { value: questions, label: t("aiQuestions"), href: "/chat" },
  ];

  return (
    <div className="max-w-3xl mx-auto">
      <h1 className="sr-only">{t("navMe")}</h1>

      {/* 프로필 */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white p-5 sm:p-6">
        <div className="absolute -right-12 -top-16 w-48 h-48 rounded-full bg-white/10" aria-hidden />
        <div className="relative flex items-center gap-4">
          <span className="w-16 h-16 rounded-full bg-white/95 flex items-center justify-center text-3xl shadow-lg shrink-0" aria-hidden>
            {AVATAR[userType]}
          </span>
          <div className="flex-1 min-w-0">
            <p className="text-xl font-bold leading-tight truncate">{tr(USER_TYPE_LABELS[userType])}</p>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-sm text-white/85">
              <span className="inline-flex items-center gap-1">
                <MapPin size={14} aria-hidden />
                {tr(REGION_LABELS[region])}
              </span>
              <span className="inline-flex items-center gap-1" lang={lang}>
                <Globe size={14} aria-hidden />
                {LANG_LABELS[lang]}
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => openPanel("region")}
            aria-haspopup="dialog"
            className="shrink-0 h-9 rounded-full bg-white/15 hover:bg-white/25 px-3.5 text-sm font-semibold"
          >
            {t("change")}
          </button>
        </div>

        <ul className="relative mt-5 grid grid-cols-4 rounded-2xl bg-white/10 py-3">
          {stats.map((s) => (
            <li key={s.label}>
              <Link href={s.href} className="flex flex-col items-center gap-1 px-1 text-center hover:opacity-90">
                <span className="text-xl font-bold tabular-nums">{s.value}</span>
                <span className="text-[11px] sm:text-xs text-white/80 leading-tight line-clamp-2 ko-keep">{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* 계정: 로그인 전에는 로그인·가입, 로그인 후에는 계정 정보·관리자 메뉴·로그아웃 */}
      <div className="mt-4">
        <AccountCard />
      </div>

      {/* 정착 현황 */}
      <Link
        href="/checklist"
        className="mt-4 flex items-center gap-4 rounded-3xl bg-white border border-slate-200/70 shadow-card p-4 hover:border-brand-200"
      >
        <span className="w-11 h-11 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
          <ListChecks size={22} aria-hidden />
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex items-center justify-between gap-2 mb-2">
            <span className="font-bold">{t("progress")}</span>
            <span className="text-sm font-semibold text-brand-700 tabular-nums">
              {doneCount}/{items.length}
            </span>
          </span>
          <ProgressBar percent={percent} />
        </span>
        <ChevronRight size={18} className="text-slate-300 shrink-0" aria-hidden />
      </Link>

      <Group title={t("meSettings")}>
        <Row icon={Globe} tone="bg-brand-50 text-brand-700" label={t("language")} value={LANG_LABELS[lang]} onClick={() => openPanel("lang")} />
        <Row icon={MapPin} tone="bg-sky-50 text-sky-700" label={t("region")} value={tr(REGION_LABELS[region])} onClick={() => openPanel("region")} />
        <Row
          icon={UserRound}
          tone="bg-violet-50 text-violet-700"
          label={t("situation")}
          value={tr(USER_TYPE_LABELS[userType])}
          onClick={() => openPanel("region")}
        />
      </Group>

      <Group title={t("meActivity")}>
        <Row icon={LayoutGrid} tone="bg-slate-100 text-slate-700" label={t("myServices")} value={`${fav.services.length}`} href="/services#edit" />
        <Row icon={Bot} tone="bg-fuchsia-50 text-fuchsia-700" label={t("chatHistory")} value={`${questions}`} href="/chat" />
        <Row icon={Users} tone="bg-pink-50 text-pink-700" label={t("navCommunity")} href="/community" />
      </Group>

      <Group title={t("meSupport")}>
        <Row icon={Siren} tone="bg-red-50 text-red-600" label={t("navHelp")} href="/help" />
        <Row icon={Headset} tone="bg-cyan-50 text-cyan-700" label={`1345 · ${t("foreignerLine")}`} href="tel:1345" />
        <Row icon={ShieldCheck} tone="bg-emerald-50 text-emerald-700" label={t("savedOnDevice")} />
      </Group>

      <Group>
        <Row icon={RotateCcw} tone="bg-slate-100 text-slate-600" label={t("replayOnboarding")} onClick={() => setOnboarded(false)} />
        <Row icon={Trash2} tone="bg-red-50 text-red-600" label={t("clearData")} onClick={() => setConfirmClear(true)} danger />
      </Group>

      <p className="mt-6 text-center text-xs text-slate-400">{t("appName")}</p>

      <Sheet
        open={confirmClear}
        onClose={() => setConfirmClear(false)}
        title={t("clearData")}
        closeLabel={t("cancel")}
        footer={
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setConfirmClear(false)}
              className="h-12 rounded-2xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
            >
              {t("cancel")}
            </button>
            <button type="button" onClick={clearDevice} className="h-12 rounded-2xl bg-red-600 text-white font-semibold hover:bg-red-700">
              {t("clearConfirm")}
            </button>
          </div>
        }
      >
        <p className="text-slate-700 leading-relaxed">{t("clearDataDesc")}</p>
      </Sheet>
    </div>
  );
}

function Group({ title, children }: { title?: string; children: ReactNode }) {
  return (
    <section className="mt-5">
      {title && <h2 className="px-1 mb-2 text-sm font-semibold text-slate-500">{title}</h2>}
      <ul className="rounded-3xl bg-white border border-slate-200/70 shadow-card divide-y divide-slate-100 overflow-hidden">{children}</ul>
    </section>
  );
}

function Row({
  icon: Icon,
  tone,
  label,
  value,
  href,
  onClick,
  danger,
}: {
  icon: LucideIcon;
  tone: string;
  label: string;
  value?: string;
  href?: string;
  onClick?: () => void;
  danger?: boolean;
}) {
  const inner = (
    <>
      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${tone}`}>
        <Icon size={18} aria-hidden />
      </span>
      <span className={`flex-1 min-w-0 text-[15px] ${danger ? "text-red-600 font-medium" : ""} ${href || onClick ? "" : "text-sm text-slate-600 leading-relaxed"}`}>
        {label}
      </span>
      {value && <span className="shrink-0 max-w-[40%] truncate text-sm text-slate-500">{value}</span>}
      {(href || onClick) && <ChevronRight size={18} className="text-slate-300 shrink-0" aria-hidden />}
    </>
  );
  const cls = "w-full flex items-center gap-3 px-4 py-3.5 text-left";
  return (
    <li>
      {href ? (
        href.startsWith("tel:") ? (
          <a href={href} className={`${cls} hover:bg-slate-50`}>
            {inner}
          </a>
        ) : (
          <Link href={href} className={`${cls} hover:bg-slate-50`}>
            {inner}
          </Link>
        )
      ) : onClick ? (
        <button type="button" onClick={onClick} aria-haspopup={danger ? "dialog" : undefined} className={`${cls} hover:bg-slate-50`}>
          {inner}
        </button>
      ) : (
        <div className={cls}>{inner}</div>
      )}
    </li>
  );
}
