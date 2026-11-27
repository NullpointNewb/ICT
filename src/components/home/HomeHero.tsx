"use client";

import { ChevronDown, MapPin, Pause, Play } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { HERO_PHOTOS } from "@/data/photos";
import { useAutoplay } from "@/lib/use-autoplay";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS, USER_TYPE_LABELS } from "@/lib/i18n";
import { CATEGORY_TONE, SERVICE_BY_ID, type Service } from "@/lib/services";
import { openPanel } from "@/lib/ui-store";

/**
 * 홈 상단 브랜드 영역 + 큰 바로가기 4개 (알리페이 홈의 '스캔·결제·교통·카드'처럼 가장 자주 쓰는 기능).
 * 모바일에서는 상단바와 이어지는 전체 폭 영역, PC에서는 둥근 배너.
 */
export function HomeHero() {
  const { t, tr, region, userType } = useApp();
  // 이름은 '내 서비스'·전체 서비스와 같게 쓴다.
  const actions: { href: string; label: string; service: Service; sos?: boolean }[] = [
    { href: "/checklist", label: tr(SERVICE_BY_ID.checklist.label), service: SERVICE_BY_ID.checklist },
    { href: "/map", label: tr(SERVICE_BY_ID.map.label), service: SERVICE_BY_ID.map },
    { href: "/jobs-housing", label: t("navJobs"), service: SERVICE_BY_ID.jobs },
    { href: "/help", label: tr(SERVICE_BY_ID.help.label), service: SERVICE_BY_ID.help, sos: true },
  ];
  // 배경 사진 (해운대 · 거제) 천천히 바꾸기
  const [photo, setPhoto] = useState(0);
  const auto = useAutoplay(6500, () => setPhoto((i) => (i + 1) % HERO_PHOTOS.length));

  return (
    <section className="relative overflow-hidden -mx-4 sm:-mx-6 lg:mx-0 bg-brand-900 lg:rounded-3xl text-white px-4 sm:px-6 pt-3 pb-12 lg:p-10 lg:min-h-[300px] lg:flex lg:flex-col lg:justify-end">
      {HERO_PHOTOS.map((p, i) => (
        <Image
          key={p.id}
          src={p.src}
          alt=""
          fill
          priority={i === 0}
          sizes="(min-width: 1152px) 1152px, 100vw"
          className={`object-cover transition-opacity duration-1000 ${i === photo ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      {/* 글씨가 잘 읽히도록 사진 위에 어두운 막을 깐다 */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-brand-900/75 via-brand-900/35 to-brand-900/80 lg:bg-gradient-to-r lg:from-brand-900/85 lg:via-brand-900/45 lg:to-brand-900/10"
        aria-hidden
      />

      <div className="relative lg:flex lg:items-end lg:justify-between lg:gap-10">
        <div className="flex items-center justify-between gap-3 lg:block lg:max-w-xl">
          <button
            type="button"
            onClick={() => openPanel("region")}
            aria-haspopup="dialog"
            className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-white/15 hover:bg-white/20 px-3 py-1 text-sm"
          >
            {tr(REGION_LABELS[region])} · {tr(USER_TYPE_LABELS[userType])}
            <ChevronDown size={14} aria-hidden />
          </button>
          <div className="min-w-0">
            <h1 className="text-[19px] lg:text-4xl font-bold leading-tight tracking-tight lg:mt-3 line-clamp-2 lg:line-clamp-none">
              {t("appName")}
            </h1>
            <p className="hidden lg:block mt-2 text-white/85 text-lg">{t("tagline")}</p>
            <div className="mt-2 lg:mt-4 flex items-center gap-1.5 text-xs lg:text-sm text-white/90">
              <MapPin size={14} className="shrink-0" aria-hidden />
              <span className="font-medium truncate" aria-live="polite">
                {tr(HERO_PHOTOS[photo].name)}
              </span>
              <span className="flex items-center ml-1">
                {HERO_PHOTOS.map((p, i) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => setPhoto(i)}
                    aria-label={`${tr(p.name)} ${t("goToSlide")}`}
                    aria-current={i === photo ? "true" : undefined}
                    className="h-6 px-[3px] inline-flex items-center group"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all ${i === photo ? "w-4 bg-white" : "w-1.5 bg-white/50 group-hover:bg-white/80"}`}
                    />
                  </button>
                ))}
              </span>
              <button
                type="button"
                onClick={auto.toggle}
                aria-label={`${t("banner")} ${auto.playing ? t("pause") : t("play")}`}
                title={auto.playing ? t("pause") : t("play")}
                className="w-6 h-6 rounded-full inline-flex items-center justify-center text-white/75 hover:bg-white/15"
              >
                {auto.playing ? <Pause size={11} fill="currentColor" aria-hidden /> : <Play size={11} fill="currentColor" aria-hidden />}
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => openPanel("region")}
            aria-haspopup="dialog"
            aria-label={`${t("situation")}: ${tr(USER_TYPE_LABELS[userType])}`}
            className="lg:hidden shrink-0 inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 h-7 text-xs font-medium max-w-[45%]"
          >
            <span className="truncate">{tr(USER_TYPE_LABELS[userType])}</span>
            <ChevronDown size={13} className="shrink-0" aria-hidden />
          </button>
        </div>

        <ul className="mt-4 lg:mt-0 grid grid-cols-4 gap-1 sm:gap-2 lg:w-[460px] lg:shrink-0">
          {actions.map((a) => {
            const Glyph = a.service.glyph;
            return (
              <li key={a.href}>
                <Link
                  href={a.href}
                  className="h-full flex flex-col items-center gap-2 rounded-2xl px-1 py-2 lg:py-4 lg:bg-white/10 lg:backdrop-blur-sm hover:bg-white/15 transition-colors active:scale-95"
                >
                  <span
                    className={`w-12 h-12 lg:w-14 lg:h-14 rounded-2xl flex items-center justify-center ${a.sos ? "bg-[#fff1ee]" : "bg-white"}`}
                    style={{ color: CATEGORY_TONE[a.service.category].fg }}
                  >
                    <Glyph size={28} weight="duotone" aria-hidden />
                  </span>
                  <span className="text-[13px] lg:text-sm font-medium leading-tight text-center line-clamp-2 ko-keep">{a.label}</span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
