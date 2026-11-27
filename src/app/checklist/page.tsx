"use client";

import { Check, ChevronDown, Clock, FileText, ListChecks, MapPin, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import { PHASES, PHASE_OF, type ChecklistItem, type Phase } from "@/data/checklist";
import { useApp } from "@/lib/app-context";
import { useChecklistProgress } from "@/lib/checklist-progress";
import type { DictKey } from "@/lib/i18n";
import { Card, ExternalLink, InfoRow } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { ProgressBar, UserTypePicker } from "@/components/UserTypePicker";

const PHASE_KEY: Record<Phase, DictKey> = { arrival: "phaseArrival", month: "phaseMonth", life: "phaseLife" };

export default function ChecklistPage() {
  const { t } = useApp();
  const { items, done, doneCount, percent, toggle, reset } = useChecklistProgress();
  const [openIds, setOpenIds] = useState<Set<string>>(() => new Set());

  // 홈의 '다음 할 일'에서 들어오면(#항목id) 그 항목을 펼쳐서 보여준다.
  useEffect(() => {
    const openFromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (!id) return;
      setOpenIds((prev) => new Set(prev).add(id));
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    };
    const frame = requestAnimationFrame(openFromHash);
    window.addEventListener("hashchange", openFromHash);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", openFromHash);
    };
  }, []);

  const toggleOpen = (id: string) =>
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div>
      <MiniAppHeader icon={ListChecks} color={SERVICE_BY_ID.checklist.color} tint="from-emerald-100" title={t("navChecklist")} />

      <Card className="mb-6 lg:sticky lg:top-[7.5rem] lg:z-10">
        <UserTypePicker />
        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1">
            <ProgressBar percent={percent} />
          </div>
          <span className="text-sm font-semibold text-brand-700 tabular-nums whitespace-nowrap">
            {doneCount}/{items.length}
          </span>
          <button
            type="button"
            onClick={reset}
            className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-slate-700"
          >
            <RotateCcw size={13} aria-hidden />
            {t("reset")}
          </button>
        </div>
      </Card>

      <div className="space-y-8">
        {PHASES.map((phase) => {
          const phaseItems = items.filter((i) => PHASE_OF[i.id] === phase);
          if (!phaseItems.length) return null;
          const phaseDone = phaseItems.filter((i) => done.has(i.id)).length;
          return (
            <section key={phase}>
              <h2 className="flex items-center justify-between mb-3">
                <span className="text-lg font-bold">{t(PHASE_KEY[phase])}</span>
                <span className="text-sm text-slate-500 tabular-nums">
                  {phaseDone}/{phaseItems.length}
                </span>
              </h2>
              <ul className="space-y-2.5">
                {phaseItems.map((item) => (
                  <ChecklistRow
                    key={item.id}
                    item={item}
                    checked={done.has(item.id)}
                    open={openIds.has(item.id)}
                    onToggleDone={() => toggle(item.id)}
                    onToggleOpen={() => toggleOpen(item.id)}
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function ChecklistRow({
  item,
  checked,
  open,
  onToggleDone,
  onToggleOpen,
}: {
  item: ChecklistItem;
  checked: boolean;
  open: boolean;
  onToggleDone: () => void;
  onToggleOpen: () => void;
}) {
  const { t, tr } = useApp();
  const panelId = `detail-${item.id}`;

  return (
    <li id={item.id} className="scroll-mt-32">
      <div
        className={`rounded-2xl border bg-white shadow-card transition-colors ${
          checked ? "border-emerald-200 bg-emerald-50/40" : "border-slate-200/70"
        }`}
      >
        <div className="flex items-center gap-3 p-3 sm:p-4">
          <button
            type="button"
            role="checkbox"
            aria-checked={checked}
            aria-label={`${t("markDone")}: ${tr(item.title)}`}
            onClick={onToggleDone}
            className={`w-8 h-8 shrink-0 rounded-full border-2 flex items-center justify-center transition-colors ${
              checked ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 hover:border-brand-500"
            }`}
          >
            {checked && <Check size={18} strokeWidth={3} aria-hidden />}
          </button>
          <button
            type="button"
            onClick={onToggleOpen}
            aria-expanded={open}
            aria-controls={panelId}
            className="flex-1 min-w-0 flex items-center gap-2 text-left"
          >
            <span className="flex-1 min-w-0">
              <span className={`block font-semibold text-[15px] sm:text-base ${checked ? "text-slate-400 line-through" : ""}`}>
                {tr(item.title)}
              </span>
              {item.deadline && !checked && (
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-coral-50 text-coral-600 text-xs font-medium px-2 py-0.5">
                  <Clock size={12} aria-hidden />
                  {tr(item.deadline)}
                </span>
              )}
            </span>
            <ChevronDown
              size={20}
              className={`shrink-0 text-slate-400 transition-transform ${open ? "rotate-180" : ""}`}
              aria-hidden
            />
          </button>
        </div>
        {open && (
          <div id={panelId} className="px-4 pb-4 sm:pl-[3.75rem] sm:pr-5 space-y-3">
            <p className="text-slate-700 leading-relaxed text-[15px]">{tr(item.desc)}</p>
            <div className="space-y-1.5">
              {item.where && (
                <InfoRow icon={MapPin} label={t("where")}>
                  {tr(item.where)}
                </InfoRow>
              )}
              {item.bring && (
                <InfoRow icon={FileText} label={t("bring")}>
                  {tr(item.bring)}
                </InfoRow>
              )}
            </div>
            {item.link && (
              <ExternalLink href={item.link} className="text-sm">
                {t("officialLink")} · {new URL(item.link).hostname.replace(/^www\./, "")}
              </ExternalLink>
            )}
          </div>
        )}
      </div>
    </li>
  );
}
