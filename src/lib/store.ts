"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * localStorage에 저장되는 작은 상태 저장소.
 * 서버 렌더링 때는 기본값을 쓰고, 브라우저에서 저장된 값으로 바뀐다.
 * 같은 키를 쓰는 모든 컴포넌트가 함께 갱신된다.
 */
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, { raw: string | null; value: unknown }>();

function readRaw(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function emit(key: string) {
  listeners.get(key)?.forEach((fn) => fn());
}

export function usePersistentState<T>(key: string, fallback: T) {
  const subscribe = useCallback(
    (fn: () => void) => {
      let set = listeners.get(key);
      if (!set) {
        set = new Set();
        listeners.set(key, set);
      }
      set.add(fn);
      const onStorage = (e: StorageEvent) => {
        if (e.key === key) fn();
      };
      window.addEventListener("storage", onStorage);
      return () => {
        set.delete(fn);
        window.removeEventListener("storage", onStorage);
      };
    },
    [key],
  );

  const getSnapshot = useCallback((): T => {
    const raw = readRaw(key);
    const hit = cache.get(key);
    if (hit && hit.raw === raw) return hit.value as T;
    let value: T = fallback;
    if (raw !== null) {
      try {
        value = JSON.parse(raw) as T;
      } catch {
        value = fallback;
      }
    }
    cache.set(key, { raw, value });
    return value;
    // fallback은 호출마다 새 객체일 수 있으므로 의존성에서 제외한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  const getServerSnapshot = useCallback(() => fallback, [fallback]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (next: T | ((prev: T) => T)) => {
      const prev = getSnapshot();
      const resolved = typeof next === "function" ? (next as (p: T) => T)(prev) : next;
      try {
        window.localStorage.setItem(key, JSON.stringify(resolved));
      } catch {
        // 저장이 막힌 환경(시크릿 모드 등)에서는 메모리에만 유지한다.
        cache.set(key, { raw: readRaw(key), value: resolved });
      }
      emit(key);
    },
    [key, getSnapshot],
  );

  return [value, setValue] as const;
}
