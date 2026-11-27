"use client";

import { ChevronDown, Phone, Scale, Siren } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { EMERGENCY_NUMBERS, HELP_CASES } from "@/data/support";
import { ExternalLink, SectionTitle } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { useHashChange } from "@/lib/use-hash";

export default function HelpPage() {
  const { t, tr } = useApp();

  // 검색·서비스 아이콘에서 #wages 처럼 들어오면 그 상황을 펼쳐서 보여준다.
  useHashChange((hash) => {
    const el = document.getElementById(hash);
    if (el instanceof HTMLDetailsElement) {
      el.open = true;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });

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

      <SectionTitle icon={Phone} id="emergency">{t("emergencyNumbers")}</SectionTitle>
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
        {EMERGENCY_NUMBERS.map((n, i) => (
          <a
            key={n.number}
            href={`tel:${n.number}`}
            className={`rounded-2xl border p-4 transition-colors ${
              i < 2 ? "bg-coral-500 border-coral-500 text-white hover:bg-coral-600" : "bg-white border-red-100 shadow-card hover:border-red-300"
            }`}
          >
            <span className={`flex items-center gap-2 text-3xl font-extrabold tabular-nums ${i < 2 ? "" : "text-coral-600"}`}>
              <Phone size={20} aria-hidden />
              {n.number}
            </span>
            <span className="block font-semibold mt-1.5">{tr(n.name)}</span>
            <span className={`block text-xs sm:text-sm mt-0.5 ${i < 2 ? "text-white/85" : "text-slate-600"}`}>{tr(n.desc)}</span>
          </a>
        ))}
      </div>

      <SectionTitle icon={Scale} id="legal">{t("legalHelp")}</SectionTitle>
      <div className="space-y-2.5">
        {HELP_CASES.map((c) => (
          <details key={c.id} id={c.id} className="group rounded-2xl border border-slate-200/70 bg-white shadow-card overflow-hidden">
            <summary className="list-none [&::-webkit-details-marker]:hidden cursor-pointer flex items-center justify-between gap-3 p-4 sm:p-5 font-bold hover:bg-slate-50">
              {tr(c.title)}
              <ChevronDown size={20} className="shrink-0 text-slate-400 transition-transform group-open:rotate-180" aria-hidden />
            </summary>
            <div className="px-4 sm:px-5 pb-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wide mb-2">{t("whatToDo")}</p>
              <ol className="space-y-2.5">
                {c.steps.map((s, i) => (
                  <li key={i} className="flex gap-3 text-[15px]">
                    <span className="w-6 h-6 shrink-0 rounded-full bg-brand-50 text-brand-700 text-xs font-bold flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="leading-relaxed">{tr(s)}</span>
                  </li>
                ))}
              </ol>
              <div className="mt-4 flex flex-wrap gap-2">
                {c.contacts.map((ct, i) => (
                  <ExternalLink
                    key={i}
                    href={ct.tel ? `tel:${ct.tel}` : ct.url!}
                    className="rounded-full bg-brand-50 px-3 h-9 text-sm hover:no-underline hover:bg-brand-100"
                  >
                    {tr(ct.label)}
                  </ExternalLink>
                ))}
              </div>
            </div>
          </details>
        ))}
      </div>
    </div>
  );
}
