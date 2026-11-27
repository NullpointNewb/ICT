"use client";

import type { Icon as PhosphorIcon } from "@phosphor-icons/react";
import { SquaresFour } from "@phosphor-icons/react/dist/ssr";
import { ArrowUpRight, Minus, Plus, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { useApp } from "@/lib/app-context";
import { CATEGORY_TONE, type Service } from "@/lib/services";
import { jumpWithinPage } from "@/lib/use-hash";

const BOX = {
  sm: "w-9 h-9 rounded-[10px]",
  md: "w-12 h-12 rounded-[14px]",
  lg: "w-14 h-14 rounded-2xl",
  xl: "w-14 h-14 sm:w-[60px] sm:h-[60px] rounded-[18px]",
};

const GLYPH_SIZE = { sm: 20, md: 26, lg: 30, xl: 30 };

/** 서비스 아이콘에 넘길 값 (아이콘 + 분류 색) */
export function serviceIconProps(s: Service) {
  return { glyph: s.glyph, tone: CATEGORY_TONE[s.category] };
}

/**
 * 미니앱 아이콘.
 * 무지개 그라데이션·3D 그림 대신, 분류별 한 가지 차분한 바탕색 위에
 * Phosphor 아이콘(duotone)을 얹은 납작한 타일로 그린다.
 */
export function ServiceIcon({
  glyph: Glyph,
  icon: Fallback,
  tone = { bg: "#eef1f4", fg: "#334155" },
  size = "md",
}: {
  glyph?: PhosphorIcon;
  /** glyph가 없는 화면(로그인 등)에서 쓰는 선 아이콘 */
  icon?: LucideIcon;
  tone?: { bg: string; fg: string };
  size?: keyof typeof BOX;
}) {
  return (
    <span
      className={`relative ${BOX[size]} shrink-0 flex items-center justify-center transition-transform group-hover:-translate-y-0.5`}
      style={{ background: tone.bg, color: tone.fg }}
      aria-hidden
    >
      {Glyph ? <Glyph size={GLYPH_SIZE[size]} weight="duotone" /> : Fallback && <Fallback size={GLYPH_SIZE[size] - 4} strokeWidth={1.9} />}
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

export function ServiceTile({
  service,
  onNavigate,
  size = "md",
}: {
  service: Service;
  onNavigate?: () => void;
  size?: keyof typeof BOX;
}) {
  const { tr } = useApp();
  return (
    <ServiceLink service={service} className={tileClass} onNavigate={onNavigate}>
      <ServiceIcon {...serviceIconProps(service)} size={size} />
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
  size = "md",
  onClick,
}: {
  service: Service;
  mode: "add" | "remove";
  size?: keyof typeof BOX;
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
      <ServiceIcon {...serviceIconProps(service)} size={size} />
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
export function AllServicesTile({ size = "md" }: { size?: keyof typeof BOX }) {
  const { t } = useApp();
  return (
    <Link href="/services" className={tileClass}>
      <ServiceIcon glyph={SquaresFour} size={size} />
      <span className={labelClass}>{t("all")}</span>
    </Link>
  );
}
