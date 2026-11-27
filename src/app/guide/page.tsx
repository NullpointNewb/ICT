"use client";

import { useState } from "react";
import {
  Ambulance,
  BookOpen,
  Hospital,
  Languages,
  Lightbulb,
  MapPin,
  Phone,
  Pill,
  Recycle,
  Sofa,
  Stethoscope,
  TrainFront,
  Trash2,
  Utensils,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import { DIALECT, MEDICAL, PHRASES, TRANSPORT_TIPS, TRASH, type MedicalCard } from "@/data/life";
import { Card, SectionTitle } from "@/components/ui";
import { BulletList, CardGrid, IconBadge, InfoCard, LinkButton, type Tone } from "@/components/info";
import { Sheet } from "@/components/Sheet";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { TransportGuide } from "@/components/TransportGuide";
import { SERVICE_BY_ID } from "@/lib/services";

const TRASH_ICONS = [Trash2, Utensils, Recycle, Sofa];
const MEDICAL_ICONS: Record<MedicalCard["id"], { icon: LucideIcon; tone: Tone }> = {
  er: { icon: Ambulance, tone: "red" },
  hospital: { icon: Hospital, tone: "sky" },
  pharmacy: { icon: Pill, tone: "emerald" },
};

type Detail = { title: string; icon: LucideIcon; tone: Tone; lines: string[]; actions?: MedicalCard["actions"] };

export default function GuidePage() {
  const { t, tr } = useApp();
  const [detail, setDetail] = useState<Detail | null>(null);

  return (
    <div>
      <MiniAppHeader
        icon={BookOpen}
        color={SERVICE_BY_ID.guide.color}
        tint="from-teal-100"
        title={t("navGuide")}
        sections={[
          { id: "transport", label: t("transport") },
          { id: "medical", label: t("medical") },
          { id: "trash", label: t("trash") },
          { id: "korean", label: tr(SERVICE_BY_ID.korean.label) },
        ]}
      />

      <SectionTitle icon={TrainFront} id="transport">{t("transport")}</SectionTitle>
      <TransportGuide />
      <h3 className="mt-6 mb-2 font-semibold text-slate-500 text-sm">{t("transportTips")}</h3>
      <ul className="grid gap-2 sm:grid-cols-3">
        {TRANSPORT_TIPS.map((tip, i) => (
          <li key={i} className="flex gap-2.5 rounded-2xl bg-amber-50/70 border border-amber-200/70 p-3 text-sm">
            <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-500" aria-hidden />
            <span className="leading-relaxed ko-keep">{tr(tip)}</span>
          </li>
        ))}
      </ul>

      <SectionTitle icon={Stethoscope} id="medical">{t("medical")}</SectionTitle>
      <CardGrid>
        {MEDICAL.map((m) => {
          const { icon, tone } = MEDICAL_ICONS[m.id];
          return (
            <InfoCard
              key={m.id}
              visual={<IconBadge icon={icon} tone={tone} size="lg" />}
              title={tr(m.name)}
              summary={tr(m.short)}
              onOpen={() => setDetail({ title: tr(m.name), icon, tone, lines: m.details.map(tr), actions: m.actions })}
              openLabel={t("details")}
              // 응급 전화·지도 링크는 카드 앞면에 바로 보여준다.
              actions={
                m.actions.length > 0 && (
                  <>
                    {m.actions.map((a) => (
                      <LinkButton key={a.href} href={a.href} icon={a.href.startsWith("tel:") ? Phone : MapPin}>
                        {tr(a.label)}
                      </LinkButton>
                    ))}
                  </>
                )
              }
            />
          );
        })}
      </CardGrid>

      <SectionTitle icon={Recycle} id="trash">{t("trash")}</SectionTitle>
      <CardGrid cols={4}>
        {TRASH.map((item, i) => {
          const Icon = TRASH_ICONS[i] ?? Trash2;
          return (
            <InfoCard
              key={i}
              visual={<IconBadge icon={Icon} tone="teal" />}
              title={tr(item.name)}
              summary={tr(item.short)}
              onOpen={() => setDetail({ title: tr(item.name), icon: Icon, tone: "teal", lines: [tr(item.desc)] })}
              openLabel={t("details")}
            />
          );
        })}
      </CardGrid>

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

      <Sheet
        open={!!detail}
        onClose={() => setDetail(null)}
        title={detail?.title ?? ""}
        titleIcon={detail && <IconBadge icon={detail.icon} tone={detail.tone} size="sm" />}
        closeLabel={t("close")}
      >
        {detail && (
          <div className="text-[15px] leading-relaxed text-slate-700 ko-keep">
            {detail.lines.length > 1 ? <BulletList items={detail.lines} /> : <p>{detail.lines[0]}</p>}
            {detail.actions && detail.actions.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2">
                {detail.actions.map((a) => (
                  <LinkButton key={a.href} href={a.href} icon={a.href.startsWith("tel:") ? Phone : MapPin}>
                    {tr(a.label)}
                  </LinkButton>
                ))}
              </div>
            )}
          </div>
        )}
      </Sheet>
    </div>
  );
}
