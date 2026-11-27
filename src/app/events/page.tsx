"use client";

import { BookOpen, CalendarDays, CalendarHeart, PartyPopper, Users } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS } from "@/lib/i18n";
import { FESTIVALS, PROGRAMS } from "@/data/support";
import { Card, ExternalLink, SectionTitle } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";

export default function EventsPage() {
  const { t, tr, region } = useApp();
  const festivals = FESTIVALS.filter((f) => region === "all" || f.region === region);

  return (
    <div>
      <MiniAppHeader
        icon={CalendarHeart}
        color="from-orange-400 to-pink-500"
        tint="from-orange-100"
        title={t("navEvents")}
        desc={t("eventsNote")}
        sections={[
          { id: "programs", label: t("programs") },
          { id: "festivals", label: t("festivals") },
        ]}
      />

      <SectionTitle icon={BookOpen} id="programs">{t("programs")}</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2">
        {PROGRAMS.map((p, i) => (
          <Card key={i} className="flex flex-col">
            <p className="font-bold leading-snug">{tr(p.name)}</p>
            <p className="mt-2 inline-flex self-start items-center gap-1 rounded-full bg-brand-50 text-brand-700 text-xs font-medium px-2.5 py-1">
              <Users size={12} aria-hidden />
              {tr(p.who)}
            </p>
            <p className="text-sm text-slate-600 mt-2 leading-relaxed flex-1">{tr(p.desc)}</p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm">
              {p.url && <ExternalLink href={p.url}>{new URL(p.url).hostname.replace(/^www\./, "")}</ExternalLink>}
              {p.tel && <ExternalLink href={`tel:${p.tel}`}>{p.tel}</ExternalLink>}
            </div>
          </Card>
        ))}
      </div>

      <SectionTitle icon={PartyPopper} id="festivals">{t("festivals")}</SectionTitle>
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {festivals.map((f, i) => (
          <Card key={i}>
            <p className="text-xs font-semibold text-brand-700">{tr(REGION_LABELS[f.region])}</p>
            <p className="font-bold mt-1 leading-snug">{tr(f.name)}</p>
            <p className="mt-2 inline-flex items-center gap-1 text-sm text-coral-600">
              <CalendarDays size={14} aria-hidden />
              {tr(f.when)}
            </p>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{tr(f.desc)}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
