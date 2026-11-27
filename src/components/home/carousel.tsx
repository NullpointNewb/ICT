"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { useApp } from "@/lib/app-context";

/**
 * 가로 스크롤(scroll-snap) 캐러셀.
 * - 손가락: 기본 스크롤로 넘긴다.
 * - 마우스: 끌어서 넘기거나, 이전·다음 버튼과 점을 눌러 넘긴다.
 * - 끌었을 때는 안쪽 링크가 눌리지 않게 막는다.
 */
export function useSnapCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [count, setCount] = useState(0);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const drag = useRef<{ x: number; left: number; moved: boolean; id: number; from: number } | null>(null);
  const suppressClick = useRef(false);
  /** 사람이 직접 넘긴 시각 (자동 넘김이 잠시 기다리게) */
  const lastManual = useRef(0);

  const slides = () => Array.from(ref.current?.children ?? []) as HTMLElement[];
  const offsetOf = (i: number) => {
    const s = slides();
    return s[i] && s[0] ? s[i].offsetLeft - s[0].offsetLeft : 0;
  };

  const measure = useCallback(() => {
    const el = ref.current;
    if (!el) return;
    const s = Array.from(el.children) as HTMLElement[];
    setCount(s.length);
    const base = s[0]?.offsetLeft ?? 0;
    let best = 0;
    s.forEach((c, i) => {
      if (Math.abs(c.offsetLeft - base - el.scrollLeft) < Math.abs(s[best].offsetLeft - base - el.scrollLeft)) best = i;
    });
    const end = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    // 마지막 쪽에서는 여러 장이 함께 보이므로 끝에 닿으면 마지막 점을 켠다.
    setActive(end && s.length ? s.length - 1 : best);
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(end);
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    const mo = new MutationObserver(measure);
    mo.observe(el, { childList: true });
    return () => {
      ro.disconnect();
      mo.disconnect();
    };
  }, [measure]);

  const goTo = (i: number, manual = true) => {
    const el = ref.current;
    if (!el) return;
    if (manual) lastManual.current = Date.now();
    const n = slides().length;
    const target = ((i % n) + n) % n;
    el.scrollTo({ left: offsetOf(target), behavior: "smooth" });
  };
  const next = (manual = true) => (atEnd ? goTo(0, manual) : goTo(active + 1, manual));
  const prev = () => (atStart ? goTo(slides().length - 1) : goTo(active - 1));

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    lastManual.current = Date.now();
    if (e.pointerType !== "mouse" || e.button !== 0 || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false, id: e.pointerId, from: active };
  };
  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = ref.current;
    if (!d || !el) return;
    const dx = e.clientX - d.x;
    if (!d.moved && Math.abs(dx) > 6) {
      d.moved = true;
      el.setPointerCapture(d.id);
      // 끄는 동안에는 칸 맞춤을 끄고 손을 떼면 가까운 칸으로 맞춘다.
      el.style.scrollSnapType = "none";
      el.style.scrollBehavior = "auto";
    }
    if (d.moved) el.scrollLeft = d.left - dx;
  };
  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current;
    const el = ref.current;
    drag.current = null;
    if (!d || !el || !d.moved) return;
    suppressClick.current = true;
    if (el.hasPointerCapture(d.id)) el.releasePointerCapture(d.id);
    const dx = e.clientX - d.x;
    // 끌기 시작한 칸을 기준으로, 조금만 끌어도 끈 방향으로 한 칸 넘긴다.
    let target = d.from;
    if (dx < -40) target = Math.min(d.from + 1, slides().length - 1);
    else if (dx > 40) target = Math.max(d.from - 1, 0);
    el.style.scrollBehavior = "";
    el.style.scrollSnapType = "";
    el.scrollTo({ left: offsetOf(target), behavior: "smooth" });
  };
  const onClickCapture = (e: MouseEvent) => {
    if (suppressClick.current) {
      suppressClick.current = false;
      e.preventDefault();
      e.stopPropagation();
    }
  };

  return {
    ref,
    active,
    count,
    goTo,
    next,
    prev,
    lastManual,
    scrollerProps: {
      ref,
      onScroll: measure,
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: endDrag,
      onClickCapture,
      onDragStart: (e: MouseEvent) => e.preventDefault(),
    },
  };
}

/** 원형 이전·다음 버튼 */
export function ArrowButton({
  dir,
  onClick,
  className = "",
  tone = "light",
}: {
  dir: "prev" | "next";
  onClick: () => void;
  className?: string;
  tone?: "light" | "glass";
}) {
  const { t } = useApp();
  const Icon = dir === "prev" ? ChevronLeft : ChevronRight;
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={dir === "prev" ? t("prevSlide") : t("nextSlide")}
      title={dir === "prev" ? t("prevSlide") : t("nextSlide")}
      className={`shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center transition-colors ${
        tone === "glass"
          ? "bg-black/25 text-white hover:bg-black/40 backdrop-blur-sm"
          : "bg-white text-slate-600 border border-slate-200 shadow-sm hover:bg-slate-50 hover:text-ink"
      } ${className}`}
    >
      <Icon size={18} strokeWidth={2.4} aria-hidden />
    </button>
  );
}

/** 누를 수 있는 점 + 이전·다음 + (선택) 멈춤/재생 */
export function CarouselControls({
  count,
  active,
  onGo,
  onPrev,
  onNext,
  autoplay,
  label,
  tone = "light",
}: {
  count: number;
  active: number;
  onGo: (i: number) => void;
  onPrev: () => void;
  onNext: () => void;
  autoplay?: { playing: boolean; toggle: () => void };
  label: string;
  tone?: "light" | "glass";
}) {
  const { t } = useApp();
  if (count < 2) return null;
  const glass = tone === "glass";
  return (
    <div className="flex items-center justify-center gap-2" role="group" aria-label={label}>
      <ArrowButton dir="prev" onClick={onPrev} tone={tone} />
      <div className="flex items-center">
        {Array.from({ length: count }, (_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGo(i)}
            aria-label={`${i + 1} ${t("goToSlide")}`}
            aria-current={i === active ? "true" : undefined}
            className="group h-8 px-1 inline-flex items-center"
          >
            <span
              className={`block h-2 rounded-full transition-all ${
                i === active
                  ? `w-5 ${glass ? "bg-white" : "bg-brand-600"}`
                  : `w-2 ${glass ? "bg-white/50 group-hover:bg-white/80" : "bg-slate-300 group-hover:bg-slate-400"}`
              }`}
            />
          </button>
        ))}
      </div>
      <ArrowButton dir="next" onClick={onNext} tone={tone} />
      {autoplay && (
        <button
          type="button"
          onClick={autoplay.toggle}
          aria-label={`${label} ${autoplay.playing ? t("pause") : t("play")}`}
          title={autoplay.playing ? t("pause") : t("play")}
          className={`shrink-0 w-8 h-8 rounded-full inline-flex items-center justify-center ${
            glass ? "text-white/80 hover:bg-white/15" : "text-slate-400 hover:bg-slate-100 hover:text-slate-600"
          }`}
        >
          {autoplay.playing ? <Pause size={13} fill="currentColor" aria-hidden /> : <Play size={13} fill="currentColor" aria-hidden />}
        </button>
      )}
    </div>
  );
}
