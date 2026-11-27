"use client";

import {
  Briefcase,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  Coffee,
  GraduationCap,
  HandHeart,
  Lightbulb,
  MessageCircle,
  PartyPopper,
  TrainFront,
  House,
  Users,
  type LucideIcon,
} from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";
import { HOUSING_CHECKS, JOB_TIPS, TRANSPORT_TIPS } from "@/data/life";
import { FESTIVALS, PROGRAMS } from "@/data/support";
import { useApp } from "@/lib/app-context";
import type { Post, PostCategory } from "@/lib/community-store";
import { REGION_LABELS, type DictKey } from "@/lib/i18n";
import { Chip, ChipRow } from "@/components/ui";

type Kind = "post" | "program" | "festival" | "tip";
type Tab = "all" | "community" | "learn" | "tips";

type FeedItem = {
  key: string;
  kind: Kind;
  href: string;
  tag: string;
  title: string;
  meta?: React.ReactNode;
  icon: LucideIcon;
  /** 커버 그라데이션 (팁 카드는 배경·글자 색) */
  color: string;
  /** 커버에 크게 넣는 그림 문자 */
  emoji?: string;
};

/**
 * 카드 커버에 쓰는 그림 문자. 사진이 없어도 항목마다 달라 보이게 한다.
 * 데이터의 한국어 이름에 들어 있는 낱말로 고르고, 없으면 기본값을 쓴다 (데이터가 바뀌어도 깨지지 않게).
 */
const EMOJI_RULES: [RegExp, string][] = [
  [/영화/, "🎬"],
  [/불꽃/, "🎆"],
  [/고래/, "🐋"],
  [/군항제|벚꽃/, "🌸"],
  [/유등|연등|등불/, "🏮"],
  [/KIIP|사회통합/, "📖"],
  [/가족/, "👨‍👩‍👧"],
  [/근로자|주말/, "🛠️"],
  [/TOPIK|시험/, "📝"],
  [/직업|훈련|내일배움/, "💼"],
];
const emojiFor = (ko: string, fallback: string) => EMOJI_RULES.find(([re]) => re.test(ko))?.[1] ?? fallback;

const POST_EMOJI: Record<PostCategory, string> = { question: "🙋", tip: "💡", mentor: "🤝", meetup: "☕" };
const PROGRAM_COLORS = ["from-orange-400 to-red-500", "from-amber-400 to-orange-500", "from-rose-400 to-pink-500"];
const FESTIVAL_COLORS = ["from-fuchsia-400 to-purple-600", "from-violet-400 to-indigo-500", "from-pink-400 to-fuchsia-500"];

const POST_STYLE: Record<PostCategory, { key: DictKey; icon: LucideIcon; color: string }> = {
  question: { key: "catQuestion", icon: CircleHelp, color: "from-sky-400 to-blue-500" },
  tip: { key: "catTip", icon: Lightbulb, color: "from-amber-400 to-orange-400" },
  mentor: { key: "catMentor", icon: HandHeart, color: "from-emerald-400 to-teal-500" },
  meetup: { key: "catMeetup", icon: Coffee, color: "from-pink-400 to-rose-500" },
};

const TABS: { id: Tab; key: DictKey }[] = [
  { id: "all", key: "all" },
  { id: "community", key: "navCommunity" },
  { id: "learn", key: "navEvents" },
  { id: "tips", key: "feedTips" },
];

const SEE_ALL: Record<Tab, string> = { all: "/community", community: "/community", learn: "/events", tips: "/guide" };

/** 여러 목록을 한 개씩 번갈아 섞는다 (커뮤니티 → 교육 → 팁 → 축제 …) */
function interleave<T>(lists: T[][]) {
  const out: T[] = [];
  const max = Math.max(0, ...lists.map((l) => l.length));
  for (let i = 0; i < max; i++) for (const l of lists) if (l[i]) out.push(l[i]);
  return out;
}

/** '나를 위한 추천' 2열 피드 (샤오홍슈·타오바오식 워터폴) */
export function HomeFeed() {
  const { t, tr, region } = useApp();
  const [tab, setTab] = useState<Tab>("all");
  const [posts, setPosts] = useState<Post[] | null>(null);

  useEffect(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((d: { posts: Post[] }) => setPosts(d.posts))
      .catch(() => setPosts([]));
  }, []);

  const postItems: FeedItem[] = (posts ?? [])
    .filter((p) => region === "all" || p.region === region)
    .slice(0, 8)
    .map((p) => {
      const style = POST_STYLE[p.category];
      return {
        key: `post-${p.id}`,
        kind: "post",
        href: `/community#post-${p.id}`,
        tag: t(style.key),
        title: p.title,
        icon: style.icon,
        color: style.color,
        emoji: POST_EMOJI[p.category],
        meta: (
          <>
            <span className="w-4 h-4 rounded-full bg-slate-200 text-slate-600 text-[9px] font-bold flex items-center justify-center shrink-0" aria-hidden>
              {p.author.slice(0, 1).toUpperCase()}
            </span>
            <span className="truncate">{p.author}</span>
            <span className="ml-auto inline-flex items-center gap-0.5 shrink-0">
              <MessageCircle size={12} aria-hidden />
              {p.replies.length}
            </span>
          </>
        ),
      };
    });

  const programItems: FeedItem[] = PROGRAMS.map((p, i) => ({
    key: `program-${i}`,
    kind: "program",
    href: "/events#programs",
    tag: t("program"),
    title: tr(p.name),
    icon: GraduationCap,
    color: PROGRAM_COLORS[i % PROGRAM_COLORS.length],
    emoji: emojiFor(p.name.ko, "📚"),
    meta: (
      <>
        <Users size={12} className="shrink-0" aria-hidden />
        <span className="truncate">{tr(p.who)}</span>
      </>
    ),
  }));

  const festivalItems: FeedItem[] = FESTIVALS.filter((f) => region === "all" || f.region === region).map((f, i) => ({
    key: `festival-${i}`,
    kind: "festival",
    href: "/events#festivals",
    tag: `${t("festival")} · ${tr(REGION_LABELS[f.region])}`,
    title: tr(f.name),
    icon: PartyPopper,
    color: FESTIVAL_COLORS[i % FESTIVAL_COLORS.length],
    emoji: emojiFor(f.name.ko, "🎉"),
    meta: (
      <>
        <CalendarDays size={12} className="shrink-0" aria-hidden />
        <span className="truncate">{tr(f.when)}</span>
      </>
    ),
  }));

  // 팁은 출처마다 색을 달리한다 (일자리: 노랑, 교통: 하늘, 집 계약: 분홍).
  const tipItems: FeedItem[] = interleave([
    JOB_TIPS.slice(0, 2).map((tip, i) => ({ tip, i, tag: t("tipJobs"), href: "/jobs-housing#jobs", key: "job", icon: Briefcase, color: "amber" })),
    TRANSPORT_TIPS.slice(0, 2).map((tip, i) => ({ tip, i, tag: t("tipTransport"), href: "/guide#transport", key: "transport", icon: TrainFront, color: "sky" })),
    HOUSING_CHECKS.slice(0, 2).map((tip, i) => ({ tip, i, tag: t("tipHousing"), href: "/jobs-housing#lease-check", key: "housing", icon: House, color: "rose" })),
  ]).map(({ tip, i, tag, href, key, icon, color }) => ({
    key: `tip-${key}-${i}`,
    kind: "tip" as const,
    href,
    tag,
    title: tr(tip),
    icon,
    color,
  }));

  const items =
    tab === "community"
      ? postItems
      : tab === "learn"
        ? interleave([programItems, festivalItems])
        : tab === "tips"
          ? tipItems
          : interleave([postItems, programItems, tipItems, festivalItems]);

  const loadingPosts = posts === null && (tab === "all" || tab === "community");

  return (
    <section>
      <div className="flex items-center justify-between mb-3">
        <h2 className="font-bold text-lg">{t("forYou")}</h2>
        <Link href={SEE_ALL[tab]} className="inline-flex items-center text-sm text-slate-500 hover:text-brand-700">
          {t("seeAll")}
          <ChevronRight size={16} aria-hidden />
        </Link>
      </div>
      <ChipRow>
        {TABS.map((tb) => (
          <Chip key={tb.id} active={tab === tb.id} onClick={() => setTab(tb.id)}>
            {t(tb.key)}
          </Chip>
        ))}
      </ChipRow>

      {!loadingPosts && items.length === 0 && <p className="text-center text-slate-500 py-8">{t("noPosts")}</p>}

      <div className="columns-2 lg:columns-3 gap-3">
        {loadingPosts && (
          <>
            <div className="mb-3 break-inside-avoid h-44 rounded-2xl bg-slate-200/70 animate-pulse" />
            <div className="mb-3 break-inside-avoid h-36 rounded-2xl bg-slate-200/70 animate-pulse" />
          </>
        )}
        {items.map((item, i) => (
          <FeedCard key={item.key} item={item} tall={i % 3 === 0} />
        ))}
      </div>
    </section>
  );
}

const TIP_TONE: Record<string, { card: string; tag: string }> = {
  amber: { card: "bg-amber-50 border-amber-200/70 hover:border-amber-300", tag: "text-amber-700" },
  sky: { card: "bg-sky-50 border-sky-200/70 hover:border-sky-300", tag: "text-sky-700" },
  rose: { card: "bg-rose-50 border-rose-200/70 hover:border-rose-300", tag: "text-rose-700" },
};

function FeedCard({ item, tall }: { item: FeedItem; tall: boolean }) {
  const Icon = item.icon;
  if (item.kind === "tip") {
    const tone = TIP_TONE[item.color] ?? TIP_TONE.amber;
    return (
      <Link href={item.href} className={`mb-3 break-inside-avoid block rounded-2xl border p-3.5 transition-colors ${tone.card}`}>
        <span className={`inline-flex items-center gap-1 rounded-full bg-white text-[11px] font-bold px-2 py-0.5 ${tone.tag}`}>
          <Icon size={12} aria-hidden />
          {item.tag}
        </span>
        <p className="mt-2 text-[14px] leading-relaxed text-slate-800 line-clamp-6">
          <Lightbulb size={14} className={`inline -mt-0.5 mr-1 ${tone.tag}`} aria-hidden />
          {item.title}
        </p>
      </Link>
    );
  }
  return (
    <Link
      href={item.href}
      className="mb-3 break-inside-avoid block rounded-2xl bg-white border border-slate-200/70 shadow-card overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all"
    >
      <div className={`relative ${tall ? "h-28" : "h-20"} bg-gradient-to-br ${item.color} overflow-hidden`}>
        <span className="absolute -left-6 -bottom-8 w-24 h-24 rounded-full bg-white/15" aria-hidden />
        <span className="absolute right-6 -top-6 w-14 h-14 rounded-full bg-white/10" aria-hidden />
        {item.emoji ? (
          <span
            className={`absolute right-2.5 bottom-1 leading-none rotate-[-8deg] drop-shadow-[0_4px_6px_rgb(0_0_0/0.18)] ${tall ? "text-[52px]" : "text-[40px]"}`}
            aria-hidden
          >
            {item.emoji}
          </span>
        ) : (
          <Icon size={tall ? 46 : 36} strokeWidth={1.7} className="absolute right-3 bottom-2.5 text-white/85" aria-hidden />
        )}
        <span className="absolute left-2.5 top-2.5 max-w-[75%] truncate rounded-full bg-black/15 text-white text-[11px] font-semibold px-2 py-0.5">
          {item.tag}
        </span>
      </div>
      <div className="p-3">
        <p className="font-semibold text-[14px] leading-snug line-clamp-3">{item.title}</p>
        {item.meta && <p className="mt-2 flex items-center gap-1 text-xs text-slate-500 min-w-0">{item.meta}</p>}
      </div>
    </Link>
  );
}
