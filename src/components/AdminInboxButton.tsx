"use client";

import { Inbox } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";

/** 신고함에서 처리 상태를 바꾸면 이 이벤트로 상단바 배지 숫자를 다시 불러온다. */
export const REPORTS_CHANGED = "settle:reports-changed";

/** 관리자에게만 보이는 상단바의 신고함 버튼 (처리 대기 개수 배지). 다른 원형 아이콘 버튼과 모양을 맞춘다. */
export function AdminInboxButton() {
  const { t } = useApp();
  const { user } = useAuth();
  const pathname = usePathname();
  const isAdmin = !!user?.isAdmin;
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isAdmin) return;
    let alive = true;
    const load = () =>
      fetch("/api/reports?count=1", { cache: "no-store" })
        .then((r) => (r.ok ? r.json() : { open: 0 }))
        .then((d: { open: number }) => alive && setCount(d.open))
        .catch(() => undefined);
    void load();
    // 페이지를 옮길 때, 다시 창을 볼 때, 1분마다 새로 확인한다.
    const timer = setInterval(load, 60_000);
    const onFocus = () => void load();
    window.addEventListener("focus", onFocus);
    window.addEventListener(REPORTS_CHANGED, onFocus);
    return () => {
      alive = false;
      clearInterval(timer);
      window.removeEventListener("focus", onFocus);
      window.removeEventListener(REPORTS_CHANGED, onFocus);
    };
  }, [isAdmin, pathname]);

  if (!isAdmin) return null;
  const label = count > 0 ? `${t("reportsInbox")} (${count})` : t("reportsInbox");
  const active = pathname.startsWith("/admin/reports");
  return (
    <Link
      href="/admin/reports"
      aria-label={label}
      title={label}
      aria-current={active ? "page" : undefined}
      className={`relative shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center transition-colors ${
        active ? "bg-brand-100 text-brand-700" : "bg-slate-100 text-slate-600 hover:bg-slate-200"
      }`}
    >
      <Inbox size={17} aria-hidden />
      {count > 0 && (
        <span
          className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-coral-500 text-white text-[10px] font-bold leading-[18px] text-center ring-2 ring-white"
          aria-hidden
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </Link>
  );
}
