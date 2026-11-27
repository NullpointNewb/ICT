"use client";

import { ArrowRight, ChevronRight, Clock, MessageCircle, Phone, Sparkles, Stamp } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/lib/app-context";
import { useChecklistProgress } from "@/lib/checklist-progress";
import { REGION_LABELS, USER_TYPE_LABELS, type DictKey } from "@/lib/i18n";
import { NAV_ITEMS } from "@/components/nav-items";
import { Card } from "@/components/ui";
import { ProgressBar } from "@/components/UserTypePicker";
import { REGION_COLORS, STAMP_SPOTS, STAMP_TEXT } from "@/data/stamps";
import { recommend, useCurrentMonth, useStampProgress } from "@/lib/stamp-progress";

/** 홈의 바다 스탬프 투어 카드: 진행률과 다음 추천 장소 */
function StampTeaser() {
  const { tr } = useApp();
  const { stamps, doneCount, byRegion, last, themes } = useStampProgress();
  const month = useCurrentMonth();
  const next = recommend({ stamps, anchor: last ? { lat: last.lat, lng: last.lng } : null, themes, month, limit: 1 })[0];

  return (
    <Link
      href="/stamp"
      className="group block rounded-3xl bg-gradient-to-br from-cyan-50 via-white to-coral-50 border border-cyan-100 shadow-card p-5 sm:p-6 hover:shadow-md transition-shadow"
    >
      <div className="flex items-start gap-4">
        <span className="w-12 h-12 shrink-0 rounded-2xl bg-cyan-600 text-white flex items-center justify-center -rotate-6 shadow" aria-hidden>
          <Stamp size={24} />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2">
            <h2 className="font-bold text-lg">{tr(STAMP_TEXT.title)}</h2>
            <span className="ml-auto text-sm font-bold text-cyan-700 tabular-nums">
              {doneCount}/{STAMP_SPOTS.length}
            </span>
          </div>
          <p className="text-sm text-slate-600 mt-0.5">{tr(STAMP_TEXT.homeTeaser)}</p>
          <div className="mt-3 flex gap-3 text-xs">
            {byRegion.map((r) => (
              <span key={r.region} className="inline-flex items-center gap-1 font-semibold" style={{ color: REGION_COLORS[r.region] }}>
                {tr(REGION_LABELS[r.region])} <span className="tabular-nums">{r.done}/{r.total}</span>
              </span>
            ))}
          </div>
          {next && (
            <p className="mt-3 flex items-center gap-2 rounded-xl bg-white/80 border border-slate-200 px-3 py-2 text-sm">
              <span className="text-xs font-semibold text-coral-600 shrink-0">{tr(STAMP_TEXT.next)}</span>
              <span aria-hidden>{next.spot.emoji}</span>
              <span className="font-semibold truncate">{tr(next.spot.name)}</span>
              <span className="text-slate-500 truncate hidden sm:inline">· {tr(next.spot.hook)}</span>
              <ChevronRight size={16} className="ml-auto text-slate-400 shrink-0 group-hover:text-cyan-700" aria-hidden />
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}

const HOTLINES: { number: string; key: DictKey }[] = [
  { number: "112", key: "police" },
  { number: "119", key: "fireAmbulance" },
  { number: "1345", key: "foreignerLine" },
];

export default function HomePage() {
  const { t, tr, region, userType } = useApp();
  const { items, done, doneCount, percent } = useChecklistProgress();
  const next = items.filter((i) => !done.has(i.id)).slice(0, 3);

  return (
    <div className="space-y-6 sm:space-y-8">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 text-white p-6 sm:p-10">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10" aria-hidden />
        <div className="absolute right-10 -bottom-24 w-56 h-56 rounded-full bg-white/5" aria-hidden />
        <div className="relative">
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-xs sm:text-sm">
            <Sparkles size={14} aria-hidden />
            {tr(REGION_LABELS[region])} · {tr(USER_TYPE_LABELS[userType])}
          </p>
          <h1 className="text-[26px] sm:text-4xl font-bold mt-3 leading-tight tracking-tight">{t("appName")}</h1>
          <p className="mt-2 text-white/85 sm:text-lg max-w-xl">{t("tagline")}</p>
          <Link
            href="/chat"
            className="mt-6 flex items-center gap-3 rounded-2xl bg-white text-slate-500 pl-4 pr-2 h-14 shadow-lg shadow-brand-900/20 hover:shadow-xl transition-shadow max-w-xl"
          >
            <MessageCircle size={20} className="text-brand-600 shrink-0" aria-hidden />
            <span className="flex-1 truncate">{t("homeAskAI")}</span>
            <span className="w-10 h-10 rounded-xl bg-brand-600 text-white flex items-center justify-center shrink-0">
              <ArrowRight size={18} aria-hidden />
            </span>
          </Link>
        </div>
      </section>

      <div className="grid gap-4 sm:gap-5 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <div className="flex items-center justify-between gap-3 mb-3">
            <h2 className="font-bold text-lg">{t("progress")}</h2>
            <span className="text-sm text-slate-500 tabular-nums">
              {doneCount}/{items.length}
            </span>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <ProgressBar percent={percent} />
            </div>
            <span className="text-2xl font-bold text-brand-700 tabular-nums">{percent}%</span>
          </div>

          <h3 className="mt-6 mb-2 text-sm font-semibold text-slate-500">{t("stepsLeft")}</h3>
          {next.length === 0 ? (
            <p className="text-slate-600 py-2">{t("allDone")}</p>
          ) : (
            <ol className="divide-y divide-slate-100">
              {next.map((item, idx) => (
                <li key={item.id}>
                  <Link href={`/checklist#${item.id}`} className="flex gap-3 items-center py-3 group">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-brand-50 text-brand-700 text-sm font-bold flex items-center justify-center">
                      {idx + 1}
                    </span>
                    <span className="flex-1 min-w-0">
                      <span className="block font-medium group-hover:text-brand-700">{tr(item.title)}</span>
                      {item.deadline && (
                        <span className="flex items-center gap-1 text-xs text-coral-600 mt-0.5">
                          <Clock size={12} aria-hidden />
                          {tr(item.deadline)}
                        </span>
                      )}
                    </span>
                    <ChevronRight size={18} className="text-slate-300 shrink-0" aria-hidden />
                  </Link>
                </li>
              ))}
            </ol>
          )}
          <Link
            href="/checklist"
            className="mt-3 flex items-center justify-center gap-1 h-11 rounded-xl bg-brand-50 text-brand-700 font-semibold text-sm hover:bg-brand-100"
          >
            {t("continueChecklist")}
            <ArrowRight size={16} aria-hidden />
          </Link>
        </Card>

        <Card className="lg:col-span-2 bg-coral-50 border-red-100">
          <h2 className="font-bold text-lg flex items-center gap-2 text-coral-600">
            <Phone size={18} aria-hidden />
            {t("emergencyNumbers")}
          </h2>
          <div className="mt-3 grid grid-cols-3 lg:grid-cols-1 gap-2">
            {HOTLINES.map((h) => (
              <a
                key={h.number}
                href={`tel:${h.number}`}
                className="rounded-xl bg-white border border-red-100 px-3 py-3 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-0.5 hover:border-red-300"
              >
                <span className="text-2xl font-extrabold text-coral-600 tabular-nums">{h.number}</span>
                <span className="text-xs sm:text-sm text-slate-600 leading-tight">{t(h.key)}</span>
              </a>
            ))}
          </div>
          <Link href="/help" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-coral-600 hover:underline">
            {t("legalHelp")}
            <ChevronRight size={16} aria-hidden />
          </Link>
        </Card>
      </div>

      <StampTeaser />

      <section>
        <h2 className="font-bold text-lg mb-3">{t("quickMenu")}</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {NAV_ITEMS.filter((i) => i.href !== "/").map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className="group rounded-2xl bg-white border border-slate-200/70 shadow-card p-4 flex flex-col gap-3 hover:-translate-y-0.5 hover:shadow-md transition-all"
              >
                <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.tone}`}>
                  <Icon size={22} aria-hidden />
                </span>
                <span className="font-semibold text-[15px] leading-snug">{t(item.key)}</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
