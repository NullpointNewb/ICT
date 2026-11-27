"use client";

import { useApp } from "@/lib/app-context";
import { usePersistentState } from "@/lib/store";
import { useHydrated } from "@/lib/use-hydrated";
import { Sheet } from "./Sheet";
import { LanguageOptions, RegionOptions, UserTypeOptions } from "./SettingsPanel";

/** 처음 방문했을 때 언어·지역·상황을 고르게 한다. 닫으면 기본값으로 시작한다. */
export function Onboarding() {
  const { t } = useApp();
  const hydrated = useHydrated();
  const [done, setDone] = usePersistentState<boolean>("settle.onboarded", false);
  const finish = () => setDone(true);

  return (
    <Sheet
      open={hydrated && !done}
      onClose={finish}
      title={`👋 ${t("welcomeTitle")} · Welcome`}
      closeLabel={t("close")}
      footer={
        <button
          type="button"
          onClick={finish}
          className="w-full h-12 rounded-2xl bg-brand-600 text-white font-semibold text-base hover:bg-brand-700"
        >
          {t("start")}
        </button>
      }
    >
      <p className="text-slate-600 mb-5">{t("welcomeDesc")}</p>
      <div className="space-y-6">
        <LanguageOptions />
        <RegionOptions />
        <UserTypeOptions />
      </div>
    </Sheet>
  );
}
