"use client";

import { Database, Info, Landmark, LocateFixed, Map as MapIcon, MapPin, Phone, ShieldCheck } from "lucide-react";
import dynamic from "next/dynamic";
import { useEffect, useMemo, useRef, useState } from "react";
import { DATA_CHECKED_AT, PLACES, PLACE_CATEGORIES, REGION_CENTERS, type Place, type PlaceCategory } from "@/data/places";
import { useApp } from "@/lib/app-context";
import { Card, Chip, ChipRow, ExternalLink, Skeleton } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { SERVICE_BY_ID } from "@/lib/services";
import { MapAppLinks } from "@/components/MapAppLinks";
import { MapSearch } from "@/components/MapSearch";
import type { SearchedPin } from "@/components/LeafletMap";
import type { GeocodeResult } from "@/app/api/geocode/route";
import { useHashChange } from "@/lib/use-hash";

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
    const list = PLACES.filter(
      (p) => (region === "all" || p.region === region) && (category === "all" || p.category === category),
    );
    return me ? [...list].sort((a, b) => distanceKm(me, a) - distanceKm(me, b)) : list;
  }, [region, category, me]);

  // 지역을 바꾸면 이전 선택은 무시하고 지역 중심으로 이동한다.
  const selectedPlace = selected && selected.region === region ? PLACES.find((p) => p.id === selected.id) : undefined;
  const view = searched
    ? { lat: searched.lat, lng: searched.lng, zoom: 16 }
    : selectedPlace
      ? { lat: selectedPlace.lat, lng: selectedPlace.lng, zoom: 15 }
      : me
        ? { ...me, zoom: 11 }
        : REGION_CENTERS[region];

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

      <ChipRow>
        <Chip active={!!me} onClick={locate}>
          <LocateFixed size={15} aria-hidden />
          {locating ? t("locating") : t("nearMe")}
        </Chip>
        <span className="w-px bg-slate-200 shrink-0 my-1" aria-hidden />
        <Chip active={category === "all"} onClick={() => setCategory("all")}>
          {t("all")}
        </Chip>
        {PLACE_CATEGORIES.map((c) => (
          <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
            <span className="w-2.5 h-2.5 rounded-full ring-2 ring-white/70" style={{ background: c.color }} aria-hidden />
            {tr(c.label)}
          </Chip>
        ))}
      </ChipRow>
      {locError && <p className="text-sm text-coral-600 -mt-2 mb-3">{t("locationFailed")}</p>}

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[minmax(0,1fr)_400px]">
        <div
          ref={mapBoxRef}
          className="h-[42vh] min-h-[280px] lg:h-[calc(100dvh-14rem)] lg:sticky lg:top-[8.5rem] rounded-2xl overflow-hidden border border-slate-200 shadow-card relative z-0 scroll-mt-20"
        >
          <LeafletMap
            places={places}
            view={view}
            selectedId={selectedPlace?.id ?? null}
            onSelect={select}
            me={me}
            searched={searched}
          />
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
                  onSelect={() => select(p.id)}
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

  return (
    <div
      className={`rounded-2xl border bg-white p-4 shadow-card transition-shadow ${
        active ? "border-brand-500 ring-4 ring-brand-100" : "border-slate-200/70"
      }`}
    >
      <button type="button" onClick={onSelect} className="w-full text-left">
        <div className="flex items-center gap-2 text-xs">
          <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium" style={{ background: `${cat.color}14`, color: cat.color }}>
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: cat.color }} aria-hidden />
            {tr(cat.label)}
          </span>
          <span className="text-slate-500 truncate">{tr(p.area)}</span>
          {distance !== null && (
            <span className="ml-auto shrink-0 font-semibold text-brand-700 tabular-nums">{distance.toFixed(1)} km</span>
          )}
        </div>
        <p className="font-bold mt-1.5 leading-snug">{tr(p.name)}</p>
        <p className="text-sm text-slate-600 mt-1 leading-relaxed">{tr(p.note)}</p>
      </button>

      {(p.address || p.jurisdiction || p.phone) && (
        <dl className="mt-3 space-y-1 text-sm">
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

      <div className="mt-3">
        <MapAppLinks query={p.query} />
      </div>

      <div className="mt-3 pt-3 border-t border-dashed border-slate-200 space-y-1 text-xs text-slate-500">
        <p className="flex gap-1.5">
          <ShieldCheck size={13} className="mt-px shrink-0" aria-hidden />
          <span>
            {t("infoSource")}:{" "}
            <a href={p.source.url} target="_blank" rel="noopener noreferrer" className="text-slate-700 underline underline-offset-2 hover:text-brand-700">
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
