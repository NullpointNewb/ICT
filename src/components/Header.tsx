"use client";

import { ChevronDown, Globe, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { LANG_LABELS, REGION_LABELS } from "@/lib/i18n";
import { AccountButton } from "./AccountButton";
import { AdminInboxButton } from "./AdminInboxButton";
import { NAV_ITEMS, isActive } from "./nav-items";
import { Sheet } from "./Sheet";
import { LanguageOptions, RegionOptions, UserTypeOptions } from "./SettingsPanel";

const pillClass =
  "shrink-0 min-w-0 inline-flex items-center gap-1 h-9 rounded-full border border-slate-200 bg-white px-2.5 sm:px-3 text-sm font-medium hover:border-brand-200";

export function Header() {
  const { t, tr, lang, region } = useApp();
  const pathname = usePathname();
  const [panel, setPanel] = useState<"lang" | "region" | null>(null);
  const close = () => setPanel(null);

  return (
    <header className="sticky top-0 z-[1000] bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 sm:h-16 flex items-center gap-1.5 sm:gap-2">
        <Link href="/" className="flex items-center gap-2 min-w-0 mr-auto" aria-label={t("appName")}>
          <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-brand-600 text-white flex items-center justify-center text-lg shrink-0" aria-hidden>
            🌊
          </span>
          <span className="font-bold text-brand-900 truncate hidden md:inline text-lg">{t("appName")}</span>
        </Link>

        <Link
          href="/help"
          aria-label={t("navHelp")}
          className="shrink-0 inline-flex items-center justify-center gap-1.5 h-9 min-w-9 rounded-full bg-coral-50 text-coral-600 px-2.5 text-sm font-semibold hover:bg-red-100"
        >
          <Phone size={15} aria-hidden />
          <span className="hidden lg:inline">112 · 119 · 1345</span>
          <span className="hidden sm:inline lg:hidden">{t("emergencyShort")}</span>
        </Link>

        {/* 언어 선택 */}
        <button
          type="button"
          onClick={() => setPanel("lang")}
          aria-haspopup="dialog"
          aria-label={`${t("chooseLanguage")} (Language)`}
          className={pillClass}
        >
          <Globe size={16} className="text-brand-600 shrink-0" aria-hidden />
          <span lang={lang} className="truncate">
            {LANG_LABELS[lang]}
          </span>
          <ChevronDown size={14} className="text-slate-400 shrink-0" aria-hidden />
        </button>

        {/* 지역·상황 선택 */}
        <button
          type="button"
          onClick={() => setPanel("region")}
          aria-haspopup="dialog"
          aria-label={t("regionAndSituation")}
          className={pillClass}
        >
          <MapPin size={16} className="text-brand-600 shrink-0" aria-hidden />
          <span className="truncate max-w-[4.5rem] sm:max-w-[8rem]">{tr(REGION_LABELS[region])}</span>
          <ChevronDown size={14} className="text-slate-400 shrink-0" aria-hidden />
        </button>

        {/* 관리자 신고 메시지함 (관리자에게만 보임) */}
        <AdminInboxButton />

        {/* 로그인·내 계정 */}
        <AccountButton />
      </div>

      {/* PC 메뉴 */}
      <nav className="hidden lg:block">
        <ul className="max-w-6xl mx-auto px-6 flex gap-1">
          {NAV_ITEMS.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1.5 px-3 py-3 text-[15px] whitespace-nowrap border-b-2 -mb-px transition-colors ${
                    active
                      ? "border-brand-600 text-brand-700 font-semibold"
                      : "border-transparent text-slate-600 hover:text-brand-700"
                  }`}
                >
                  <Icon size={17} aria-hidden />
                  {t(item.key)}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <Sheet open={panel === "lang"} onClose={close} title={`🌐 ${t("chooseLanguage")}`} closeLabel={t("close")}>
        {/* 언어를 고르면 바로 닫는다 */}
        <LanguageOptions onPicked={close} />
      </Sheet>
      <Sheet open={panel === "region"} onClose={close} title={t("regionAndSituation")} closeLabel={t("close")}>
        <div className="space-y-6">
          <RegionOptions />
          <UserTypeOptions />
        </div>
      </Sheet>
    </header>
  );
}
