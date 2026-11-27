"use client";

import { useEffect } from "react";
import { useApp } from "@/lib/app-context";
import { closePanel, openSearch, useUi } from "@/lib/ui-store";
import { SearchOverlay } from "./SearchOverlay";
import { Sheet } from "./Sheet";
import { LanguageOptions, RegionOptions, UserTypeOptions } from "./SettingsPanel";

/** 어느 화면에서나 열 수 있는 공용 팝업: 언어·지역 시트, 통합 검색, 토스트 */
export function Overlays() {
  const { t } = useApp();
  const { panel, toast } = useUi();

  // PC: Ctrl+K / ⌘K 로 검색 열기
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        openSearch();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <Sheet open={panel === "lang"} onClose={closePanel} title={`🌐 ${t("chooseLanguage")}`} closeLabel={t("close")}>
        {/* 언어를 고르면 바로 닫는다 */}
        <LanguageOptions onPicked={closePanel} />
      </Sheet>
      <Sheet open={panel === "region"} onClose={closePanel} title={t("regionAndSituation")} closeLabel={t("close")}>
        <div className="space-y-6">
          <RegionOptions />
          <UserTypeOptions />
        </div>
      </Sheet>
      <SearchOverlay />
      <div
        role="status"
        aria-live="polite"
        className="pointer-events-none fixed inset-x-0 bottom-[calc(env(safe-area-inset-bottom)+6rem)] lg:bottom-10 z-[2200] flex justify-center px-6"
      >
        {toast && (
          <p key={toast.id} className="animate-sheet rounded-full bg-slate-900/90 text-white text-sm font-medium px-4 py-2.5 shadow-lg">
            {toast.message}
          </p>
        )}
      </div>
    </>
  );
}
