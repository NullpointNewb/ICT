"use client";

import { useEffect, useEffectEvent, useState, useSyncExternalStore, type FocusEvent } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribeMotion(onChange: () => void) {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}

/** 사용자가 '동작 줄이기'를 켰는지 */
export function useReducedMotion() {
  return useSyncExternalStore(subscribeMotion, () => window.matchMedia(QUERY).matches, () => false);
}

/**
 * 저절로 넘어가는 콘텐츠(알림 띠, 배너)용.
 * - 멈춤/재생 버튼으로 언제든 멈출 수 있다 (WCAG 2.2.2).
 * - 마우스를 올리거나 키보드 포커스가 들어오면 잠시 멈춘다.
 * - '동작 줄이기' 설정이면 처음부터 멈춘 상태로 시작한다.
 */
export function useAutoplay(delayMs: number, onTick: () => void) {
  const reduced = useReducedMotion();
  const [userChoice, setUserChoice] = useState<"play" | "pause" | null>(null);
  const [holding, setHolding] = useState(false);
  const playing = userChoice ? userChoice === "play" : !reduced;
  const tick = useEffectEvent(onTick);

  useEffect(() => {
    if (!playing || holding) return;
    const id = setInterval(() => tick(), delayMs);
    return () => clearInterval(id);
  }, [playing, holding, delayMs]);

  return {
    playing,
    toggle: () => setUserChoice(playing ? "pause" : "play"),
    holdProps: {
      onMouseEnter: () => setHolding(true),
      onMouseLeave: () => setHolding(false),
      onFocus: () => setHolding(true),
      onBlur: (e: FocusEvent<HTMLElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHolding(false);
      },
    },
  };
}
