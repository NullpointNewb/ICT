"use client";

import { DEFAULT_FAVORITES, MAX_FAVORITES, SERVICE_BY_ID, type Service } from "./services";
import { usePersistentState } from "./store";

/** '내 서비스' (홈 아이콘 그리드에 고정한 미니앱) */
export function useFavorites() {
  const [ids, setIds] = usePersistentState<string[]>("settle.favorites", DEFAULT_FAVORITES);
  // 목록에서 빠진 서비스 id가 저장돼 있어도 무시한다.
  const services = ids.map((id) => SERVICE_BY_ID[id]).filter((s): s is Service => !!s);
  const has = (id: string) => ids.includes(id);
  const full = services.length >= MAX_FAVORITES;

  /** 추가했으면 true, 이미 가득 차서 못 넣었으면 false */
  const add = (id: string) => {
    if (has(id)) return true;
    if (full) return false;
    setIds((prev) => [...prev.filter((x) => SERVICE_BY_ID[x]), id]);
    return true;
  };
  const remove = (id: string) => setIds((prev) => prev.filter((x) => x !== id));
  const toggle = (id: string) => (has(id) ? (remove(id), true) : add(id));

  return { services, has, add, remove, toggle, full };
}
