"use client";

import { divIcon, latLngBounds, point, svg, type LatLngBounds, type LatLngTuple, type SVG } from "leaflet";
import { useEffect, useMemo, useState } from "react";
import { Marker, Pane, Polygon, useMap, useMapEvents } from "react-leaflet";
import boundary from "@/data/dongnam-boundary.json";
import { REGION_LABELS, type PlaceRegion, type Region } from "@/lib/i18n";
import { useApp } from "@/lib/app-context";

/**
 * 부산·울산·경남 행정구역 경계 ([위도, 경도] 바깥 고리 목록).
 * 출처: 통계청 2013 시도 경계 (southkorea-maps), 약 100m 단위로 단순화.
 */
const RINGS = boundary as Record<PlaceRegion, LatLngTuple[][]>;
const PROVINCES = Object.keys(RINGS) as PlaceRegion[];

/** 웹사이트 배경색 (globals.css 의 --color-canvas). 동남권 밖은 이 색으로 완전히 덮는다. */
const CANVAS = "#f4f7f9";

const STYLE: Record<PlaceRegion, { color: string; label: LatLngTuple }> = {
  // 이름표는 장소 마커와 겹치지 않도록 바다·외곽 쪽에 둔다.
  busan: { color: "#0284c7", label: [34.98, 129.2] },
  ulsan: { color: "#0d9488", label: [35.7, 129.55] },
  gyeongnam: { color: "#65a30d", label: [35.4, 128.15] },
};

const boundsOf = (rings: LatLngTuple[][]) => latLngBounds(rings.flat());

/** 동남권 전체 경계 */
export const DONGNAM_BOUNDS = boundsOf(PROVINCES.flatMap((p) => RINGS[p]));
/** 지도를 끌어서 갈 수 있는 범위 (동남권 + 약간의 여백) */
export const DONGNAM_MAX_BOUNDS = DONGNAM_BOUNDS.pad(0.04);

const REGION_BOUNDS: Record<Region, LatLngBounds> = {
  all: DONGNAM_BOUNDS,
  busan: boundsOf(RINGS.busan),
  ulsan: boundsOf(RINGS.ulsan),
  gyeongnam: boundsOf(RINGS.gyeongnam),
};
export const regionBounds = (region: Region) => REGION_BOUNDS[region];

/** 동남권 바깥을 덮는 마스크: 세계 전체 사각형에 세 시도 모양의 구멍을 낸다. */
const WORLD: LatLngTuple[] = [
  [85, -180],
  [85, 180],
  [-85, 180],
  [-85, -180],
];
const MASK = [WORLD, ...PROVINCES.flatMap((p) => RINGS[p])];

/** Leaflet 내부 함수: 렌더러를 현재 화면 기준으로 다시 그린다. */
type ResettableSVG = SVG & { _map?: unknown; _reset: () => void };

/**
 * 마스크가 확대·축소·이동 애니메이션 중에도 화면을 빈틈없이 덮게 한다.
 * Leaflet 은 SVG 를 움직임이 끝날 때만 다시 그리고, 그 사이에는 이전 그림을
 * 늘리거나 밀어서 보여주므로 가장자리에 바깥 지도가 잠깐 보일 수 있다.
 * 그래서 넉넉한 여백(padding)으로 그리고, 움직이는 동안에도 매 프레임 다시 그린다.
 */
function useMaskRenderer() {
  const map = useMap();
  const renderer = useMemo(() => svg({ padding: 1, pane: "dongnam-mask" }) as ResettableSVG, []);
  useEffect(() => {
    let frame = 0;
    const redraw = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        // 마우스 휠·버튼 확대는 CSS 애니메이션으로 처리되고 여백(padding)으로 충분히 덮인다.
        const m = map as unknown as { _animatingZoom?: boolean; _renderer?: ResettableSVG };
        if (m._animatingZoom) return;
        if (renderer._map) renderer._reset();
        // 장소 마커(기본 렌더러)도 같이 다시 그려서, 날아가는 동안 원이 크게 부풀지 않게 한다.
        if (m._renderer?._map) m._renderer._reset();
      });
    };
    map.on("zoom move", redraw);
    return () => {
      map.off("zoom move", redraw);
      cancelAnimationFrame(frame);
    };
  }, [map, renderer]);
  return renderer;
}

/** 지도 크기에 맞춰 동남권 전체가 들어가는 배율보다 더 축소하지 못하게 한다. */
function MinZoomLimit() {
  const map = useMap();
  useEffect(() => {
    const update = () => map.setMinZoom(map.getBoundsZoom(DONGNAM_BOUNDS, false, point(8, 8)));
    update();
    map.on("resize", update);
    return () => {
      map.off("resize", update);
    };
  }, [map]);
  return null;
}

/** 넓게 볼 때만 시·도 이름을 띄운다. */
function RegionLabels() {
  const map = useMap();
  const { tr } = useApp();
  const [zoom, setZoom] = useState(() => map.getZoom());
  useMapEvents({ zoomend: () => setZoom(map.getZoom()) });

  const icons = useMemo(
    () =>
      Object.fromEntries(
        PROVINCES.map((p) => [
          p,
          divIcon({
            className: "",
            iconSize: [0, 0],
            html: `<span class="dongnam-label" style="--c:${STYLE[p].color}">${tr(REGION_LABELS[p])}</span>`,
          }),
        ]),
      ) as Record<PlaceRegion, ReturnType<typeof divIcon>>,
    [tr],
  );

  if (zoom > 10) return null;
  return (
    <>
      {PROVINCES.map((p) => (
        <Marker key={p} position={STYLE[p].label} icon={icons[p]} interactive={false} keyboard={false} />
      ))}
    </>
  );
}

function MaskAndBorders() {
  const renderer = useMaskRenderer();
  return (
    <>
      <Polygon
        positions={MASK}
        interactive={false}
        renderer={renderer}
        pathOptions={{ stroke: false, fillColor: CANVAS, fillOpacity: 1, fillRule: "evenodd" }}
      />
      {PROVINCES.map((p) => (
        <Polygon
          key={p}
          positions={RINGS[p]}
          interactive={false}
          renderer={renderer}
          pathOptions={{ color: STYLE[p].color, weight: 1.2, opacity: 0.9, fillColor: STYLE[p].color, fillOpacity: 0.04 }}
        />
      ))}
    </>
  );
}

/** 동남권만 오려낸 듯 보이게 하는 마스크 + 시·도 경계선 + 이름표 + 축소 제한 */
export function DongnamFrame() {
  return (
    <>
      <MinZoomLimit />
      {/* 타일(200) 위, 장소 마커(400) 아래 */}
      <Pane name="dongnam-mask" style={{ zIndex: 350 }}>
        <MaskAndBorders />
      </Pane>
      <Pane name="dongnam-labels" style={{ zIndex: 380, pointerEvents: "none" }}>
        <RegionLabels />
      </Pane>
    </>
  );
}
