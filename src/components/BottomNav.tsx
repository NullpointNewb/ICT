"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { isTabRoot } from "@/lib/services";
import { TABS, isActive } from "./nav-items";

/**
 * 모바일·태블릿 하단 탭바 (홈 · 서비스 · 커뮤니티 · 나).
 * 미니앱 화면(지도·체크리스트 등)에서는 슈퍼앱처럼 숨기고, 상단의 뒤로·홈 버튼으로 돌아간다.
 */
export function BottomNav() {
  const { t } = useApp();
  const pathname = usePathname();
  if (!isTabRoot(pathname)) return null;

  return (
    <nav className="lg:hidden fixed bottom-0 inset-x-0 z-[1002] bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]">
      <ul className="grid grid-cols-4 h-16 max-w-xl mx-auto">
        {TABS.map((item) => {
          const active = isActive(pathname, item.href);
          const Icon = item.icon;
          return (
            <li key={item.href}>
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`h-full w-full flex flex-col items-center justify-center gap-1 text-[11px] leading-none ${
                  active ? "text-brand-700 font-semibold" : "text-slate-500"
                }`}
              >
                <span className={`flex items-center justify-center w-12 h-7 rounded-full transition-colors ${active ? "bg-brand-100" : ""}`}>
                  <Icon size={21} strokeWidth={active ? 2.4 : 2} aria-hidden />
                </span>
                <span className="max-w-full px-0.5 truncate">{t(item.key)}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
