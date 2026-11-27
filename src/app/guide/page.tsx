"use client";

import { BookOpen, Languages, Lightbulb, Recycle, Sofa, TrainFront, Trash2, Utensils } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS, type PlaceRegion } from "@/lib/i18n";
import { DIALECT, PHRASES, TRANSPORT, TRANSPORT_TIPS, TRASH } from "@/data/life";
import { Card, SectionTitle } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";

const TRASH_ICONS = [Trash2, Utensils, Recycle, Sofa];

export default function GuidePage() {
  const { t, tr, region } = useApp();
  const regions: PlaceRegion[] = region === "all" ? ["busan", "ulsan", "gyeongnam"] : [region];

  return (
    <div>
      <MiniAppHeader
        icon={BookOpen}
        color={SERVICE_BY_ID.guide.color}
        tint="from-teal-100"
        title={t("navGuide")}
        sections={[
          { id: "transport", label: t("transport") },
          { id: "trash", label: t("trash") },
          { id: "korean", label: tr(SERVICE_BY_ID.korean.label) },
        ]}
      />

      <SectionTitle icon={TrainFront} id="transport">{t("transport")}</SectionTitle>
      <div className="grid gap-3 lg:grid-cols-3">
        {regions.map((r) => (
          <Card key={r}>
            <p className="inline-flex rounded-full bg-brand-50 text-brand-700 text-xs font-semibold px-2.5 py-1">{tr(REGION_LABELS[r])}</p>
            <p className="text-[15px] mt-2 leading-relaxed">{tr(TRANSPORT[r])}</p>
          </Card>
        ))}
      </div>
      <ul className="mt-3 space-y-2 text-[15px]">
        {TRANSPORT_TIPS.map((tip, i) => (
          <li key={i} className="flex gap-2.5">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
            <span className="leading-relaxed">{tr(tip)}</span>
          </li>
        ))}
      </ul>

      <SectionTitle icon={Recycle} id="trash">{t("trash")}</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        {TRASH.map((item, i) => {
          const Icon = TRASH_ICONS[i] ?? Trash2;
          return (
            <Card key={i} className="flex gap-3">
              <span className="w-11 h-11 rounded-xl bg-teal-50 text-teal-700 flex items-center justify-center shrink-0">
                <Icon size={22} aria-hidden />
              </span>
              <div>
                <p className="font-bold">{tr(item.name)}</p>
                <p className="text-sm mt-1 text-slate-600 leading-relaxed">{tr(item.desc)}</p>
              </div>
            </Card>
          );
        })}
      </div>

      <SectionTitle icon={Languages} id="korean">{t("korean")}</SectionTitle>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <h3 className="font-semibold text-slate-500 text-sm mb-1">{t("phrases")}</h3>
          <ul className="divide-y divide-slate-100">
            {PHRASES.map((p) => (
              <li key={p.ko} className="py-3">
                <p className="font-bold text-lg" lang="ko">
                  {p.ko}
                </p>
                <p className="text-xs text-slate-400 italic">{p.romanized}</p>
                <p className="text-sm text-slate-700 mt-0.5">{tr(p.meaning)}</p>
              </li>
            ))}
          </ul>
        </Card>
        <Card>
          <h3 className="font-semibold text-slate-500 text-sm mb-1">{t("dialect")} 🌊</h3>
          <ul className="divide-y divide-slate-100">
            {DIALECT.map((d) => (
              <li key={d.word} className="py-3">
                <p className="font-bold text-lg" lang="ko">
                  {d.word}
                  <span className="ml-2 text-sm font-normal text-slate-400">= {d.standard}</span>
                </p>
                <p className="text-sm text-slate-700 mt-0.5">{tr(d.meaning)}</p>
              </li>
            ))}
          </ul>
        </Card>
      </div>
    </div>
  );
}
