"use client";

import {
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  Check,
  ChevronRight,
  Clock,
  CreditCard,
  FileSignature,
  FileText,
  Handshake,
  HeartPulse,
  IdCard,
  Landmark,
  ListChecks,
  MapPin,
  ShieldCheck,
  Siren,
  Smartphone,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useState } from "react";
import { CHECKLIST, PHASES, PHASE_OF, type ChecklistItem, type Phase } from "@/data/checklist";
import { useApp } from "@/lib/app-context";
import { useChecklistProgress } from "@/lib/checklist-progress";
import type { DictKey } from "@/lib/i18n";
import { useHashChange } from "@/lib/use-hash";
import { Card, ExternalLink, InfoRow } from "@/components/ui";
import { IconBadge, type Tone } from "@/components/info";
import { Sheet } from "@/components/Sheet";
import { Celebration } from "@/components/Celebration";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { ProgressBar, UserTypePicker } from "@/components/UserTypePicker";

const PHASE_KEY: Record<Phase, DictKey> = { essential: "phaseEssential", convenience: "phaseConvenience" };
const CHECKLIST_IDS = new Set(CHECKLIST.map((i) => i.id));

/** 항목별 주제 아이콘: 행정(남색)·금융(초록)·통신(하늘)·의료/긴급(빨강)·주거(장미)·일자리(주황)·교육(보라)·교통(청록) */
const TOPIC: Record<string, { icon: LucideIcon; tone: Tone }> = {
  arc: { icon: IdCard, tone: "indigo" },
  "residence-report": { icon: FileText, tone: "indigo" },
  "move-in-report": { icon: FileText, tone: "indigo" },
  "lease-protect": { icon: ShieldCheck, tone: "rose" },
  bank: { icon: Landmark, tone: "emerald" },
  phone: { icon: Smartphone, tone: "sky" },
  "health-insurance": { icon: HeartPulse, tone: "red" },
  "work-contract": { icon: FileSignature, tone: "amber" },
  "part-time-permit": { icon: Briefcase, tone: "amber" },
  "school-office": { icon: Building2, tone: "violet" },
  "family-center": { icon: Handshake, tone: "violet" },
  kiip: { icon: BookOpen, tone: "violet" },
  "transport-card": { icon: CreditCard, tone: "teal" },
  "local-pay": { icon: Wallet, tone: "emerald" },
  "emergency-save": { icon: Siren, tone: "red" },
  "address-update": { icon: MapPin, tone: "indigo" },
  "youth-support": { icon: BadgeCheck, tone: "brand" },
};
const topicOf = (id: string) => TOPIC[id] ?? { icon: ListChecks, tone: "brand" as Tone };

export default function ChecklistPage() {
  const { t } = useApp();
  const { items, done, doneCount, percent, toggle } = useChecklistProgress();
  const [openId, setOpenId] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState(false);

  // 마지막 남은 항목을 체크해 전부 끝낸 순간에만 축하 화면을 띄운다(이미 다 끝낸 상태로 들어올 때는 띄우지 않음).
  const toggleItem = (id: string) => {
    if (!done.has(id) && doneCount === items.length - 1) {
      setOpenId(null);
      setCelebrate(true);
    }
    toggle(id);
  };
  const closeCelebration = useCallback(() => setCelebrate(false), []);

  // 홈의 '다음 할 일'에서 들어오면(#항목id) 그 항목으로 이동해 상세 팝업을 연다.
  useHashChange((id) => {
    if (!CHECKLIST_IDS.has(id)) return;
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
    setOpenId(id);
  });

  const openItem = items.find((i) => i.id === openId) ?? null;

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
                    onToggleDone={() => toggleItem(item.id)}
                    onOpen={() => setOpenId(item.id)}
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>

      <ChecklistDetail
        item={openItem}
        checked={!!openItem && done.has(openItem.id)}
        onToggleDone={() => openItem && toggleItem(openItem.id)}
        onClose={() => setOpenId(null)}
      />

      <Celebration
        open={celebrate}
        title={t("settleCongrats")}
        message={t("settleCongratsSub")}
        closeLabel={t("close")}
        onClose={closeCelebration}
      />
    </div>
  );
}

function ChecklistRow({
  item,
  checked,
  onToggleDone,
  onOpen,
}: {
  item: ChecklistItem;
  checked: boolean;
  onToggleDone: () => void;
  onOpen: () => void;
}) {
  const { t, tr } = useApp();
  const topic = topicOf(item.id);

  return (
    <li id={item.id} className="scroll-mt-32">
      <div
        className={`rounded-2xl border bg-white shadow-card transition-colors ${
          checked ? "border-emerald-200 bg-emerald-50/40" : "border-slate-200/70 hover:border-brand-200"
        }`}
      >
        <div className="flex items-center gap-3 p-3 sm:p-4">
          <button type="button" onClick={onOpen} aria-haspopup="dialog" className="flex-1 min-w-0 flex items-center gap-3 text-left">
            <ChevronRight size={20} className="shrink-0 text-slate-400" aria-hidden />
            <span className={checked ? "opacity-50" : ""}>
              <IconBadge icon={topic.icon} tone={topic.tone} size="sm" />
            </span>
            <span className="flex-1 min-w-0">
              <span className={`block font-semibold text-[15px] sm:text-base ko-keep ${checked ? "text-slate-400" : ""}`}>
                {tr(item.title)}
              </span>
              {item.deadline && !checked && (
                <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-coral-50 text-coral-600 text-xs font-medium px-2 py-0.5">
                  <Clock size={12} aria-hidden />
                  {tr(item.deadline)}
                </span>
              )}
            </span>
          </button>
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
        </div>
      </div>
    </li>
  );
}

/** 체크리스트 항목의 자세한 설명·장소·준비물·공식 링크 팝업 */
function ChecklistDetail({
  item,
  checked,
  onToggleDone,
  onClose,
}: {
  item: ChecklistItem | null;
  checked: boolean;
  onToggleDone: () => void;
  onClose: () => void;
}) {
  const { t, tr } = useApp();
  const topic = item ? topicOf(item.id) : null;
  return (
    <Sheet
      open={!!item}
      onClose={onClose}
      title={item ? tr(item.title) : ""}
      titleIcon={topic && <IconBadge icon={topic.icon} tone={topic.tone} size="sm" />}
      closeLabel={t("close")}
      footer={
        <button
          type="button"
          onClick={onToggleDone}
          aria-pressed={checked}
          className={`w-full h-12 rounded-2xl font-semibold inline-flex items-center justify-center gap-2 ${
            checked ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100" : "bg-brand-600 text-white hover:bg-brand-700"
          }`}
        >
          <Check size={18} aria-hidden />
          {checked ? t("done") : t("markDone")}
        </button>
      }
    >
      {item && (
        <div className="space-y-3">
          {item.deadline && (
            <p className="inline-flex items-center gap-1.5 rounded-full bg-coral-50 text-coral-600 text-sm font-semibold px-3 py-1">
              <Clock size={15} aria-hidden />
              {t("deadline")}: {tr(item.deadline)}
            </p>
          )}
          <p className="text-slate-700 leading-relaxed text-[15px] ko-keep">{tr(item.desc)}</p>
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
    </Sheet>
  );
}
