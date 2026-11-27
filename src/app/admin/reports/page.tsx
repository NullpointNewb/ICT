"use client";

import { ArrowRight, CheckCircle2, Flag, Inbox, RotateCcw, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import type { DictKey } from "@/lib/i18n";
import type { Report, ReportReason } from "@/lib/reports-store";
import { Card, Chip, ChipRow, Skeleton } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { REPORTS_CHANGED } from "@/components/AdminInboxButton";

type InboxReport = Report & { targetExists: boolean; targetHidden?: boolean };
type Tab = "open" | "resolved" | "all";

const REASON_KEYS: Record<ReportReason, DictKey> = {
  spam: "reasonSpam",
  abuse: "reasonAbuse",
  scam: "reasonScam",
  inappropriate: "reasonInappropriate",
  other: "reasonOther",
};

function formatDateTime(iso: string) {
  const d = new Date(iso);
  const p = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}.${p(d.getMonth() + 1)}.${p(d.getDate())} ${p(d.getHours())}:${p(d.getMinutes())}`;
}

/** 신고 대상으로 바로 가는 주소. 댓글이면 그 댓글까지 짚어 준다. */
function targetHref(r: Report) {
  const query = r.replyId ? `?${new URLSearchParams({ reply: r.replyId })}` : "";
  return `/community${query}#post-${encodeURIComponent(r.postId)}`;
}

export default function ReportsInboxPage() {
  const { t } = useApp();
  const { user } = useAuth();
  const isAdmin = !!user?.isAdmin;
  const [reports, setReports] = useState<InboxReport[] | null>(null);
  const [tab, setTab] = useState<Tab>("open");
  const [busyId, setBusyId] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch("/api/reports", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((d: { reports: InboxReport[] }) => setReports(d.reports))
      .catch(() => setReports([]));
  }, []);

  useEffect(() => {
    if (isAdmin) load();
  }, [isAdmin, load]);

  async function setStatus(r: InboxReport, status: Report["status"]) {
    setBusyId(r.id);
    try {
      const res = await fetch("/api/reports", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: r.id, status }),
      });
      if (res.ok) {
        const { report } = (await res.json()) as { report: Report };
        setReports((prev) => (prev ?? []).map((x) => (x.id === r.id ? { ...x, ...report } : x)));
        window.dispatchEvent(new Event(REPORTS_CHANGED));
      }
    } finally {
      setBusyId(null);
    }
  }

  if (user === undefined) return <Skeleton className="h-40" />;

  if (!isAdmin) {
    return (
      <Card>
        <div className="text-center py-10">
          <ShieldAlert size={36} className="mx-auto text-slate-300" aria-hidden />
          <p className="text-slate-600 mt-3">{t("adminOnly")}</p>
        </div>
      </Card>
    );
  }

  const openCount = (reports ?? []).filter((r) => r.status === "open").length;
  const visible = (reports ?? []).filter((r) => tab === "all" || r.status === tab);

  return (
    <div className="max-w-3xl mx-auto">
      <MiniAppHeader icon={Inbox} color="from-rose-400 to-red-600" tint="from-rose-100" title={t("reportsInbox")} desc={t("inboxDesc")} />

      <ChipRow>
        <Chip active={tab === "open"} onClick={() => setTab("open")}>
          {t("inboxOpen")}
          {openCount > 0 && (
            <span className="ml-1 rounded-full bg-coral-500 text-white text-[11px] font-bold px-1.5 min-w-5 text-center">{openCount}</span>
          )}
        </Chip>
        <Chip active={tab === "resolved"} onClick={() => setTab("resolved")}>
          {t("inboxResolved")}
        </Chip>
        <Chip active={tab === "all"} onClick={() => setTab("all")}>
          {t("all")}
        </Chip>
      </ChipRow>

      {reports === null ? (
        <div className="space-y-3" aria-label={t("loading")}>
          <Skeleton className="h-32" />
          <Skeleton className="h-32" />
        </div>
      ) : visible.length === 0 ? (
        <Card>
          <div className="text-center py-8">
            <Inbox size={36} className="mx-auto text-slate-300" aria-hidden />
            <p className="text-slate-600 mt-3">{t("inboxEmpty")}</p>
          </div>
        </Card>
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => {
            const open = r.status === "open";
            const body = (
              <>
                <div className="flex flex-wrap items-center gap-1.5 text-xs">
                  {open && <span className="w-2 h-2 rounded-full bg-red-500" aria-hidden />}
                  <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 text-amber-800 px-2 py-0.5 font-semibold">
                    <Flag size={11} aria-hidden />
                    {t(REASON_KEYS[r.reason])}
                  </span>
                  <span className="rounded-full bg-slate-100 text-slate-600 px-2 py-0.5 font-medium">
                    {t(r.replyId ? "targetReply" : "targetPost")}
                  </span>
                  {r.targetHidden && r.targetExists && (
                    <span className="rounded-full bg-red-50 text-red-700 px-2 py-0.5 font-medium">{t("autoHidden")}</span>
                  )}
                  {r.resolution === "deleted" && (
                    <span className="rounded-full bg-slate-100 text-slate-500 px-2 py-0.5">{t("resolvedByDelete")}</span>
                  )}
                  <span className="ml-auto text-slate-500">{formatDateTime(r.createdAt)}</span>
                </div>
                <p className={`mt-2 font-bold leading-snug ${open ? "" : "text-slate-500"}`}>{r.snapshot.title}</p>
                <p className="mt-1 text-sm text-slate-600 line-clamp-2 whitespace-pre-line">
                  <span className="font-medium text-slate-700">{r.snapshot.author}</span> · {r.snapshot.body}
                </p>
                {r.detail && (
                  <p className="mt-2 rounded-lg bg-slate-50 px-3 py-2 text-sm text-slate-700 whitespace-pre-line">“{r.detail}”</p>
                )}
                <p className="mt-2 flex items-center gap-1 text-xs text-slate-500">
                  {t("reportedBy")} · {r.reporterNickname || t("guest")}
                  {r.targetExists ? (
                    <span className="ml-auto inline-flex items-center gap-0.5 font-semibold text-brand-700">
                      {t("goToTarget")}
                      <ArrowRight size={13} aria-hidden />
                    </span>
                  ) : (
                    <span className="ml-auto text-slate-400">{t("targetDeleted")}</span>
                  )}
                </p>
              </>
            );
            return (
              <li key={r.id}>
                <Card className={open ? "border-amber-200" : "opacity-80"}>
                  {r.targetExists ? (
                    <Link href={targetHref(r)} className="block -m-1 p-1 rounded-xl hover:bg-slate-50/80">
                      {body}
                    </Link>
                  ) : (
                    <div>{body}</div>
                  )}
                  <div className="mt-3 pt-3 border-t border-slate-100 flex justify-end">
                    {open ? (
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => setStatus(r, "resolved")}
                        className="inline-flex items-center gap-1 h-8 rounded-full bg-slate-100 px-3 text-sm font-medium text-slate-700 hover:bg-slate-200 disabled:opacity-50"
                      >
                        <CheckCircle2 size={15} aria-hidden />
                        {t("markResolved")}
                      </button>
                    ) : (
                      <button
                        type="button"
                        disabled={busyId === r.id}
                        onClick={() => setStatus(r, "open")}
                        className="inline-flex items-center gap-1 h-8 rounded-full px-3 text-sm font-medium text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                      >
                        <RotateCcw size={14} aria-hidden />
                        {t("reopenReport")}
                      </button>
                    )}
                  </div>
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
