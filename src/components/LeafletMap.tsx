"use client";

import "leaflet/dist/leaflet.css";
import L from "leaflet";
import type { CircleMarker as LeafletCircleMarker, Marker as LeafletMarker } from "leaflet";
import { Camera, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useMemo, useRef, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { CircleMarker, MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import { PLACE_PHOTOS, roadviewUrl } from "@/data/place-photos";
import { PLACE_CATEGORIES, type Place, type PlaceCategory } from "@/data/places";
import { useApp } from "@/lib/app-context";
import { useRemountKey } from "@/lib/use-remount-key";
import type { Region } from "@/lib/i18n";
import { DONGNAM_BOUNDS, DONGNAM_MAX_BOUNDS, DongnamFrame, regionBounds } from "./DongnamFrame";
import { MapAppLinks } from "./MapAppLinks";
import { PLACE_GLYPH } from "./place-glyph";

type View = { lat: number; lng: number; zoom: number };
export type SearchedPin = { id: string; name: string; address: string; lat: number; lng: number };

/**
 * 지도 시점.
 * - focus가 있으면(장소 선택·검색·내 위치) 그곳으로 날아간다.
 * - 없으면 지금 보이는 장소들이 화면에 꽉 차게 맞춘다. 동남권 전체를 멀리서 보여주는 대신
 *   고른 분류·지역의 장소만 크게 보이게 하기 위해서다.
 * - 보이는 장소가 없으면 고른 시·도(또는 동남권 전체)가 화면에 꼭 맞게 보이게 한다.
 */
function MapCamera({ focus, places, region }: { focus: View | null; places: Place[]; region: Region }) {
  const map = useMap();
  const placeKey = places.map((p) => p.id).join(",");
  useEffect(() => {
    if (focus) {
      map.flyTo([focus.lat, focus.lng], focus.zoom, { duration: 0.6 });
      return;
    }
    if (places.length === 0) {
      map.flyToBounds(regionBounds(region), { padding: [12, 12], duration: 0.6 });
      return;
    }
    if (places.length === 1) {
      map.flyTo([places[0].lat, places[0].lng], 15, { duration: 0.6 });
      return;
    }
    const bounds = L.latLngBounds(places.map((p) => [p.lat, p.lng] as [number, number]));
    map.flyToBounds(bounds, { padding: [36, 36], maxZoom: 14, duration: 0.6 });
    // places는 placeKey로 비교한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [map, focus?.lat, focus?.lng, focus?.zoom, placeKey, region]);
  return null;
}

const iconCache = new Map<string, L.DivIcon>();

/** 분류 아이콘이 들어간 둥근 핀. 고른 장소는 더 크게, 아래에 이름표를 붙인다. */
function pinIcon(category: PlaceCategory, color: string, selected: boolean, label: string, approx: boolean) {
  const key = `${category}|${selected}|${selected ? label : ""}|${approx}`;
  const cached = iconCache.get(key);
  if (cached) return cached;
  const Glyph = PLACE_GLYPH[category];
  const size = selected ? 44 : 34;
  const glyph = renderToStaticMarkup(<Glyph size={selected ? 24 : 19} weight="fill" color="#ffffff" />);
  const html = `
    <div class="place-pin${selected ? " is-selected" : ""}" style="--pin:${color};--size:${size}px">
      <span class="place-pin__dot${approx ? " is-approx" : ""}">${glyph}</span>
      ${selected ? `<span class="place-pin__label">${label.replace(/[<>&"]/g, "")}</span>` : ""}
    </div>`;
  const icon = L.divIcon({ html, className: "", iconSize: [size, size], iconAnchor: [size / 2, size / 2], popupAnchor: [0, -size / 2] });
  iconCache.set(key, icon);
  return icon;
}

/** 지도 팝업 내용. 위쪽에 눈에 잘 띄는 '닫기' 버튼을 둔다. */
function PopupBody({ title, subtitle, media, children }: { title: string; subtitle?: string; media?: ReactNode; children?: ReactNode }) {
  const map = useMap();
  const { t } = useApp();
  return (
    <div className="font-sans w-[250px]">
      {media}
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-bold text-sm leading-snug m-0">{title}</p>
          {subtitle && <p className="text-xs text-slate-600 mt-1 mb-0">{subtitle}</p>}
        </div>
        <button
          type="button"
          onClick={() => map.closePopup()}
          aria-label={t("close")}
          className="shrink-0 inline-flex items-center gap-0.5 h-7 rounded-full bg-slate-100 pl-1.5 pr-2 text-xs font-medium text-slate-600 hover:bg-slate-200"
        >
          <X size={14} aria-hidden />
          {t("close")}
        </button>
      </div>
      {children && <div className="mt-2.5">{children}</div>}
    </div>
  );
}

/** 팝업 위쪽의 건물 사진. 공개 사진이 없으면 거리뷰 버튼을 크게 보여준다. */
function PopupPhoto({ place }: { place: Place }) {
  const { t } = useApp();
  const photo = PLACE_PHOTOS[place.id];
  if (photo) {
    return (
      <div className="relative -mx-[1px] mb-2.5 h-[130px] overflow-hidden rounded-xl bg-slate-100">
        <Image src={photo.src} alt={t("photoBy")} fill sizes="250px" className="object-cover" />
        <span className="absolute bottom-1 right-1.5 rounded bg-black/55 px-1.5 py-px text-[10px] text-white">
          © {photo.author} · {photo.license}
        </span>
      </div>
    );
  }
  return (
    <a
      href={roadviewUrl(place.lat, place.lng)}
      target="_blank"
      rel="noopener noreferrer"
      className="mb-2.5 flex h-[72px] items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[13px] font-semibold !text-slate-700 hover:bg-slate-100"
    >
      <Camera size={18} aria-hidden />
      {t("streetView")}
    </a>
  );
}

function PlaceMarker({ place, selected, onSelect }: { place: Place; selected: boolean; onSelect: () => void }) {
  const { tr } = useApp();
  const ref = useRef<LeafletMarker>(null);
  const color = PLACE_CATEGORIES.find((c) => c.id === place.category)?.color ?? "#0e8fa8";
  const name = tr(place.name);
  const icon = useMemo(
    () => pinIcon(place.category, color, selected, name.split(" (")[0], place.precision === "street"),
    [place.category, color, selected, name, place.precision],
  );
  // 목록에서 고르면 지도 이동이 끝난 뒤 사진이 있는 팝업을 연다.
  useEffect(() => {
    if (!selected) return;
    const id = setTimeout(() => ref.current?.openPopup(), 700);
    return () => clearTimeout(id);
  }, [selected]);

  return (
    <Marker ref={ref} position={[place.lat, place.lng]} icon={icon} zIndexOffset={selected ? 1000 : 0} eventHandlers={{ click: onSelect }}>
      <Popup closeButton={false} minWidth={250} maxWidth={250}>
        <PopupBody title={name} subtitle={tr(place.area)} media={<PopupPhoto place={place} />}>
          <MapAppLinks query={place.query} size="sm" />
        </PopupBody>
      </Popup>
    </Marker>
  );
}

function SearchedMarker({ pin }: { pin: SearchedPin }) {
  const ref = useRef<LeafletCircleMarker>(null);
  const { t } = useApp();
  // 검색한 장소를 고르면 팝업을 바로 연다.
  useEffect(() => {
    const id = setTimeout(() => ref.current?.openPopup(), 650);
    return () => clearTimeout(id);
  }, [pin.id]);

  return (
    <CircleMarker
      ref={ref}
      center={[pin.lat, pin.lng]}
      radius={13}
      pathOptions={{ color: "#ffffff", weight: 4, fillColor: "#059669", fillOpacity: 1 }}
    >
      <Popup closeButton={false} minWidth={250}>
        <PopupBody
          title={pin.name}
          subtitle={`${t("searchedPlace")} · ${pin.address}`}
          media={
            <a
              href={roadviewUrl(pin.lat, pin.lng)}
              target="_blank"
              rel="noopener noreferrer"
              className="mb-2.5 flex h-11 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 text-[13px] font-semibold !text-slate-700 hover:bg-slate-100"
            >
              <Camera size={16} aria-hidden />
              {t("streetView")}
            </a>
          }
        >
          <MapAppLinks query={pin.address ? `${pin.name} ${pin.address.split(" ").slice(0, 3).join(" ")}` : pin.name} size="sm" />
        </PopupBody>
      </Popup>
    </CircleMarker>
  );
}

export default function LeafletMap({
  places,
  region,
  focus,
  selectedId,
  onSelect,
  me,
  searched,
}: {
  places: Place[];
  /** 고른 시·도. 보이는 장소가 없을 때 이 지역이 화면에 맞게 보인다. */
  region: Region;
  /** 지금 가까이 볼 곳. 없으면 places 전체가 보이게 맞춘다. */
  focus: View | null;
  selectedId: string | null;
  onSelect: (id: string) => void;
  me: { lat: number; lng: number } | null;
  searched: SearchedPin | null;
}) {
  // 다른 페이지에 다녀오면 지도를 새로 만든다 (use-remount-key.ts 참고).
  const mapKey = useRemountKey();

  return (
    <MapContainer
      key={mapKey}
      bounds={DONGNAM_BOUNDS}
      boundsOptions={{ padding: [4, 4] }}
      maxBounds={DONGNAM_MAX_BOUNDS}
      maxBoundsViscosity={1}
      zoomSnap={0.25}
      scrollWheelZoom
      className="h-full w-full dongnam-map"
    >
      {/* 넓게 볼 때: 지명·도로가 거의 없는 밝은 회색 지도 (Esri Light Gray Base, API 키 불필요).
          한국은 13단계까지만 있어서, 더 확대하면 아래 OpenStreetMap 이 그 위를 덮는다.
          두 지도 모두 동남권 밖 타일은 아예 불러오지 않는다. */}
      <TileLayer
        attribution='Tiles &copy; <a href="https://www.esri.com" target="_blank" rel="noopener noreferrer">Esri</a> — Esri, HERE, Garmin'
        url="https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}"
        maxNativeZoom={13}
        maxZoom={19}
        bounds={DONGNAM_MAX_BOUNDS}
      />
      {/* 길 찾을 만큼 확대했을 때: 도로·건물이 자세한 지도 (색을 조금 빼서 차분하게) */}
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors · 행정경계 © 통계청'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        minZoom={14}
        maxZoom={19}
        bounds={DONGNAM_MAX_BOUNDS}
        className="dongnam-detail-tiles"
      />
      <DongnamFrame />
      <MapCamera focus={focus} places={places} region={region} />
      {me && (
        <CircleMarker
          center={[me.lat, me.lng]}
          radius={8}
          pathOptions={{ color: "#ffffff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }}
        />
      )}
      {places.map((p) => (
        <PlaceMarker key={p.id} place={p} selected={selectedId === p.id} onSelect={() => onSelect(p.id)} />
      ))}
      {searched && <SearchedMarker key={searched.id} pin={searched} />}
    </MapContainer>
  );
}
