"use client";

import "leaflet/dist/leaflet.css";
import type { CircleMarker as LeafletCircleMarker } from "leaflet";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { PLACE_CATEGORIES, type Place } from "@/data/places";
import { useApp } from "@/lib/app-context";
import { useRemountKey } from "@/lib/use-remount-key";
import type { Region } from "@/lib/i18n";
import { DONGNAM_BOUNDS, DONGNAM_MAX_BOUNDS, DongnamFrame, regionBounds } from "./DongnamFrame";
import { MapAppLinks } from "./MapAppLinks";

/** 특정 좌표로 이동하거나, 시·도(또는 동남권 전체)가 화면에 꼭 맞게 보이도록 한다. */
export type MapView = { lat: number; lng: number; zoom: number } | { region: Region };
export type SearchedPin = { id: string; name: string; address: string; lat: number; lng: number };

function FlyTo({ view }: { view: MapView }) {
  const map = useMap();
  const region = "region" in view ? view.region : null;
  const lat = "lat" in view ? view.lat : 0;
  const lng = "lng" in view ? view.lng : 0;
  const zoom = "zoom" in view ? view.zoom : 0;
  useEffect(() => {
    if (region) map.flyToBounds(regionBounds(region), { padding: [12, 12], duration: 0.6 });
    else map.flyTo([lat, lng], zoom, { duration: 0.6 });
  }, [map, region, lat, lng, zoom]);
  return null;
}

/** 지도 팝업 내용. 위쪽에 눈에 잘 띄는 '닫기' 버튼을 둔다. */
function PopupBody({ title, subtitle, children }: { title: string; subtitle?: string; children?: ReactNode }) {
  const map = useMap();
  const { t } = useApp();
  return (
    <div className="font-sans min-w-[220px]">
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
      <Popup closeButton={false} minWidth={240}>
        <PopupBody title={pin.name} subtitle={`${t("searchedPlace")} · ${pin.address}`}>
          <MapAppLinks query={pin.address ? `${pin.name} ${pin.address.split(" ").slice(0, 3).join(" ")}` : pin.name} size="sm" />
        </PopupBody>
      </Popup>
    </CircleMarker>
  );
}

export default function LeafletMap({
  places,
  view,
  selectedId,
  onSelect,
  me,
  searched,
}: {
  places: Place[];
  view: MapView;
  selectedId: string | null;
  onSelect: (id: string) => void;
  me: { lat: number; lng: number } | null;
  searched: SearchedPin | null;
}) {
  const { tr } = useApp();
  const colorOf = (p: Place) => PLACE_CATEGORIES.find((c) => c.id === p.category)?.color ?? "#0e8fa8";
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
      <FlyTo view={view} />
      {me && (
        <CircleMarker
          center={[me.lat, me.lng]}
          radius={8}
          pathOptions={{ color: "#ffffff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }}
        />
      )}
      {places.map((p) => {
        const selected = selectedId === p.id;
        return (
          <CircleMarker
            key={p.id}
            center={[p.lat, p.lng]}
            radius={selected ? 13 : 9}
            pathOptions={{
              color: "#ffffff",
              weight: selected ? 4 : 2,
              fillColor: colorOf(p),
              fillOpacity: 1,
              // 도로 기준 좌표는 점선 테두리로 '근처'임을 보여준다.
              dashArray: p.precision === "street" ? "3 3" : undefined,
            }}
            eventHandlers={{ click: () => onSelect(p.id) }}
          >
            <Popup closeButton={false} minWidth={240}>
              <PopupBody title={tr(p.name)} subtitle={tr(p.area)}>
                <MapAppLinks query={p.query} size="sm" />
              </PopupBody>
            </Popup>
          </CircleMarker>
        );
      })}
      {searched && <SearchedMarker key={searched.id} pin={searched} />}
    </MapContainer>
  );
}
