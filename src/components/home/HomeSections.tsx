"use client";

import {
  ArrowRight,
  ChevronRight,
  Clock,
  GraduationCap,
  HandCoins,
  Megaphone,
  Pause,
  Phone,
  Play,
  ShieldCheck,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useRef, useState } from "react";
import { useApp } from "@/lib/app-context";
import { useChecklistProgress } from "@/lib/checklist-progress";
import { useFavorites } from "@/lib/favorites";
import type { DictKey } from "@/lib/i18n";
import { useAutoplay } from "@/lib/use-autoplay";
import { AllServicesTile, ServiceTile } from "@/components/ServiceTile";

/** 자동 넘김 멈춤/재생 버튼 */
function AutoplayButton({ playing, onClick, label }: { playing: boolean; onClick: () => void; label: string }) {
  const { t } = useApp();
  const Icon = playing ? Pause : Play;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${label} ${playing ? t("pause") : t("play")}`}
      title={playing ? t("pause") : t("play")}
      className="shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600"
    >
      <Icon size={14} fill="currentColor" aria-hidden />
    </button>
  );
}

/** 홈의 '내 서비스' 아이콘 그리드 (9개 + 전체) */
export function MyServicesCard() {
  const { t } = useApp();
  const fav = useFavorites();
  return (
    <section className="relative z-10 -mt-8 lg:mt-0 bg-white rounded-3xl shadow-card border border-slate-200/70 px-1.5 sm:px-3 pt-3 pb-2">
      <div className="flex items-center justify-between px-2.5 mb-1">
        <h2 className="font-bold text-[15px]">{t("myServices")}</h2>
        <Link href="/services#edit" className="inline-flex items-center gap-0.5 text-xs text-slate-500 hover:text-brand-700">
          {t("edit")}
          <ChevronRight size={14} aria-hidden />
        </Link>
      </div>
      <ul className="grid grid-cols-5 lg:grid-cols-10 gap-y-1">
        {fav.services.map((s) => (
          <li key={s.id}>
            <ServiceTile service={s} />
          </li>
        ))}
        <li>
          <AllServicesTile />
        </li>
      </ul>
    </section>
  );
}

/** 알림 띠: 한 줄씩 위로 넘어가는 공지 (중국 앱의 '头条' 띠) */
export function NoticeTicker() {
  const { t, tr } = useApp();
  const { items, done } = useChecklistProgress();
  const nextTask = items.find((i) => !done.has(i.id) && i.deadline);
  const notices: { tag: string; tone: string; text: string; href: string }[] = [
    ...(nextTask
      ? [
          {
            tag: t("tabChecklist"),
            tone: "bg-emerald-50 text-emerald-700",
            text: `${tr(nextTask.title)} · ${tr(nextTask.deadline!)}`,
            href: `/checklist#${nextTask.id}`,
          },
        ]
      : []),
    { tag: t("tagSafety"), tone: "bg-red-50 text-red-600", text: t("noticeSafety"), href: "/help#wages" },
    { tag: t("tagLife"), tone: "bg-sky-50 text-sky-700", text: t("tipKoreanApps"), href: "/map" },
  ];
  const [index, setIndex] = useState(0);
  const current = index % notices.length;
  const auto = useAutoplay(3800, () => setIndex((i) => i + 1));

  return (
    <div {...auto.holdProps} className="flex items-center gap-2.5 bg-white rounded-2xl border border-slate-200/70 shadow-card h-12 pl-3.5 pr-1.5">
      <span className="shrink-0 inline-flex items-center gap-1 text-brand-700 font-extrabold text-[13px]">
        <Megaphone size={16} aria-hidden />
        {t("notice")}
      </span>
      <span className="w-px h-4 bg-slate-200 shrink-0" aria-hidden />
      <div className="relative flex-1 min-w-0 h-6 overflow-hidden">
        <ul className="transition-transform duration-500 ease-out" style={{ transform: `translateY(-${current * 1.5}rem)` }}>
          {notices.map((n, i) => (
            <li key={n.href} className="h-6" aria-hidden={i !== current}>
              <Link
                href={n.href}
                tabIndex={i === current ? 0 : -1}
                className="flex items-center gap-2 h-6 text-sm text-slate-700 hover:text-brand-700"
              >
                <span className={`shrink-0 rounded-md px-1.5 py-px text-[11px] font-bold ${n.tone}`}>{n.tag}</span>
                <span className="truncate">{n.text}</span>
                <ChevronRight size={16} className="shrink-0 text-slate-300 ml-auto" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <AutoplayButton playing={auto.playing} onClick={auto.toggle} label={t("notice")} />
    </div>
  );
}

type Banner = { href: string; title: DictKey; sub: DictKey; icon: LucideIcon; color: string };

const BANNERS: Banner[] = [
  { href: "/jobs-housing#lease-check", title: "bannerHousingTitle", sub: "housingCheckTitle", icon: ShieldCheck, color: "from-rose-500 to-orange-400" },
  { href: "/events#programs", title: "bannerKiipTitle", sub: "bannerKiipSub", icon: GraduationCap, color: "from-indigo-500 to-sky-400" },
  { href: "/help#wages", title: "bannerWageTitle", sub: "bannerWageSub", icon: HandCoins, color: "from-amber-500 to-yellow-400" },
  { href: "/chat", title: "bannerAiTitle", sub: "bannerAiSub", icon: Sparkles, color: "from-violet-600 to-fuchsia-500" },
];

/** 좌우로 넘기는 배너. 몇 초마다 저절로 넘어가고, 손으로 넘기거나 마우스를 올리면 멈춘다. */
export function BannerCarousel() {
  const { t } = useApp();
  const scroller = useRef<HTMLDivElement>(null);
  const lastTouch = useRef(0);
  const [active, setActive] = useState(0);

  const slideWidth = () => {
    const first = scroller.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + 12 : 1;
  };

  const auto = useAutoplay(4500, () => {
    const el = scroller.current;
    // 손으로 넘긴 직후에는 기다린다.
    if (!el || Date.now() - lastTouch.current < 6000) return;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + slideWidth(), behavior: "smooth" });
  });

  const touched = () => {
    lastTouch.current = Date.now();
  };

  return (
    <div {...auto.holdProps}>
      <div
        ref={scroller}
        onScroll={(e) => setActive(Math.round(e.currentTarget.scrollLeft / slideWidth()))}
        onPointerDown={touched}
        onWheel={touched}
        className="no-scrollbar flex gap-3 overflow-x-auto snap-x snap-mandatory -mx-4 px-4 scroll-px-4 sm:mx-0 sm:px-0 sm:scroll-px-0"
      >
        {BANNERS.map((b) => {
          const Icon = b.icon;
          return (
            <Link
              key={b.href}
              href={b.href}
              className={`snap-start shrink-0 w-[86%] sm:w-[calc(50%-0.375rem)] h-[108px] rounded-2xl bg-gradient-to-br ${b.color} text-white px-4 relative overflow-hidden flex flex-col justify-center`}
            >
              <span className="absolute -right-8 -top-10 w-32 h-32 rounded-full bg-white/15" aria-hidden />
              <Icon size={58} strokeWidth={1.6} className="absolute right-4 bottom-3 text-white/45" aria-hidden />
              <p className="relative text-[17px] font-bold leading-snug pr-16 line-clamp-2">{t(b.title)}</p>
              <p className="relative text-[13px] text-white/90 mt-1 pr-16 truncate">{t(b.sub)}</p>
            </Link>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-1.5 mt-1">
        {BANNERS.map((b, i) => (
          <span
            key={b.href}
            aria-hidden
            className={`h-1.5 rounded-full transition-all ${i === active ? "w-4 bg-brand-600" : "w-1.5 bg-slate-300"}`}
          />
        ))}
        <AutoplayButton playing={auto.playing} onClick={auto.toggle} label={t("banner")} />
      </div>
    </div>
  );
}

function ProgressRing({ percent }: { percent: number }) {
  const r = 26;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative w-16 h-16 shrink-0" role="img" aria-label={`${percent}%`}>
      <svg viewBox="0 0 64 64" className="w-full h-full -rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" strokeWidth="7" className="stroke-slate-100" />
        <circle
          cx="32"
          cy="32"
          r={r}
          fill="none"
          strokeWidth="7"
          strokeLinecap="round"
          className="stroke-brand-500 transition-[stroke-dashoffset] duration-700"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - percent / 100)}
        />
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[15px] font-bold text-brand-700 tabular-nums">{percent}%</span>
    </div>
  );
}

/** 정착 진행률 + 다음 할 일 2개 */
export function ProgressCard() {
  const { t, tr } = useApp();
  const { items, done, doneCount, percent } = useChecklistProgress();
  const next = items.filter((i) => !done.has(i.id)).slice(0, 2);

  return (
    <section className="bg-white rounded-3xl border border-slate-200/70 shadow-card p-4">
      <div className="flex items-center gap-4">
        <ProgressRing percent={percent} />
        <div className="flex-1 min-w-0">
          <h2 className="font-bold text-[17px]">{t("progress")}</h2>
          <p className="text-sm text-slate-500 tabular-nums">
            {doneCount}/{items.length} · {t("done")}
          </p>
        </div>
      </div>
      {next.length === 0 ? (
        <p className="text-slate-600 mt-3">{t("allDone")}</p>
      ) : (
        <ol className="mt-3 divide-y divide-slate-100">
          {next.map((item) => (
            <li key={item.id}>
              <Link href={`/checklist#${item.id}`} className="flex gap-3 items-center py-2.5 group">
                <span className="w-5 h-5 shrink-0 rounded-full border-2 border-slate-300 group-hover:border-brand-500" aria-hidden />
                <span className="flex-1 min-w-0">
                  <span className="block font-medium text-[15px] truncate group-hover:text-brand-700">{tr(item.title)}</span>
                  {item.deadline && (
                    <span className="flex items-center gap-1 text-xs text-coral-600 mt-0.5">
                      <Clock size={12} aria-hidden />
                      <span className="truncate">{tr(item.deadline)}</span>
                    </span>
                  )}
                </span>
                <ChevronRight size={18} className="text-slate-300 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ol>
      )}
      <Link
        href="/checklist"
        className="mt-2 flex items-center justify-center gap-1 h-11 rounded-xl bg-brand-50 text-brand-700 font-semibold text-sm hover:bg-brand-100"
      >
        {t("continueChecklist")}
        <ArrowRight size={16} aria-hidden />
      </Link>
    </section>
  );
}

const HOTLINES: { number: string; key: DictKey }[] = [
  { number: "112", key: "police" },
  { number: "119", key: "fireAmbulance" },
  { number: "1345", key: "foreignerLine" },
];

export function EmergencyCard() {
  const { t } = useApp();
  return (
    <section className="rounded-3xl bg-coral-50 border border-red-100 p-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="font-bold text-coral-600 flex items-center gap-1.5">
          <Phone size={17} aria-hidden />
          {t("emergencyNumbers")}
        </h2>
        <Link href="/help#legal" className="inline-flex items-center text-xs font-semibold text-coral-600 hover:underline min-w-0">
          <span className="truncate">{t("legalHelp")}</span>
          <ChevronRight size={14} className="shrink-0" aria-hidden />
        </Link>
      </div>
      <div className="mt-3 grid grid-cols-3 gap-2">
        {HOTLINES.map((h) => (
          <a
            key={h.number}
            href={`tel:${h.number}`}
            className="rounded-2xl bg-white border border-red-100 px-1 py-2.5 text-center hover:border-red-300"
          >
            <span className="block text-xl font-extrabold text-coral-600 tabular-nums">{h.number}</span>
            <span className="block text-[11px] sm:text-xs text-slate-600 leading-tight mt-0.5 line-clamp-2">{t(h.key)}</span>
          </a>
        ))}
      </div>
    </section>
  );
}
