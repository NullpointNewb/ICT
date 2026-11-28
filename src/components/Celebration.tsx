"use client";

import { PartyPopper } from "lucide-react";
import { useEffect, useRef } from "react";

const COLORS = ["#f43f5e", "#f59e0b", "#10b981", "#3b82f6", "#a855f7", "#facc15", "#06b6d4"];
const DURATION_MS = 4500;

type Spark = { x: number; y: number; vx: number; vy: number; life: number; color: string; size: number };

/** 화면 전체에 폭죽을 터뜨리고 가운데에 축하 문구를 띄운다. 누르거나 Esc로 닫는다. */
export function Celebration({
  open,
  title,
  message,
  closeLabel,
  onClose,
}: {
  open: boolean;
  title: string;
  message: string;
  closeLabel: string;
  onClose: () => void;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const sparks: Spark[] = [];
    const burst = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const cx = w * (0.15 + Math.random() * 0.7);
      const cy = h * (0.15 + Math.random() * 0.4);
      const color = COLORS[Math.floor(Math.random() * COLORS.length)];
      const count = 60 + Math.floor(Math.random() * 30);
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
        const speed = 2 + Math.random() * 4.5;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          life: 1,
          color: Math.random() < 0.25 ? COLORS[Math.floor(Math.random() * COLORS.length)] : color,
          size: 2 + Math.random() * 2,
        });
      }
    };

    const start = performance.now();
    let nextBurst = start;
    let frame = 0;
    const tick = (now: number) => {
      const elapsed = now - start;
      if (elapsed < DURATION_MS - 1200 && now >= nextBurst) {
        burst();
        nextBurst = now + 250 + Math.random() * 350;
      }
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.98;
        s.vy = s.vy * 0.98 + 0.06;
        s.x += s.vx;
        s.y += s.vy;
        s.life -= 0.012;
        if (s.life <= 0) {
          sparks.splice(i, 1);
          continue;
        }
        ctx.globalAlpha = s.life;
        ctx.fillStyle = s.color;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
      if (elapsed < DURATION_MS || sparks.length) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="celebration-title"
      onClick={onClose}
      className="fixed inset-0 z-[2100] flex items-center justify-center bg-slate-900/30 px-4"
    >
      <canvas ref={canvasRef} className="pointer-events-none fixed inset-0 h-full w-full" aria-hidden />
      <div className="relative w-full max-w-sm rounded-3xl bg-white p-6 text-center shadow-2xl animate-sheet">
        <span className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
          <PartyPopper size={28} aria-hidden />
        </span>
        <h2 id="celebration-title" className="text-xl font-extrabold ko-keep">
          {title}
        </h2>
        <p className="mt-2 text-[15px] leading-relaxed text-slate-600 ko-keep">{message}</p>
        <button
          type="button"
          onClick={onClose}
          autoFocus
          className="mt-5 h-11 w-full rounded-2xl bg-brand-600 font-semibold text-white hover:bg-brand-700"
        >
          {closeLabel}
        </button>
      </div>
    </div>
  );
}
