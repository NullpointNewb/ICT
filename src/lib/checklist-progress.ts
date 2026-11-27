"use client";

import { CHECKLIST, PHASES, PHASE_OF } from "@/data/checklist";
import { useApp } from "./app-context";
import { usePersistentState } from "./store";

const EMPTY: string[] = [];

export function useChecklistProgress() {
  const { userType } = useApp();
  const [doneIds, setDoneIds] = usePersistentState<string[]>("settle.checklist", EMPTY);

  // 도착 직후 → 첫 달 → 생활 적응 순서로 정렬해 홈의 '다음 할 일'과 체크리스트 순서를 맞춘다.
  const items = CHECKLIST.filter((item) => item.for.includes(userType)).sort(
    (a, b) => PHASES.indexOf(PHASE_OF[a.id]) - PHASES.indexOf(PHASE_OF[b.id]),
  );
  const done = new Set(doneIds);
  const doneCount = items.filter((i) => done.has(i.id)).length;
  const percent = items.length ? Math.round((doneCount / items.length) * 100) : 0;

  const toggle = (id: string) =>
    setDoneIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  const reset = () => setDoneIds(EMPTY);

  return { items, done, doneCount, percent, toggle, reset };
}
