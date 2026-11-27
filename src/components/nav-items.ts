import {
  BookOpen,
  Bot,
  Briefcase,
  CalendarHeart,
  House,
  LayoutGrid,
  ListChecks,
  Map,
  MessageCircle,
  Siren,
  Stamp,
  TrainFront,
  UserRound,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { DictKey } from "@/lib/i18n";

export type NavItem = {
  href: string;
  key: DictKey;
  icon: LucideIcon;
};

/** 화면(페이지) 목록. PC 상단 메뉴와 미니앱 상단바 제목에 쓴다. */
export const NAV_ITEMS: NavItem[] = [
  { href: "/", key: "navHome", icon: House },
  { href: "/checklist", key: "navChecklist", icon: ListChecks },
  { href: "/map", key: "navMap", icon: Map },
  { href: "/chat", key: "navChat", icon: MessageCircle },
  { href: "/transport", key: "transport", icon: TrainFront },
  { href: "/stamp", key: "navStamp", icon: Stamp },
  { href: "/jobs-housing", key: "navJobs", icon: Briefcase },
  { href: "/community", key: "navCommunity", icon: Users },
  { href: "/guide", key: "navGuide", icon: BookOpen },
  { href: "/events", key: "navEvents", icon: CalendarHeart },
  { href: "/help", key: "navHelp", icon: Siren },
  { href: "/services", key: "allServices", icon: LayoutGrid },
  { href: "/me", key: "navMe", icon: UserRound },
];

/** 모바일 하단 탭 (슈퍼앱 구조: 홈 · 서비스 · AI · 커뮤니티 · 나) */
export const TABS: NavItem[] = [
  { href: "/", key: "tabHome", icon: House },
  { href: "/services", key: "tabServices", icon: LayoutGrid },
  { href: "/chat", key: "tabChat", icon: Bot },
  { href: "/community", key: "navCommunity", icon: Users },
  { href: "/me", key: "tabMe", icon: UserRound },
];

/** PC 상단 메뉴. 나머지 서비스는 오른쪽 '전체 서비스' 메가 메뉴에 모두 있고, '나'는 프로필 버튼으로 간다. */
const DESKTOP_PATHS = ["/", "/checklist", "/map", "/transport", "/jobs-housing", "/community", "/help"];
export const DESKTOP_NAV = NAV_ITEMS.filter((i) => DESKTOP_PATHS.includes(i.href));

export function isActive(pathname: string, href: string) {
  return href === "/" ? pathname === "/" : pathname.startsWith(href);
}

/** 메뉴에는 없지만 미니앱 상단바 제목이 필요한 화면 */
const EXTRA_TITLES: Record<string, DictKey> = {
  "/login": "login",
  "/signup": "signup",
  "/admin/reports": "reportsInbox",
};

export function titleKeyFor(pathname: string): DictKey | undefined {
  return EXTRA_TITLES[pathname] ?? NAV_ITEMS.find((i) => i.href !== "/" && isActive(pathname, i.href))?.key;
}
