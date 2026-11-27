"use client";

import { useSyncExternalStore } from "react";

const noop = () => () => {};

/** 브라우저에서 화면이 준비된 뒤에만 true. 서버 렌더링과 첫 화면을 맞추는 데 쓴다. */
export function useHydrated() {
  return useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );
}
