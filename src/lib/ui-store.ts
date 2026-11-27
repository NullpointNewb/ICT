"use client";

import { useSyncExternalStore } from "react";

/**
 * 화면 어디서나 여는 공용 팝업(언어·지역 시트, 통합 검색, 토스트)의 상태.
 * 헤더·홈·'나' 화면·미니앱 메뉴가 같은 팝업을 열 수 있도록 전역으로 둔다.
 */
export type Panel = "lang" | "region" | null;

type UiState = {
  panel: Panel;
  search: { open: boolean; initial: string };
  toast: { id: number; message: string } | null;
};

let state: UiState = { panel: null, search: { open: false, initial: "" }, toast: null };
const listeners = new Set<() => void>();

function set(next: Partial<UiState>) {
  state = { ...state, ...next };
  listeners.forEach((fn) => fn());
}

function subscribe(fn: () => void) {
  listeners.add(fn);
  return () => {
    listeners.delete(fn);
  };
}

const getSnapshot = () => state;

export function useUi() {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

export const openPanel = (panel: Exclude<Panel, null>) => set({ panel });
export const closePanel = () => set({ panel: null });

export const openSearch = (initial = "") => set({ search: { open: true, initial } });
export const closeSearch = () => set({ search: { open: false, initial: "" } });

let toastTimer: ReturnType<typeof setTimeout> | undefined;
export function showToast(message: string) {
  clearTimeout(toastTimer);
  set({ toast: { id: Date.now(), message } });
  toastTimer = setTimeout(() => set({ toast: null }), 2200);
}
