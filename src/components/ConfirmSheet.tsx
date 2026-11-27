"use client";

import type { ReactNode } from "react";
import { useApp } from "@/lib/app-context";
import { Sheet } from "./Sheet";

/**
 * 되돌릴 수 없는 동작(삭제·로그아웃 등)을 확인하는 시트.
 * 브라우저 기본 confirm 대신 다른 팝업과 같은 모양·닫기 버튼을 쓴다.
 */
export function ConfirmSheet({
  open,
  title,
  message,
  confirmLabel,
  tone = "danger",
  busy,
  onConfirm,
  onClose,
  children,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  tone?: "danger" | "brand";
  busy?: boolean;
  onConfirm: () => void;
  onClose: () => void;
  children?: ReactNode;
}) {
  const { t } = useApp();
  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={title}
      closeLabel={t("close")}
      footer={
        <div className="grid grid-cols-[1fr_2fr] gap-2">
          <button type="button" onClick={onClose} className="h-12 rounded-2xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200">
            {t("cancel")}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            disabled={busy}
            className={`h-12 rounded-2xl text-white font-semibold disabled:opacity-50 ${
              tone === "danger" ? "bg-red-600 hover:bg-red-700" : "bg-brand-600 hover:bg-brand-700"
            }`}
          >
            {confirmLabel}
          </button>
        </div>
      }
    >
      <p className="text-slate-700 leading-relaxed">{message}</p>
      {children}
    </Sheet>
  );
}
