"use client";

import { usePathname } from "next/navigation";
import { useEffect, type ReactNode } from "react";
import { useApp } from "@/lib/app-context";
import { isTabRoot } from "@/lib/services";
import { titleKeyFor } from "./nav-items";

/** 본문 영역. 하단 탭바가 있는 화면만 아래 여백을 크게 두고, 홈은 모바일에서 위 여백 없이 브랜드 영역을 붙인다. */
export function Main({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const { t } = useApp();
  const home = pathname === "/";
  const key = titleKeyFor(pathname);

  // 서버가 정한 페이지 제목은 한국어라서, 고른 언어로 브라우저 탭 제목을 바꿔 준다.
  // Next.js가 메타데이터를 나중에 넣으며 제목을 다시 덮어쓰므로 <head>를 지켜보다가 되돌린다.
  const title = key ? `${t(key)} | ${t("appName")}` : t("appName");
  useEffect(() => {
    const apply = () => {
      if (document.title !== title) document.title = title;
    };
    apply();
    const observer = new MutationObserver(apply);
    observer.observe(document.head, { subtree: true, childList: true, characterData: true });
    return () => observer.disconnect();
  }, [title]);

  return (
    <main
      className={`flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 ${home ? "pt-0 lg:pt-7" : "pt-5 sm:pt-7"} ${
        isTabRoot(pathname) ? "pb-safe" : "pb-safe-mini"
      }`}
    >
      {children}
    </main>
  );
}
