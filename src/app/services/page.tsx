"use client";

import { Check, Pencil, Search } from "lucide-react";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { useFavorites } from "@/lib/favorites";
import { MAX_FAVORITES, SERVICES, SERVICE_CATEGORIES } from "@/lib/services";
import { openSearch, showToast } from "@/lib/ui-store";
import { useHashChange } from "@/lib/use-hash";
import { EditableTile, ServiceTile } from "@/components/ServiceTile";

/** 전체 서비스 (알리페이의 '全部应用'): 카테고리별 미니앱 + 내 서비스 편집 */
export default function ServicesPage() {
  const { t, tr } = useApp();
  const fav = useFavorites();
  const [editing, setEditing] = useState(false);

  // 홈의 '편집'에서 들어오면 바로 편집 모드
  useHashChange((hash) => {
    if (hash === "edit") setEditing(true);
  });

  function toggle(id: string) {
    if (fav.has(id)) fav.remove(id);
    else if (!fav.add(id)) showToast(t("favFull"));
  }

  return (
    <div>
      <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight mb-4">{t("allServices")}</h1>

      <button
        type="button"
        onClick={() => openSearch()}
        className="w-full h-11 rounded-2xl bg-white border border-slate-200 text-slate-400 px-4 inline-flex items-center gap-2 text-[15px] shadow-card mb-5 hover:border-brand-200"
      >
        <Search size={18} className="text-brand-600" aria-hidden />
        {t("searchPlaceholder")}
      </button>

      <section className="bg-white rounded-3xl border border-slate-200/70 shadow-card px-2 sm:px-4 pt-3.5 pb-2 mb-6">
        <div className="flex items-center justify-between gap-3 px-2 mb-1">
          <h2 className="font-bold text-[17px]">
            {t("myServices")}{" "}
            <span className="text-sm font-medium text-slate-400 tabular-nums">
              {fav.services.length}/{MAX_FAVORITES}
            </span>
          </h2>
          <button
            type="button"
            onClick={() => setEditing((e) => !e)}
            aria-pressed={editing}
            className={`inline-flex items-center gap-1 h-8 rounded-full px-3 text-sm font-semibold transition-colors ${
              editing ? "bg-brand-600 text-white hover:bg-brand-700" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }`}
          >
            {editing ? <Check size={15} aria-hidden /> : <Pencil size={14} aria-hidden />}
            {editing ? t("done") : t("edit")}
          </button>
        </div>
        {editing && <p className="px-2 text-xs text-slate-500 mb-1">{t("editHint")}</p>}
        <ul className="grid grid-cols-5 sm:grid-cols-9 gap-y-1 min-h-[5.5rem]">
          {fav.services.map((s) => (
            <li key={s.id}>{editing ? <EditableTile service={s} mode="remove" onClick={() => toggle(s.id)} /> : <ServiceTile service={s} />}</li>
          ))}
        </ul>
      </section>

      <nav className="no-scrollbar sticky top-14 lg:top-[7.25rem] z-20 -mx-4 px-4 sm:mx-0 sm:px-0 py-2 mb-2 bg-canvas/95 backdrop-blur flex gap-2 overflow-x-auto">
        {SERVICE_CATEGORIES.map((c) => (
          <a
            key={c.id}
            href={`#cat-${c.id}`}
            className="shrink-0 h-9 inline-flex items-center rounded-full bg-white border border-slate-200 px-3.5 text-sm text-slate-700 hover:border-brand-200"
          >
            {tr(c.label)}
          </a>
        ))}
      </nav>

      <div className="space-y-4">
        {SERVICE_CATEGORIES.map((c) => (
          <section
            key={c.id}
            id={`cat-${c.id}`}
            className="bg-white rounded-3xl border border-slate-200/70 shadow-card px-2 sm:px-4 pt-3.5 pb-2 scroll-mt-32 lg:scroll-mt-48"
          >
            <h2 className="font-bold text-[15px] px-2 mb-1">{tr(c.label)}</h2>
            <ul className="grid grid-cols-4 sm:grid-cols-6 lg:grid-cols-9 gap-y-1">
              {SERVICES.filter((s) => s.category === c.id).map((s) => (
                <li key={s.id}>
                  {editing ? (
                    <EditableTile service={s} mode={fav.has(s.id) ? "remove" : "add"} onClick={() => toggle(s.id)} />
                  ) : (
                    <ServiceTile service={s} />
                  )}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
