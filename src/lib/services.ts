import {
  BookOpen,
  Bot,
  Briefcase,
  Building2,
  FileCheck2,
  Globe,
  GraduationCap,
  HandCoins,
  HandHeart,
  Headset,
  IdCard,
  Languages,
  ListChecks,
  Map,
  PartyPopper,
  Recycle,
  Scale,
  Siren,
  Stamp,
  TrainFront,
  Users,
  type LucideIcon,
} from "lucide-react";
import type { L } from "./i18n";

/**
 * 슈퍼앱의 '미니앱' 목록.
 * 홈 아이콘 그리드, 전체 서비스 화면, 통합 검색, 미니앱 상단바가 모두 이 목록을 쓴다.
 * href가 '#'을 포함하면 해당 화면의 특정 영역으로 바로 이동한다.
 */
export type ServiceCategory = "admin" | "life" | "work" | "connect" | "safety";

export type Service = {
  id: string;
  label: L;
  href: string;
  icon: LucideIcon;
  /** 아이콘 타일 배경 (그라데이션) */
  color: string;
  category: ServiceCategory;
  /** 앱 밖 공식 사이트·전화로 연결 */
  external?: boolean;
  /** 아이콘 그림 (public/art, Microsoft Fluent Emoji 3D · MIT) */
  art?: string;
};

export const SERVICE_CATEGORIES: { id: ServiceCategory; label: L }[] = [
  { id: "admin", label: { ko: "행정·체류", en: "Admin & visa", zh: "行政·居留", vi: "Hành chính & visa" } },
  { id: "life", label: { ko: "생활", en: "Daily life", zh: "生活", vi: "Đời sống" } },
  { id: "work", label: { ko: "일·집", en: "Work & home", zh: "工作·住房", vi: "Việc làm & nhà ở" } },
  { id: "connect", label: { ko: "소통·배움", en: "Connect & learn", zh: "交流·学习", vi: "Kết nối & học tập" } },
  { id: "safety", label: { ko: "안전·긴급", en: "Safety", zh: "安全·紧急", vi: "An toàn" } },
];

export const SERVICES: Service[] = [
  // 행정·체류
  {
    id: "checklist",
    label: { ko: "체크리스트", en: "Checklist", zh: "定居清单", vi: "Việc cần làm" },
    href: "/checklist",
    icon: ListChecks,
    color: "from-emerald-400 to-emerald-600",
    category: "admin",
  },
  {
    id: "arc",
    label: { ko: "외국인등록", en: "ARC", zh: "外国人登录", vi: "Đăng ký ARC" },
    href: "/checklist#arc",
    icon: IdCard,
    color: "from-indigo-400 to-indigo-600",
    category: "admin",
  },
  {
    id: "hikorea",
    label: { ko: "하이코리아", en: "HiKorea", zh: "HiKorea", vi: "HiKorea" },
    href: "https://www.hikorea.go.kr",
    icon: Globe,
    color: "from-blue-400 to-blue-600",
    category: "admin",
    external: true,
  },
  {
    id: "call1345",
    label: { ko: "1345 상담", en: "1345 Hotline", zh: "1345热线", vi: "Tổng đài 1345" },
    href: "tel:1345",
    icon: Headset,
    color: "from-cyan-400 to-cyan-600",
    category: "admin",
    external: true,
  },

  // 생활
  {
    id: "map",
    label: { ko: "생활 지도", en: "Map", zh: "生活地图", vi: "Bản đồ" },
    href: "/map",
    icon: Map,
    color: "from-sky-400 to-sky-600",
    category: "life",
  },
  {
    id: "stamp",
    label: { ko: "스탬프 투어", en: "Stamp Tour", zh: "集章之旅", vi: "Đóng dấu" },
    href: "/stamp",
    icon: Stamp,
    color: "from-cyan-400 to-teal-600",
    category: "life",
  },
  {
    id: "guide",
    label: { ko: "생활 가이드", en: "Living guide", zh: "生活指南", vi: "Hướng dẫn" },
    href: "/guide",
    icon: BookOpen,
    color: "from-teal-400 to-teal-600",
    category: "life",
  },
  {
    id: "transport",
    label: { ko: "교통", en: "Transport", zh: "交通", vi: "Giao thông" },
    href: "/guide#transport",
    icon: TrainFront,
    color: "from-cyan-500 to-blue-600",
    category: "life",
  },
  {
    id: "trash",
    label: { ko: "분리배출", en: "Recycling", zh: "垃圾分类", vi: "Phân loại rác" },
    href: "/guide#trash",
    icon: Recycle,
    color: "from-lime-500 to-green-600",
    category: "life",
  },
  {
    id: "korean",
    label: { ko: "생활 한국어", en: "Korean", zh: "生活韩语", vi: "Tiếng Hàn" },
    href: "/guide#korean",
    icon: Languages,
    color: "from-violet-400 to-violet-600",
    category: "life",
  },

  // 일·집
  {
    id: "jobs",
    label: { ko: "일자리", en: "Jobs", zh: "工作", vi: "Việc làm" },
    href: "/jobs-housing#jobs",
    icon: Briefcase,
    color: "from-amber-400 to-amber-600",
    category: "work",
  },
  {
    id: "housing",
    label: { ko: "집 구하기", en: "Housing", zh: "找房", vi: "Tìm nhà" },
    href: "/jobs-housing#housing",
    icon: Building2,
    color: "from-orange-400 to-orange-600",
    category: "work",
  },
  {
    id: "lease",
    label: { ko: "계약 체크", en: "Lease check", zh: "签约检查", vi: "Kiểm tra HĐ" },
    href: "/jobs-housing#lease-check",
    icon: FileCheck2,
    color: "from-rose-400 to-rose-600",
    category: "work",
  },

  // 소통·배움
  {
    id: "chat",
    label: { ko: "AI 상담", en: "AI Help", zh: "AI咨询", vi: "Hỏi AI" },
    href: "/chat",
    icon: Bot,
    color: "from-violet-500 to-fuchsia-500",
    category: "connect",
  },
  {
    id: "community",
    label: { ko: "커뮤니티", en: "Community", zh: "社区", vi: "Cộng đồng" },
    href: "/community",
    icon: Users,
    color: "from-pink-400 to-pink-600",
    category: "connect",
  },
  {
    id: "mentor",
    label: { ko: "멘토 찾기", en: "Mentors", zh: "找导师", vi: "Cố vấn" },
    href: "/community#mentor",
    icon: HandHeart,
    color: "from-emerald-500 to-teal-600",
    category: "connect",
  },
  {
    id: "programs",
    label: { ko: "교육 프로그램", en: "Classes", zh: "教育项目", vi: "Lớp học" },
    href: "/events#programs",
    icon: GraduationCap,
    color: "from-orange-400 to-red-500",
    category: "connect",
  },
  {
    id: "festivals",
    label: { ko: "지역 축제", en: "Festivals", zh: "地方庆典", vi: "Lễ hội" },
    href: "/events#festivals",
    icon: PartyPopper,
    color: "from-fuchsia-400 to-purple-600",
    category: "connect",
  },

  // 안전·긴급
  {
    id: "help",
    label: { ko: "긴급·법률", en: "Emergency & Legal", zh: "紧急·法律", vi: "Khẩn cấp & Pháp lý" },
    href: "/help",
    icon: Siren,
    color: "from-red-400 to-red-600",
    category: "safety",
  },
  {
    id: "legal",
    label: { ko: "법률 도움", en: "Legal help", zh: "法律帮助", vi: "Pháp lý" },
    href: "/help#legal",
    icon: Scale,
    color: "from-slate-500 to-slate-700",
    category: "safety",
  },
  {
    id: "wages",
    label: { ko: "임금 체불", en: "Unpaid wages", zh: "拖欠工资", vi: "Nợ lương" },
    href: "/help#wages",
    icon: HandCoins,
    color: "from-yellow-500 to-orange-600",
    category: "safety",
  },
];

// 서비스 id와 같은 이름의 그림을 public/art에 둔다.
for (const s of SERVICES) s.art = `/art/${s.id}.png`;

export const MAX_FAVORITES = 9;

/**
 * 처음 쓰는 사람의 '내 서비스' (홈 아이콘 그리드).
 * 홈 상단 큰 바로가기(체크리스트·생활 지도·일자리·주거·긴급·법률)와 겹치지 않게 고른다.
 */
export const DEFAULT_FAVORITES = ["chat", "arc", "community", "transport", "trash", "korean", "programs", "mentor", "call1345"];

export const SERVICE_BY_ID: Record<string, Service> = Object.fromEntries(SERVICES.map((s) => [s.id, s]));

/** 현재 화면(경로)에 해당하는 대표 미니앱. 상단바의 '내 서비스에 추가'에 쓴다. */
export function serviceForPath(pathname: string): Service | undefined {
  return SERVICES.find((s) => !s.external && s.href === pathname) ?? SERVICES.find((s) => !s.external && s.href.split("#")[0] === pathname);
}

/** 하단 탭에 있는 최상위 화면. 이 화면들은 뒤로가기 대신 일반 상단바를 쓴다. */
export const TAB_ROOTS = ["/", "/services", "/chat", "/community", "/me"];

export function isTabRoot(pathname: string) {
  return TAB_ROOTS.includes(pathname);
}
