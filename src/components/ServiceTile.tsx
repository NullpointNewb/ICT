"use client";

import { ArrowUpRight, LayoutGrid, Minus, Plus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useApp } from "@/lib/app-context";
import type { Service } from "@/lib/services";
import { jumpWithinPage } from "@/lib/use-hash";

/** 미니앱 아이콘 (그라데이션 둥근 사각형) */
export function ServiceIcon({
  icon: Icon,
  color,
  size = "md",
}: {
  icon: Service["icon"];
  color: string;
  size?: "sm" | "md" | "lg";
}) {
  const box = size === "lg" ? "w-14 h-14 rounded-[18px]" : size === "sm" ? "w-9 h-9 rounded-xl" : "w-12 h-12 rounded-2xl";
  const iconSize = size === "lg" ? 28 : size === "sm" ? 18 : 24;
  return (
    <span
      className={`relative ${box} shrink-0 bg-gradient-to-br ${color} text-white flex items-center justify-center shadow-[0_4px_10px_-4px_rgb(15_23_42/0.35)]`}
      aria-hidden
    >
      <span className="absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/25 to-transparent" />
      <Icon size={iconSize} strokeWidth={2.1} className="relative" />
    </span>
  );
}

const tileClass =
  "group relative flex flex-col items-center gap-1.5 rounded-2xl px-0.5 py-1.5 text-center outline-offset-0 transition-transform active:scale-95";
const labelClass = "w-full text-[12px] sm:text-[13px] leading-tight text-slate-700 line-clamp-2 ko-keep";

/** 미니앱으로 이동하는 링크. 외부 사이트·전화는 새 창/전화 앱으로 연다. */
export function ServiceLink({
  service,
  className,
  children,
  onNavigate,
}: {
  service: Service;
  className?: string;
  children: ReactNode;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  if (service.external) {
    const isTel = service.href.startsWith("tel:");
    return (
      <a
        href={service.href}
        className={className}
        onClick={onNavigate}
        {...(isTel ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      >
        {children}
      </a>
    );
  }
  return (
    <Link
      href={service.href}
      className={className}
      onClick={(e) => {
        onNavigate?.();
        if (jumpWithinPage(service.href, pathname)) e.preventDefault();
      }}
    >
      {children}
    </Link>
  );
}

export function ServiceTile({ service, onNavigate }: { service: Service; onNavigate?: () => void }) {
  const { tr } = useApp();
  return (
    <ServiceLink service={service} className={tileClass} onNavigate={onNavigate}>
      <ServiceIcon icon={service.icon} color={service.color} />
      {service.external && (
        <span className="absolute top-0.5 right-[calc(50%-1.9rem)] w-4 h-4 rounded-full bg-white shadow text-slate-500 flex items-center justify-center" aria-hidden>
          <ArrowUpRight size={11} strokeWidth={2.6} />
        </span>
      )}
      <span className={labelClass}>{tr(service.label)}</span>
    </ServiceLink>
  );
}

/** 편집 모드의 타일: 누르면 내 서비스에 넣거나 뺀다. */
export function EditableTile({
  service,
  mode,
  onClick,
}: {
  service: Service;
  mode: "add" | "remove";
  onClick: () => void;
}) {
  const { t, tr } = useApp();
  const label = tr(service.label);
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`${mode === "remove" ? t("removeFromMy") : t("addToMy")}: ${label}`}
      className={`${tileClass} animate-wiggle`}
    >
      <ServiceIcon icon={service.icon} color={service.color} />
      <span
        className={`absolute top-0 right-[calc(50%-2rem)] w-5 h-5 rounded-full text-white flex items-center justify-center ring-2 ring-white ${
          mode === "remove" ? "bg-slate-500" : "bg-brand-600"
        }`}
        aria-hidden
      >
        {mode === "remove" ? <Minus size={13} strokeWidth={3} /> : <Plus size={13} strokeWidth={3} />}
      </span>
      <span className={labelClass}>{label}</span>
    </button>
  );
}

/** '전체' 타일 → 전체 서비스 화면 */
export function AllServicesTile() {
  const { t } = useApp();
  return (
    <Link href="/services" className={tileClass}>
      <ServiceIcon icon={LayoutGrid} color="from-slate-300 to-slate-400" />
      <span className={labelClass}>{t("all")}</span>
    </Link>
  );
}
