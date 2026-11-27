"use client";

import { MAP_APPS } from "@/data/places";
import { useApp } from "@/lib/app-context";

/** 검색어를 카카오맵·네이버지도·구글맵에서 여는 버튼 묶음 */
export function MapAppLinks({ query, size = "md" }: { query: string; size?: "sm" | "md" }) {
  const { tr, t } = useApp();
  return (
    <div className="grid grid-cols-3 gap-1.5" role="group" aria-label={t("openWith")}>
      {MAP_APPS.map((app) => (
        <a
          key={app.id}
          href={app.url(query)}
          target="_blank"
          rel="noopener noreferrer"
          style={{ background: app.color, color: app.text }}
          className={`inline-flex items-center justify-center rounded-xl border border-black/5 font-semibold text-center leading-tight hover:brightness-95 ${
            size === "sm" ? "h-8 px-1.5 text-[11px]" : "h-10 px-2 text-[13px]"
          }`}
        >
          {tr(app.name)}
        </a>
      ))}
    </div>
  );
}
