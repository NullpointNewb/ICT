"use client";

import { Briefcase, Home, Lightbulb, TriangleAlert } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { HOUSING_CHECKS, HOUSING_LINKS, HOUSING_TYPES, JOB_LINKS, JOB_TIPS, type LinkCard } from "@/data/life";
import { Card, ExternalLink, SectionTitle } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";

function LinkGrid({ links }: { links: LinkCard[] }) {
  const { tr, t, userType } = useApp();
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      {links.map((l) => {
        const isTel = l.url.startsWith("tel:");
        const forMe = l.for?.includes(userType);
        return (
          <Card key={l.url} className={forMe ? "border-brand-200" : ""}>
            <div className="flex items-start justify-between gap-2">
              <p className="font-bold leading-snug">{tr(l.name)}</p>
              {forMe && (
                <span className="shrink-0 rounded-full bg-brand-50 text-brand-700 text-[11px] font-semibold px-2 py-0.5">✓ {t("forMe")}</span>
              )}
            </div>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{tr(l.desc)}</p>
            <div className="mt-3 text-sm">
              <ExternalLink href={l.url}>
                {isTel ? t("call") : `${t("officialLink")} · ${new URL(l.url).hostname.replace(/^www\./, "")}`}
              </ExternalLink>
            </div>
          </Card>
        );
      })}
    </div>
  );
}

export default function JobsHousingPage() {
  const { t, tr, userType } = useApp();
  // 내 상황에 맞는 링크를 먼저 보여준다.
  const jobLinks = [...JOB_LINKS].sort((a, b) => Number(!!b.for?.includes(userType)) - Number(!!a.for?.includes(userType)));

  return (
    <div>
      <MiniAppHeader
        icon={Briefcase}
        color={SERVICE_BY_ID.jobs.color}
        tint="from-amber-100"
        title={t("navJobs")}
        sections={[
          { id: "jobs", label: t("jobsTitle") },
          { id: "housing", label: t("housingTitle") },
          { id: "lease-check", label: t("housingCheckTitle") },
        ]}
      />

      <SectionTitle icon={Briefcase} id="jobs">{t("jobsTitle")}</SectionTitle>
      <LinkGrid links={jobLinks} />
      <Card className="mt-3 bg-amber-50/70 border-amber-200/70">
        <ul className="space-y-2.5 text-[15px]">
          {JOB_TIPS.map((tip, i) => (
            <li key={i} className="flex gap-2.5">
              <Lightbulb size={18} className="mt-0.5 shrink-0 text-amber-600" aria-hidden />
              <span className="leading-relaxed">{tr(tip)}</span>
            </li>
          ))}
        </ul>
      </Card>

      <SectionTitle icon={Home} id="housing">{t("housingTitle")}</SectionTitle>
      <h3 className="font-semibold text-slate-500 text-sm mb-2">{t("housingTypes")}</h3>
      <div className="grid gap-3 sm:grid-cols-3">
        {HOUSING_TYPES.map((h, i) => (
          <Card key={i}>
            <p className="font-bold">{tr(h.name)}</p>
            <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">{tr(h.desc)}</p>
          </Card>
        ))}
      </div>

      <Card id="lease-check" className="mt-4 border-red-200 bg-red-50/60">
        <h3 className="font-bold text-red-700 mb-3 flex items-center gap-2">
          <TriangleAlert size={18} aria-hidden />
          {t("housingCheckTitle")}
        </h3>
        <ol className="space-y-2.5 text-[15px]">
          {HOUSING_CHECKS.map((c, i) => (
            <li key={i} className="flex gap-3">
              <span className="w-6 h-6 shrink-0 rounded-full bg-white border border-red-200 text-red-600 text-xs font-bold flex items-center justify-center">
                {i + 1}
              </span>
              <span className="leading-relaxed">{tr(c)}</span>
            </li>
          ))}
        </ol>
      </Card>

      <div className="mt-4">
        <LinkGrid links={HOUSING_LINKS} />
      </div>
    </div>
  );
}
