"use client";

import { LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { NAV_ITEMS, isActive } from "./nav-items";
import { Sheet } from "./Sheet";

/** 모바일·태블릿 하단 탭바. 나머지 메뉴는 '더보기' 시트로 연다. */
export function BottomNav() {
  const { t } = useApp();
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  // 다른 페이지로 이동하면 시트가 자동으로 닫힌다.
  const open = openPath === pathname;

  const primary = NAV_ITEMS.filter((i) => i.tabKey);
  const secondary = NAV_ITEMS.filter((i) => !i.tabKey);
  const secondaryActive = secondary.some((i) => isActive(pathname, i.href));

  const tabClass = (active: boolean) =>
    `h-full w-full flex flex-col items-center justify-center gap-1 text-[11px] leading-none ${
      active ? "text-brand-700 font-semibold" : "text-slate-500"
    }`;
  const pill = (active: boolean) =>
    `flex items-center justify-center w-12 h-7 rounded-full transition-colors ${active ? "bg-brand-100" : ""}`;

  return (
    <>
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-[1002] bg-white/95 backdrop-blur-md border-t border-slate-200 pb-[env(safe-area-inset-bottom)]">
        <ul className="grid grid-cols-5 h-16 max-w-xl mx-auto">
          {primary.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={tabClass(active)}>
                  <span className={pill(active)}>
                    <Icon size={21} strokeWidth={active ? 2.4 : 2} aria-hidden />
                  </span>
                  <span className="max-w-full px-0.5 truncate">{t(item.tabKey!)}</span>
                </Link>
              </li>
            );
          })}
          <li>
            <button
              type="button"
              onClick={() => setOpenPath(pathname)}
              aria-haspopup="dialog"
              className={tabClass(open || secondaryActive)}
            >
              <span className={pill(open || secondaryActive)}>
                <LayoutGrid size={21} aria-hidden />
              </span>
              {t("more")}
            </button>
          </li>
        </ul>
      </nav>

      <Sheet open={open} onClose={() => setOpenPath(null)} title={t("more")} closeLabel={t("close")}>
        <div className="grid grid-cols-3 gap-2 pb-2">
          {secondary.map((item) => {
            const Icon = item.icon;
            const active = isActive(pathname, item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex flex-col items-center gap-2 rounded-2xl p-3 text-sm text-center border ${
                  active ? "border-brand-500 bg-brand-50 text-brand-700 font-semibold" : "border-slate-100 bg-slate-50"
                }`}
              >
                <span className={`w-11 h-11 rounded-xl flex items-center justify-center ${item.tone}`}>
                  <Icon size={22} aria-hidden />
                </span>
                {t(item.key)}
              </Link>
            );
          })}
        </div>
      </Sheet>
    </>
  );
}
