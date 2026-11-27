"use client";

import { BookOpen, CalendarDays, Compass, Info, Lock, MapPin, RotateCcw, Sparkles, Stamp, Utensils } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { REGION_CENTERS } from "@/data/places";
import {
  REGION_COLORS,
  STAMP_BADGES,
  STAMP_REGIONS,
  STAMP_SPOTS,
  STAMP_SPOT_BY_ID,
  STAMP_TEXT,
  STAMP_THEMES,
  type StampSpot,
} from "@/data/stamps";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS, type L, type PlaceRegion } from "@/lib/i18n";
import {
  distanceKm,
  earnedBadgeIds,
  formatDistance,
  recommend,
  similarSpots,
  useCurrentMonth,
  useStampProgress,
  type LatLng,
  type Reason,
  type StampRecord,
} from "@/lib/stamp-progress";
import { Card, Chip, ChipRow, Skeleton } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { useHashChange } from "@/lib/use-hash";
import { MapAppLinks } from "@/components/MapAppLinks";
import { Sheet } from "@/components/Sheet";

const StampMap = dynamic(() => import("@/components/StampMap"), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-none" />,
});

const COAST_VIEW = { lat: 35.1, lng: 128.7, zoom: 8 };

function fill(text: string, vars: Record<string, string>) {
  return text.replace(/\{(\w+)\}/g, (_, k: string) => vars[k] ?? "");
}

function monthLabel(months: number[], lang: string) {
  return [...months]
    .sort((a, b) => a - b)
    .map((m) =>
      lang === "ko"
        ? `${m}월`
        : lang === "zh"
          ? `${m}月`
          : new Date(2026, m - 1, 1).toLocaleString(lang === "vi" ? "vi-VN" : "en-US", { month: "short" }),
    )
    .join(" · ");
}

type Celebration = { spot: StampSpot; newBadges: string[]; mode: StampRecord["mode"] };

export default function StampTourPage() {
  const { tr, lang } = useApp();
  const S = (k: keyof typeof STAMP_TEXT) => tr(STAMP_TEXT[k]);
  const progress = useStampProgress();
  const { stamps, doneCount, byRegion, badges, last, themes, toggleTheme, demo, setDemo } = progress;

  const [filter, setFilter] = useState<PlaceRegion | "all">("all");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [me, setMe] = useState<LatLng | null>(null);
  const [checking, setChecking] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [celebrate, setCelebrate] = useState<Celebration | null>(null);
  const month = useCurrentMonth();
  const mapBoxRef = useRef<HTMLDivElement>(null);
  const recoRef = useRef<HTMLDivElement>(null);

  const anchor: LatLng | null = me ?? (last ? { lat: last.lat, lng: last.lng } : null);
  const recos = useMemo(() => recommend({ stamps, anchor, themes, month }), [stamps, anchor?.lat, anchor?.lng, themes, month]); // eslint-disable-line react-hooks/exhaustive-deps

  const selected = selectedId ? STAMP_SPOT_BY_ID.get(selectedId) : undefined;
  const view = selected
    ? { lat: selected.lat, lng: selected.lng, zoom: 12 }
    : filter === "all"
      ? COAST_VIEW
      : { ...REGION_CENTERS[filter], zoom: filter === "gyeongnam" ? 9 : 10 };

  const openSpot = (id: string) => {
    setSelectedId(id);
    setError(null);
    setOpenId(id);
  };

  // 홈 '지역 명소' 사진에서 /stamp#장소id 로 들어오면 그 장소 카드를 연다.
  useHashChange((hash) => {
    if (STAMP_SPOT_BY_ID.has(hash)) openSpot(hash);
  });

  function showOnMap(id: string) {
    setSelectedId(id);
    if (window.matchMedia("(max-width: 1023px)").matches) {
      mapBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function finishStamp(spot: StampSpot, mode: StampRecord["mode"]) {
    const before = earnedBadgeIds(stamps);
    const after = earnedBadgeIds({ ...stamps, [spot.id]: { at: new Date().toISOString(), mode } });
    progress.addStamp(spot.id, mode);
    setChecking(false);
    setOpenId(null);
    setCelebrate({ spot, mode, newBadges: after.filter((b) => !before.includes(b)) });
  }

  function checkIn(spot: StampSpot) {
    setError(null);
    setChecking(true);
    if (demo) {
      // 시연 모드: 장소 바로 옆으로 가상 이동한 뒤 인증한다.
      setTimeout(() => {
        setMe({ lat: spot.lat + 0.0008, lng: spot.lng - 0.0006 });
        finishStamp(spot, "demo");
      }, 700);
      return;
    }
    if (!navigator.geolocation) {
      setChecking(false);
      setError(S("gpsFailed"));
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const here = { lat: pos.coords.latitude, lng: pos.coords.longitude };
        setMe(here);
        const km = distanceKm(here, spot);
        if (km * 1000 <= spot.radius + Math.min(pos.coords.accuracy || 0, 200)) {
          finishStamp(spot, "gps");
        } else {
          setChecking(false);
          setError(fill(S("tooFar"), { d: formatDistance(km), r: formatDistance(spot.radius / 1000) }));
        }
      },
      () => {
        setChecking(false);
        setError(S("gpsFailed"));
      },
      { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 },
    );
  }

  const openSpotData = openId ? STAMP_SPOT_BY_ID.get(openId) : undefined;
  const visibleRegions = filter === "all" ? STAMP_REGIONS : [filter];

  return (
    <div>
      <MiniAppHeader icon={Stamp} color={SERVICE_BY_ID.stamp.color} tint="from-cyan-100" title={S("title")} desc={S("desc")} />

      <ChipRow>
        <Chip active={filter === "all"} onClick={() => { setFilter("all"); setSelectedId(null); }}>
          {tr(REGION_LABELS.all)}
        </Chip>
        {STAMP_REGIONS.map((r) => (
          <Chip key={r} active={filter === r} onClick={() => { setFilter(r); setSelectedId(null); }}>
            <span className="w-2.5 h-2.5 rounded-full ring-2 ring-white/70" style={{ background: REGION_COLORS[r] }} aria-hidden />
            {tr(REGION_LABELS[r])}
          </Chip>
        ))}
        <span className="w-px bg-slate-200 shrink-0 my-1" aria-hidden />
        <Chip active={demo} onClick={() => setDemo(!demo)}>
          <Compass size={15} aria-hidden />
          {S("demoMode")}
        </Chip>
      </ChipRow>
      {demo && (
        <p className="-mt-2 mb-4 flex gap-1.5 rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-sm text-amber-800">
          <Info size={16} className="mt-0.5 shrink-0" aria-hidden />
          {S("demoOn")}
        </p>
      )}

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div
          ref={mapBoxRef}
          className="h-[46vh] min-h-[300px] lg:h-[560px] rounded-2xl overflow-hidden border border-slate-200 shadow-card relative z-0 scroll-mt-20"
        >
          <StampMap
            view={view}
            stamps={stamps}
            selectedId={selectedId}
            recommendedId={recos[0]?.spot.id ?? null}
            onSelect={openSpot}
            me={me}
          />
        </div>

        <div className="space-y-4">
          <ProgressCard doneCount={doneCount} byRegion={byRegion} />
          <BadgeCard earned={badges} />
        </div>
      </div>

      <div ref={recoRef} className="scroll-mt-24">
        <Card className="mt-4">
          <h2 className="flex items-center gap-2 font-bold text-lg">
            <Sparkles size={19} className="text-coral-500" aria-hidden />
            {S("recommend")}
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">{S("recommendHint")}</p>

          <p className="mt-4 mb-2 text-sm font-semibold text-slate-600">{S("myTaste")}</p>
          <div className="flex flex-wrap gap-1.5">
            {STAMP_THEMES.map((th) => {
              const on = themes.includes(th.id);
              return (
                <button
                  key={th.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => toggleTheme(th.id)}
                  className={`inline-flex items-center gap-1 h-8 rounded-full px-3 text-[13px] border transition-colors ${
                    on ? "bg-coral-50 border-coral-500 text-coral-600 font-semibold" : "bg-white border-slate-200 text-slate-600 hover:border-coral-500/40"
                  }`}
                >
                  <span aria-hidden>{th.emoji}</span>
                  {tr(th.label)}
                </button>
              );
            })}
          </div>

          {recos.length === 0 ? (
            <p className="mt-4 rounded-xl bg-brand-50 text-brand-900 p-4 font-semibold">{S("allDone")}</p>
          ) : (
            <ol className="mt-4 grid gap-2.5 md:grid-cols-3">
              {recos.map((r, i) => (
                <li key={r.spot.id}>
                  <button
                    type="button"
                    onClick={() => openSpot(r.spot.id)}
                    className={`w-full h-full text-left rounded-2xl border p-3.5 hover:shadow-md transition-shadow ${
                      i === 0 ? "border-coral-500/50 bg-coral-50/60" : "border-slate-200 bg-white"
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-2xl" aria-hidden>{r.spot.emoji}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block text-xs font-semibold" style={{ color: REGION_COLORS[r.spot.region] }}>
                          {i + 1}. {tr(REGION_LABELS[r.spot.region])}
                        </span>
                        <span className="block font-bold leading-snug truncate">{tr(r.spot.name)}</span>
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 mt-1.5 leading-snug">{tr(r.spot.hook)}</p>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {r.reasons.map((reason, j) => (
                        <ReasonTag key={j} reason={reason} spot={r.spot} />
                      ))}
                    </div>
                  </button>
                </li>
              ))}
            </ol>
          )}
        </Card>
      </div>

      <Card className="mt-4">
        <h2 className="flex items-center gap-2 font-bold text-lg mb-1">
          <Stamp size={19} className="text-brand-600" aria-hidden />
          {S("myStamps")}
          <span className="ml-auto text-sm font-normal text-slate-500 tabular-nums">
            {doneCount}/{STAMP_SPOTS.length}
          </span>
        </h2>
        {visibleRegions.map((r) => (
          <section key={r} className="mt-4">
            <h3 className="text-sm font-semibold mb-2" style={{ color: REGION_COLORS[r] }}>
              {tr(REGION_LABELS[r])}
            </h3>
            <ul className="grid grid-cols-3 sm:grid-cols-6 gap-2">
              {STAMP_SPOTS.filter((s) => s.region === r).map((s) => (
                <li key={s.id}>
                  <StampSlot spot={s} record={stamps[s.id]} onClick={() => openSpot(s.id)} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div className="mt-5 pt-4 border-t border-dashed border-slate-200 flex flex-wrap items-start gap-3 justify-between">
          <p className="flex gap-1.5 text-xs text-slate-500 max-w-2xl leading-relaxed">
            <Info size={14} className="mt-px shrink-0" aria-hidden />
            {S("dataNote")}
          </p>
          {doneCount > 0 && (
            <button
              type="button"
              onClick={() => {
                if (window.confirm(S("resetConfirm"))) progress.reset();
              }}
              className="inline-flex items-center gap-1 text-xs text-slate-500 hover:text-coral-600"
            >
              <RotateCcw size={13} aria-hidden />
              {S("reset")}
            </button>
          )}
        </div>
      </Card>

      {openSpotData && (
        <SpotSheet
          spot={openSpotData}
          record={stamps[openSpotData.id]}
          me={me}
          demo={demo}
          checking={checking}
          error={error}
          month={month}
          lang={lang}
          onClose={() => {
            setOpenId(null);
            setError(null);
          }}
          onCheckIn={() => checkIn(openSpotData)}
          onShowMap={() => {
            setOpenId(null);
            showOnMap(openSpotData.id);
          }}
          onOpenOther={openSpot}
          onNext={() => {
            setOpenId(null);
            recoRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
          }}
          similar={similarSpots(openSpotData, stamps)}
          stamps={stamps}
        />
      )}

      {celebrate && (
        <StampCelebration
          data={celebrate}
          region={byRegion.find((b) => b.region === celebrate.spot.region)!}
          onDone={() => {
            const id = celebrate.spot.id;
            setCelebrate(null);
            setOpenId(id);
          }}
        />
      )}
    </div>
  );
}

function ReasonTag({ reason, spot }: { reason: Reason; spot: StampSpot }) {
  const { tr } = useApp();
  const S = (k: keyof typeof STAMP_TEXT) => tr(STAMP_TEXT[k]);
  let icon = "";
  let text = "";
  switch (reason.kind) {
    case "near":
      icon = "📍";
      text = fill(S("reasonNear"), { d: formatDistance(reason.km) });
      break;
    case "season":
      icon = "🗓️";
      text = tr(spot.seasonNote);
      break;
    case "complete":
      icon = "🏁";
      text = fill(S("reasonComplete"), { region: tr(REGION_LABELS[reason.region]) });
      break;
    case "newRegion":
      icon = "🧭";
      text = fill(S("reasonNew"), { region: tr(REGION_LABELS[reason.region]) });
      break;
    case "taste": {
      const th = STAMP_THEMES.find((t) => t.id === reason.theme)!;
      icon = th.emoji;
      text = `${S("reasonTaste")} · ${tr(th.label)}`;
      break;
    }
  }
  return (
    <span className="inline-flex items-start gap-1 rounded-lg bg-white/80 border border-slate-200 px-1.5 py-0.5 text-[12px] text-slate-700 leading-snug">
      <span aria-hidden>{icon}</span>
      {text}
    </span>
  );
}

function ProgressCard({ doneCount, byRegion }: { doneCount: number; byRegion: { region: PlaceRegion; done: number; total: number }[] }) {
  const { tr } = useApp();
  const percent = Math.round((doneCount / STAMP_SPOTS.length) * 100);
  return (
    <Card>
      <div className="flex items-end justify-between">
        <h2 className="font-bold text-lg">{tr(STAMP_TEXT.myStamps)}</h2>
        <p className="tabular-nums">
          <span className="text-3xl font-extrabold text-brand-700">{doneCount}</span>
          <span className="text-slate-400 font-semibold"> / {STAMP_SPOTS.length}</span>
        </p>
      </div>
      <div className="mt-2 h-2.5 rounded-full bg-slate-100 overflow-hidden" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
        <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-coral-500 transition-all duration-700" style={{ width: `${percent}%` }} />
      </div>
      <ul className="mt-4 space-y-2.5">
        {byRegion.map((r) => (
          <li key={r.region} className="flex items-center gap-3 text-sm">
            <span className="w-12 shrink-0 font-semibold" style={{ color: REGION_COLORS[r.region] }}>
              {tr(REGION_LABELS[r.region])}
            </span>
            <span className="flex-1 flex gap-1" aria-hidden>
              {Array.from({ length: r.total }, (_, i) => (
                <span
                  key={i}
                  className="h-2 flex-1 rounded-full transition-colors"
                  style={{ background: i < r.done ? REGION_COLORS[r.region] : "#e2e8f0" }}
                />
              ))}
            </span>
            <span className="w-10 text-right tabular-nums text-slate-600">
              {r.done}/{r.total}
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function BadgeCard({ earned }: { earned: string[] }) {
  const { tr } = useApp();
  return (
    <Card>
      <h2 className="font-bold text-lg mb-3">{tr(STAMP_TEXT.badges)}</h2>
      <ul className="grid grid-cols-3 gap-2">
        {STAMP_BADGES.map((b) => {
          const on = earned.includes(b.id);
          return (
            <li
              key={b.id}
              title={tr(b.desc)}
              className={`rounded-xl border p-2 text-center ${on ? "border-amber-300 bg-amber-50" : "border-slate-100 bg-slate-50"}`}
            >
              <span className={`block text-2xl ${on ? "" : "grayscale opacity-30"}`} aria-hidden>
                {b.emoji}
              </span>
              <span className={`block text-[12px] font-semibold leading-tight mt-1 ${on ? "text-amber-800" : "text-slate-400"}`}>
                {tr(b.name)}
              </span>
              <span className="sr-only">{on ? "✓" : tr(b.desc)}</span>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

function StampSlot({ spot, record, onClick }: { spot: StampSpot; record?: StampRecord; onClick: () => void }) {
  const { tr } = useApp();
  const color = REGION_COLORS[spot.region];
  return (
    <button type="button" onClick={onClick} className="w-full flex flex-col items-center gap-1.5 group">
      <span
        className={`relative w-16 h-16 rounded-full flex items-center justify-center text-2xl transition-transform group-hover:scale-105 ${
          record ? "" : "border-2 border-dashed bg-slate-50"
        }`}
        style={
          record
            ? { background: color, boxShadow: `0 0 0 3px #fff, 0 0 0 5px ${color}`, transform: "rotate(-8deg)" }
            : { borderColor: `${color}66` }
        }
      >
        <span className={record ? "" : "grayscale opacity-40"} aria-hidden>
          {spot.emoji}
        </span>
        {record?.mode === "demo" && (
          <span className="absolute -bottom-1 rounded-full bg-amber-400 text-[9px] font-bold text-amber-950 px-1.5 leading-4">
            {tr(STAMP_TEXT.demoTag)}
          </span>
        )}
      </span>
      <span className={`text-[12px] leading-tight text-center line-clamp-2 ${record ? "font-semibold text-ink" : "text-slate-500"}`}>
        {tr(spot.name)}
      </span>
    </button>
  );
}

function InfoBlock({ icon, title, children }: { icon: ReactNode; title: string; children: ReactNode }) {
  return (
    <section>
      <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-700">
        {icon}
        {title}
      </h3>
      <div className="mt-1 text-[15px] text-slate-700 leading-relaxed">{children}</div>
    </section>
  );
}

function SpotSheet({
  spot,
  record,
  me,
  demo,
  checking,
  error,
  month,
  lang,
  similar,
  stamps,
  onClose,
  onCheckIn,
  onShowMap,
  onOpenOther,
  onNext,
}: {
  spot: StampSpot;
  record?: StampRecord;
  me: LatLng | null;
  demo: boolean;
  checking: boolean;
  error: string | null;
  month: number;
  lang: string;
  similar: StampSpot[];
  stamps: Record<string, StampRecord>;
  onClose: () => void;
  onCheckIn: () => void;
  onShowMap: () => void;
  onOpenOther: (id: string) => void;
  onNext: () => void;
}) {
  const { tr, t } = useApp();
  const S = (k: keyof typeof STAMP_TEXT) => tr(STAMP_TEXT[k]);
  const color = REGION_COLORS[spot.region];
  const inSeason = spot.bestMonths.includes(month);

  return (
    <Sheet
      open
      onClose={onClose}
      title={`${spot.emoji} ${tr(spot.name)}`}
      closeLabel={t("close")}
      footer={
        record ? (
          <button
            type="button"
            onClick={onNext}
            className="w-full h-12 rounded-2xl bg-brand-600 text-white font-semibold hover:bg-brand-700 inline-flex items-center justify-center gap-1.5"
          >
            <Sparkles size={17} aria-hidden />
            {S("recommend")}
          </button>
        ) : (
          <div>
            {error && (
              <p role="alert" className="mb-2 text-sm text-coral-600 font-medium">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={onCheckIn}
              disabled={checking}
              className="w-full h-12 rounded-2xl bg-coral-500 text-white font-bold hover:bg-coral-600 disabled:opacity-70 inline-flex items-center justify-center gap-1.5"
            >
              <Stamp size={18} aria-hidden />
              {checking ? S("checking") : S("checkIn")}
              {demo && !checking && <span className="ml-1 rounded-full bg-white/25 px-2 text-xs">{S("demoTag")}</span>}
            </button>
            <p className="mt-1.5 text-xs text-slate-500 text-center">{demo ? S("demoOn") : S("gpsRule")}</p>
          </div>
        )
      }
    >
      <div className="space-y-5">
        <div className="flex items-start gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold" style={{ color }}>
              {tr(REGION_LABELS[spot.region])} · {tr(spot.area)}
            </p>
            <p className="mt-1 text-lg font-bold leading-snug">{tr(spot.hook)}</p>
            <div className="mt-2 flex flex-wrap gap-1">
              {spot.themes.map((id) => {
                const th = STAMP_THEMES.find((x) => x.id === id)!;
                return (
                  <span key={id} className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                    {th.emoji} {tr(th.label)}
                  </span>
                );
              })}
              {me && (
                <span className="rounded-full bg-brand-50 px-2 py-0.5 text-xs font-semibold text-brand-700">
                  📍 {formatDistance(distanceKm(me, spot))}
                </span>
              )}
            </div>
          </div>
          {record && (
            <div
              className="shrink-0 w-20 h-20 rounded-full flex flex-col items-center justify-center text-white text-center -rotate-12 border-[3px] border-white"
              style={{ background: color, boxShadow: `0 0 0 3px ${color}` }}
            >
              <span className="text-2xl leading-none" aria-hidden>{spot.emoji}</span>
              <span className="text-[10px] font-bold mt-1 leading-none">{S("stamped")}</span>
              <span className="text-[9px] opacity-90 leading-none mt-0.5 tabular-nums">{record.at.slice(0, 10)}</span>
            </div>
          )}
        </div>

        <InfoBlock icon={<BookOpen size={15} className="text-amber-500" aria-hidden />} title={S("whyFamous")}>
          {record ? (
            <p>{tr(spot.story)}</p>
          ) : (
            <div className="relative">
              <p className="blur-[5px] select-none" aria-hidden>
                {tr(spot.story)}
              </p>
              <p className="absolute inset-0 flex items-center justify-center gap-1.5 text-sm font-semibold text-slate-700">
                <Lock size={15} aria-hidden />
                {S("locked")}
              </p>
            </div>
          )}
        </InfoBlock>

        <InfoBlock icon={<Utensils size={15} className="text-coral-500" aria-hidden />} title={S("seasonalFood")}>
          <p>{tr(spot.food)}</p>
        </InfoBlock>

        <InfoBlock icon={<CalendarDays size={15} className="text-brand-600" aria-hidden />} title={S("bestTime")}>
          <p>
            <span className={`mr-1.5 rounded-md px-1.5 py-0.5 text-xs font-bold ${inSeason ? "bg-coral-500 text-white" : "bg-slate-100 text-slate-600"}`}>
              {monthLabel(spot.bestMonths, lang)}
            </span>
            {tr(spot.seasonNote)}
          </p>
        </InfoBlock>

        <InfoBlock icon={<MapPin size={15} className="text-brand-600" aria-hidden />} title={S("nearbyTowns")}>
          <p>{tr(spot.nearby)}</p>
        </InfoBlock>

        <div>
          <MapAppLinks query={spot.query} />
          <button type="button" onClick={onShowMap} className="mt-2 text-sm font-semibold text-brand-600 hover:underline">
            🗺️ {S("seeOnMap")} →
          </button>
        </div>

        {similar.length > 0 && (
          <section>
            <h3 className="text-sm font-bold text-slate-700 mb-2">{S("similar")}</h3>
            <ul className="grid grid-cols-3 gap-2">
              {similar.map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => onOpenOther(s.id)}
                    className="w-full rounded-xl border border-slate-200 p-2 text-center hover:border-brand-200"
                  >
                    <span className={`block text-xl ${stamps[s.id] ? "" : "grayscale-[0.4]"}`} aria-hidden>{s.emoji}</span>
                    <span className="block text-[12px] leading-tight mt-1 line-clamp-2">{tr(s.name)}</span>
                    {stamps[s.id] && <span className="block text-[10px] text-coral-600 font-bold mt-0.5">✓ {S("stamped")}</span>}
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </Sheet>
  );
}

function StampCelebration({
  data,
  region,
  onDone,
}: {
  data: Celebration;
  region: { region: PlaceRegion; done: number; total: number };
  onDone: () => void;
}) {
  const { tr } = useApp();
  const S = (k: keyof typeof STAMP_TEXT) => tr(STAMP_TEXT[k]);
  const { spot, newBadges, mode } = data;
  const color = REGION_COLORS[spot.region];
  const onDoneRef = useRef(onDone);
  useEffect(() => {
    onDoneRef.current = onDone;
  });
  // 배지를 새로 얻었으면 조금 더 오래 보여준다.
  useEffect(() => {
    const id = setTimeout(() => onDoneRef.current(), newBadges.length ? 4200 : 2800);
    return () => clearTimeout(id);
  }, [newBadges.length]);

  const badgeList = STAMP_BADGES.filter((b) => newBadges.includes(b.id));
  const label = (l: L) => tr(l);

  return createPortal(
    <div
      className="fixed inset-0 z-[2100] flex items-center justify-center bg-slate-900/55 backdrop-blur-[3px] p-6"
      onClick={onDone}
      role="dialog"
      aria-modal="true"
      aria-label={S("stampBang")}
    >
      <div className="flex flex-col items-center text-center text-white" onClick={(e) => e.stopPropagation()}>
        <div className="relative w-48 h-48">
          <span className="animate-stamp-ring absolute inset-0 rounded-full border-4" style={{ borderColor: color }} aria-hidden />
          <div
            className="animate-stamp absolute inset-0 rounded-full flex flex-col items-center justify-center border-[6px] border-double bg-white"
            style={{ borderColor: color, color }}
          >
            <span className="text-5xl leading-none" aria-hidden>{spot.emoji}</span>
            <span className="mt-2 px-4 text-[15px] font-extrabold leading-tight">{tr(spot.name)}</span>
            <span className="mt-1 text-[11px] font-semibold tabular-nums opacity-80">
              {new Date().toLocaleDateString()} {mode === "demo" ? `· ${S("demoTag")}` : ""}
            </span>
          </div>
        </div>

        <p className="animate-fade-up mt-6 text-3xl font-extrabold drop-shadow">{S("stampBang")}</p>
        <p className="animate-fade-up mt-1 text-white/90 font-semibold">
          {tr(REGION_LABELS[region.region])} {region.done}/{region.total}
        </p>

        {badgeList.length > 0 && (
          <div className="animate-fade-up mt-4 flex flex-wrap justify-center gap-2">
            {badgeList.map((b) => (
              <span key={b.id} className="inline-flex items-center gap-1.5 rounded-full bg-amber-300 text-amber-950 px-3 py-1.5 text-sm font-bold">
                <span aria-hidden>{b.emoji}</span>
                {S("newBadge")} · {label(b.name)}
              </span>
            ))}
          </div>
        )}

        <button
          type="button"
          onClick={onDone}
          autoFocus
          className="animate-fade-up mt-6 h-12 px-6 rounded-2xl bg-white text-ink font-bold hover:bg-slate-100"
        >
          {S("openStory")} →
        </button>
      </div>
    </div>,
    document.body,
  );
}
