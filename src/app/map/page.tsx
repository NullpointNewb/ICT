"use client";

import { Camera, ChevronDown, Database, Info, Landmark, LocateFixed, Map as MapIcon, MapPin, Phone, ShieldCheck } from "lucide-react";
import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { DATA_CHECKED_AT, PLACES, PLACE_CATEGORIES, REGION_CENTERS, type Place, type PlaceCategory } from "@/data/places";
import { useApp } from "@/lib/app-context";
import { Card, ExternalLink, Skeleton } from "@/components/ui";
import { PLACE_PHOTOS, roadviewUrl } from "@/data/place-photos";
import { PLACE_GLYPH } from "@/components/place-glyph";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { MapAppLinks } from "@/components/MapAppLinks";
import { MapSearch } from "@/components/MapSearch";
import type { SearchedPin } from "@/components/LeafletMap";
import type { GeocodeResult } from "@/app/api/geocode/route";
import { useHashChange } from "@/lib/use-hash";
import { REGION_LABELS, type Region } from "@/lib/i18n";

const LeafletMap = dynamic(() => import("@/components/LeafletMap"), {
  ssr: false,
  loading: () => <Skeleton className="h-full w-full rounded-none" />,
});

type LatLng = { lat: number; lng: number };

function distanceKm(a: LatLng, b: LatLng) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

export default function MapPage() {
  const { t, tr, region, setRegion } = useApp();
  const [category, setCategory] = useState<PlaceCategory | "all">("all");
  const [selected, setSelected] = useState<{ id: string; region: string } | null>(null);
  const [searched, setSearched] = useState<SearchedPin | null>(null);
  const [me, setMe] = useState<LatLng | null>(null);
  const [locating, setLocating] = useState(false);
  const [locError, setLocError] = useState(false);
  const itemRefs = useRef(new Map<string, HTMLLIElement>());
  const mapBoxRef = useRef<HTMLDivElement>(null);
  // 검색창에서 고른 경우에는 목록 대신 지도가 보이도록 스크롤한다.
  const pickedFromSearch = useRef(false);

  const places = useMemo(() => {
    const list = PLACES.filter((p) => (region === "all" || p.region === region) && (category === "all" || p.category === category));
    return me ? [...list].sort((a, b) => distanceKm(me, a) - distanceKm(me, b)) : list;
  }, [region, category, me]);

  // 지역을 바꾸면 이전 선택은 무시하고 지역 중심으로 이동한다.
  const selectedPlace = selected && selected.region === region ? PLACES.find((p) => p.id === selected.id) : undefined;
  // 고른 곳이 없으면 지도는 지금 목록의 장소들이 꽉 차게 맞춘다 (LeafletMap).
  const focus = searched
    ? { lat: searched.lat, lng: searched.lng, zoom: 16 }
    : selectedPlace
      ? { lat: selectedPlace.lat, lng: selectedPlace.lng, zoom: 16 }
      : me
        ? { ...me, zoom: 12 }
        : null;
  const counts = useMemo(() => {
    const inRegion = PLACES.filter((p) => region === "all" || p.region === region);
    const by: Record<string, number> = { all: inRegion.length };
    for (const p of inRegion) by[p.category] = (by[p.category] ?? 0) + 1;
    return by;
  }, [region]);

  const select = (id: string) => {
    setSearched(null);
    setSelected({ id, region });
  };

  function scrollToMap() {
    // 모바일에서는 지도가 화면 밖에 있을 수 있으므로 지도로 올려준다.
    if (window.matchMedia("(max-width: 1023px)").matches) {
      mapBoxRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  }

  function pickPlaceFromSearch(id: string) {
    const place = PLACES.find((p) => p.id === id);
    if (!place) return;
    // 다른 지역·분류의 장소를 골랐다면 보이도록 필터를 풀어준다.
    const nextRegion = region === "all" || place.region === region ? region : place.region;
    if (nextRegion !== region) setRegion(nextRegion);
    if (category !== "all" && category !== place.category) setCategory("all");
    pickedFromSearch.current = true;
    setSearched(null);
    setSelected({ id, region: nextRegion });
    scrollToMap();
  }

  // 통합 검색에서 장소를 고르면 #place=장소id 로 들어온다.
  // 생활 가이드의 '병원' 카드처럼 #cat=hospital 로 들어오면 그 분류만 보여준다.
  useHashChange((hash) => {
    if (hash.startsWith("place=")) pickPlaceFromSearch(hash.slice("place=".length));
    const cat = hash.startsWith("cat=") ? PLACE_CATEGORIES.find((c) => c.id === hash.slice("cat=".length)) : undefined;
    if (cat) setCategory(cat.id);
  });

  function pickSearchResult(r: GeocodeResult) {
    setSelected(null);
    setSearched(r);
    scrollToMap();
  }

  // 지도에서 고른 장소가 목록에서도 보이게 스크롤한다.
  useEffect(() => {
    if (!selectedPlace) return;
    if (pickedFromSearch.current) {
      pickedFromSearch.current = false;
      return;
    }
    itemRefs.current.get(selectedPlace.id)?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }, [selectedPlace]);

  function locate() {
    if (me) {
      setMe(null);
      return;
    }
    if (!navigator.geolocation) {
      setLocError(true);
      return;
    }
    setLocating(true);
    setLocError(false);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setMe({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setSelected(null);
        setLocating(false);
      },
      () => {
        setLocError(true);
        setLocating(false);
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 },
    );
  }

  return (
    <div>
      <MiniAppHeader icon={MapIcon} color={SERVICE_BY_ID.map.color} tint="from-sky-100" title={t("navMap")} desc={t("tipKoreanApps")} />

      <MapSearch onPickPlace={pickPlaceFromSearch} onPickResult={pickSearchResult} />

      <section aria-label={t("mapWhatFind")} className="mb-4">
        <div className="flex items-center justify-between gap-2 mb-2">
          <h2 className="font-bold text-[15px]">{t("mapWhatFind")}</h2>
          <button
            type="button"
            onClick={locate}
            aria-pressed={!!me}
            className={`inline-flex items-center gap-1.5 h-9 rounded-full px-3.5 text-sm border transition-colors ${
              me
                ? "bg-brand-600 border-brand-600 text-white font-semibold"
                : "bg-white border-slate-200 text-slate-700 hover:border-brand-200"
            }`}
          >
            <LocateFixed size={15} aria-hidden />
            {locating ? t("locating") : t("nearMe")}
          </button>
        </div>
        <ul className="grid grid-cols-5 gap-1.5 sm:gap-2">
          {[{ id: "all" as const, label: null, color: "#334155" }, ...PLACE_CATEGORIES].map((c) => {
            const Glyph = PLACE_GLYPH[c.id];
            const on = category === c.id;
            return (
              <li key={c.id}>
                <button
                  type="button"
                  onClick={() => {
                    setCategory(c.id);
                    setSelected(null);
                    setSearched(null);
                  }}
                  aria-pressed={on}
                  className={`w-full h-full flex flex-col items-center gap-1.5 rounded-2xl border px-1 pt-2.5 pb-2 transition-colors ${
                    on ? "bg-white shadow-card" : "bg-white/60 border-slate-200/80 hover:bg-white"
                  }`}
                  style={on ? { borderColor: c.color, boxShadow: `inset 0 0 0 1px ${c.color}` } : undefined}
                >
                  <span
                    className="w-10 h-10 sm:w-12 sm:h-12 rounded-full flex items-center justify-center"
                    style={{ background: on ? c.color : `${c.color}18`, color: on ? "#fff" : c.color }}
                    aria-hidden
                  >
                    <Glyph size={22} weight={on ? "fill" : "duotone"} />
                  </span>
                  <span className="text-[12px] sm:text-[13px] font-semibold leading-tight text-center text-slate-800 ko-keep line-clamp-2">
                    {c.label ? tr(c.label) : t("all")}
                  </span>
                  <span className="text-[11px] text-slate-500 tabular-nums leading-none">{counts[c.id] ?? 0}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </section>
      {locError && <p className="text-sm text-coral-600 -mt-2 mb-3">{t("locationFailed")}</p>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div className="relative lg:sticky lg:top-[8.5rem] lg:self-start">
          {/* 지역 탭: 동남권 전체를 한꺼번에 보면 핀이 겹치므로 지역을 바로 좁힐 수 있게 지도 위에 둔다. */}
          <div
            role="group"
            aria-label={t("region")}
            className="absolute bottom-7 left-2.5 z-[500] flex rounded-full bg-white/95 p-1 shadow-card border border-slate-200 text-[13px]"
          >
            {(["all", "busan", "ulsan", "gyeongnam"] as Region[]).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => {
                  setRegion(r);
                  setSelected(null);
                  setSearched(null);
                }}
                aria-pressed={region === r}
                className={`h-8 rounded-full px-3 font-semibold transition-colors ${region === r ? "bg-ink text-white" : "text-slate-600 hover:bg-slate-100"}`}
              >
                {r === "all" ? t("all") : tr(REGION_LABELS[r])}
              </button>
            ))}
          </div>
          <div
            ref={mapBoxRef}
            className="h-[46vh] min-h-[300px] lg:h-[calc(100dvh-14rem)] rounded-2xl overflow-hidden border border-slate-200 shadow-card relative z-0 scroll-mt-20"
          >
            <LeafletMap
              places={places}
              start={REGION_CENTERS[region]}
              focus={focus}
              selectedId={selectedPlace?.id ?? null}
              onSelect={select}
              me={me}
              searched={searched}
            />
          </div>
        </div>

        <div>
          <p className="text-sm text-slate-500 mb-2">
            {places.length} {t("places")}
          </p>
          <ul className="space-y-2.5">
            {places.map((p) => (
              <li
                key={p.id}
                ref={(el) => {
                  if (el) itemRefs.current.set(p.id, el);
                  else itemRefs.current.delete(p.id);
                }}
                className="scroll-mt-36"
              >
                <PlaceCard
                  place={p}
                  active={selectedPlace?.id === p.id}
                  distance={me ? distanceKm(me, p) : null}
                  onSelect={() => (selectedPlace?.id === p.id ? setSelected(null) : select(p.id))}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <SourcesCard />
    </div>
  );
}

/**
 * 장소 카드.
 * 접힌 상태: 건물 사진(작게) + 분류·이름·한 줄 설명 → 훑어보기 쉽게.
 * 고른 상태: 큰 건물 사진, 주소·전화, 지도 앱·거리뷰 버튼, 출처.
 */
function PlaceCard({
  place: p,
  active,
  distance,
  onSelect,
}: {
  place: Place;
  active: boolean;
  distance: number | null;
  onSelect: () => void;
}) {
  const { t, tr } = useApp();
  const cat = PLACE_CATEGORIES.find((c) => c.id === p.category)!;
  const Glyph = PLACE_GLYPH[p.category];
  const photo = PLACE_PHOTOS[p.id];

  return (
    <div
      className={`rounded-2xl border bg-white shadow-card overflow-hidden transition-shadow ${
        active ? "ring-4 ring-brand-100" : "border-slate-200/70"
      }`}
      style={active ? { borderColor: cat.color } : undefined}
    >
      <button type="button" onClick={onSelect} aria-expanded={active} className="w-full text-left flex gap-3 p-3">
        <span className="relative w-[84px] h-[84px] shrink-0 overflow-hidden rounded-xl" style={{ background: `${cat.color}14` }}>
          {photo ? (
            <Image src={photo.src} alt="" fill sizes="84px" className="object-cover" />
          ) : (
            <span className="absolute inset-0 flex items-center justify-center" style={{ color: cat.color }} aria-hidden>
              <Glyph size={34} weight="duotone" />
            </span>
          )}
          <span
            className="absolute left-1 top-1 w-6 h-6 rounded-full flex items-center justify-center text-white ring-2 ring-white"
            style={{ background: cat.color }}
            aria-hidden
          >
            <Glyph size={13} weight="fill" />
          </span>
        </span>
        <span className="flex-1 min-w-0">
          <span className="flex items-center gap-2 text-xs">
            <span className="font-semibold shrink-0" style={{ color: cat.color }}>
              {tr(cat.label)}
            </span>
            <span className="text-slate-500 truncate">{tr(p.area)}</span>
          </span>
          <span className="block font-bold mt-1 leading-snug line-clamp-2">{tr(p.name)}</span>
          <span className="flex items-center gap-2 mt-1">
            {distance !== null && (
              <span className="shrink-0 text-xs font-semibold text-brand-700 tabular-nums">{distance.toFixed(1)} km</span>
            )}
            <span className="text-[13px] text-slate-500 truncate">{p.address ?? tr(p.note)}</span>
          </span>
        </span>
        <ChevronDown
          size={18}
          className={`shrink-0 self-center text-slate-400 transition-transform ${active ? "rotate-180" : ""}`}
          aria-hidden
        />
      </button>

      {active && (
        <div className="px-3 pb-3">
          {photo ? (
            <figure className="m-0">
              <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-slate-100">
                <Image
                  src={photo.src}
                  alt={`${tr(p.name)} — ${t("photoBy")}`}
                  fill
                  sizes="(min-width: 1024px) 400px, 100vw"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-1 text-[11px] text-slate-500">
                {t("photoBy")}:{" "}
                <a href={photo.url} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
                  {photo.author} · {photo.license} · Wikimedia Commons
                </a>
              </figcaption>
            </figure>
          ) : (
            <a
              href={roadviewUrl(p.lat, p.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center justify-center gap-1.5 aspect-[16/9] rounded-xl border border-dashed border-slate-300 bg-slate-50 text-center hover:bg-slate-100"
            >
              <Camera size={28} className="text-slate-400" aria-hidden />
              <span className="text-sm text-slate-500">{t("noPhotoYet")}</span>
              <span className="inline-flex items-center h-9 rounded-full bg-ink px-4 text-[13px] font-semibold text-white">
                {t("streetView")}
              </span>
            </a>
          )}

          <p className="text-sm text-slate-700 mt-3 leading-relaxed">{tr(p.note)}</p>

          {(p.address || p.jurisdiction || p.phone) && (
            <dl className="mt-3 space-y-1.5 text-sm rounded-xl bg-slate-50 p-3">
              {p.address && (
                <div className="flex gap-2">
                  <dt className="shrink-0 text-slate-500 flex items-center gap-1">
                    <MapPin size={14} aria-hidden />
                    {t("address")}
                  </dt>
                  <dd className="text-slate-800">{p.address}</dd>
                </div>
              )}
              {p.jurisdiction && (
                <div className="flex gap-2">
                  <dt className="shrink-0 text-slate-500 flex items-center gap-1">
                    <Landmark size={14} aria-hidden />
                    {t("jurisdiction")}
                  </dt>
                  <dd className="text-slate-800">{tr(p.jurisdiction)}</dd>
                </div>
              )}
              {p.phone && (
                <div className="flex gap-2">
                  <dt className="shrink-0 text-slate-500 flex items-center gap-1">
                    <Phone size={14} aria-hidden />
                    {t("phone")}
                  </dt>
                  <dd>
                    <a href={`tel:${p.phone}`} className="text-brand-600 font-medium hover:underline tabular-nums">
                      {p.phone}
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          )}

          {photo && (
            <a
              href={roadviewUrl(p.lat, p.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex items-center justify-center gap-2 h-10 rounded-xl border border-slate-200 bg-white text-[13px] font-semibold text-slate-700 hover:bg-slate-50"
            >
              <Camera size={16} aria-hidden />
              {t("streetView")}
            </a>
          )}
          <div className={photo ? "mt-1.5" : "mt-3"}>
            <MapAppLinks query={p.query} />
          </div>

          <div className="mt-3 pt-3 border-t border-dashed border-slate-200 space-y-1 text-xs text-slate-500">
            <p className="flex gap-1.5">
              <ShieldCheck size={13} className="mt-px shrink-0" aria-hidden />
              <span>
                {t("infoSource")}:{" "}
                <a
                  href={p.source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-700 underline underline-offset-2 hover:text-brand-700"
                >
                  {tr(p.source.name)}
                </a>
              </span>
            </p>
            <p className="flex gap-1.5">
              <MapPin size={13} className="mt-px shrink-0" aria-hidden />
              <span>
                {t("pinSource")}: {p.precision === "poi" ? t("precisionPoi") : t("precisionStreet")}
              </span>
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

function SourcesCard() {
  const { t } = useApp();
  return (
    <Card className="mt-8 bg-slate-50 border-slate-200">
      <h2 className="flex items-center gap-2 font-bold mb-3">
        <Database size={18} className="text-brand-600" aria-hidden />
        {t("sources")}
        <span className="ml-auto text-xs font-normal text-slate-500">
          {t("checkedOn")}: {DATA_CHECKED_AT}
        </span>
      </h2>
      <ul className="space-y-2 text-sm text-slate-700">
        <li>
          <ExternalLink href="https://www.openstreetmap.org/copyright">{t("sourceTiles")}</ExternalLink>
        </li>
        <li>
          <ExternalLink href="https://nominatim.org">{t("sourceCoords")}</ExternalLink>
        </li>
        <li>{t("sourceInfo")}</li>
        <li>{t("sourcePhotos")}</li>
        <li className="flex gap-1.5 text-slate-600">
          <Info size={15} className="mt-0.5 shrink-0" aria-hidden />
          {t("sourceApps")}
        </li>
        <li className="flex gap-1.5 text-slate-600">
          <Info size={15} className="mt-0.5 shrink-0" aria-hidden />
          {t("mapNote")}
        </li>
      </ul>
    </Card>
  );
}
