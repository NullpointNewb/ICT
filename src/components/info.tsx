"use client";

/**
 * 정보 카드 + 상세 팝업에 쓰는 공용 블록.
 * 카드 앞면에는 아이콘(또는 사진)·이름·한 줄 설명만, 자세한 내용은 Sheet 팝업에 담는다.
 */

import Image from "next/image";
import { ChevronRight, Minus, Plus, RotateCcw, type LucideIcon } from "lucide-react";
import { useEffect, useRef, useState, type ReactNode } from "react";

/* ───────────── 색 톤 ───────────── */

export type Tone = "brand" | "teal" | "sky" | "amber" | "rose" | "red" | "violet" | "emerald" | "slate" | "indigo";

/** 아이콘 배경·글자색. Tailwind가 클래스를 찾을 수 있게 전체 문자열로 둔다. */
export const TONE: Record<Tone, string> = {
  brand: "bg-brand-50 text-brand-700",
  teal: "bg-teal-50 text-teal-700",
  sky: "bg-sky-50 text-sky-700",
  amber: "bg-amber-50 text-amber-700",
  rose: "bg-rose-50 text-rose-700",
  red: "bg-red-50 text-red-700",
  violet: "bg-violet-50 text-violet-700",
  emerald: "bg-emerald-50 text-emerald-700",
  slate: "bg-slate-100 text-slate-700",
  indigo: "bg-indigo-50 text-indigo-700",
};

export function IconBadge({
  icon: Icon,
  tone = "brand",
  size = "md",
  color,
}: {
  icon: LucideIcon;
  tone?: Tone;
  size?: "sm" | "md" | "lg";
  /** 노선색처럼 정확한 색이 필요할 때 (배경을 이 색으로, 아이콘은 흰색) */
  color?: string;
}) {
  const box = size === "lg" ? "w-14 h-14 rounded-2xl" : size === "sm" ? "w-9 h-9 rounded-xl" : "w-11 h-11 rounded-xl";
  const px = size === "lg" ? 28 : size === "sm" ? 18 : 22;
  return (
    <span
      className={`${box} shrink-0 inline-flex items-center justify-center ${color ? "text-white" : TONE[tone]}`}
      style={color ? { backgroundColor: color } : undefined}
    >
      <Icon size={px} aria-hidden />
    </span>
  );
}

/* ───────────── 이미지 (실패하면 아이콘) ───────────── */

/**
 * public/ 안의 사진을 next/image로 보여준다 (크기 자동 최적화 + 기본 지연 로딩).
 * 파일이 없거나 불러오지 못하면 같은 자리에 아이콘을 보여준다.
 */
export function SafeImage({
  src,
  alt,
  fallbackIcon: Icon,
  fallbackColor,
  sizes,
  className = "",
  fit = "cover",
}: {
  src?: string;
  alt: string;
  fallbackIcon: LucideIcon;
  fallbackColor?: string;
  sizes: string;
  className?: string;
  fit?: "cover" | "contain";
}) {
  const [failed, setFailed] = useState(false);
  return (
    <div className={`relative overflow-hidden bg-slate-100 ${className}`}>
      {src && !failed ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          onError={() => setFailed(true)}
          className={fit === "cover" ? "object-cover" : "object-contain"}
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex items-center justify-center text-white"
          style={{ backgroundColor: fallbackColor ?? "var(--color-brand-500)" }}
        >
          <Icon size={36} aria-hidden />
        </div>
      )}
    </div>
  );
}

/* ───────────── 카드 ───────────── */

/**
 * 누르면 상세 팝업이 열리는 카드. 카드 전체가 눌리고(제목 버튼을 늘려 덮음),
 * actions 안의 링크·전화 버튼은 따로 눌린다.
 */
export function InfoCard({
  id,
  media,
  visual,
  title,
  summary,
  badge,
  actions,
  onOpen,
  openLabel,
  accent,
  className = "",
}: {
  id?: string;
  /** 카드 위쪽 사진 영역 */
  media?: ReactNode;
  visual?: ReactNode;
  title: string;
  summary?: ReactNode;
  badge?: ReactNode;
  actions?: ReactNode;
  onOpen: () => void;
  /** 스크린리더용 '자세히 보기' 문구 */
  openLabel: string;
  /** 카드 왼쪽 색 띠 (노선색 등) */
  accent?: string;
  className?: string;
}) {
  return (
    <div
      id={id}
      className={`group relative flex flex-col bg-white rounded-2xl border border-slate-200/70 shadow-card overflow-hidden transition-colors hover:border-brand-200 hover:bg-brand-50/30 ${className}`}
    >
      {media}
      {accent && <span aria-hidden className="absolute left-0 inset-y-0 w-1.5" style={{ backgroundColor: accent }} />}
      <div className={`flex gap-3 p-4 ${accent ? "pl-5" : ""} flex-1`}>
        {visual}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h3 className="font-bold leading-snug ko-keep">
              <button
                type="button"
                onClick={onOpen}
                className="text-left after:absolute after:inset-0 after:content-[''] focus-visible:outline-none group-has-[:focus-visible]:underline"
              >
                {title}
                <span className="sr-only"> — {openLabel}</span>
              </button>
            </h3>
            {badge}
          </div>
          {summary && <div className="mt-1 text-sm text-slate-600 leading-relaxed ko-keep">{summary}</div>}
        </div>
        <ChevronRight size={18} className="shrink-0 self-center text-slate-300 group-hover:text-brand-500" aria-hidden />
      </div>
      {actions && <div className={`relative z-10 flex flex-wrap gap-2 px-4 pb-4 ${accent ? "pl-5" : ""}`}>{actions}</div>}
    </div>
  );
}

/** 카드 묶음. 번역이 길어져도 같은 너비를 유지하도록 그리드로 둔다. */
export function CardGrid({ children, cols = 3 }: { children: ReactNode; cols?: 2 | 3 | 4 }) {
  const c =
    cols === 4 ? "sm:grid-cols-2 lg:grid-cols-4" : cols === 2 ? "sm:grid-cols-2" : "sm:grid-cols-2 lg:grid-cols-3";
  return <div className={`grid gap-3 ${c}`}>{children}</div>;
}

/* ───────────── 상세 팝업 안의 블록 ───────────── */

export function DetailSection({
  icon: Icon,
  label,
  children,
  tone = "text-brand-600",
}: {
  icon: LucideIcon;
  label: string;
  children: ReactNode;
  tone?: string;
}) {
  return (
    <section className="py-3 first:pt-0 border-b border-slate-100 last:border-0">
      <h3 className={`flex items-center gap-1.5 text-sm font-bold mb-1.5 ${tone}`}>
        <Icon size={16} aria-hidden />
        {label}
      </h3>
      <div className="text-[15px] text-slate-700 leading-relaxed ko-keep">{children}</div>
    </section>
  );
}

/** 짧은 문장 여러 개를 점 목록으로 */
export function BulletList({ items, numbered = false }: { items: string[]; numbered?: boolean }) {
  return (
    <ol className="space-y-1.5">
      {items.map((s, i) => (
        <li key={i} className="flex gap-2">
          {numbered ? (
            <span className="w-5 h-5 mt-0.5 shrink-0 rounded-full bg-brand-50 text-brand-700 text-[11px] font-bold flex items-center justify-center">
              {i + 1}
            </span>
          ) : (
            <span aria-hidden className="mt-2 w-1.5 h-1.5 shrink-0 rounded-full bg-brand-500" />
          )}
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

/** 공식 사이트·전화 링크 버튼 */
export function LinkButton({ href, icon: Icon, children }: { href: string; icon: LucideIcon; children: ReactNode }) {
  const external = !href.startsWith("tel:") && !href.startsWith("/");
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="inline-flex items-center gap-1.5 min-h-9 rounded-full bg-brand-50 px-3 py-1.5 text-sm font-medium text-brand-700 hover:bg-brand-100 ko-keep"
    >
      <Icon size={15} className="shrink-0" aria-hidden />
      {children}
    </a>
  );
}

/* ───────────── 확대·축소 가능한 이미지 (노선도) ───────────── */

const MIN_SCALE = 1;
const MAX_SCALE = 5;

/**
 * 노선도처럼 큰 그림을 팝업 안에서 확대·이동해 보는 뷰어.
 * 버튼(+/−/원래대로), 마우스 휠(Ctrl), 두 손가락 핀치, 끌어서 이동을 지원한다.
 */
export function ZoomableImage({
  src,
  alt,
  width,
  height,
  labels,
}: {
  src: string;
  alt: string;
  width: number;
  height: number;
  labels: { zoomIn: string; zoomOut: string; reset: string; hint: string };
}) {
  const [scale, setScale] = useState(1);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const scaleRef = useRef(1);
  const pointers = useRef(new Map<number, { x: number; y: number }>());
  const pinch = useRef<{ dist: number; scale: number } | null>(null);
  const boxRef = useRef<HTMLDivElement>(null);

  const clampPos = (p: { x: number; y: number }, s: number) => {
    const box = boxRef.current;
    if (!box) return p;
    const maxX = ((s - 1) * box.clientWidth) / 2;
    const maxY = ((s - 1) * box.clientHeight) / 2;
    return { x: Math.max(-maxX, Math.min(maxX, p.x)), y: Math.max(-maxY, Math.min(maxY, p.y)) };
  };

  const zoomTo = (next: number) => {
    const s = Math.max(MIN_SCALE, Math.min(MAX_SCALE, next));
    scaleRef.current = s;
    setScale(s);
    setPos((p) => (s === 1 ? { x: 0, y: 0 } : clampPos(p, s)));
  };
  const zoomToRef = useRef(zoomTo);
  useEffect(() => {
    zoomToRef.current = zoomTo;
  });

  // React의 onWheel은 passive라 기본 동작을 막을 수 없어서 직접 등록한다.
  // Ctrl(트랙패드 핀치 포함)+휠일 때만 확대하고, 일반 휠은 팝업 스크롤로 둔다.
  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;
    const onWheel = (e: WheelEvent) => {
      if (!e.ctrlKey) return;
      e.preventDefault();
      zoomToRef.current(scaleRef.current * (e.deltaY < 0 ? 1.2 : 1 / 1.2));
    };
    box.addEventListener("wheel", onWheel, { passive: false });
    return () => box.removeEventListener("wheel", onWheel);
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as Element).closest("button")) return; // 확대 버튼은 그대로 눌리게
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    e.currentTarget.setPointerCapture?.(e.pointerId);
    if (pointers.current.size === 2) {
      const [a, b] = [...pointers.current.values()];
      pinch.current = { dist: Math.hypot(a.x - b.x, a.y - b.y) || 1, scale: scaleRef.current };
    }
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const prev = pointers.current.get(e.pointerId);
    if (!prev) return;
    pointers.current.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.current.size === 2 && pinch.current) {
      const [a, b] = [...pointers.current.values()];
      zoomTo((pinch.current.scale * Math.hypot(a.x - b.x, a.y - b.y)) / pinch.current.dist);
    } else if (pointers.current.size === 1 && scaleRef.current > 1) {
      setPos((p) => clampPos({ x: p.x + e.clientX - prev.x, y: p.y + e.clientY - prev.y }, scaleRef.current));
    }
  };

  const onPointerUp = (e: React.PointerEvent) => {
    pointers.current.delete(e.pointerId);
    if (pointers.current.size < 2) pinch.current = null;
  };

  const btn =
    "w-10 h-10 inline-flex items-center justify-center rounded-full bg-white/95 border border-slate-200 text-slate-700 shadow-card hover:bg-brand-50 disabled:opacity-40";

  return (
    <figure>
      <div
        ref={boxRef}
        className={`relative overflow-hidden rounded-xl border border-slate-200 bg-white select-none ${
          scale > 1 ? "cursor-grab active:cursor-grabbing touch-none" : "touch-pan-y"
        }`}
        style={{ aspectRatio: `${width} / ${height}` }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onDoubleClick={(e) => {
          if (!(e.target as Element).closest("button")) zoomTo(scale > 1 ? 1 : 2.5);
        }}
      >
        <div
          className="absolute inset-0 transition-transform duration-75"
          style={{ transform: `translate(${pos.x}px, ${pos.y}px) scale(${scale})` }}
        >
          <Image src={src} alt={alt} fill sizes="(min-width: 640px) 640px, 100vw" className="object-contain" draggable={false} />
        </div>
        <div className="absolute right-2 bottom-2 flex gap-1.5">
          <button type="button" className={btn} onClick={() => zoomTo(scale / 1.5)} disabled={scale <= MIN_SCALE} aria-label={labels.zoomOut} title={labels.zoomOut}>
            <Minus size={18} aria-hidden />
          </button>
          <button type="button" className={btn} onClick={() => zoomTo(1)} disabled={scale === 1} aria-label={labels.reset} title={labels.reset}>
            <RotateCcw size={16} aria-hidden />
          </button>
          <button type="button" className={btn} onClick={() => zoomTo(scale * 1.5)} disabled={scale >= MAX_SCALE} aria-label={labels.zoomIn} title={labels.zoomIn}>
            <Plus size={18} aria-hidden />
          </button>
        </div>
      </div>
      <figcaption className="mt-1.5 text-xs text-slate-500">{labels.hint}</figcaption>
    </figure>
  );
}
