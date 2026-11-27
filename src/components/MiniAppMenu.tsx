"use client";

import { Globe, House, MapPin, Share2, Star, type LucideIcon } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { useFavorites } from "@/lib/favorites";
import { serviceForPath } from "@/lib/services";
import { openPanel, showToast } from "@/lib/ui-store";
import { Sheet } from "./Sheet";
import { ServiceIcon } from "./ServiceTile";

/** 미니앱 상단바의 ··· 버튼을 누르면 나오는 메뉴 (위챗 미니프로그램 메뉴처럼 동그란 버튼 줄) */
export function MiniAppMenu({ open, onClose, title }: { open: boolean; onClose: () => void; title: string }) {
  const { t, tr } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  const fav = useFavorites();
  const service = serviceForPath(pathname);
  const pinned = service ? fav.has(service.id) : false;

  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: `${title} · ${t("appName")}`, url });
        onClose();
        return;
      }
      await navigator.clipboard.writeText(url);
      onClose();
      showToast(t("linkCopied"));
    } catch {
      // 사용자가 공유 창을 닫은 경우 등은 조용히 넘어간다.
    }
  }

  function toggleFavorite() {
    if (!service) return;
    if (pinned) {
      fav.remove(service.id);
      showToast(t("removedFromMy"));
    } else {
      showToast(fav.add(service.id) ? t("addedToMy") : t("favFull"));
    }
    onClose();
  }

  const actions: { icon: LucideIcon; label: string; onClick: () => void; active?: boolean }[] = [
    { icon: Share2, label: t("share"), onClick: () => void share() },
    ...(service
      ? [{ icon: Star, label: pinned ? t("removeFromMy") : t("addToMy"), onClick: toggleFavorite, active: pinned }]
      : []),
    {
      icon: Globe,
      label: t("language"),
      onClick: () => {
        onClose();
        openPanel("lang");
      },
    },
    {
      icon: MapPin,
      label: t("regionAndSituation"),
      onClick: () => {
        onClose();
        openPanel("region");
      },
    },
    {
      icon: House,
      label: t("goHome"),
      onClick: () => {
        onClose();
        router.push("/");
      },
    },
  ];

  return (
    <Sheet open={open} onClose={onClose} title={title} closeLabel={t("close")}>
      {service && (
        <div className="flex items-center gap-3 mb-5">
          <ServiceIcon icon={service.icon} color={service.color} art={service.art} size="sm" />
          <div className="min-w-0">
            <p className="font-semibold leading-tight truncate">{tr(service.label)}</p>
            <p className="text-xs text-slate-500 truncate">{t("appName")}</p>
          </div>
        </div>
      )}
      <ul className="grid grid-cols-5 gap-x-1 gap-y-4">
        {actions.map((a) => {
          const Icon = a.icon;
          return (
            <li key={a.label}>
              <button
                type="button"
                onClick={a.onClick}
                aria-pressed={a.active}
                className="w-full flex flex-col items-center gap-1.5 text-center group"
              >
                <span
                  className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                    a.active ? "bg-amber-100 text-amber-600" : "bg-slate-100 text-slate-700 group-hover:bg-slate-200"
                  }`}
                >
                  <Icon size={22} fill={a.active ? "currentColor" : "none"} aria-hidden />
                </span>
                <span className="text-xs leading-tight text-slate-600 line-clamp-2 ko-keep">{a.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </Sheet>
  );
}
