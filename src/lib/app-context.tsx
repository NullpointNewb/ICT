"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { translate, type DictKey, type L, type Lang, type Region, type UserType } from "./i18n";
import { useAccountState } from "./progress-context";
import { usePersistentState } from "./store";

type AppState = {
  lang: Lang;
  setLang: (l: Lang) => void;
  region: Region;
  setRegion: (r: Region) => void;
  userType: UserType;
  setUserType: (u: UserType) => void;
  /** UI 사전 문구 */
  t: (key: DictKey) => string;
  /** 데이터에 들어 있는 다국어 문자열 */
  tr: (text: L) => string;
};

const AppContext = createContext<AppState | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = usePersistentState<Lang>("settle.lang", "ko");
  const [region, setRegion] = usePersistentState<Region>("settle.region", "all");
  const [userType, setUserType] = useAccountState<UserType>("userType", "worker");

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang,
      region,
      setRegion,
      userType,
      setUserType,
      t: (key) => translate(lang, key),
      tr: (text) => text[lang] || text.ko,
    }),
    [lang, setLang, region, setRegion, userType, setUserType],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used inside AppProvider");
  return ctx;
}
