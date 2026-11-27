"use client";

import { useState } from "react";
import {
  Ambulance,
  Globe,
  HandCoins,
  HardHat,
  HeartPulse,
  House,
  IdCard,
  Phone,
  Scale,
  ShieldAlert,
  Siren,
  Stethoscope,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import { EMERGENCY_NUMBERS, HELP_CASES, type HelpCase } from "@/data/support";
import { SectionTitle } from "@/components/ui";
import { BulletList, CardGrid, IconBadge, InfoCard, LinkButton } from "@/components/info";
import { Sheet } from "@/components/Sheet";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { useHashChange } from "@/lib/use-hash";

/** 긴급 번호별 아이콘 (숫자·이름과 함께 보여서 색에만 의존하지 않게) */
const NUMBER_ICONS: Record<string, LucideIcon> = {
  "112": Siren,
  "119": Ambulance,
  "1345": IdCard,
  "1330": Globe,
  "1339": Stethoscope,
  "1366": HeartPulse,
};

const CASE_ICONS: Record<string, LucideIcon> = {
  wages: HandCoins,
  injury: HardHat,
  abuse: ShieldAlert,
  "housing-fraud": House,
  visa: IdCard,
};

function ContactButtons({ c }: { c: HelpCase }) {
  const { tr } = useApp();
  return (
    <>
      {c.contacts.map((ct, i) => (
        <LinkButton key={i} href={ct.tel ? `tel:${ct.tel}` : ct.url!} icon={ct.tel ? Phone : Globe}>
          {tr(ct.label)}
        </LinkButton>
      ))}
    </>
  );
}

export default function HelpPage() {
  const { t, tr } = useApp();
  const [openCase, setOpenCase] = useState<HelpCase | null>(null);

  // 검색·서비스 아이콘에서 #wages 처럼 들어오면 그 상황의 상세 팝업을 연다.
  useHashChange((hash) => {
    const found = HELP_CASES.find((c) => c.id === hash);
    if (found) {
      document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
      setOpenCase(found);
    }
  });

  const OpenIcon = openCase ? (CASE_ICONS[openCase.id] ?? Scale) : Scale;

  return (
    <div>
      <MiniAppHeader
        icon={Siren}
        color={SERVICE_BY_ID.help.color}
        tint="from-red-100"
        title={t("navHelp")}
        sections={[
          { id: "emergency", label: t("emergencyNumbers") },
          { id: "legal", label: t("legalHelp") },
        ]}
      />
      <p className="mt-2 mb-6 rounded-2xl bg-brand-50 text-brand-900 px-4 py-3 text-[15px] leading-relaxed">{t("helpNote")}</p>

      {/* 긴급 전화는 팝업에 숨기지 않고 바로 누를 수 있게 둔다. */}
      <SectionTitle icon={Phone} id="emergency">{t("emergencyNumbers")}</SectionTitle>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {EMERGENCY_NUMBERS.map((n, i) => {
          const Icon = NUMBER_ICONS[n.number] ?? Phone;
          return (
            <a
              key={n.number}
              href={`tel:${n.number}`}
              className={`rounded-2xl border p-4 transition-colors ${
                i < 2 ? "bg-coral-500 border-coral-500 text-white hover:bg-coral-600" : "bg-white border-red-100 shadow-card hover:border-red-300"
              }`}
            >
              <span className={`flex items-center gap-2 text-3xl font-extrabold tabular-nums ${i < 2 ? "" : "text-coral-600"}`}>
                <Icon size={24} aria-hidden />
                {n.number}
              </span>
              <span className="block font-semibold mt-1.5 ko-keep">{tr(n.name)}</span>
              <span className={`block text-xs sm:text-sm mt-0.5 ko-keep ${i < 2 ? "text-white/85" : "text-slate-600"}`}>{tr(n.desc)}</span>
            </a>
          );
        })}
      </div>

      <SectionTitle icon={Scale} id="legal">{t("legalHelp")}</SectionTitle>
      <p className="-mt-1 mb-3 text-sm text-slate-500">{t("tapForDetails")}</p>
      <CardGrid cols={2}>
        {HELP_CASES.map((c) => (
          <InfoCard
            key={c.id}
            id={c.id}
            visual={<IconBadge icon={CASE_ICONS[c.id] ?? Scale} tone="rose" />}
            title={tr(c.title)}
            onOpen={() => setOpenCase(c)}
            openLabel={t("whatToDo")}
            // 연락처(전화번호)는 카드 앞면에 바로 보여준다.
            actions={<ContactButtons c={c} />}
          />
        ))}
      </CardGrid>

      <Sheet
        open={!!openCase}
        onClose={() => setOpenCase(null)}
        title={openCase ? tr(openCase.title) : ""}
        titleIcon={<IconBadge icon={OpenIcon} tone="rose" size="sm" />}
        closeLabel={t("close")}
      >
        {openCase && (
          <>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{t("whatToDo")}</p>
            <div className="text-[15px] leading-relaxed ko-keep">
              <BulletList numbered items={openCase.steps.map(tr)} />
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              <ContactButtons c={openCase} />
            </div>
          </>
        )}
      </Sheet>
    </div>
  );
}
