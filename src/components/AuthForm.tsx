"use client";

import { Eye, EyeOff, type LucideIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useId, useState, type FormEvent, type InputHTMLAttributes, type ReactNode } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import type { DictKey } from "@/lib/i18n";
import { useHydrated } from "@/lib/use-hydrated";
import { Card } from "./ui";
import { ServiceIcon } from "./ServiceTile";

export const inputClass =
  "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

/** ?next=/경로 로 돌아갈 곳. 다른 사이트로 보내는 주소(//evil.com 등)는 무시한다. */
function nextPath() {
  const next = new URLSearchParams(window.location.search).get("next");
  return next && next.startsWith("/") && !next.startsWith("//") && !next.startsWith("/\\") ? next : "/";
}

/** 로그인·회원가입 화면 공통 틀. 이미 로그인돼 있거나 로그인에 성공하면 원래 페이지로 보낸다. */
export function AuthShell({
  icon: Icon,
  title,
  desc,
  error,
  busy,
  submitLabel,
  onSubmit,
  footer,
  children,
}: {
  icon: LucideIcon;
  title: string;
  desc: string;
  error: DictKey | null;
  busy: boolean;
  submitLabel: string;
  onSubmit: () => void;
  footer: ReactNode;
  children: ReactNode;
}) {
  const { t } = useApp();
  const { user } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (user) router.replace(nextPath());
  }, [user, router]);

  function submit(e: FormEvent) {
    e.preventDefault();
    if (!busy) onSubmit();
  }

  return (
    <div className="max-w-md mx-auto">
      <div className="text-center mb-6">
        <span className="inline-flex">
          <ServiceIcon icon={Icon} tone={{ bg: "#e3f1f4", fg: "#0b6f83" }} size="lg" />
        </span>
        <h1 className="mt-3 text-[22px] sm:text-[28px] font-bold tracking-tight text-ink">{title}</h1>
        <p className="mt-1.5 text-slate-600 text-[15px] leading-relaxed">{desc}</p>
      </div>
      <Card>
        <form onSubmit={submit} noValidate className="grid gap-4">
          {children}
          {error && (
            <p role="alert" className="text-sm text-red-600">
              {t(error)}
            </p>
          )}
          <button
            type="submit"
            disabled={busy || user === undefined}
            className="h-12 rounded-2xl bg-brand-600 text-white font-semibold hover:bg-brand-700 disabled:opacity-50"
          >
            {submitLabel}
          </button>
        </form>
      </Card>
      <p className="mt-5 text-center text-sm text-slate-600">{footer}</p>
    </div>
  );
}

export function Field({
  label,
  hint,
  ...props
}: { label: string; hint?: string } & InputHTMLAttributes<HTMLInputElement>) {
  const id = useId();
  return (
    <div className="grid gap-1 text-sm">
      <label htmlFor={id} className="font-medium text-slate-700">
        {label}
      </label>
      <input id={id} className={inputClass} aria-describedby={hint ? `${id}-hint` : undefined} {...props} />
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}

export function PasswordField({
  label,
  hint,
  ...props
}: { label: string; hint?: string } & Omit<InputHTMLAttributes<HTMLInputElement>, "type">) {
  const { t } = useApp();
  const id = useId();
  const [show, setShow] = useState(false);
  return (
    <div className="grid gap-1 text-sm">
      <label htmlFor={id} className="font-medium text-slate-700">
        {label}
      </label>
      <div className="relative">
        <input
          id={id}
          type={show ? "text" : "password"}
          className={`${inputClass} pr-11`}
          aria-describedby={hint ? `${id}-hint` : undefined}
          maxLength={128}
          {...props}
        />
        <button
          type="button"
          onClick={() => setShow((s) => !s)}
          aria-label={t(show ? "hidePassword" : "showPassword")}
          aria-pressed={show}
          className="absolute inset-y-0 right-0 w-11 flex items-center justify-center text-slate-500 hover:text-brand-700"
        >
          {show ? <EyeOff size={18} aria-hidden /> : <Eye size={18} aria-hidden />}
        </button>
      </div>
      {hint && (
        <p id={`${id}-hint`} className="text-xs text-slate-500">
          {hint}
        </p>
      )}
    </div>
  );
}

/** 로그인 ↔ 회원가입 이동 링크. 돌아갈 주소(?next=)를 그대로 넘긴다. */
export function SwitchLink({ href, children }: { href: string; children: ReactNode }) {
  const hydrated = useHydrated();
  const search = hydrated ? window.location.search : "";
  return (
    <Link href={`${href}${search}`} className="font-semibold text-brand-600 hover:underline underline-offset-2">
      {children}
    </Link>
  );
}
