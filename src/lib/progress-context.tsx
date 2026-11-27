"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { onBeforeLogout, useAuth } from "./auth-context";
import type { Progress, ProgressKey } from "./progress-store";
import { usePersistentState } from "./store";

/**
 * 계정별 진행현황(체크리스트, 내 상황, AI 상담 기록).
 * - 로그인: 서버(/api/progress)에 계정별로 저장한다. 다른 기기에서도 이어지고,
 *   같은 브라우저를 여러 사람이 써도 서로의 기록이 섞이지 않는다.
 * - 비로그인: 지금처럼 이 브라우저(localStorage)에만 저장한다.
 * - 회원가입 직후에는 가입 전 브라우저에 쌓인 기록을 새 계정으로 옮긴다.
 */

type Loaded = { userId: string; data: Progress };
type Ctx = {
  loaded: Loaded | null;
  /** resolve는 지금 저장된 값(없으면 undefined)을 받아 새 값을 돌려준다. */
  update: (key: ProgressKey, resolve: (prev: unknown) => unknown) => void;
};

const ProgressContext = createContext<Ctx | null>(null);
const SAVE_DELAY_MS = 500;
const guestKey = (key: ProgressKey) => `settle.${key}`;

function readGuest(): Partial<Progress> {
  const out: Record<string, unknown> = {};
  for (const key of ["checklist", "userType", "chat"] as const) {
    try {
      const raw = window.localStorage.getItem(guestKey(key));
      if (raw !== null) out[key] = JSON.parse(raw);
    } catch {
      // 읽을 수 없는 값은 건너뛴다.
    }
  }
  return out as Partial<Progress>;
}

function clearGuest() {
  for (const key of ["checklist", "chat"] as const) {
    try {
      window.localStorage.removeItem(guestKey(key));
    } catch {
      // 저장소가 막힌 환경
    }
  }
}

function send(userId: string, progress: Partial<Progress>, keepalive = false) {
  return fetch("/api/progress", {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ userId, progress }),
    keepalive,
  });
}

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user, newAccount } = useAuth();
  const userId = user?.id ?? null;
  const [loaded, setLoaded] = useState<Loaded | null>(null);
  const loadedRef = useRef<Loaded | null>(null);
  const pending = useRef<{ userId: string; patch: Partial<Progress> } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const flush = useCallback((keepalive = false) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
    const job = pending.current;
    pending.current = null;
    if (!job) return Promise.resolve();
    return send(job.userId, job.patch, keepalive).then(
      () => undefined,
      () => undefined,
    );
  }, []);

  // 계정이 바뀌면 이전 계정의 저장을 마무리하고 새 계정의 기록을 불러온다.
  useEffect(() => {
    void flush();
    // 화면 상태는 그대로 두어도 된다: useAccountState가 userId가 다른 기록은 쓰지 않는다.
    loadedRef.current = null;
    if (!userId) return;

    let alive = true;
    fetch("/api/progress", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then(async (d: { userId: string; progress: Progress }) => {
        if (!alive || d.userId !== userId) return;
        let data = d.progress;
        if (newAccount && !data.updatedAt) {
          const guest = readGuest();
          if (Object.keys(guest).length) {
            const res = await send(userId, guest).catch(() => null);
            if (res?.ok) {
              data = ((await res.json()) as { progress: Progress }).progress;
              clearGuest();
            }
          }
        }
        if (!alive) return;
        loadedRef.current = { userId, data };
        setLoaded(loadedRef.current);
      })
      .catch(() => {
        if (!alive) return;
        // 불러오지 못하면 빈 기록으로 시작하되 서버 기록을 덮어쓰지 않도록 저장도 하지 않는다.
        loadedRef.current = null;
      });
    return () => {
      alive = false;
    };
  }, [userId, newAccount, flush]);

  // 로그아웃 직전과 페이지를 떠날 때 남은 저장을 보낸다.
  useEffect(() => onBeforeLogout(() => flush()), [flush]);
  useEffect(() => {
    const onHide = () => void flush(true);
    window.addEventListener("pagehide", onHide);
    return () => window.removeEventListener("pagehide", onHide);
  }, [flush]);

  const update = useCallback(
    (key: ProgressKey, resolve: (prev: unknown) => unknown) => {
      const cur = loadedRef.current;
      if (!cur) return; // 아직 불러오기 전이면 무시 (서버 기록을 빈 값으로 덮어쓰지 않기 위해)
      const next = resolve(cur.data[key]);
      const data = { ...cur.data, [key]: next };
      loadedRef.current = { userId: cur.userId, data };
      setLoaded(loadedRef.current);

      if (pending.current && pending.current.userId !== cur.userId) void flush();
      pending.current = {
        userId: cur.userId,
        patch: { ...pending.current?.patch, [key]: next },
      };
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(() => void flush(), SAVE_DELAY_MS);
    },
    [flush],
  );

  const value = useMemo<Ctx>(() => ({ loaded, update }), [loaded, update]);
  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

/**
 * usePersistentState와 같은 모양의 훅. 로그인했으면 계정별 서버 저장소를,
 * 아니면 브라우저 저장소를 쓴다.
 */
export function useAccountState<T>(key: ProgressKey, fallback: T) {
  const { user } = useAuth();
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useAccountState must be used inside ProgressProvider");
  const [local, setLocal] = usePersistentState<T>(guestKey(key), fallback);
  const { loaded, update } = ctx;

  const mine = user && loaded && loaded.userId === user.id ? loaded : null;
  const remote = mine && key in mine.data ? (mine.data[key] as T) : fallback;

  const setRemote = useCallback(
    (next: T | ((prev: T) => T)) =>
      // 함수로 넘기면 화면에 그려진 값이 아니라 가장 최근에 저장된 값을 기준으로 계산한다.
      update(key, (prev) =>
        typeof next === "function" ? (next as (p: T) => T)(prev === undefined ? fallback : (prev as T)) : next,
      ),
    // fallback은 호출마다 새 객체일 수 있으므로 의존성에서 제외한다.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [update, key],
  );

  // 확인 중(undefined)이거나 비로그인이면 브라우저 저장소.
  if (!user) return [user === undefined ? fallback : local, setLocal] as const;
  return [remote, setRemote] as const;
}
