"use client";

import { Inbox, LogIn, LogOut } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import { Sheet } from "./Sheet";

const btnClass =
  "shrink-0 inline-flex items-center justify-center gap-1.5 h-9 min-w-9 rounded-full border border-slate-200 bg-white px-2 sm:px-3 text-sm font-medium hover:border-brand-200";

/** 헤더 오른쪽 계정 버튼: 비로그인이면 로그인 링크, 로그인했으면 계정 시트 */
export function AccountButton() {
  const { t } = useApp();
  const { user, logout } = useAuth();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);

  // 확인 중에는 같은 크기의 자리만 잡아 헤더가 흔들리지 않게 한다.
  if (user === undefined) return <span className="shrink-0 w-9 h-9" aria-hidden />;

  if (!user) {
    const onAuthPage = pathname === "/login" || pathname === "/signup";
    const href = onAuthPage || pathname === "/" ? "/login" : `/login?next=${encodeURIComponent(pathname)}`;
    return (
      <Link href={href} className={btnClass} aria-label={t("login")}>
        <LogIn size={16} className="text-brand-600 shrink-0" aria-hidden />
        <span className="hidden sm:inline">{t("login")}</span>
      </Link>
    );
  }

  const joined = new Date(user.createdAt);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-label={t("account")} className={btnClass}>
        <span className="w-6 h-6 rounded-full bg-brand-600 text-white text-xs font-bold flex items-center justify-center" aria-hidden>
          {user.nickname.slice(0, 1).toUpperCase()}
        </span>
        <span className="hidden sm:inline truncate max-w-[6rem]">{user.nickname}</span>
      </button>
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={t("account")}
        closeLabel={t("close")}
        footer={
          <button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              await logout();
              setBusy(false);
              setOpen(false);
            }}
            className="w-full h-12 rounded-2xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200 inline-flex items-center justify-center gap-2 disabled:opacity-50"
          >
            <LogOut size={18} aria-hidden />
            {t("logout")}
          </button>
        }
      >
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-full bg-brand-600 text-white text-lg font-bold flex items-center justify-center shrink-0" aria-hidden>
            {user.nickname.slice(0, 1).toUpperCase()}
          </span>
          <div className="min-w-0">
            <p className="text-xs text-slate-500">{t("loggedInAs")}</p>
            <p className="font-bold truncate">{user.nickname}</p>
            {user.isAdmin ? (
              <p className="mt-0.5 inline-flex rounded-full bg-red-50 text-red-700 px-2 py-0.5 text-xs font-semibold">{t("admin")}</p>
            ) : (
              <p className="text-sm text-slate-600 truncate">{user.email}</p>
            )}
          </div>
        </div>
        {user.isAdmin && (
          <Link
            href="/admin/reports"
            onClick={() => setOpen(false)}
            className="mt-4 flex items-center gap-2 rounded-2xl border border-slate-200 px-4 py-3 font-semibold hover:border-brand-200"
          >
            <Inbox size={18} className="text-brand-600" aria-hidden />
            {t("reportsInbox")}
          </Link>
        )}
        <p className="mt-4 text-sm text-slate-600">{t("progressSynced")}</p>
        <p className="mt-1 text-sm text-slate-500">
          {t("joinedOn")} · {joined.getFullYear()}.{String(joined.getMonth() + 1).padStart(2, "0")}.
          {String(joined.getDate()).padStart(2, "0")}
        </p>
      </Sheet>
    </>
  );
}
