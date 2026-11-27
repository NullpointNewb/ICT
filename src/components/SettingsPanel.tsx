"use client";

import { Check } from "lucide-react";
import { useApp } from "@/lib/app-context";
import { LANGS, LANG_LABELS, REGIONS, REGION_LABELS, USER_TYPES, USER_TYPE_LABELS } from "@/lib/i18n";

function Option({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`relative flex items-center justify-center min-h-12 rounded-2xl border px-3 py-2.5 text-[15px] text-center transition-colors ${
        active ? "border-brand-500 bg-brand-50 text-brand-700 font-semibold" : "border-slate-200 bg-white hover:border-brand-200"
      }`}
    >
      {active && <Check size={16} className="absolute top-2 right-2 text-brand-600" aria-hidden />}
      {children}
    </button>
  );
}

/** 언어 선택. 어떤 언어로 보고 있든 알아볼 수 있게 제목을 4개 언어로 함께 적는다. */
export function LanguageOptions({ onPicked }: { onPicked?: () => void }) {
  const { lang, setLang } = useApp();
  return (
    <section>
      <h3 className="text-sm font-semibold text-slate-500 mb-2">🌐 언어 · Language · 语言 · Ngôn ngữ</h3>
      <div className="grid grid-cols-2 gap-2">
        {LANGS.map((l) => (
          <Option
            key={l}
            active={lang === l}
            onClick={() => {
              setLang(l);
              onPicked?.();
            }}
          >
            <span lang={l}>{LANG_LABELS[l]}</span>
          </Option>
        ))}
      </div>
    </section>
  );
}

export function RegionOptions() {
  const { t, tr, region, setRegion } = useApp();
  return (
    <section>
      <h3 className="text-sm font-semibold text-slate-500 mb-2">📍 {t("region")}</h3>
      <div className="grid grid-cols-2 gap-2">
        {REGIONS.map((r) => (
          <Option key={r} active={region === r} onClick={() => setRegion(r)}>
            {tr(REGION_LABELS[r])}
          </Option>
        ))}
      </div>
    </section>
  );
}

export function UserTypeOptions() {
  const { t, tr, userType, setUserType } = useApp();
  return (
    <section>
      <h3 className="text-sm font-semibold text-slate-500 mb-2">{t("chooseType")}</h3>
      <div className="grid grid-cols-2 gap-2">
        {USER_TYPES.map((u) => (
          <Option key={u} active={userType === u} onClick={() => setUserType(u)}>
            {tr(USER_TYPE_LABELS[u])}
          </Option>
        ))}
      </div>
    </section>
  );
}
