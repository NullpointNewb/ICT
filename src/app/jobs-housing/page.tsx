"use client";

import { useState } from "react";
import {
  BadgeCheck,
  BedDouble,
  Briefcase,
  Building2,
  ChevronRight,
  Coins,
  FileText,
  Handshake,
  Home,
  House,
  KeyRound,
  Landmark,
  Receipt,
  ShieldCheck,
  Stamp,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import {
  HOUSING_CHECK_CARDS,
  HOUSING_LINKS,
  HOUSING_TYPES,
  JOB_LINKS,
  JOB_TIP_CARDS,
  type LinkCard,
  type TipCard,
} from "@/data/life";
import { Card, ExternalLink, SectionTitle } from "@/components/ui";
import { CardGrid, IconBadge, InfoCard, type Tone } from "@/components/info";
import { Sheet } from "@/components/Sheet";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";

/** 데이터 순서와 같은 순서의 아이콘 */
const JOB_TIP_ICONS: LucideIcon[] = [BadgeCheck, Coins, ShieldCheck, Building2];
const HOUSING_TYPE_ICONS: { icon: LucideIcon; tone: Tone }[] = [
  { icon: House, tone: "sky" },
  { icon: KeyRound, tone: "violet" },
  { icon: BedDouble, tone: "teal" },
];
const CHECK_ICONS: LucideIcon[] = [FileText, Landmark, Handshake, Receipt, Stamp];

function LinkGrid({ links }: { links: LinkCard[] }) {
  const { tr, t, userType } = useApp();
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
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

type Detail = { title: string; body: string; icon: LucideIcon; tone: Tone };

export default function JobsHousingPage() {
  const { t, tr, userType } = useApp();
  const [detail, setDetail] = useState<Detail | null>(null);
  // 내 상황에 맞는 링크를 먼저 보여준다.
  const jobLinks = [...JOB_LINKS].sort((a, b) => Number(!!b.for?.includes(userType)) - Number(!!a.for?.includes(userType)));
  const openTip = (c: TipCard, icon: LucideIcon, tone: Tone) => setDetail({ title: tr(c.title), body: tr(c.desc), icon, tone });

  return (
    <div>
      <MiniAppHeader
        icon={Briefcase}
        color={SERVICE_BY_ID.jobs.color}
        tint="from-amber-100"
        title={t("navJobs")}
      />

      {/* PC에서는 화면을 반으로 나눠 왼쪽 주거, 오른쪽 일자리. 가운데 경계선으로 구분한다 */}
      <div className="grid gap-y-8 lg:grid-cols-2">
      <section className="min-w-0 lg:pr-8">
      <SectionTitle icon={Home} id="housing">{t("housingTitle")}</SectionTitle>
      <h3 className="font-semibold text-slate-500 text-sm mb-2">{t("housingTypes")}</h3>
      {/* 월세·전세·기숙사는 한 줄짜리 가로 카드로 쌓는다 */}
      <ul className="space-y-2">
        {HOUSING_TYPES.map((h, i) => {
          const { icon, tone } = HOUSING_TYPE_ICONS[i] ?? { icon: House, tone: "sky" as Tone };
          return (
            <li key={i}>
              <button
                type="button"
                onClick={() => setDetail({ title: tr(h.name), body: tr(h.desc), icon, tone })}
                aria-haspopup="dialog"
                className="group w-full flex items-center gap-3 rounded-2xl bg-white border border-slate-200/70 shadow-card px-3 py-2.5 text-left transition-colors hover:border-brand-200 hover:bg-brand-50/30"
              >
                <IconBadge icon={icon} tone={tone} size="sm" />
                <span className="flex-1 min-w-0">
                  <span className="block font-bold text-[15px] leading-snug ko-keep">{tr(h.name)}</span>
                  <span className="block text-sm text-slate-500 leading-snug truncate">{tr(h.short)}</span>
                </span>
                <span className="sr-only"> — {t("details")}</span>
                <ChevronRight size={18} className="shrink-0 text-slate-300 group-hover:text-brand-500" aria-hidden />
              </button>
            </li>
          );
        })}
      </ul>

      {/* 전세사기 예방: 안전 정보라서 핵심 문장은 항상 보이게 두고, 설명만 팝업으로 */}
      <div id="lease-check" className="mt-4 rounded-2xl border border-red-200 bg-red-50/60 p-3">
        <h3 className="text-sm font-bold text-red-700 mb-2 flex items-center gap-1.5">
          <TriangleAlert size={15} aria-hidden />
          {t("housingCheckTitle")}
        </h3>
        <ol className="grid gap-1.5 sm:grid-cols-2 lg:grid-cols-1">
          {HOUSING_CHECK_CARDS.map((c, i) => {
            const Icon = CHECK_ICONS[i] ?? FileText;
            return (
              <li key={i}>
                <button
                  type="button"
                  onClick={() => openTip(c, Icon, "red")}
                  className="w-full h-full flex items-center gap-2 rounded-lg bg-white border border-red-100 px-2.5 py-2 text-left hover:border-red-300"
                >
                  <span className="w-5 h-5 shrink-0 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center">
                    {i + 1}
                  </span>
                  <Icon size={15} className="shrink-0 text-red-600" aria-hidden />
                  <span className="flex-1 min-w-0 font-semibold text-sm leading-snug ko-keep">{tr(c.title)}</span>
                  <span className="sr-only"> — {t("details")}</span>
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      <div className="mt-4">
        <LinkGrid links={HOUSING_LINKS} />
      </div>
      </section>

      <section className="min-w-0 border-t-2 border-slate-300 pt-8 lg:border-t-0 lg:pt-0 lg:border-l-2 lg:pl-8">
      <SectionTitle icon={Briefcase} id="jobs">{t("jobsTitle")}</SectionTitle>
      <LinkGrid links={jobLinks} />

      <h3 className="mt-6 mb-2 font-semibold text-slate-500 text-sm">{t("jobTips")}</h3>
      <CardGrid cols={2}>
        {JOB_TIP_CARDS.map((c, i) => {
          const Icon = JOB_TIP_ICONS[i] ?? Briefcase;
          return (
            <InfoCard
              key={i}
              visual={<IconBadge icon={Icon} tone="amber" />}
              title={tr(c.title)}
              onOpen={() => openTip(c, Icon, "amber")}
              openLabel={t("details")}
            />
          );
        })}
      </CardGrid>
      </section>
      </div>

      <Sheet
        open={!!detail}
        onClose={() => setDetail(null)}
        title={detail?.title ?? ""}
        titleIcon={detail && <IconBadge icon={detail.icon} tone={detail.tone} size="sm" />}
        closeLabel={t("close")}
      >
        <p className="text-[15px] leading-relaxed text-slate-700 ko-keep">{detail?.body}</p>
      </Sheet>
    </div>
  );
}
