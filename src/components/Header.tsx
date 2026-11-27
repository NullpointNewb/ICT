"use client";

import { ChevronDown, ChevronLeft, CircleDot, Ellipsis, Globe, MapPin, Phone, Search } from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useSyncExternalStore } from "react";
import { useApp } from "@/lib/app-context";
import { LANG_LABELS, REGION_LABELS, USER_TYPE_LABELS } from "@/lib/i18n";
import { isTabRoot } from "@/lib/services";
import { openPanel, openSearch } from "@/lib/ui-store";
import { DESKTOP_NAV, isActive, titleKeyFor } from "./nav-items";
import { MiniAppMenu } from "./MiniAppMenu";
import { ServicesMegaMenu } from "./ServicesMegaMenu";
import { AVATAR } from "./avatar";
import { Logo } from "./Logo";
import { LoginLink } from "./AccountButton";
import { AdminInboxButton } from "./AdminInboxButton";

/**
 * 상단바.
 * - 모바일 홈: 브랜드 색 바 [지역 ▾][검색창][언어] (알리페이식)
 * - 모바일 탭 화면(서비스·AI·커뮤니티·나): 흰 바 [지역 ▾] … [검색][언어][긴급]
 * - 모바일 미니앱 화면(지도·체크리스트 등): [‹ 뒤로] 제목 … [긴급][··· | ◎] (위챗 미니프로그램식)
 * - PC: 로고 · 검색창 · 긴급 · 언어 · 지역 · 내 정보 + 메뉴 줄
 */
export function Header() {
  const pathname = usePathname();
  const kind = pathname === "/" ? "home" : isTabRoot(pathname) ? "tab" : "mini";

  return (
    <header className="sticky top-0 z-[1000]">
      <div className="lg:hidden">
        {kind === "home" && <HomeBar />}
        {kind === "tab" && <TabBar />}
        {kind === "mini" && <MiniAppBar />}
      </div>
      <DesktopBar />
    </header>
  );
}

function RegionButton({ tone }: { tone: "light" | "dark" }) {
  const { t, tr, region } = useApp();
  return (
    <button
      type="button"
      onClick={() => openPanel("region")}
      aria-haspopup="dialog"
      aria-label={`${t("regionAndSituation")}: ${tr(REGION_LABELS[region])}`}
      className={`shrink-0 inline-flex items-center gap-1 h-9 rounded-full pl-2 pr-2.5 text-[15px] font-bold ${
        tone === "dark" ? "text-white hover:bg-white/10" : "text-ink hover:bg-slate-100"
      }`}
    >
      <MapPin size={17} className={tone === "dark" ? "text-white" : "text-brand-600"} aria-hidden />
      <span className="truncate max-w-[5.5rem]">{tr(REGION_LABELS[region])}</span>
      <ChevronDown size={15} className={tone === "dark" ? "text-white/70" : "text-slate-400"} aria-hidden />
    </button>
  );
}

const iconBtn = "shrink-0 w-9 h-9 rounded-full inline-flex items-center justify-center";

function SosButton() {
  const { t } = useApp();
  return (
    <Link href="/help" aria-label={t("navHelp")} title={t("navHelp")} className={`${iconBtn} bg-coral-50 text-coral-600 hover:bg-red-100`}>
      <Phone size={16} aria-hidden />
    </Link>
  );
}

function HomeBar() {
  const { t } = useApp();
  return (
    <div className="bg-brand-700 text-white">
      <div className="h-14 px-2 flex items-center gap-1.5">
        <RegionButton tone="dark" />
        <button
          type="button"
          onClick={() => openSearch()}
          className="flex-1 min-w-0 h-9 rounded-full bg-white text-slate-400 pl-3 pr-2 inline-flex items-center gap-2 text-sm shadow-sm"
        >
          <Search size={16} className="text-brand-600 shrink-0" aria-hidden />
          <span className="truncate">{t("searchPlaceholder")}</span>
        </button>
        <button
          type="button"
          onClick={() => openPanel("lang")}
          aria-haspopup="dialog"
          aria-label={`${t("chooseLanguage")} (Language)`}
          className={`${iconBtn} text-white hover:bg-white/10`}
        >
          <Globe size={20} aria-hidden />
        </button>
      </div>
    </div>
  );
}

function LangPill() {
  const { t, lang } = useApp();
  return (
    <button
      type="button"
      onClick={() => openPanel("lang")}
      aria-haspopup="dialog"
      aria-label={`${t("chooseLanguage")} (Language)`}
      className="shrink-0 min-w-0 inline-flex items-center gap-1 h-9 rounded-full border border-slate-200 bg-white px-2.5 text-sm font-medium hover:border-brand-200"
    >
      <Globe size={16} className="text-brand-600 shrink-0" aria-hidden />
      <span lang={lang} className="truncate max-w-[5.5rem]">
        {LANG_LABELS[lang]}
      </span>
    </button>
  );
}

function TabBar() {
  const { t } = useApp();
  return (
    <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="h-14 px-2 flex items-center gap-1.5">
        <RegionButton tone="light" />
        <span className="flex-1" />
        <button type="button" onClick={() => openSearch()} aria-label={t("search")} className={`${iconBtn} bg-slate-100 text-slate-600 hover:bg-slate-200`}>
          <Search size={17} aria-hidden />
        </button>
        <LangPill />
        <AdminInboxButton />
        <SosButton />
      </div>
    </div>
  );
}

function subscribeScroll(onChange: () => void) {
  window.addEventListener("scroll", onChange, { passive: true });
  return () => window.removeEventListener("scroll", onChange);
}

function MiniAppBar() {
  const { t } = useApp();
  const pathname = usePathname();
  const router = useRouter();
  // 화면 안의 큰 제목이 지나가면 상단바에 제목을 보여준다.
  const scrolled = useSyncExternalStore(subscribeScroll, () => window.scrollY > 56, () => false);
  const [menuOpen, setMenuOpen] = useState(false);
  const key = titleKeyFor(pathname);
  const title = key ? t(key) : t("appName");

  function goBack() {
    // 링크로 바로 들어온 경우에는 돌아갈 곳이 없으니 홈으로 보낸다.
    const fromThisSite = document.referrer.startsWith(window.location.origin);
    if (window.history.length > 1 && fromThisSite) router.back();
    else router.push("/");
  }

  return (
    <div className="bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="h-14 pl-1 pr-2 flex items-center gap-1.5">
        <button type="button" onClick={goBack} aria-label={t("back")} className={`${iconBtn} w-10 h-10 text-ink hover:bg-slate-100`}>
          <ChevronLeft size={26} aria-hidden />
        </button>
        <p
          className={`flex-1 min-w-0 truncate font-bold text-[17px] transition-opacity duration-200 ${scrolled ? "opacity-100" : "opacity-0"}`}
          aria-hidden={!scrolled}
        >
          {title}
        </p>
        <SosButton />
        {/* 위챗 미니프로그램식 캡슐 버튼: [더보기 | 홈으로] */}
        <div className="shrink-0 inline-flex items-center h-8 rounded-full border border-slate-200 bg-white/80 divide-x divide-slate-200">
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            aria-haspopup="dialog"
            aria-label={t("more")}
            className="h-full w-11 inline-flex items-center justify-center rounded-l-full hover:bg-slate-100"
          >
            <Ellipsis size={20} aria-hidden />
          </button>
          <Link href="/" aria-label={t("goHome")} className="h-full w-11 inline-flex items-center justify-center rounded-r-full hover:bg-slate-100">
            <CircleDot size={18} aria-hidden />
          </Link>
        </div>
      </div>
      <MiniAppMenu open={menuOpen} onClose={() => setMenuOpen(false)} title={title} />
    </div>
  );
}

const noopSubscribe = () => () => {};

function DesktopBar() {
  const { t, tr, lang, region, userType } = useApp();
  const pathname = usePathname();
  const isMac = useSyncExternalStore(noopSubscribe, () => /Mac|iPhone|iPad/.test(navigator.platform), () => false);

  return (
    <div className="hidden lg:block relative bg-white/90 backdrop-blur-md border-b border-slate-200/80">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center gap-3">
        <Link href="/" className="flex items-center gap-2 shrink-0" aria-label={t("appName")}>
          <Logo className="w-9 h-9 shrink-0" />
          <span className="hidden xl:inline font-bold text-brand-900 text-lg whitespace-nowrap">{t("appName")}</span>
        </Link>

        <button
          type="button"
          onClick={() => openSearch()}
          className="flex-1 max-w-md mx-auto h-10 rounded-full bg-slate-100 hover:bg-slate-200/70 text-slate-500 pl-4 pr-2 inline-flex items-center gap-2 text-sm transition-colors"
        >
          <Search size={17} className="text-brand-600 shrink-0" aria-hidden />
          <span className="flex-1 text-left truncate">{t("searchPlaceholder")}</span>
          <kbd className="hidden xl:inline-flex h-6 items-center rounded-md border border-slate-300 bg-white px-1.5 text-[11px] font-sans text-slate-500">
            {isMac ? "⌘ K" : "Ctrl K"}
          </kbd>
        </button>

        <Link
          href="/help"
          className="shrink-0 inline-flex items-center gap-1.5 h-9 rounded-full bg-coral-50 text-coral-600 px-3 text-sm font-semibold hover:bg-red-100"
        >
          <Phone size={15} aria-hidden />
          <span className="hidden xl:inline">112 · 119 · 1345</span>
          <span className="xl:hidden">{t("emergencyShort")}</span>
        </Link>
        <button
          type="button"
          onClick={() => openPanel("lang")}
          aria-haspopup="dialog"
          aria-label={`${t("chooseLanguage")} (Language)`}
          className="shrink-0 inline-flex items-center gap-1 h-9 rounded-full border border-slate-200 bg-white px-3 text-sm font-medium hover:border-brand-200"
        >
          <Globe size={16} className="text-brand-600" aria-hidden />
          <span lang={lang}>{LANG_LABELS[lang]}</span>
          <ChevronDown size={14} className="text-slate-400" aria-hidden />
        </button>
        <button
          type="button"
          onClick={() => openPanel("region")}
          aria-haspopup="dialog"
          aria-label={t("regionAndSituation")}
          className="shrink-0 inline-flex items-center gap-1 h-9 rounded-full border border-slate-200 bg-white px-3 text-sm font-medium hover:border-brand-200"
        >
          <MapPin size={16} className="text-brand-600" aria-hidden />
          <span className="max-w-[8rem] truncate">{tr(REGION_LABELS[region])}</span>
          <ChevronDown size={14} className="text-slate-400" aria-hidden />
        </button>
        {/* 관리자 신고함 (관리자에게만 보임) */}
        <AdminInboxButton />
        {/* 로그인 전에는 로그인 버튼, 로그인 후 계정 정보는 '나' 화면에서 본다 */}
        <LoginLink />
        <Link
          href="/me"
          aria-label={`${t("navMe")} · ${tr(USER_TYPE_LABELS[userType])}`}
          title={t("navMe")}
          aria-current={pathname === "/me" ? "page" : undefined}
          className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-xl border-2 transition-colors ${
            pathname === "/me" ? "border-brand-500 bg-brand-50" : "border-transparent bg-slate-100 hover:border-brand-200"
          }`}
        >
          <span aria-hidden>{AVATAR[userType]}</span>
        </Link>
      </div>

      <nav aria-label={t("allServices")} className="max-w-6xl mx-auto px-6 flex items-end gap-1">
        <ul className="no-scrollbar flex-1 min-w-0 flex gap-1 overflow-x-auto">
          {DESKTOP_NAV.map((item) => {
            const active = isActive(pathname, item.href);
            const Icon = item.icon;
            return (
              <li key={item.href} className="shrink-0">
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-1.5 px-3 py-3 text-[15px] whitespace-nowrap border-b-2 -mb-px transition-colors ${
                    active ? "border-brand-600 text-brand-700 font-semibold" : "border-transparent text-slate-600 hover:text-brand-700"
                  }`}
                >
                  <Icon size={17} aria-hidden />
                  {t(item.key)}
                </Link>
              </li>
            );
          })}
        </ul>
        <ServicesMegaMenu />
      </nav>
    </div>
  );
}
