"use client";

import { useApp } from "@/lib/app-context";
import { USER_TYPES, USER_TYPE_LABELS } from "@/lib/i18n";
import { Chip, ChipRow } from "./ui";

export function UserTypePicker() {
  const { t, tr, userType, setUserType } = useApp();
  return (
    <div>
      <p className="text-sm font-medium text-slate-500 mb-2">{t("chooseType")}</p>
      <ChipRow>
        {USER_TYPES.map((u) => (
          <Chip key={u} active={userType === u} onClick={() => setUserType(u)}>
            {tr(USER_TYPE_LABELS[u])}
          </Chip>
        ))}
      </ChipRow>
    </div>
  );
}

export function ProgressBar({ percent }: { percent: number }) {
  return (
    <div
      className="h-2.5 rounded-full bg-slate-100 overflow-hidden"
      role="progressbar"
      aria-valuenow={percent}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-emerald-500 transition-all duration-500" style={{ width: `${percent}%` }} />
    </div>
  );
}
