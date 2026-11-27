"use client";

import { Building2, LoaderCircle, MapPin, Search, X } from "lucide-react";
import { useState, type FormEvent } from "react";
import { PLACES, PLACE_CATEGORIES, type Place } from "@/data/places";
import { useApp } from "@/lib/app-context";
import type { GeocodeResult } from "@/app/api/geocode/route";
import { MapAppLinks } from "./MapAppLinks";

function matchesPlace(p: Place, q: string) {
  const needle = q.toLowerCase().replace(/\s+/g, "");
  const hay = [...Object.values(p.name), ...Object.values(p.area), p.query, p.address ?? ""]
    .join("|")
    .toLowerCase()
    .replace(/\s+/g, "");
  return hay.includes(needle);
}

/**
 * 지도 검색창.
 * - 입력하는 동안: 앱에 등록된 추천 장소에서 바로 찾는다.
 * - 검색 버튼/Enter: OpenStreetMap에서 동남권 건물·주소를 찾는다.
 * - 언제나: 같은 검색어로 카카오맵·네이버지도·구글맵을 바로 열 수 있다.
 */
export function MapSearch({
  onPickPlace,
  onPickResult,
}: {
  onPickPlace: (id: string) => void;
  onPickResult: (r: GeocodeResult) => void;
}) {
  const { t, tr, lang } = useApp();
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState("");
  const [results, setResults] = useState<GeocodeResult[] | null>(null);
  const [searching, setSearching] = useState(false);
  const [failed, setFailed] = useState(false);
  const [pickedId, setPickedId] = useState<string | null>(null);

  const q = query.trim();
  const localMatches = q ? PLACES.filter((p) => matchesPlace(p, q)).slice(0, 5) : [];
  const showPanel = q.length > 0;
  const resultsAreCurrent = submitted === q;

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (q.length < 2 || searching) return;
    setSubmitted(q);
    setSearching(true);
    setFailed(false);
    setResults(null);
    try {
      const res = await fetch(`/api/geocode?${new URLSearchParams({ q, lang })}`);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { results: GeocodeResult[] };
      setResults(data.results);
    } catch {
      setFailed(true);
    } finally {
      setSearching(false);
    }
  }

  function clear() {
    setQuery("");
    setSubmitted("");
    setResults(null);
    setFailed(false);
    setPickedId(null);
  }

  return (
    <div className="mb-4">
      <form onSubmit={onSubmit} role="search" className="flex gap-2">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" aria-hidden />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t("mapSearchPlaceholder")}
            aria-label={t("mapSearchPlaceholder")}
            maxLength={100}
            enterKeyHint="search"
            className="w-full h-12 rounded-2xl border border-slate-200 bg-white pl-10 pr-11 text-base shadow-card outline-none focus:border-brand-500 focus:ring-4 focus:ring-brand-100 [&::-webkit-search-cancel-button]:hidden"
          />
          {query && (
            <button
              type="button"
              onClick={clear}
              aria-label={t("clearSearch")}
              title={t("clearSearch")}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:bg-slate-100"
            >
              <X size={18} aria-hidden />
            </button>
          )}
        </div>
        <button
          type="submit"
          disabled={q.length < 2 || searching}
          className="shrink-0 h-12 rounded-2xl bg-brand-600 text-white px-4 sm:px-5 font-semibold hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-400"
        >
          {t("search")}
        </button>
      </form>

      {showPanel && (
        <div className="mt-2 rounded-2xl border border-slate-200 bg-white shadow-card overflow-hidden">
          <div className="flex items-center justify-end px-3 pt-2">
            <button
              type="button"
              onClick={clear}
              className="inline-flex items-center gap-1 h-8 rounded-full bg-slate-100 pl-2 pr-3 text-xs font-medium text-slate-600 hover:bg-slate-200"
            >
              <X size={14} aria-hidden />
              {t("close")}
            </button>
          </div>

          {localMatches.length > 0 && (
            <section className="px-3 pb-2">
              <h3 className="px-1 text-xs font-semibold text-slate-500 mb-1">{t("savedPlaces")}</h3>
              <ul>
                {localMatches.map((p) => {
                  const cat = PLACE_CATEGORIES.find((c) => c.id === p.category)!;
                  return (
                    <li key={p.id}>
                      <button
                        type="button"
                        onClick={() => {
                          setPickedId(p.id);
                          onPickPlace(p.id);
                        }}
                        className={`w-full flex items-center gap-2.5 rounded-xl px-2 py-2 text-left hover:bg-slate-50 ${
                          pickedId === p.id ? "bg-brand-50" : ""
                        }`}
                      >
                        <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ background: cat.color }} aria-hidden />
                        <span className="flex-1 min-w-0">
                          <span className="block font-medium text-sm truncate">{tr(p.name)}</span>
                          <span className="block text-xs text-slate-500 truncate">
                            {tr(cat.label)} · {tr(p.area)}
                          </span>
                        </span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          <section className="px-3 pb-2 border-t border-slate-100 pt-2">
            <h3 className="px-1 text-xs font-semibold text-slate-500 mb-1">{t("searchResults")}</h3>
            {!resultsAreCurrent && !searching && (
              <p className="px-1 py-2 text-sm text-slate-500">
                {t("search")} ↵
              </p>
            )}
            {searching && (
              <p className="px-1 py-2 text-sm text-slate-500 flex items-center gap-2">
                <LoaderCircle size={16} className="animate-spin" aria-hidden />
                {t("searching")}
              </p>
            )}
            {resultsAreCurrent && failed && <p className="px-1 py-2 text-sm text-coral-600">{t("searchFailed")}</p>}
            {resultsAreCurrent && results && results.length === 0 && (
              <p className="px-1 py-2 text-sm text-slate-600">{t("noResults")}</p>
            )}
            {resultsAreCurrent && results && results.length > 0 && (
              <ul>
                {results.map((r) => (
                  <li key={r.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setPickedId(r.id);
                        onPickResult(r);
                      }}
                      className={`w-full flex items-center gap-2.5 rounded-xl px-2 py-2 text-left hover:bg-slate-50 ${
                        pickedId === r.id ? "bg-emerald-50" : ""
                      }`}
                    >
                      <Building2 size={16} className="shrink-0 text-emerald-600" aria-hidden />
                      <span className="flex-1 min-w-0">
                        <span className="block font-medium text-sm truncate">{r.name}</span>
                        <span className="block text-xs text-slate-500 truncate">{r.address}</span>
                      </span>
                      <MapPin size={15} className="shrink-0 text-slate-300" aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          <section className="px-4 py-3 bg-slate-50 border-t border-slate-100">
            <h3 className="text-xs font-semibold text-slate-500 mb-2">
              {t("searchInApps")}: “{q}”
            </h3>
            <MapAppLinks query={q} />
            <p className="mt-2 text-[11px] text-slate-500 leading-relaxed">{t("searchSource")}</p>
          </section>
        </div>
      )}
    </div>
  );
}
