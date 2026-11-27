import {
  Briefcase,
  BusFront,
  CalendarHeart,
  House,
  ListChecks,
  Map,
  MessageCircle,
  Siren,
  Stamp,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { DictKey } from "@/lib/i18n";

export type NavItem = {
  href: string;
  key: DictKey;
  /** 하단 탭에 쓰는 짧은 이름 */
  tabKey?: DictKey;
  icon: LucideIcon;
  /** 홈 바로가기 타일 색 */
  tone: string;
};

export const NAV_ITEMS: NavItem[] = [
  { href: "/", key: "navHome", tabKey: "tabHome", icon: House, tone: "bg-brand-50 text-brand-700" },
  { href: "/checklist", key: "navChecklist", tabKey: "tabChecklist", icon: ListChecks, tone: "bg-emerald-50 text-emerald-700" },
  { href: "/map", key: "navMap", tabKey: "tabMap", icon: Map, tone: "bg-sky-50 text-sky-700" },
  { href: "/chat", key: "navChat", tabKey: "tabChat", icon: MessageCircle, tone: "bg-violet-50 text-violet-700" },
  { href: "/stamp", key: "navStamp", icon: Stamp, tone: "bg-cyan-50 text-cyan-700" },
  { href: "/jobs-housing", key: "navJobs", icon: Briefcase, tone: "bg-amber-50 text-amber-700" },
  { href: "/community", key: "navCommunity", icon: Users, tone: "bg-pink-50 text-pink-700" },
  { href: "/guide", key: "navGuide", icon: BusFront, tone: "bg-teal-50 text-teal-700" },
  { href: "/events", key: "navEvents", icon: CalendarHeart, tone: "bg-orange-50 text-orange-700" },
  { href: "/help", key: "navHelp", icon: Siren, tone: "bg-red-50 text-red-700" },
];

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}
