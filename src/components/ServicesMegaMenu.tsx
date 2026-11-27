"use client";

import { ChevronDown, LayoutGrid } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useApp } from "@/lib/app-context";
import { SERVICES, SERVICE_CATEGORIES } from "@/lib/services";
import { jumpWithinPage } from "@/lib/use-hash";
import { ServiceIcon, serviceIconProps, ServiceLink } from "./ServiceTile";

/**
 * PC 상단 메뉴의 '전체 서비스' 메가 메뉴.
 * 슈퍼앱의 모든 미니앱을 카테고리별로 한눈에 보여준다.
 */
export function ServicesMegaMenu() {
  const { t, tr } = useApp();
  const pathname = usePathname();
  // 다른 화면으로 이동하면 자동으로 닫힌다.
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;
  const close = () => setOpenPath(null);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpenPath(null);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpenPath(null);
    };
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const active = open || pathname === "/services";

  return (
    <div ref={rootRef} className="shrink-0">
      <button
        type="button"
        onClick={() => setOpenPath(open ? null : pathname)}
        aria-expanded={open}
        aria-controls="services-mega-menu"
        className={`flex items-center gap-1.5 px-3 py-3 text-[15px] whitespace-nowrap border-b-2 -mb-px transition-colors ${
          active ? "border-brand-600 text-brand-700 font-semibold" : "border-transparent text-slate-600 hover:text-brand-700"
        }`}
      >
        <LayoutGrid size={17} aria-hidden />
        {t("allServices")}
        <ChevronDown size={15} className={`transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>

      {open && (
        <div id="services-mega-menu" className="absolute inset-x-0 top-full border-t border-slate-200/80 bg-white shadow-xl shadow-slate-900/10 animate-sheet">
          <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-5 gap-6">
            {SERVICE_CATEGORIES.map((c) => (
              <section key={c.id}>
                <h3 className="text-sm font-bold text-slate-500 mb-2 px-2">{tr(c.label)}</h3>
                <ul className="space-y-0.5">
                  {SERVICES.filter((s) => s.category === c.id).map((s) => (
                    <li key={s.id}>
                      <ServiceLink
                        service={s}
                        onNavigate={close}
                        className="flex items-center gap-2.5 rounded-xl px-2 py-1.5 text-[15px] text-slate-700 hover:bg-slate-50 hover:text-brand-700"
                      >
                        <ServiceIcon {...serviceIconProps(s)} size="sm" />
                        <span className="min-w-0 truncate">{tr(s.label)}</span>
                      </ServiceLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
          <div className="border-t border-slate-100">
            <div className="max-w-6xl mx-auto px-6 py-3 flex justify-end">
              <Link
                href="/services#edit"
                onClick={(e) => {
                  close();
                  if (jumpWithinPage("/services#edit", pathname)) e.preventDefault();
                }}
                className="text-sm font-semibold text-brand-700 hover:underline">
                {t("editMyServices")} →
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
