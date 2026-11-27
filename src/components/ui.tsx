import { ExternalLink as ExternalIcon, Phone, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

export function PageTitle({
  icon: Icon,
  title,
  desc,
  action,
}: {
  icon: LucideIcon;
  title: string;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-6 flex items-start gap-3">
      <span className="hidden sm:flex w-12 h-12 rounded-2xl bg-brand-600 text-white items-center justify-center shrink-0">
        <Icon size={24} aria-hidden />
      </span>
      <div className="flex-1 min-w-0">
        <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight text-ink leading-tight">{title}</h1>
        {desc && <p className="mt-1.5 text-slate-600 text-[15px] leading-relaxed">{desc}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function Card({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <div id={id} className={`bg-white rounded-2xl border border-slate-200/70 shadow-card p-4 sm:p-5 ${className}`}>
      {children}
    </div>
  );
}

export function SectionTitle({ icon: Icon, id, children }: { icon?: LucideIcon; id?: string; children: ReactNode }) {
  return (
    <h2 id={id} className="flex items-center gap-2 text-lg sm:text-xl font-bold text-ink mb-3 mt-10 first:mt-0 [nav+&]:mt-4">
      {Icon && <Icon size={20} className="text-brand-600" aria-hidden />}
      {children}
    </h2>
  );
}

export function Chip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 inline-flex items-center gap-1.5 rounded-full h-9 px-3.5 text-sm border transition-colors ${
        active
          ? "bg-brand-600 border-brand-600 text-white font-semibold"
          : "bg-white border-slate-200 text-slate-700 hover:border-brand-200"
      }`}
    >
      {children}
    </button>
  );
}

export function ChipRow({ children }: { children: ReactNode }) {
  return <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 mb-4 -mx-4 px-4 sm:mx-0 sm:px-0 sm:flex-wrap">{children}</div>;
}

export function ExternalLink({ href, children, className = "" }: { href: string; children: ReactNode; className?: string }) {
  const isTel = href.startsWith("tel:");
  const Icon = isTel ? Phone : ExternalIcon;
  return (
    <a
      href={href}
      {...(isTel ? {} : { target: "_blank", rel: "noopener noreferrer" })}
      className={`inline-flex items-center gap-1 text-brand-600 font-medium hover:underline underline-offset-2 ${className}`}
    >
      {children}
      <Icon size={14} aria-hidden />
    </a>
  );
}

/** 아이콘이 들어간 작은 정보 줄 (기한, 장소 등) */
export function InfoRow({ icon: Icon, label, children, tone = "text-slate-500" }: { icon: LucideIcon; label: string; children: ReactNode; tone?: string }) {
  return (
    <div className="flex gap-2 text-sm">
      <Icon size={16} className={`mt-0.5 shrink-0 ${tone}`} aria-hidden />
      <span className={`shrink-0 font-semibold ${tone}`}>{label}</span>
      <span className="text-slate-700">{children}</span>
    </div>
  );
}

export function Skeleton({ className = "" }: { className?: string }) {
  return <div className={`animate-pulse rounded-2xl bg-slate-200/70 ${className}`} />;
}
