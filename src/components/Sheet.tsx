"use client";

import { X } from "lucide-react";
import { useEffect, useId, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

/** 열려 있는 시트 순서. 시트 위에 시트가 열리면 Esc는 맨 위 시트만 닫는다. */
const openStack: symbol[] = [];

/**
 * 모바일에서는 아래에서 올라오는 시트, PC에서는 가운데 대화상자.
 * 모든 팝업은 오른쪽 위 X 버튼과 아래쪽 버튼(기본: '닫기')으로 닫을 수 있다.
 * 배경을 누르거나 Esc 키를 눌러도 닫힌다. 열려 있는 동안 배경 스크롤을 막고,
 * Tab 포커스가 팝업 밖으로 나가지 않으며, 닫히면 원래 누른 요소로 포커스를 돌려준다.
 */
export function Sheet({
  open,
  onClose,
  title,
  titleIcon,
  closeLabel,
  children,
  footer,
  size = "md",
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  /** 제목 앞에 붙는 아이콘·배지 */
  titleIcon?: ReactNode;
  closeLabel: string;
  children: ReactNode;
  /** 아래쪽 버튼 영역. 주지 않으면 '닫기' 버튼을 보여준다. */
  footer?: ReactNode;
  /** lg: 노선도처럼 넓은 내용을 담는 상세 팝업 */
  size?: "md" | "lg";
}) {
  const panelRef = useRef<HTMLDivElement>(null);
  const titleId = useId();
  // 부모가 다시 그려질 때마다 포커스가 튀지 않도록 최신 onClose만 참조한다.
  const onCloseRef = useRef(onClose);
  useEffect(() => {
    onCloseRef.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const me = Symbol("sheet");
    openStack.push(me);
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    panelRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (openStack[openStack.length - 1] !== me) return;
      if (e.key === "Escape") {
        onCloseRef.current();
        return;
      }
      // 포커스를 팝업 안에 가둔다.
      if (e.key !== "Tab" || !panelRef.current) return;
      const items = Array.from(panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)).filter(
        (el) => el.offsetParent !== null,
      );
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      const active = document.activeElement;
      if (e.shiftKey && (active === first || active === panelRef.current)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      openStack.splice(openStack.indexOf(me), 1);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
      prevFocus?.focus?.();
    };
  }, [open]);

  if (!open) return null;

  // 헤더처럼 backdrop-blur가 걸린 부모 안에서는 fixed 위치가 부모 기준이 되어 잘리므로
  // 항상 body 바로 아래에 그린다.
  return createPortal(
    <div
      className="fixed inset-0 z-[2000] flex items-end sm:items-center justify-center bg-slate-900/40 backdrop-blur-[2px]"
      onClick={onClose}
    >
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
        className={`animate-sheet w-full ${size === "lg" ? "sm:max-w-2xl" : "sm:max-w-lg"} max-h-[90dvh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl outline-none`}
      >
        <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 border-b border-slate-100">
          <h2 id={titleId} className="min-w-0 flex items-center gap-2.5 text-lg font-bold leading-snug ko-keep">
            {titleIcon}
            <span className="min-w-0">{title}</span>
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            title={closeLabel}
            className="shrink-0 inline-flex items-center gap-1 h-9 rounded-full bg-slate-100 pl-2.5 pr-3 text-sm font-medium text-slate-600 hover:bg-slate-200"
          >
            <X size={18} aria-hidden />
            {closeLabel}
          </button>
        </div>
        <div className="px-5 py-4 overflow-y-auto overscroll-contain">{children}</div>
        <div className="px-5 pt-3 pb-[calc(env(safe-area-inset-bottom)+1.25rem)] border-t border-slate-100">
          {footer ?? (
            <button
              type="button"
              onClick={onClose}
              className="w-full h-12 rounded-2xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200"
            >
              {closeLabel}
            </button>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
}
