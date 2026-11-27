"use client";

import { Briefcase, ChevronDown, ListChecks, Map, Siren, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS, USER_TYPE_LABELS } from "@/lib/i18n";
import { SERVICE_BY_ID } from "@/lib/services";
import { openPanel } from "@/lib/ui-store";

/**
 * 홈 상단 브랜드 영역 + 큰 바로가기 4개 (알리페이 홈의 '스캔·결제·교통·카드'처럼 가장 자주 쓰는 기능).
 * 모바일에서는 상단바와 이어지는 전체 폭 영역, PC에서는 둥근 배너.
 */
export function HomeHero() {
  const { t, tr, region, userType } = useApp();
  // 이름은 '내 서비스'·전체 서비스와 같게 쓴다.
  const actions: { href: string; label: string; icon: LucideIcon; sos?: boolean }[] = [
    { href: "/checklist", label: tr(SERVICE_BY_ID.checklist.label), icon: ListChecks },
    { href: "/map", label: tr(SERVICE_BY_ID.map.label), icon: Map },
    { href: "/jobs-housing", label: t("navJobs"), icon: Briefcase },
    { href: "/help", label: tr(SERVICE_BY_ID.help.label), icon: Siren, sos: true },
  ];

  return (
    <section className="relative overflow-hidden -mx-4 sm:-mx-6 lg:mx-0 bg-gradient-to-b lg:bg-gradient-to-br from-brand-700 via-brand-600 to-brand-500 lg:rounded-3xl text-white px-4 sm:px-6 pt-2 pb-12 lg:p-10">
      <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full bg-white/10" aria-hidden />
      <div className="absolute right-24 -bottom-28 w-56 h-56 rounded-full bg-white/5" aria-hidden />

      <div className="relative lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div className="flex items-center justify-between gap-3 lg:block lg:max-w-xl">
          <button
            type="button"
            onClick={() => openPanel("region")}
            aria-haspopup="dialog"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/20 px-3 py-1 text-sm"
          >
            {tr(REGION_LABELS[region])} · {tr(USER_TYPE_LABELS[userType])}
            <ChevronDown size={14} aria-hidden />
          </button>
          <div className="min-w-0">
            <h1 className="text-[19px] lg:text-4xl font-bold leading-tight tracking-tight lg:mt-3 line-clamp-2 lg:line-clamp-none">
              {t("appName")}
            </h1>
            <p className="hidden lg:block mt-2 text-white/85 text-lg">{t("tagline")}</p>
          </div>
          <button
            type="button"
            onClick={() => openPanel("region")}
            aria-haspopup="dialog"
            aria-label={`${t("situation")}: ${tr(USER_TYPE_LABELS[userType])}`}
            className="lg:hidden shrink-0 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 h-7 text-xs font-medium max-w-[45%]"
          >
            <span className="truncate">{tr(USER_TYPE_LABELS[userType])}</span>
            <ChevronDown size={13} className="shrink-0" aria-hidden />
          </button>
        </div>

        <ul className="mt-4 lg:mt-0 grid grid-cols-4 gap-1 sm:gap-2 lg:w-[460px] lg:shrink-0">
          {actions.map((a) => {
            const Icon = a.icon;
            return (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className="h-full flex flex-col items-center gap-2 rounded-2xl px-1 py-2 lg:py-4 lg:bg-white/10 hover:bg-white/15 transition-colors active:scale-95"
                >
                  <span
                    className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center ${
                      a.sos ? "bg-coral-500 shadow-lg shadow-coral-600/30" : "bg-white/15"
                    }`}
                  >
                    <Icon size={26} strokeWidth={2} aria-hidden />
                  </span>
                  <span className="text-[13px] lg:text-sm font-medium leading-tight text-center line-clamp-2 ko-keep">{a.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
