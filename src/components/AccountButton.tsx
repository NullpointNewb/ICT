"use client";

import { ChevronRight, Inbox, LogIn, LogOut, ShieldCheck, UserPlus } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import { ConfirmSheet } from "./ConfirmSheet";

/** 지금 화면으로 돌아오도록 ?next=를 붙인 로그인 주소 */
function useLoginHref(base: "/login" | "/signup" = "/login") {
  const pathname = usePathname();
  const skip = pathname === "/" || pathname === "/login" || pathname === "/signup" || pathname === "/me";
  return skip ? base : `${base}?next=${encodeURIComponent(pathname)}`;
}

/** PC 상단바: 로그인 전에만 보이는 로그인 버튼 (로그인 후에는 '나' 화면에서 계정을 본다) */
export function LoginLink() {
  const { t } = useApp();
  const { user } = useAuth();
  const href = useLoginHref();
  if (user !== null) return null;
  return (
    <Link
      href={href}
      className="shrink-0 inline-flex items-center gap-1.5 h-9 rounded-full bg-brand-600 text-white px-3.5 text-sm font-semibold hover:bg-brand-700"
    >
      <LogIn size={15} aria-hidden />
      {t("login")}
    </Link>
  );
}

const rowClass = "flex items-center gap-3 px-4 py-3.5 text-left w-full hover:bg-slate-50 transition-colors";

/** '나' 화면의 계정 카드: 로그인 전에는 로그인·가입, 로그인 후에는 계정 정보·관리자 메뉴·로그아웃 */
export function AccountCard() {
  const { t } = useApp();
  const { user, logout } = useAuth();
  const [confirmLogout, setConfirmLogout] = useState(false);
  const [busy, setBusy] = useState(false);

  // 확인 중에는 같은 높이의 자리만 잡아 화면이 흔들리지 않게 한다.
  if (user === undefined) return <div className="h-[76px] rounded-2xl bg-slate-200/60 animate-pulse" aria-hidden />;

  if (!user) {
    return (
      <section className="rounded-2xl bg-white border border-slate-200/70 shadow-card p-4">
        <p className="font-bold">{t("loginCardTitle")}</p>
        <p className="mt-1 text-sm text-slate-600 leading-relaxed">{t("loginCardDesc")}</p>
        <div className="mt-3 grid grid-cols-2 gap-2">
          <Link
            href="/login"
            className="h-11 rounded-xl bg-brand-600 text-white font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-brand-700"
          >
            <LogIn size={16} aria-hidden />
            {t("login")}
          </Link>
          <Link
            href="/signup"
            className="h-11 rounded-xl bg-brand-50 text-brand-700 font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-brand-100"
          >
            <UserPlus size={16} aria-hidden />
            {t("signup")}
          </Link>
        </div>
      </section>
    );
  }

  const joined = new Date(user.createdAt);
  const joinedText = `${joined.getFullYear()}.${String(joined.getMonth() + 1).padStart(2, "0")}.${String(joined.getDate()).padStart(2, "0")}`;

  return (
    <section className="rounded-2xl bg-white border border-slate-200/70 shadow-card overflow-hidden divide-y divide-slate-100">
      <div className="flex items-center gap-3 px-4 py-4">
        <span className="w-11 h-11 rounded-full bg-brand-600 text-white text-lg font-bold flex items-center justify-center shrink-0" aria-hidden>
          {user.nickname.slice(0, 1).toUpperCase()}
        </span>
        <div className="flex-1 min-w-0">
          <p className="text-xs text-slate-500">{t("loggedInAs")}</p>
          <p className="font-bold truncate flex items-center gap-1.5">
            {user.nickname}
            {user.isAdmin && (
              <span className="inline-flex items-center gap-0.5 rounded-full bg-red-50 text-red-700 px-2 py-0.5 text-[11px] font-semibold">
                <ShieldCheck size={12} aria-hidden />
                {t("admin")}
              </span>
            )}
          </p>
          <p className="text-xs text-slate-500 truncate">
            {user.isAdmin ? t("progressSynced") : user.email} · {t("joinedOn")} {joinedText}
          </p>
        </div>
      </div>
      {user.isAdmin && (
        <Link href="/admin/reports" className={rowClass}>
          <span className="w-9 h-9 rounded-xl bg-red-50 text-red-600 flex items-center justify-center shrink-0">
            <Inbox size={18} aria-hidden />
          </span>
          <span className="flex-1 font-medium">{t("reportsInbox")}</span>
          <ChevronRight size={18} className="text-slate-300" aria-hidden />
        </Link>
      )}
      {!user.isAdmin && <p className="px-4 py-3 text-sm text-slate-600 bg-slate-50/60">{t("progressSynced")}</p>}
      <button type="button" onClick={() => setConfirmLogout(true)} className={rowClass}>
        <span className="w-9 h-9 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center shrink-0">
          <LogOut size={18} aria-hidden />
        </span>
        <span className="flex-1 font-medium">{t("logout")}</span>
        <ChevronRight size={18} className="text-slate-300" aria-hidden />
      </button>

      <ConfirmSheet
        open={confirmLogout}
        title={t("logout")}
        message={t("logoutConfirm")}
        confirmLabel={t("logout")}
        tone="brand"
        busy={busy}
        onConfirm={async () => {
          setBusy(true);
          await logout();
          setBusy(false);
          setConfirmLogout(false);
        }}
        onClose={() => setConfirmLogout(false)}
      />
    </section>
  );
}
