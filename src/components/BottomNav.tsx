"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { isTabRoot } from "@/lib/services";
import { TABS, isActive } from "./nav-items";

/**
 * 모바일·태블릿 하단 탭바 (홈 · 서비스 · AI · 커뮤니티 · 나).
 * 미니앱 화면(지도·체크리스트 등)에서는 슈퍼앱처럼 숨기고, 상단의 뒤로·홈 버튼으로 돌아간다.
 */
export function BottomNav() {
  const { t } = useApp();
  const pathname = usePathname();
  if (!isTabRoot(pathname)) return null;

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-[1002] bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-5 h-16 max-w-xl mx-auto">
        {TABS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          const isAI = item.href === "/chat";
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`h-full w-full flex flex-col items-center justify-center gap-1 text-[11px] leading-none ${
                  active ? "text-brand-700 font-semibold" : "text-slate-500"
                }`}
              >
                {isAI ? (
                  // AI 상담은 슈퍼앱의 대표 기능이라 색을 넣어 눈에 띄게 한다.
                  <span
                    className={`flex items-center justify-center w-12 h-7 rounded-full bg-gradient-to-r from-violet-500 to-fuchsia-500 text-white transition-shadow ${
                      active ? "shadow-md shadow-fuchsia-500/30" : ""
                    }`}
                  >
                    <Icon size={19} strokeWidth={2.2} aria-hidden />
                  </span>
                ) : (
                  <span className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${active ? "bg-brand-100" : ""}`}>
                    <Icon size={21} strokeWidth={active ? 2.4 : 2} aria-hidden />
                  </span>
                )}
                <span className={`max-w-full px-0.5 truncate ${isAI && active ? "text-fuchsia-700" : ""}`}>{t(item.key)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
