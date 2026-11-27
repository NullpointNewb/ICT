"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import type { DictKey } from "./i18n";

/** 서버 /api/auth/* 와 같은 모양의 공개 사용자 정보 (비밀번호 해시는 절대 내려오지 않는다) */
export type AuthUser = { id: string; email: string; nickname: string; createdAt: string };

/** undefined: 확인 중, null: 비로그인 */
type AuthState = {
  user: AuthUser | null | undefined;
  login: (email: string, password: string) => Promise<DictKey | null>;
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

  const submit = useCallback(async (url: string, body: unknown): Promise<DictKey | null> => {
    try {
      const res = await post(url, body);
      if (res.ok && res.user) {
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
      login: (email, password) => submit("/api/auth/login", { email, password }),
      signup: (input) => submit("/api/auth/signup", input),
      logout: async () => {
        await post("/api/auth/logout").catch(() => undefined);
        setUser(null);
      },
    }),
    [user, submit],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
