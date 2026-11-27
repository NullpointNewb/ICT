"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { DictKey } from "./i18n";

/** 서버 /api/auth/* 와 같은 모양의 공개 사용자 정보 (비밀번호 해시는 절대 내려오지 않는다) */
export type AuthUser = { id: string; email: string; nickname: string; createdAt: string; isAdmin: boolean };

/** undefined: 확인 중, null: 비로그인 */
type AuthState = {
  user: AuthUser | null | undefined;
  /** 이 화면에서 방금 회원가입한 계정이면 true (가입 전 기록을 옮길 때 쓴다) */
  newAccount: boolean;
  login: (id: string, password: string) => Promise<DictKey | null>;
  signup: (input: { email: string; password: string; nickname: string }) => Promise<DictKey | null>;
  logout: () => Promise<void>;
};

const ERROR_KEYS: Record<string, DictKey> = {
  invalid_email: "errInvalidEmail",
  weak_password: "errWeakPassword",
  invalid_nickname: "errInvalidNickname",
  email_taken: "errEmailTaken",
  nickname_taken: "errNicknameTaken",
  invalid_credentials: "errInvalidCredentials",
  too_many_attempts: "errTooManyAttempts",
};

/** 로그아웃 직전에 실행할 작업 (예: 아직 보내지 않은 진행현황 저장) */
const beforeLogout = new Set<() => Promise<void>>();
export function onBeforeLogout(fn: () => Promise<void>) {
  beforeLogout.add(fn);
  return () => {
    beforeLogout.delete(fn);
  };
}

async function post(url: string, body?: unknown) {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body ?? {}),
  });
  const data = (await res.json().catch(() => ({}))) as { user?: AuthUser; error?: string };
  return { ok: res.ok, ...data };
}

const AuthContext = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null | undefined>(undefined);
  const [newAccount, setNewAccount] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch("/api/auth/me", { cache: "no-store" })
      .then((r) => r.json())
      .then((d: { user: AuthUser | null }) => alive && setUser(d.user))
      .catch(() => alive && setUser(null));
    return () => {
      alive = false;
    };
  }, []);

  const submit = useCallback(async (url: string, body: unknown, isSignup: boolean): Promise<DictKey | null> => {
    try {
      const res = await post(url, body);
      if (res.ok && res.user) {
        setNewAccount(isSignup);
        setUser(res.user);
        return null;
      }
      return (res.error && ERROR_KEYS[res.error]) || "errAuthFailed";
    } catch {
      return "errAuthFailed";
    }
  }, []);

  const value = useMemo<AuthState>(
    () => ({
      user,
      newAccount,
      login: (id, password) => submit("/api/auth/login", { id, password }, false),
      signup: (input) => submit("/api/auth/signup", input, true),
      logout: async () => {
        await Promise.all([...beforeLogout].map((fn) => fn().catch(() => undefined)));
        await post("/api/auth/logout").catch(() => undefined);
        setNewAccount(false);
        setUser(null);
      },
    }),
    [user, newAccount, submit],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
