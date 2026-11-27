"use client";

import { useEffect, useEffectEvent } from "react";

/**
 * 주소의 #해시를 읽어 화면 안의 특정 항목을 열 때 쓴다.
 * 처음 들어왔을 때와 같은 화면에서 해시만 바뀌었을 때 모두 불린다.
 */
export function useHashChange(onHash: (hash: string) => void) {
  const handle = useEffectEvent(onHash);
  useEffect(() => {
    const run = () => {
      const hash = decodeURIComponent(window.location.hash.slice(1));
      if (hash) handle(hash);
    };
    const frame = requestAnimationFrame(run);
    window.addEventListener("hashchange", run);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", run);
    };
  }, []);
}

/**
 * 같은 화면 안에서 #해시로 이동한다.
 * Next.js의 Link는 같은 경로의 해시 이동 때 hashchange를 보내지 않아서 직접 처리한다.
 * 이동했으면 true.
 */
export function jumpWithinPage(href: string, pathname: string) {
  const [path, hash] = href.split("#");
  if (!hash || path !== pathname) return false;
  if (window.location.hash === `#${hash}`) {
    window.dispatchEvent(new HashChangeEvent("hashchange"));
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
  } else {
    window.location.hash = hash;
  }
  return true;
}
