"use client";

import "leaflet/dist/leaflet.css";
import type { CircleMarker as LeafletCircleMarker } from "leaflet";
import { X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { CircleMarker, MapContainer, Popup, TileLayer, useMap } from "react-leaflet";
import { PLACE_CATEGORIES, type Place } from "@/data/places";
import { useApp } from "@/lib/app-context";
import { MapAppLinks } from "./MapAppLinks";

type View = { lat: number; lng: number; zoom: number };
export type SearchedPin = { id: string; name: string; address: string; lat: number; lng: number };

function FlyTo({ view }: { view: View }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([view.lat, view.lng], view.zoom, { duration: 0.6 });
  }, [map, view.lat, view.lng, view.zoom]);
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
  view: View;
  selectedId: string | null;
  onSelect: (id: string) => void;
  me: { lat: number; lng: number } | null;
  searched: SearchedPin | null;
}) {
  const { tr } = useApp();
  const colorOf = (p: Place) => PLACE_CATEGORIES.find((c) => c.id === p.category)?.color ?? "#0e8fa8";

  return (
    <MapContainer center={[view.lat, view.lng]} zoom={view.zoom} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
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
