"use client";

import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS } from "@/lib/i18n";
import { REGION_COLORS, STAMP_SPOTS, STAMP_TEXT } from "@/data/stamps";
import { recommend, useCurrentMonth, useStampProgress } from "@/lib/stamp-progress";

/** 홈의 바다 스탬프 투어 카드: 진행률과 다음 추천 장소 */
export function StampTeaser() {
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
        <span className="w-12 h-12 shrink-0 rounded-2xl bg-white flex items-center justify-center shadow-sm ring-1 ring-cyan-100" aria-hidden>
          <Image src="/art/stamp.png" alt="" width={96} height={96} className="w-9 h-9 object-contain" />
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
