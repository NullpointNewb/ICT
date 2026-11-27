"use client";

/**
 * 생활 가이드 > 교통: 지역별 교통수단 카드 + 상세 팝업.
 * 내용은 src/data/transport.ts 에 있고, 이 파일은 화면만 그린다.
 */

import { useState } from "react";
import {
  Bike,
  Bus,
  BusFront,
  ChevronRight,
  Clock,
  Coins,
  CreditCard,
  ExternalLink as ExternalIcon,
  Footprints,
  Lightbulb,
  Map as MapIcon,
  MapPin,
  Radio,
  Route,
  TicketPercent,
  TrainFront,
  TrainFrontTunnel,
  TrainTrack,
  TramFront,
  TriangleAlert,
  type LucideIcon,
} from "lucide-react";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS, type L, type PlaceRegion } from "@/lib/i18n";
import {
  IMAGE_CREDITS,
  TRANSPORT_BY_REGION,
  TRANSPORT_CHECKED_AT,
  TRANSPORT_MODES,
  type TransportKind,
  type TransportMode,
} from "@/data/transport";
import { stationName } from "@/data/stations";
import { Chip, ChipRow } from "@/components/ui";
import { BulletList, DetailSection, LinkButton, ZoomableImage } from "@/components/info";
import { Sheet } from "@/components/Sheet";

export const KIND_ICON: Record<TransportKind, LucideIcon> = {
  metro: TrainFrontTunnel,
  lrt: TramFront,
  commuter: TrainFront,
  bus: BusFront,
  intercity: Bus,
  ktx: TrainFront,
  rail: TrainTrack,
  bike: Bike,
  pass: TicketPercent,
};

const REGIONS: PlaceRegion[] = ["busan", "ulsan", "gyeongnam"];

/**
 * 노선 표시: 노선색 원 안에 번호/약칭을 넣는다.
 * 색만으로 구분하지 않도록 번호·이름을 항상 함께 보여준다.
 */
export function LineBadge({ mode, size = "md" }: { mode: TransportMode; size?: "sm" | "md" }) {
  const Icon = KIND_ICON[mode.kind];
  const box = size === "sm" ? "w-9 h-9 text-sm" : "w-11 h-11 text-base";
  return (
    <span
      className={`${box} shrink-0 rounded-full inline-flex items-center justify-center font-extrabold text-white ring-2 ring-white shadow-sm`}
      style={{ backgroundColor: mode.color }}
      aria-hidden
    >
      {mode.lineLabel ?? <Icon size={size === "sm" ? 18 : 22} />}
    </span>
  );
}

export function TransportGuide() {
  const { t, tr, region } = useApp();
  // 지역 탭: 처음엔 전역 지역 설정을 따르고(전체면 부산), 탭을 누르면 이 화면에서만 바꾼다.
  const [tab, setTab] = useState<PlaceRegion | null>(null);
  const current: PlaceRegion = tab ?? (region === "all" ? "busan" : region);
  const [open, setOpen] = useState<TransportMode | null>(null);
  // 노선보기를 펼친 교통수단 (한 번에 하나)
  const [routeId, setRouteId] = useState<string | null>(null);

  return (
    <div>
      <p className="-mt-1 mb-3 text-sm text-slate-500">{t("transportIntro")}</p>
      <ChipRow>
        {REGIONS.map((r) => (
          <Chip key={r} active={current === r} onClick={() => setTab(r)}>
            <MapPin size={14} aria-hidden />
            {tr(REGION_LABELS[r])}
          </Chip>
        ))}
      </ChipRow>

      <ul className="space-y-3" aria-label={tr(REGION_LABELS[current])}>
        {TRANSPORT_BY_REGION[current].map((id) => {
          const m = TRANSPORT_MODES[id];
          const showing = routeId === id && !!m.route;
          return (
            <li key={id}>
              <div className="flex items-stretch gap-2">
                <ModeBar mode={m} onOpen={() => setOpen(m)} />
                {m.route && (
                  <button
                    type="button"
                    onClick={() => setRouteId(showing ? null : id)}
                    aria-expanded={showing}
                    aria-controls={`route-${id}`}
                    aria-label={`${tr(m.name)} ${showing ? t("hideRoute") : t("viewRoute")}`}
                    className="w-16 sm:w-20 shrink-0 flex flex-col items-center justify-center gap-1.5 rounded-2xl border-2 bg-white text-xs sm:text-sm font-bold text-ink shadow-card transition-colors hover:bg-slate-50"
                    style={{ borderColor: m.color }}
                  >
                    <Route size={20} style={{ color: m.color }} aria-hidden />
                    <span className="ko-keep text-center leading-tight">{showing ? t("hideRoute") : t("viewRoute")}</span>
                  </button>
                )}
              </div>
              {showing && <RouteStrip id={`route-${id}`} mode={m} />}
            </li>
          );
        })}
      </ul>

      <TransportDetail mode={open} onClose={() => setOpen(null)} />

      {/* CC BY-SA 저작자 표시 (노선도) */}
      <details className="mt-4 text-xs text-slate-500">
        <summary className="cursor-pointer hover:text-slate-700">{t("imageCredits")}</summary>
        <ul className="mt-1.5 space-y-0.5">
          {IMAGE_CREDITS.map((c) => (
            <li key={c.url}>
              <a href={c.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-700 break-all">
                {decodeURIComponent(c.url.split("File:")[1] ?? c.url).replace(/_/g, " ")}
              </a>{" "}
              — {c.author}, {c.license}
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/**
 * 노선색으로 칠한 긴 직사각형. 요금·운영 시간을 흰 칸 안에 줄별로 나눠 한눈에 보이게 한다.
 * 누르면 자세한 안내 팝업이 열린다.
 */
function ModeBar({ mode: m, onOpen }: { mode: TransportMode; onOpen: () => void }) {
  const { t, tr } = useApp();
  const Icon = KIND_ICON[m.kind];
  const lines = (v?: L) => (v ? tr(v).split(" · ") : null);
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="flex-1 min-w-0 rounded-2xl px-3 py-2.5 text-left text-white shadow-card transition hover:brightness-105"
      style={{ backgroundColor: m.color }}
    >
      <span className="flex items-center gap-2.5">
        <span
          className="w-8 h-8 shrink-0 rounded-full bg-white inline-flex items-center justify-center text-sm font-extrabold"
          style={{ color: m.color }}
          aria-hidden
        >
          {m.lineLabel ?? <Icon size={18} />}
        </span>
        <span className="min-w-0 flex-1 [text-shadow:0_1px_2px_rgb(0_0_0/0.3)]">
          <span className="block font-bold text-[15px] sm:text-base leading-snug ko-keep">{tr(m.name)}</span>
          <span className="block text-xs text-white/95 leading-snug truncate">{tr(m.short)}</span>
        </span>
        <ChevronRight size={20} className="shrink-0 text-white/90" aria-hidden />
      </span>
      <span className={`mt-2 grid gap-1.5 ${m.kind === "pass" ? "" : "sm:grid-cols-2"}`}>
        <BarFact icon={Coins} label={t("fare")} lines={lines(m.fare)} />
        {/* 환급 제도(동백패스)에는 운영 시간이 없다 */}
        {m.kind !== "pass" && <BarFact icon={Clock} label={t("hours")} lines={lines(m.hours)} />}
      </span>
      <span className="sr-only"> — {t("details")}</span>
    </button>
  );
}

function BarFact({ icon: Icon, label, lines }: { icon: LucideIcon; label: string; lines: string[] | null }) {
  const { t } = useApp();
  return (
    // 라벨을 내용 왼쪽에 두어 줄 수를 줄인다
    <span className="flex items-start gap-2 rounded-lg bg-white/95 px-2.5 py-1.5 text-ink">
      <span className="mt-px flex shrink-0 items-center gap-1 text-[11px] font-semibold text-slate-500">
        <Icon size={12} aria-hidden />
        {label}
      </span>
      <span className="min-w-0 flex-1">
        {lines ? (
          lines.map((l) => (
            <span key={l} className="block text-xs sm:text-[13px] font-bold leading-snug ko-keep">
              {l}
            </span>
          ))
        ) : (
          <span className="block text-xs text-slate-500">{t("checkOfficial")}</span>
        )}
      </span>
    </span>
  );
}

/**
 * 노선 하나를 한 줄로 그린다. 역마다 노선색 동그라미, 환승역에는 갈아탈 노선색 동그라미를 겹쳐 그린다.
 * 역이 많으면 옆으로 밀어서 본다.
 */
function RouteStrip({ id, mode: m }: { id: string; mode: TransportMode }) {
  const { t, tr, lang } = useApp();
  const stops = m.route ?? [];
  const last = stops.length - 1;
  // 한국어가 아닌 언어를 고르면 한국어 역 이름 아래에 그 언어 이름을 함께 쓴다 (역 표지판은 한국어라 둘 다 필요)
  const local = (ko: string) => (lang === "ko" ? null : tr(stationName(ko)));
  const both = (ko: string) => (local(ko) ? `${ko} (${local(ko)})` : ko);
  return (
    <div id={id} className="mt-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-card">
      <p className="mb-2 flex items-center justify-between gap-2 text-xs text-slate-500">
        <span className="font-bold text-ink ko-keep">
          {stops[0] && both(stops[0].name)} ↔ {stops[last] && both(stops[last].name)}
        </span>
        <span className="shrink-0 tabular-nums">
          {stops.length}
          {t("routeStationCount")}
        </span>
      </p>
      <div className="overflow-x-auto pb-2">
        <ol className="flex w-max">
          {stops.map((s, i) => {
            const others = (s.transfers ?? []).map((tid) => TRANSPORT_MODES[tid]).filter(Boolean);
            const end = i === 0 || i === last;
            return (
              <li key={`${s.name}-${i}`} className={`relative flex shrink-0 flex-col items-center ${lang === "ko" ? "w-14" : "w-[4.75rem]"}`}>
                {/* 역과 역을 잇는 노선색 선 */}
                <span
                  aria-hidden
                  className="absolute top-[9px] h-1.5"
                  style={{ backgroundColor: m.color, left: i === 0 ? "50%" : 0, right: i === last ? "50%" : 0 }}
                />
                <span className="relative z-10 flex h-6 items-center" title={others.length ? others.map((o) => tr(o.name)).join(", ") : undefined}>
                  <span
                    aria-hidden
                    className={`rounded-full bg-white ${others.length || end ? "w-5 h-5 border-4" : "w-4 h-4 border-[3px]"}`}
                    style={{ borderColor: m.color }}
                  />
                  {others.map((o) => (
                    <span
                      key={o.id}
                      aria-hidden
                      className="-ml-2 w-5 h-5 rounded-full ring-2 ring-white inline-flex items-center justify-center text-[10px] font-extrabold text-white"
                      style={{ backgroundColor: o.color }}
                    >
                      {o.lineLabel}
                    </span>
                  ))}
                </span>
                <span className={`mt-1.5 px-0.5 text-center text-[11px] leading-tight break-all ${end || others.length ? "font-bold text-ink" : "text-slate-600"}`}>
                  <span lang="ko">{s.name}</span>
                </span>
                {local(s.name) && (
                  <span className="mt-0.5 px-0.5 text-center text-[10px] leading-tight text-slate-500 break-words">{local(s.name)}</span>
                )}
                {others.length > 0 && (
                  <span className="sr-only">
                    ({t("transferTo")}: {others.map((o) => tr(o.name)).join(", ")})
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}

function TransportDetail({ mode, onClose }: { mode: TransportMode | null; onClose: () => void }) {
  const { t, tr } = useApp();
  const m = mode;
  return (
    <Sheet
      open={!!m}
      onClose={onClose}
      size="lg"
      title={m ? tr(m.name) : ""}
      titleIcon={m && <LineBadge mode={m} size="sm" />}
      closeLabel={t("close")}
    >
      {m && (
        <div>
          {/* 핵심 정보: 요금·시간을 맨 위에 크게 */}
          <div className={`grid gap-2 mb-4 ${m.kind === "pass" ? "grid-cols-1" : "grid-cols-2"}`}>
            <QuickFact icon={Coins} label={t("fare")} value={m.fare ? tr(m.fare) : null} />
            {/* 환급 제도(동백패스)에는 운영 시간이 없다 */}
            {m.kind !== "pass" && <QuickFact icon={Clock} label={t("hours")} value={m.hours ? tr(m.hours) : null} />}
          </div>

          <DetailSection icon={MapIcon} label={t("routeMap")}>
            {m.map ? (
              <>
                <ZoomableImage
                  src={m.map.src}
                  alt={tr(m.map.alt)}
                  width={m.map.width}
                  height={m.map.height}
                  labels={{ zoomIn: t("zoomIn"), zoomOut: t("zoomOut"), reset: t("zoomReset"), hint: t("zoomHint") }}
                />
                <p className="mt-1 text-xs text-slate-500">{t("communityMapNote")}</p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {m.map.credit.author} ·{" "}
                  <a href={m.map.credit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">
                    {m.map.credit.license}
                  </a>
                </p>
              </>
            ) : (
              <div className="flex items-center gap-3 rounded-xl border border-dashed border-slate-300 p-3">
                <Route size={28} className="shrink-0 text-slate-400" aria-hidden />
                <p className="flex-1 text-sm text-slate-600">{t("noMapImage")}</p>
              </div>
            )}
            {m.mapUrl && (
              <div className="mt-2">
                <LinkButton href={m.mapUrl} icon={ExternalIcon}>
                  {t("viewOfficialMap")}
                </LinkButton>
              </div>
            )}
          </DetailSection>

          <DetailSection icon={MapPin} label={t("mainArea")}>
            {tr(m.area)}
          </DetailSection>

          {m.stations && (
            <DetailSection icon={TrainFront} label={t("keyStations")}>
              {tr(m.stations)}
            </DetailSection>
          )}

          <DetailSection icon={Footprints} label={t("howToUse")}>
            <BulletList numbered items={m.howTo.map(tr)} />
          </DetailSection>

          <DetailSection icon={CreditCard} label={t("payCard")}>
            {tr(m.card)}
          </DetailSection>

          {m.tips && m.tips.length > 0 && (
            <DetailSection icon={TriangleAlert} label={t("goodToKnow")} tone="text-amber-700">
              <div className="rounded-xl bg-amber-50 px-3 py-2.5">
                <BulletList items={m.tips.map(tr)} />
              </div>
            </DetailSection>
          )}

          <DetailSection icon={Radio} label={t("officialAndLive")}>
            <div className="flex flex-wrap gap-2">
              {m.links.map((l) => (
                <LinkButton key={l.url} href={l.url} icon={l.live ? Radio : ExternalIcon}>
                  {tr(l.label)}
                </LinkButton>
              ))}
            </div>
          </DetailSection>

          <p className="mt-3 flex gap-1.5 text-xs text-slate-500">
            <Lightbulb size={14} className="shrink-0 mt-px" aria-hidden />
            <span>
              {t("infoCheckedOn")} ({TRANSPORT_CHECKED_AT})
            </span>
          </p>
        </div>
      )}
    </Sheet>
  );
}

/** 요금·시간 요약. 확인된 공식 정보가 없으면 지어내지 않고 '공식 사이트 확인'을 보여준다. */
function QuickFact({ icon: Icon, label, value }: { icon: LucideIcon; label: string; value: string | null }) {
  const { t } = useApp();
  return (
    <div className="rounded-xl bg-brand-50/70 border border-brand-100 p-3">
      <p className="flex items-center gap-1 text-xs font-semibold text-brand-700">
        <Icon size={14} aria-hidden />
        {label}
      </p>
      <p className={`mt-1 leading-snug ko-keep ${value ? "font-bold text-ink text-[15px]" : "text-sm text-slate-500"}`}>
        {value ?? t("checkOfficial")}
      </p>
    </div>
  );
}
