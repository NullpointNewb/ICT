"use client";

import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  GraduationCap,
  ListChecks,
  MapPin,
  Scale,
  Search,
  Sparkles,
  X,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useMemo, useRef, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useApp } from "@/lib/app-context";
import { GROUP_LABEL, search, type SearchEntry, type SearchGroup } from "@/lib/search-index";
import { usePersistentState } from "@/lib/store";
import { closeSearch, useUi } from "@/lib/ui-store";
import { jumpWithinPage } from "@/lib/use-hash";
import { ServiceIcon, ServiceLink } from "./ServiceTile";

const NO_RECENT: string[] = [];

const GROUP_ICON: Record<Exclude<SearchGroup, "services">, { icon: LucideIcon; tone: string }> = {
  tasks: { icon: ListChecks, tone: "bg-emerald-50 text-emerald-600" },
  help: { icon: Scale, tone: "bg-red-50 text-red-600" },
  places: { icon: MapPin, tone: "bg-sky-50 text-sky-600" },
  learn: { icon: GraduationCap, tone: "bg-orange-50 text-orange-600" },
};

/** 통합 검색 (모바일: 전체 화면, PC: 가운데 팝업) */
export function SearchOverlay() {
  const { search: state } = useUi();
  if (!state.open) return null;
  return createPortal(<SearchPanel initial={state.initial} />, document.body);
}

function SearchPanel({ initial }: { initial: string }) {
  const { t, tr } = useApp();
  const pathname = usePathname();
  const [query, setQuery] = useState(initial);
  const [recent, setRecent] = usePersistentState<string[]>("settle.recentSearches", NO_RECENT);
  const inputRef = useRef<HTMLInputElement>(null);
  const q = query.trim();
  const groups = useMemo(() => search(q), [q]);
  const hot = t("hotKeywords").split("|");

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeSearch();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, []);

  function remember() {
    if (!q) return;
    setRecent((prev) => [q, ...prev.filter((x) => x !== q)].slice(0, 8));
  }

  /** 결과를 고르면 검색어를 기록하고 창을 닫는다. 같은 화면 안의 이동이면 직접 처리한다. */
  function onPick(href: string) {
    return (e: React.MouseEvent) => {
      remember();
      closeSearch();
      if (jumpWithinPage(href, pathname)) e.preventDefault();
    };
  }

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    remember();
    inputRef.current?.blur();
  }

  const askHref = `/chat#ask=${encodeURIComponent(q)}`;

  return (
    <div
      className="fixed inset-0 z-[2100] flex lg:items-start lg:justify-center bg-white lg:bg-slate-900/40 lg:backdrop-blur-[2px] lg:pt-[10vh] lg:px-4"
      onClick={closeSearch}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("search")}
        onClick={(e) => e.stopPropagation()}
        className="animate-sheet w-full h-full lg:h-auto lg:max-h-[75vh] lg:max-w-2xl bg-white lg:rounded-3xl lg:shadow-2xl flex flex-col overflow-hidden"
      >
        <form onSubmit={onSubmit} className="flex items-center gap-1.5 px-2 lg:px-4 h-14 lg:h-16 border-b border-slate-100 shrink-0">
          <button
            type="button"
            onClick={closeSearch}
            aria-label={t("back")}
            className="lg:hidden shrink-0 w-10 h-10 rounded-full inline-flex items-center justify-center hover:bg-slate-100"
          >
            <ChevronLeft size={26} aria-hidden />
          </button>
          <div className="flex-1 min-w-0 flex items-center gap-2 h-10 rounded-full bg-slate-100 pl-3.5 pr-1 focus-within:ring-2 focus-within:ring-brand-500">
            <Search size={17} className="text-brand-600 shrink-0" aria-hidden />
            <input
              ref={inputRef}
              type="search"
              enterKeyHint="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              aria-label={t("searchPlaceholder")}
              className="flex-1 min-w-0 bg-transparent text-base outline-none focus-visible:outline-none placeholder:text-slate-400 [&::-webkit-search-cancel-button]:hidden"
            />
            {query && (
              <button
                type="button"
                onClick={() => {
                  setQuery("");
                  inputRef.current?.focus();
                }}
                aria-label={t("clearSearch")}
                className="shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:text-slate-600"
              >
                <X size={17} aria-hidden />
              </button>
            )}
          </div>
          <button
            type="button"
            onClick={closeSearch}
            className="shrink-0 h-10 px-2.5 rounded-full text-[15px] font-medium text-slate-600 hover:bg-slate-100"
          >
            {t("cancel")}
          </button>
        </form>

        <div className="flex-1 overflow-y-auto overscroll-contain px-4 lg:px-5 py-4 pb-[calc(env(safe-area-inset-bottom)+1.5rem)]">
          {!q ? (
            <div className="space-y-6">
              {recent.length > 0 && (
                <section>
                  <div className="flex items-center justify-between mb-2.5">
                    <h2 className="text-sm font-bold text-slate-700">{t("recentSearches")}</h2>
                    <button type="button" onClick={() => setRecent(NO_RECENT)} className="text-xs text-slate-500 hover:text-slate-700">
                      {t("clearAll")}
                    </button>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {recent.map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setQuery(r)}
                        className="inline-flex items-center gap-1.5 h-9 rounded-full bg-slate-100 px-3.5 text-sm text-slate-700 hover:bg-slate-200"
                      >
                        <Clock size={13} className="text-slate-400" aria-hidden />
                        {r}
                      </button>
                    ))}
                  </div>
                </section>
              )}
              <section>
                <h2 className="text-sm font-bold text-slate-700 mb-2.5">{t("hotSearches")}</h2>
                <ol className="grid grid-cols-2 gap-x-4">
                  {hot.map((word, i) => (
                    <li key={word}>
                      <button
                        type="button"
                        onClick={() => setQuery(word)}
                        className="w-full flex items-center gap-3 py-2.5 text-left text-[15px] hover:text-brand-700"
                      >
                        <span className={`w-5 text-center font-bold tabular-nums ${i < 3 ? "text-coral-500" : "text-slate-400"}`}>{i + 1}</span>
                        <span className="truncate">{word}</span>
                        {i < 3 && <Flame size={14} className="text-coral-500 shrink-0" aria-hidden />}
                      </button>
                    </li>
                  ))}
                </ol>
              </section>
            </div>
          ) : (
            <div className="space-y-5">
              <Link
                href={askHref}
                onClick={onPick(askHref)}
                className="flex items-center gap-3 rounded-2xl bg-gradient-to-r from-violet-50 to-fuchsia-50 border border-violet-100 p-3 hover:border-violet-300"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white flex items-center justify-center shrink-0">
                  <Sparkles size={20} aria-hidden />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block text-xs font-semibold text-violet-700">{t("askAI")}</span>
                  <span className="block font-semibold truncate">“{q}”</span>
                </span>
                <ChevronRight size={18} className="text-violet-400 shrink-0" aria-hidden />
              </Link>

              {groups.length === 0 && <p className="text-center text-slate-500 py-6">{t("searchNoMatch")}</p>}

              {groups.map(({ group, items }) => (
                <section key={group}>
                  <h2 className="text-sm font-bold text-slate-500 mb-1.5">{t(GROUP_LABEL[group])}</h2>
                  {group === "services" ? (
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1">
                      {items.map((e) => (
                        <li key={e.id}>
                          <ServiceLink
                            service={e.service!}
                            onNavigate={() => {
                              remember();
                              closeSearch();
                            }}
                            className="flex items-center gap-3 rounded-xl p-2 hover:bg-slate-50"
                          >
                            <ServiceIcon icon={e.service!.icon} color={e.service!.color} art={e.service!.art} size="sm" />
                            <ResultText title={tr(e.title)} sub={e.sub && tr(e.sub)} />
                          </ServiceLink>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <ul className="divide-y divide-slate-100">
                      {items.map((e) => (
                        <li key={e.id}>
                          <ResultRow entry={e} onClick={onPick(e.href)}>
                            <ResultText title={tr(e.title)} sub={e.sub && tr(e.sub)} subTone={group === "tasks" ? "text-coral-600" : undefined} />
                          </ResultRow>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function ResultRow({ entry, onClick, children }: { entry: SearchEntry; onClick: (e: React.MouseEvent) => void; children: ReactNode }) {
  const meta = GROUP_ICON[entry.group as Exclude<SearchGroup, "services">];
  const Icon = meta.icon;
  return (
    <Link href={entry.href} onClick={onClick} className="flex items-center gap-3 py-2.5 px-1 rounded-xl hover:bg-slate-50">
      <span className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${meta.tone}`}>
        <Icon size={18} aria-hidden />
      </span>
      {children}
      <ChevronRight size={16} className="text-slate-300 shrink-0" aria-hidden />
    </Link>
  );
}

function ResultText({ title, sub, subTone = "text-slate-500" }: { title: string; sub?: string | false; subTone?: string }) {
  return (
    <span className="flex-1 min-w-0">
      <span className="block font-medium leading-snug truncate">{title}</span>
      {sub && <span className={`block text-xs mt-0.5 truncate ${subTone}`}>{sub}</span>}
    </span>
  );
}
