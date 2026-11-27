"use client";

import "leaflet/dist/leaflet.css";
import { divIcon } from "leaflet";
import { useEffect, useMemo } from "react";
import { CircleMarker, MapContainer, Marker, Polyline, TileLayer, Tooltip, useMap } from "react-leaflet";
import { REGION_COLORS, STAMP_SPOTS, type StampSpot } from "@/data/stamps";
import { useApp } from "@/lib/app-context";
import { useRemountKey } from "@/lib/use-remount-key";
import type { LatLng, StampMap as Stamps } from "@/lib/stamp-progress";

type View = { lat: number; lng: number; zoom: number };

function FlyTo({ view }: { view: View }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([view.lat, view.lng], view.zoom, { duration: 0.7 });
  }, [map, view.lat, view.lng, view.zoom]);
  return null;
}

function escapeHtml(s: string) {
  return s.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

function pinIcon(spot: StampSpot, state: { stamped: boolean; selected: boolean; recommended: boolean }) {
  const color = REGION_COLORS[spot.region];
  const size = state.selected ? 46 : 38;
  const cls = [
    "stamp-pin",
    state.stamped ? "is-stamped" : "",
    state.selected ? "is-selected" : "",
    state.recommended && !state.stamped ? "is-recommended" : "",
  ].join(" ");
  return divIcon({
    className: "",
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    html: `<div class="${cls}" style="--pin:${color};width:${size}px;height:${size}px"><span>${escapeHtml(spot.emoji)}</span>${
      state.stamped ? '<i aria-hidden="true">✓</i>' : ""
    }</div>`,
  });
}

export default function StampMap({
  view,
  stamps,
  selectedId,
  recommendedId,
  onSelect,
  me,
}: {
  view: View;
  stamps: Stamps;
  selectedId: string | null;
  recommendedId: string | null;
  onSelect: (id: string) => void;
  me: LatLng | null;
}) {
  const { tr } = useApp();
  // 해안을 따라 서→동→북으로 잇는 길. 도장을 찍은 구간은 진하게 칠한다.
  const trail = useMemo(() => STAMP_SPOTS.map((s) => [s.lat, s.lng] as [number, number]), []);
  const doneSegments = useMemo(() => {
    const segs: [number, number][][] = [];
    for (let i = 0; i < STAMP_SPOTS.length - 1; i++) {
      const a = STAMP_SPOTS[i];
      const b = STAMP_SPOTS[i + 1];
      if (stamps[a.id] && stamps[b.id]) segs.push([[a.lat, a.lng], [b.lat, b.lng]]);
    }
    return segs;
  }, [stamps]);
  // 다른 페이지에 다녀오면 지도를 새로 만든다 (use-remount-key.ts 참고).
  const mapKey = useRemountKey();

  return (
    <MapContainer key={mapKey} center={[view.lat, view.lng]} zoom={view.zoom} scrollWheelZoom className="h-full w-full">
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <FlyTo view={view} />
      <Polyline positions={trail} pathOptions={{ color: "#0e8fa8", weight: 3, opacity: 0.45, dashArray: "6 8" }} />
      {doneSegments.map((seg, i) => (
        <Polyline key={i} positions={seg} pathOptions={{ color: "#ef6a48", weight: 5, opacity: 0.9 }} />
      ))}
      {me && (
        <CircleMarker
          center={[me.lat, me.lng]}
          radius={8}
          pathOptions={{ color: "#ffffff", weight: 3, fillColor: "#2563eb", fillOpacity: 1 }}
        />
      )}
      {STAMP_SPOTS.map((s) => (
        <Marker
          key={s.id}
          position={[s.lat, s.lng]}
          icon={pinIcon(s, { stamped: !!stamps[s.id], selected: selectedId === s.id, recommended: recommendedId === s.id })}
          eventHandlers={{ click: () => onSelect(s.id) }}
          keyboard
          title={tr(s.name)}
          zIndexOffset={selectedId === s.id ? 1000 : 0}
        >
          <Tooltip direction="top" offset={[0, -20]}>
            {tr(s.name)}
          </Tooltip>
        </Marker>
      ))}
    </MapContainer>
  );
}
