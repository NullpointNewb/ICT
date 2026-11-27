"use client";

import { ArrowUpRight, Camera, Stamp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { GALLERY_PHOTOS, PHOTO_CREDITS, type Photo } from "@/data/photos";
import { MAP_APPS } from "@/data/places";
import { REGION_COLORS } from "@/data/stamps";
import { useApp } from "@/lib/app-context";
import { REGION_LABELS, type PlaceRegion } from "@/lib/i18n";
import { Chip, ChipRow } from "@/components/ui";

const REGIONS: PlaceRegion[] = ["busan", "ulsan", "gyeongnam"];

/** 홈 '지역 명소' 사진 모음. 스탬프 장소는 스탬프 투어로, 나머지는 카카오맵으로 연결한다. */
export function RegionPhotos() {
  const { t, tr } = useApp();
  const [region, setRegion] = useState<PlaceRegion | "all">("all");
  const photos = GALLERY_PHOTOS.filter((p) => region === "all" || p.region === region);

  return (
    <section>
      <div className="flex items-end justify-between gap-3 mb-3">
        <div>
          <h2 className="font-bold text-lg">{t("regionPhotos")}</h2>
          <p className="text-sm text-slate-500">{t("regionPhotosSub")}</p>
        </div>
      </div>

      <ChipRow>
        <Chip active={region === "all"} onClick={() => setRegion("all")}>
          {tr(REGION_LABELS.all)}
        </Chip>
        {REGIONS.map((r) => (
          <Chip key={r} active={region === r} onClick={() => setRegion(r)}>
            {tr(REGION_LABELS[r])}
          </Chip>
        ))}
      </ChipRow>

      <ul className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {photos.map((p, i) => (
          <li key={p.id} className={i === 0 && photos.length % 2 === 1 ? "col-span-2 lg:col-span-1" : ""}>
            <PhotoCard photo={p} wide={i === 0 && photos.length % 2 === 1} />
          </li>
        ))}
      </ul>

      <details className="mt-3 text-xs text-slate-500">
        <summary className="inline-flex items-center gap-1 cursor-pointer hover:text-slate-700">
          <Camera size={13} aria-hidden />
          {t("photoCredits")} · Wikimedia Commons
        </summary>
        <ul className="mt-2 space-y-1 leading-relaxed">
          {PHOTO_CREDITS.map((c) => (
            <li key={c.credit.page}>
              <a href={c.credit.page} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
                {tr(c.name)}
              </a>{" "}
              · {c.credit.artist} ·{" "}
              {c.credit.licenseUrl ? (
                <a href={c.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-brand-700">
                  {c.credit.license}
                </a>
              ) : (
                c.credit.license
              )}
            </li>
          ))}
          <li>Icons: Microsoft Fluent Emoji (MIT)</li>
        </ul>
      </details>
    </section>
  );
}

function PhotoCard({ photo: p, wide }: { photo: Photo; wide: boolean }) {
  const { t, tr } = useApp();
  const body = (
    <>
      <Image
        src={p.src}
        alt={tr(p.name)}
        fill
        sizes={wide ? "(min-width: 1024px) 25vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" aria-hidden />
      <span className="absolute left-2.5 top-2.5 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold" style={{ color: REGION_COLORS[p.region] }}>
        {tr(REGION_LABELS[p.region])}
      </span>
      <span className="absolute inset-x-0 bottom-0 p-3 text-white">
        <span className="block font-bold text-[15px] leading-snug drop-shadow">{tr(p.name)}</span>
        <span className="mt-0.5 inline-flex items-center gap-1 text-[12px] text-white/85">
          {p.stampId ? <Stamp size={12} aria-hidden /> : <ArrowUpRight size={12} aria-hidden />}
          {p.stampId ? t("stampHere") : tr(MAP_APPS[0].name)}
        </span>
      </span>
    </>
  );
  const cls = `group relative block overflow-hidden rounded-2xl bg-slate-200 ${wide ? "aspect-[2/1] lg:aspect-[4/5]" : "aspect-[4/5]"}`;

  return p.stampId ? (
    <Link href={`/stamp#${p.stampId}`} className={cls}>
      {body}
    </Link>
  ) : (
    <a href={MAP_APPS[0].url(p.query ?? tr(p.name))} target="_blank" rel="noopener noreferrer" className={cls}>
      {body}
    </a>
  );
}
