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
import { REGION_LABELS, type PlaceRegion } from "@/lib/i18n";
import {
  IMAGE_CREDITS,
  TRANSPORT_BY_REGION,
  TRANSPORT_CHECKED_AT,
  TRANSPORT_MODES,
  type TransportKind,
  type TransportMode,
} from "@/data/transport";
import { Chip, ChipRow } from "@/components/ui";
import { BulletList, CardGrid, DetailSection, InfoCard, LinkButton, SafeImage, ZoomableImage } from "@/components/info";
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
  // 지역 탭: 처음엔 전역 지역 설정을 따르고, 탭을 누르면 이 화면에서만 바꾼다.
  const [tab, setTab] = useState<PlaceRegion | "all" | null>(null);
  const current = tab ?? region;
  const regions = current === "all" ? REGIONS : [current];
  const [open, setOpen] = useState<TransportMode | null>(null);

  return (
    <div>
      <p className="-mt-1 mb-3 text-sm text-slate-500">{t("transportIntro")}</p>
      <ChipRow>
        <Chip active={current === "all"} onClick={() => setTab("all")}>
          {t("all")}
        </Chip>
        {REGIONS.map((r) => (
          <Chip key={r} active={current === r} onClick={() => setTab(r)}>
            <MapPin size={14} aria-hidden />
            {tr(REGION_LABELS[r])}
          </Chip>
        ))}
      </ChipRow>

      <div className="space-y-6">
        {regions.map((r) => (
          <section key={r} aria-labelledby={`transport-${r}`}>
            <h3 id={`transport-${r}`} className="mb-2.5 inline-flex items-center gap-1.5 rounded-full bg-brand-50 text-brand-700 text-sm font-bold px-3 py-1">
              <MapPin size={14} aria-hidden />
              {tr(REGION_LABELS[r])}
            </h3>
            <CardGrid cols={4}>
              {TRANSPORT_BY_REGION[r].map((id) => {
                const m = TRANSPORT_MODES[id];
                return (
                  <InfoCard
                    key={id}
                    media={
                      <div className="relative">
                        <SafeImage
                          src={m.photo?.src}
                          alt={m.photo ? tr(m.photo.alt) : tr(m.name)}
                          fallbackIcon={KIND_ICON[m.kind]}
                          fallbackColor={m.color}
                          sizes="(min-width: 1024px) 240px, (min-width: 640px) 45vw, 100vw"
                          className="aspect-[16/9]"
                        />
                        {/* 노선색 띠 */}
                        <span aria-hidden className="absolute inset-x-0 bottom-0 h-1.5" style={{ backgroundColor: m.color }} />
                      </div>
                    }
                    visual={<LineBadge mode={m} size="sm" />}
                    title={tr(m.name)}
                    summary={tr(m.short)}
                    onOpen={() => setOpen(m)}
                    openLabel={t("details")}
                  />
                );
              })}
            </CardGrid>
          </section>
        ))}
      </div>

      <TransportDetail mode={open} onClose={() => setOpen(null)} />

      {/* CC BY / CC BY-SA 저작자 표시 */}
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
          {/* 대표 사진 */}
          {m.photo && (
            <figure className="mb-4">
              <SafeImage
                src={m.photo.src}
                alt={tr(m.photo.alt)}
                fallbackIcon={KIND_ICON[m.kind]}
                fallbackColor={m.color}
                sizes="(min-width: 640px) 640px, 100vw"
                className="aspect-[16/9] rounded-xl"
              />
              <figcaption className="mt-1 text-[11px] text-slate-400">
                {t("photo")}: {m.photo.credit.author} ·{" "}
                <a href={m.photo.credit.url} target="_blank" rel="noopener noreferrer" className="underline hover:text-slate-600">
                  {m.photo.credit.license}
                </a>
              </figcaption>
            </figure>
          )}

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
