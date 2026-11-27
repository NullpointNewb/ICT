"use client";

import type { LucideIcon } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import { serviceForPath } from "@/lib/services";
import { ServiceIcon, serviceIconProps } from "./ServiceTile";

export type Section = { id: string; label: string };

/**
 * 미니앱 화면 머리말.
 * 서비스 아이콘·색으로 '어느 미니앱에 들어왔는지' 바로 알 수 있게 하고,
 * 긴 화면은 섹션 탭(스크롤을 따라 활성)으로 이동하게 한다.
 */
export function MiniAppHeader({
  icon,
  tint,
  title,
  desc,
  action,
  sections,
}: {
  icon: LucideIcon;
  /** (예전 그라데이션 색, 지금은 쓰지 않음) */
  color?: string;
  /** 모바일 머리말 배경 띠 (예: "from-sky-100") */
  tint: string;
  title: string;
  desc?: string;
  action?: ReactNode;
  sections?: Section[];
}) {
  const service = serviceForPath(usePathname());
  return (
    <>
      <div
        className={`-mx-4 sm:-mx-6 lg:mx-0 -mt-5 sm:-mt-7 lg:mt-0 px-4 sm:px-6 pt-5 sm:pt-7 lg:pt-6 pb-5 lg:pb-6 lg:mb-4 bg-gradient-to-b lg:bg-gradient-to-r ${tint} to-transparent lg:rounded-3xl`}
      >
        <div className="flex items-center gap-3.5 lg:gap-4">
          <ServiceIcon icon={icon} {...(service ? serviceIconProps(service) : {})} size="lg" />
          <div className="flex-1 min-w-0">
            <h1 className="text-[22px] sm:text-[28px] font-bold tracking-tight leading-tight">{title}</h1>
            {desc && <p className="mt-1 text-slate-600 text-[15px] leading-relaxed">{desc}</p>}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      </div>
      {sections && sections.length > 1 && <SectionTabs sections={sections} />}
    </>
  );
}

/** 화면 위에 붙어 있는 섹션 탭. 지금 보고 있는 섹션이 강조된다. */
function SectionTabs({ sections }: { sections: Section[] }) {
  const [active, setActive] = useState(sections[0].id);
  // 화면이 다시 그려질 때마다 새 배열이 와도 같은 섹션이면 다시 구독하지 않는다.
  const idList = sections.map((s) => s.id).join("|");

  useEffect(() => {
    const ids = idList.split("|");
    const onScroll = () => {
      // 탭 바로 아래(화면 위에서 약 9~13rem)를 지난 마지막 섹션을 활성으로 본다.
      const line = window.innerWidth >= 1024 ? 220 : 150;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // 맨 아래까지 내려가면 마지막 섹션
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = ids[ids.length - 1];
      setActive(current);
    };
    const frame = requestAnimationFrame(onScroll);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [idList]);

  return (
    <nav className="no-scrollbar sticky top-14 lg:top-[7.25rem] z-20 -mx-4 sm:-mx-6 lg:mx-0 px-4 sm:px-6 lg:px-0 py-2 mb-2 bg-canvas/95 backdrop-blur flex gap-2 overflow-x-auto">
      {sections.map((s) => {
        const on = s.id === active;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={on ? "location" : undefined}
            className={`shrink-0 h-9 inline-flex items-center rounded-full px-3.5 text-sm border transition-colors ${
              on ? "bg-ink border-ink text-white font-semibold" : "bg-white border-slate-200 text-slate-700 hover:border-brand-200"
            }`}
          >
            {s.label}
          </a>
        );
      })}
    </nav>
  );
}
