"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { isTabRoot } from "@/lib/services";

/** 본문 영역. 하단 탭바가 있는 화면만 아래 여백을 크게 두고, 홈은 모바일에서 위 여백 없이 브랜드 영역을 붙인다. */
export function Main({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const home = pathname === "/";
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
