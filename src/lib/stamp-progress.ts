"use client";

import { STAMP_BADGES, STAMP_REGIONS, STAMP_SPOTS, type StampSpot, type StampTheme } from "@/data/stamps";
import { useSyncExternalStore } from "react";
import type { PlaceRegion } from "./i18n";
import { usePersistentState } from "./store";

export type StampRecord = { at: string; mode: "gps" | "demo" };
export type StampMap = Record<string, StampRecord>;
export type LatLng = { lat: number; lng: number };

const EMPTY_STAMPS: StampMap = {};
const EMPTY_THEMES: StampTheme[] = [];

export function distanceKm(a: LatLng, b: LatLng) {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b.lat - a.lat);
  const dLng = rad(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a.lat)) * Math.cos(rad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 6371 * 2 * Math.asin(Math.sqrt(h));
}

const noopSubscribe = () => () => {};
const clientMonth = () => new Date().getMonth() + 1;
const serverMonth = () => 0;

/** 이번 달(1~12). 미리 렌더링할 때는 0(계절 가산 없음)이고 브라우저에서 실제 달로 바뀐다. */
export function useCurrentMonth() {
  return useSyncExternalStore(noopSubscribe, clientMonth, serverMonth);
}

export function formatDistance(km: number) {
  return km < 1 ? `${Math.round(km * 1000)} m` : `${km < 10 ? km.toFixed(1) : Math.round(km)} km`;
}

export type RegionProgress = { region: PlaceRegion; done: number; total: number };

/** 지금까지 모은 도장으로 얻은 배지 id 목록 */
export function earnedBadgeIds(stamps: StampMap): string[] {
  const has = (id: string) => !!stamps[id];
  const stamped = STAMP_SPOTS.filter((s) => has(s.id));
  const earned: string[] = [];
  if (stamped.length > 0) earned.push("first");
  for (const r of STAMP_REGIONS) {
    if (STAMP_SPOTS.filter((s) => s.region === r).every((s) => has(s.id))) earned.push(`region-${r}`);
  }
  if (stamped.some((s) => s.themes.includes("sunrise")) && stamped.some((s) => s.themes.includes("sunset"))) {
    earned.push("sunrise-sunset");
  }
  if (stamped.length === STAMP_SPOTS.length) earned.push("all");
  // 배지 정의 순서를 따른다.
  return STAMP_BADGES.map((b) => b.id).filter((id) => earned.includes(id));
}

export function useStampProgress() {
  const [stamps, setStamps] = usePersistentState<StampMap>("settle.stamps", EMPTY_STAMPS);
  const [themes, setThemes] = usePersistentState<StampTheme[]>("settle.stampThemes", EMPTY_THEMES);
  const [demo, setDemo] = usePersistentState<boolean>("settle.stampDemo", false);

  const doneCount = STAMP_SPOTS.filter((s) => stamps[s.id]).length;
  const byRegion: RegionProgress[] = STAMP_REGIONS.map((region) => {
    const list = STAMP_SPOTS.filter((s) => s.region === region);
    return { region, done: list.filter((s) => stamps[s.id]).length, total: list.length };
  });
  const badges = earnedBadgeIds(stamps);

  /** 가장 최근에 도장을 찍은 장소 */
  const last = STAMP_SPOTS.filter((s) => stamps[s.id]).sort((a, b) =>
    stamps[b.id].at.localeCompare(stamps[a.id].at),
  )[0] as StampSpot | undefined;

  const addStamp = (id: string, mode: StampRecord["mode"]) =>
    setStamps((prev) => (prev[id] ? prev : { ...prev, [id]: { at: new Date().toISOString(), mode } }));
  const reset = () => setStamps(EMPTY_STAMPS);
  const toggleTheme = (t: StampTheme) =>
    setThemes((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]));

  return { stamps, doneCount, byRegion, badges, last, addStamp, reset, themes, toggleTheme, demo, setDemo };
}

export type Reason =
  | { kind: "near"; km: number }
  | { kind: "season" }
  | { kind: "complete"; region: PlaceRegion }
  | { kind: "taste"; theme: StampTheme }
  | { kind: "newRegion"; region: PlaceRegion };

export type Recommendation = { spot: StampSpot; score: number; reasons: Reason[] };

/**
 * 아직 도장이 없는 장소 중 다음에 갈 곳을 고른다.
 * - 가까움: 기준점(현재 위치 또는 마지막 도장)에서 가까울수록 점수가 높다.
 * - 계절: 이번 달이 가기 좋은 달이면 가산.
 * - 지역 완주: 한 곳만 남은 지역이면 크게 가산, 아직 도장이 없는 지역도 조금 가산.
 * - 취향: 고른 테마와 겹치면 가산.
 */
export function recommend({
  stamps,
  anchor,
  themes,
  month,
  limit = 3,
}: {
  stamps: StampMap;
  anchor: LatLng | null;
  themes: StampTheme[];
  month: number;
  limit?: number;
}): Recommendation[] {
  const remainingIn = (r: PlaceRegion) => STAMP_SPOTS.filter((s) => s.region === r && !stamps[s.id]).length;
  const doneIn = (r: PlaceRegion) => STAMP_SPOTS.filter((s) => s.region === r && stamps[s.id]).length;
  const anyDone = Object.keys(stamps).length > 0;

  return STAMP_SPOTS.filter((s) => !stamps[s.id])
    .map((spot) => {
      let score = 0;
      const reasons: Reason[] = [];

      const taste = spot.themes.find((t) => themes.includes(t));
      if (taste) {
        score += 3;
        reasons.push({ kind: "taste", theme: taste });
      }

      if (remainingIn(spot.region) === 1 && doneIn(spot.region) > 0) {
        score += 2.5;
        reasons.push({ kind: "complete", region: spot.region });
      } else if (anyDone && doneIn(spot.region) === 0) {
        score += 0.8;
        reasons.push({ kind: "newRegion", region: spot.region });
      }

      if (spot.bestMonths.includes(month)) {
        score += 2;
        reasons.push({ kind: "season" });
      }

      if (anchor) {
        const km = distanceKm(anchor, spot);
        // 0km → +4, 30km → 약 +1.5, 100km → 약 +0.2
        score += 4 * Math.exp(-km / 30);
        reasons.unshift({ kind: "near", km });
      }

      return { spot, score, reasons };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/** 테마가 겹치는 다른 장소 (도장 없는 곳 먼저) */
export function similarSpots(spot: StampSpot, stamps: StampMap, limit = 3) {
  return STAMP_SPOTS.filter((s) => s.id !== spot.id)
    .map((s) => ({ s, shared: s.themes.filter((t) => spot.themes.includes(t)).length }))
    .filter((x) => x.shared > 0)
    .sort((a, b) => Number(!!stamps[a.s.id]) - Number(!!stamps[b.s.id]) || b.shared - a.shared || distanceKm(spot, a.s) - distanceKm(spot, b.s))
    .slice(0, limit)
    .map((x) => x.s);
}
