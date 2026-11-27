"use client";

import {
  Check,
  CircleCheck,
  CircleHelp,
  Coffee,
  Flag,
  HandHeart,
  Lightbulb,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PenLine,
  SendHorizontal,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import { usePersistentState } from "@/lib/store";
import { REGION_LABELS, type DictKey, type PlaceRegion } from "@/lib/i18n";
import type { Post, PostCategory } from "@/lib/community-store";
import { SERVICE_BY_ID } from "@/lib/services";
import { Card, Chip, ChipRow } from "@/components/ui";
import { MiniAppHeader } from "@/components/MiniAppHeader";
import { Sheet } from "@/components/Sheet";
import { ConfirmSheet } from "@/components/ConfirmSheet";
import { useHashChange } from "@/lib/use-hash";

const CATEGORIES: { id: PostCategory; key: DictKey; icon: LucideIcon; tone: string; soft: string }[] = [
  { id: "question", key: "catQuestion", icon: CircleHelp, tone: "bg-sky-50 text-sky-700", soft: "from-sky-50" },
  { id: "tip", key: "catTip", icon: Lightbulb, tone: "bg-amber-50 text-amber-700", soft: "from-amber-50" },
  { id: "mentor", key: "catMentor", icon: HandHeart, tone: "bg-emerald-50 text-emerald-700", soft: "from-emerald-50" },
  { id: "meetup", key: "catMeetup", icon: Coffee, tone: "bg-pink-50 text-pink-700", soft: "from-pink-50" },
];
const POST_REGIONS: PlaceRegion[] = ["busan", "ulsan", "gyeongnam"];
const categoryOf = (id: PostCategory) => CATEGORIES.find((c) => c.id === id)!;

/**
 * 커뮤니티 (샤오홍슈식).
 * 2열 카드 피드 → 카드를 누르면 글 상세 시트(댓글 포함), 글쓰기는 떠 있는 버튼 → 글쓰기 시트.
 */
export default function CommunityPage() {
  const { t, region } = useApp();
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [category, setCategory] = useState<PostCategory | "all">("all");
  const [writing, setWriting] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  /** 신고함에서 /community?reply=댓글id#post-글id 로 들어왔을 때 강조할 댓글 */
  const [highlightReplyId, setHighlightReplyId] = useState<string | null>(null);

  const load = useCallback(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((d: { posts: Post[] }) => setPosts(d.posts))
      .catch(() => setPosts([]));
  }, []);

  useEffect(load, [load]);

  // 홈 추천 피드·서비스 아이콘·신고함에서 들어온 경우: #post-글id 는 그 글을 열고, #mentor 같은 분류 이름은 그 분류만 보여준다.
  useHashChange((hash) => {
    if (hash.startsWith("post-")) {
      setOpenId(hash.slice("post-".length));
      setHighlightReplyId(new URLSearchParams(window.location.search).get("reply"));
    } else if (CATEGORIES.some((c) => c.id === hash)) setCategory(hash as PostCategory);
  });

  const upsert = (post: Post) =>
    setPosts((prev) => {
      const list = prev ?? [];
      return list.some((p) => p.id === post.id) ? list.map((p) => (p.id === post.id ? post : p)) : [post, ...list];
    });

  const remove = (postId: string) => {
    setPosts((prev) => (prev ?? []).filter((p) => p.id !== postId));
    closePost();
  };

  const visible = (posts ?? []).filter(
    (p) => (region === "all" || p.region === region) && (category === "all" || p.category === category),
  );
  const openPost = posts?.find((p) => p.id === openId) ?? null;
  // 바로가기로 들어온 글이 이미 지워졌으면 알려 준다.
  const missingPost = posts !== null && openId !== null && !openPost;

  const closePost = () => {
    setOpenId(null);
    setHighlightReplyId(null);
    if (window.location.hash.startsWith("#post-") || window.location.search) {
      window.history.replaceState(null, "", window.location.pathname);
    }
  };

  return (
    <div>
      <MiniAppHeader
        icon={Users}
        color={SERVICE_BY_ID.community.color}
        tint="from-pink-100"
        title={t("navCommunity")}
        action={
          <button
            type="button"
            onClick={() => setWriting(true)}
            aria-haspopup="dialog"
            className="hidden sm:inline-flex items-center gap-1.5 h-10 rounded-full bg-brand-600 text-white px-4 font-semibold hover:bg-brand-700"
          >
            <PenLine size={16} aria-hidden />
            {t("writePost")}
          </button>
        }
      />

      <div className="mb-4 rounded-2xl bg-white border border-slate-200/70 p-3.5 space-y-1.5">
        <p className="flex gap-2.5 text-sm text-slate-700 leading-relaxed">
          <HandHeart size={18} className="shrink-0 mt-0.5 text-emerald-600" aria-hidden />
          {t("mentorIntro")}
        </p>
        <p className="flex gap-2.5 text-xs text-slate-500">
          <ShieldAlert size={15} className="shrink-0" aria-hidden />
          {t("communityRule")}
        </p>
      </div>

      {missingPost && (
        <p role="status" className="mb-4 flex items-center gap-2 rounded-2xl bg-amber-50 border border-amber-100 px-4 py-3 text-sm text-amber-800">
          <span className="flex-1">{t("postNotFound")}</span>
          <button type="button" onClick={closePost} className="shrink-0 text-xs font-semibold underline underline-offset-2">
            {t("close")}
          </button>
        </p>
      )}

      <ChipRow>
        <Chip active={category === "all"} onClick={() => setCategory("all")}>
          {t("all")}
        </Chip>
        {CATEGORIES.map((c) => {
          const Icon = c.icon;
          return (
            <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
              <Icon size={15} aria-hidden />
              {t(c.key)}
            </Chip>
          );
        })}
      </ChipRow>

      {posts === null ? (
        <div className="columns-2 lg:columns-3 gap-3" aria-label={t("loading")}>
          {[44, 36, 40, 32].map((h, i) => (
            <div key={i} className="mb-3 break-inside-avoid rounded-2xl bg-slate-200/70 animate-pulse" style={{ height: `${h * 4}px` }} />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <Card>
          <div className="text-center py-8">
            <MessagesSquare size={36} className="mx-auto text-slate-300" aria-hidden />
            <p className="text-slate-600 mt-3">{t("noPosts")}</p>
          </div>
        </Card>
      ) : (
        <ul className="columns-2 lg:columns-3 gap-3">
          {visible.map((p) => (
            <li key={p.id} id={`post-${p.id}`} className="mb-3 break-inside-avoid">
              <PostCard post={p} onOpen={() => setOpenId(p.id)} />
            </li>
          ))}
        </ul>
      )}

      {/* 모바일: 떠 있는 글쓰기 버튼 (하단 탭 위) */}
      <button
        type="button"
        onClick={() => setWriting(true)}
        aria-label={t("writePost")}
        aria-haspopup="dialog"
        className="sm:hidden fixed right-4 bottom-[calc(env(safe-area-inset-bottom)+5.25rem)] z-[1001] w-14 h-14 rounded-full bg-brand-600 text-white shadow-lg shadow-brand-900/30 flex items-center justify-center active:scale-95 transition-transform"
      >
        <PenLine size={22} aria-hidden />
      </button>

      <PostSheet post={openPost} onClose={closePost} onUpdate={upsert} onRemove={remove} highlightReplyId={highlightReplyId} />

      {writing && (
        <WriteSheet
          onDone={(post) => {
            upsert(post);
            setWriting(false);
            setCategory("all");
            setOpenId(post.id);
          }}
          onCancel={() => setWriting(false)}
        />
      )}
    </div>
  );
}

/** 샤오홍슈식 글 카드: 분류 색 배경 위에 큰 제목, 아래에 본문 몇 줄과 글쓴이 */
function PostCard({ post: p, onOpen }: { post: Post; onOpen: () => void }) {
  const { t, tr } = useApp();
  const cat = categoryOf(p.category);
  const CatIcon = cat.icon;
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-haspopup="dialog"
      className="w-full text-left rounded-2xl bg-white border border-slate-200/70 shadow-card overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all"
    >
      <div className={`px-3.5 pt-3.5 pb-3 bg-gradient-to-b ${cat.soft} to-white`}>
        <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${cat.tone}`}>
          <CatIcon size={12} aria-hidden />
          {t(cat.key)}
        </span>
        <p className="mt-2 font-bold text-[15px] leading-snug line-clamp-4">{p.title}</p>
      </div>
      <p className="px-3.5 text-[13px] text-slate-600 leading-relaxed line-clamp-3 whitespace-pre-line">{p.body}</p>
      <div className="px-3.5 py-3 flex items-center gap-1.5 text-xs text-slate-500 min-w-0">
        <Avatar name={p.author} />
        <span className="font-medium text-slate-700 truncate">{p.author}</span>
        <span className="shrink-0 inline-flex items-center gap-0.5">
          <MapPin size={11} aria-hidden />
          {tr(REGION_LABELS[p.region])}
        </span>
        <span className="ml-auto shrink-0 inline-flex items-center gap-0.5">
          <MessageCircle size={13} aria-hidden />
          {p.replies.length}
        </span>
      </div>
    </button>
  );
}

function Avatar({ name, size = "sm" }: { name: string; size?: "sm" | "md" }) {
  return (
    <span
      className={`shrink-0 rounded-full bg-slate-200 text-slate-600 font-bold flex items-center justify-center ${
        size === "md" ? "w-9 h-9 text-sm" : "w-5 h-5 text-[10px]"
      }`}
      aria-hidden
    >
      {name.slice(0, 1).toUpperCase()}
    </span>
  );
}

function relativeTime(iso: string, t: (k: DictKey) => string) {
  const diffMin = Math.floor((Date.now() - new Date(iso).getTime()) / 60000);
  if (diffMin < 1) return t("justNow");
  if (diffMin < 60) return `${diffMin}${t("minutesAgo")}`;
  const diffH = Math.floor(diffMin / 60);
  if (diffH < 24) return `${diffH}${t("hoursAgo")}`;
  const diffD = Math.floor(diffH / 24);
  if (diffD < 30) return `${diffD}${t("daysAgo")}`;
  return formatDate(iso);
}

function formatDate(iso: string) {
  const d = new Date(iso);
  return `${d.getFullYear()}.${String(d.getMonth() + 1).padStart(2, "0")}.${String(d.getDate()).padStart(2, "0")}`;
}

/** 로그인했으면 계정 닉네임(바꿀 수 없음, 서버도 이 이름으로 저장), 아니면 직접 입력한 닉네임 */
function useNickname() {
  const { user } = useAuth();
  const [nickname, setNickname] = usePersistentState<string>("settle.nickname", "");
  return [user ? user.nickname : nickname, setNickname, !!user] as const;
}

// usePersistentState의 기본값은 참조가 바뀌지 않아야 하므로 모듈 상수로 둔다.
const NO_TOKENS: Record<string, string> = {};
const NO_REPORTS: string[] = [];

/** 내가 쓴 글·댓글의 삭제용 토큰 (글/댓글 id → 토큰). 이 브라우저에만 저장된다. */
function useOwnerTokens() {
  return usePersistentState<Record<string, string>>("settle.ownerTokens", NO_TOKENS);
}

function useReported() {
  return usePersistentState<string[]>("settle.reported", NO_REPORTS);
}

const smallBtn =
  "inline-flex items-center gap-1 h-7 rounded-full border px-2.5 text-xs font-medium disabled:opacity-60";

function DeleteButton({ onClick, disabled, admin }: { onClick: () => void; disabled?: boolean; admin?: boolean }) {
  const { t } = useApp();
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-haspopup="dialog"
      className={`${smallBtn} ${
        admin ? "border-red-200 bg-red-50 text-red-700 hover:bg-red-100" : "border-slate-300 text-slate-600 hover:bg-slate-100"
      }`}
    >
      {admin ? <ShieldCheck size={12} aria-hidden /> : <Trash2 size={12} aria-hidden />}
      {t("deleteItem")}
    </button>
  );
}

const REPORT_REASONS: { id: string; key: DictKey }[] = [
  { id: "spam", key: "reasonSpam" },
  { id: "abuse", key: "reasonAbuse" },
  { id: "scam", key: "reasonScam" },
  { id: "inappropriate", key: "reasonInappropriate" },
  { id: "other", key: "reasonOther" },
];

/**
 * 글·댓글 신고 버튼과 신고 시트 (사유 선택).
 * 신고는 관리자 신고함에 쌓이고, 여러 사람이 신고하면 자동으로 숨겨진다. 관리자에게는 보이지 않는다.
 */
function ReportButton({ postId, replyId, onHidden }: { postId: string; replyId?: string; onHidden: () => void }) {
  const { t } = useApp();
  const { user } = useAuth();
  const [reported, setReported] = useReported();
  const [reporterId, setReporterId] = usePersistentState<string>("settle.reporterId", "");
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("spam");
  const [detail, setDetail] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<DictKey | null>(null);
  const [hidden, setHidden] = useState(false);
  const id = replyId ?? postId;
  const done = reported.includes(id);

  if (user?.isAdmin) return null;

  function start() {
    setReason("spam");
    setDetail("");
    setResult(null);
    setHidden(false);
    setOpen(true);
  }

  function close() {
    setOpen(false);
    // 신고가 쌓여 숨겨졌으면 시트를 닫을 때 화면에서도 뺀다.
    if (hidden) onHidden();
  }

  async function submit() {
    let rid = reporterId;
    if (!rid) {
      rid = crypto.randomUUID();
      setReporterId(rid);
    }
    setBusy(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, replyId, reason, detail, reporterId: rid }),
      });
      if (res.ok || res.status === 409) setReported((prev) => [...prev.filter((x) => x !== id), id].slice(-500));
      if (res.ok) {
        const data = (await res.json()) as { hidden?: boolean };
        setHidden(!!data.hidden);
        setResult("reportDone");
      } else {
        setResult(res.status === 409 ? "reportDuplicate" : res.status === 429 ? "errTooManyAttempts" : "reportFailed");
      }
    } catch {
      setResult("reportFailed");
    } finally {
      setBusy(false);
    }
  }

  const label = t(replyId ? "reportReply" : "reportPost");
  const finished = result === "reportDone" || result === "reportDuplicate";

  return (
    <>
      <button
        type="button"
        onClick={start}
        disabled={done}
        aria-haspopup="dialog"
        className={`${smallBtn} border-red-200 text-red-600 hover:bg-red-50`}
      >
        <Flag size={12} aria-hidden />
        {done ? t("reported") : t("reportItem")}
      </button>
      <Sheet
        open={open}
        onClose={close}
        title={label}
        closeLabel={t("close")}
        footer={
          finished ? undefined : (
            <button
              type="button"
              onClick={submit}
              disabled={busy}
              className="w-full h-12 rounded-2xl bg-red-600 text-white font-semibold hover:bg-red-700 disabled:opacity-50"
            >
              {t("reportSubmit")}
            </button>
          )
        }
      >
        {finished && result ? (
          <div role="status" className="py-6 text-center">
            <span className="mx-auto w-12 h-12 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <CircleCheck size={26} aria-hidden />
            </span>
            <p className="mt-3 text-slate-700">{t(result)}</p>
          </div>
        ) : (
          <div className="grid gap-5">
            <fieldset>
              <legend className="text-sm font-semibold text-slate-500 mb-2">{t("reportReason")}</legend>
              <div className="grid grid-cols-2 gap-2">
                {REPORT_REASONS.map((r) => (
                  <button
                    key={r.id}
                    type="button"
                    onClick={() => setReason(r.id)}
                    aria-pressed={reason === r.id}
                    className={`relative flex items-center justify-center min-h-12 rounded-2xl border px-3 py-2.5 text-[15px] text-center transition-colors ${
                      reason === r.id ? "border-brand-500 bg-brand-50 text-brand-700 font-semibold" : "border-slate-200 bg-white hover:border-brand-200"
                    }`}
                  >
                    {reason === r.id && <Check size={16} className="absolute top-2 right-2 text-brand-600" aria-hidden />}
                    {t(r.key)}
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="grid gap-1 text-sm font-medium text-slate-700">
              {t("reportDetail")}
              <textarea
                rows={3}
                maxLength={500}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                className={`${inputClass} w-full`}
              />
            </label>
            {result && (
              <p role="alert" className="text-sm text-red-600">
                {t(result)}
              </p>
            )}
          </div>
        )}
      </Sheet>
    </>
  );
}

const inputClass =
  "rounded-xl border border-slate-300 px-3 py-2.5 text-base focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-100";

/** 글 상세 시트: 본문 + 댓글(삭제·신고), 아래에 댓글 입력 */
function PostSheet({
  post,
  onClose,
  onUpdate,
  onRemove,
  highlightReplyId,
}: {
  post: Post | null;
  onClose: () => void;
  onUpdate: (p: Post) => void;
  onRemove: (postId: string) => void;
  /** 신고함에서 댓글을 짚어 들어왔을 때 강조할 댓글 */
  highlightReplyId: string | null;
}) {
  const { t, tr } = useApp();
  const { user } = useAuth();
  const isAdmin = !!user?.isAdmin;
  const [nickname, setNickname, loggedIn] = useNickname();
  const [tokens, setTokens] = useOwnerTokens();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  /** 삭제 확인 시트: 글이면 replyId 없음 */
  const [confirmDelete, setConfirmDelete] = useState<{ replyId?: string } | null>(null);

  // 강조할 댓글이 있으면 그 위치로 스크롤한다.
  useEffect(() => {
    if (!post || !highlightReplyId) return;
    const id = window.setTimeout(
      () => document.getElementById(`reply-${highlightReplyId}`)?.scrollIntoView({ behavior: "smooth", block: "center" }),
      250,
    );
    return () => window.clearTimeout(id);
  }, [post, highlightReplyId]);

  const forgetToken = (id: string) =>
    setTokens((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

  /** 관리자이거나 이 브라우저에서 쓴 글·댓글이면 지울 수 있다. */
  const canDelete = (id: string) => isAdmin || !!tokens[id];

  async function remove(replyId?: string) {
    if (!post) return;
    const id = replyId ?? post.id;
    const token = tokens[id];
    if (!isAdmin && !token) return;
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/posts", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId: post.id, replyId, token }),
      });
      if (res.status === 404) {
        // 이미 지워진 항목: 화면에서도 정리한다.
        forgetToken(id);
        if (replyId) onUpdate({ ...post, replies: post.replies.filter((r) => r.id !== replyId) });
        else onRemove(post.id);
        return;
      }
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { post: Post | null };
      forgetToken(id);
      if (replyId && data.post) onUpdate(data.post);
      else onRemove(post.id);
    } catch {
      setError(t("deleteFailed"));
    } finally {
      setBusy(false);
      setConfirmDelete(null);
    }
  }

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!post) return;
    if (!nickname.trim() || !text.trim()) {
      setError(t("required"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reply", postId: post.id, author: nickname, body: text }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { post: Post; reply?: { id: string }; ownerToken?: string };
      if (data.reply && data.ownerToken) {
        const { reply, ownerToken } = data;
        setTokens((prev) => ({ ...prev, [reply.id]: ownerToken }));
      }
      onUpdate(data.post);
      setText("");
    } catch {
      setError(t("postFailed"));
    } finally {
      setBusy(false);
    }
  }

  const cat = post ? categoryOf(post.category) : null;
  const CatIcon = cat?.icon;

  return (
    <Sheet
      open={!!post}
      onClose={onClose}
      title={cat ? t(cat.key) : t("navCommunity")}
      closeLabel={t("close")}
      footer={
        <form onSubmit={submit} className="grid grid-cols-1 gap-2">
          <div className="flex gap-2 min-w-0">
            <input
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              readOnly={loggedIn}
              title={loggedIn ? t("postingAs") : undefined}
              placeholder={t("nickname")}
              aria-label={loggedIn ? `${t("postingAs")}: ${nickname}` : t("nickname")}
              maxLength={30}
              className={`${inputClass} w-28 shrink-0 read-only:bg-slate-50 read-only:text-slate-600`}
            />
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder={t("reply")}
              aria-label={t("reply")}
              maxLength={1000}
              className={`${inputClass} flex-1 min-w-0`}
            />
            <button
              type="submit"
              disabled={busy || !text.trim()}
              aria-label={t("send")}
              className="w-11 h-11 shrink-0 rounded-xl bg-brand-600 text-white flex items-center justify-center hover:bg-brand-700 disabled:bg-slate-200 disabled:text-slate-400"
            >
              <SendHorizontal size={19} aria-hidden />
            </button>
          </div>
          {error && <p className="text-sm text-red-600">{error}</p>}
        </form>
      }
    >
      {post && cat && CatIcon && (
        <article>
          {isAdmin && (
            <p className="mb-3 flex items-center gap-1.5 rounded-xl bg-red-50 border border-red-100 px-3 py-2 text-xs font-semibold text-red-700">
              <ShieldCheck size={14} aria-hidden />
              {t("adminTools")}
            </p>
          )}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ${cat.tone}`}>
              <CatIcon size={12} aria-hidden />
              {t(cat.key)}
            </span>
            <span className="inline-flex items-center gap-0.5 text-slate-500">
              <MapPin size={12} aria-hidden />
              {tr(REGION_LABELS[post.region])}
            </span>
            <span className="text-slate-400">· {relativeTime(post.createdAt, t)}</span>
          </div>
          <h3 className="mt-2.5 text-lg font-bold leading-snug">{post.title}</h3>
          <div className="mt-3 flex items-center gap-2.5">
            <Avatar name={post.author} size="md" />
            <div className="min-w-0">
              <p className="font-semibold text-sm truncate">{post.author}</p>
              {post.country && <p className="text-xs text-slate-500 truncate">{post.country}</p>}
            </div>
          </div>
          <p className="mt-4 whitespace-pre-line text-slate-800 leading-relaxed">{post.body}</p>
          <div className="mt-3 flex justify-end gap-1.5">
            {canDelete(post.id) && (
              <DeleteButton onClick={() => setConfirmDelete({})} disabled={busy} admin={isAdmin && !tokens[post.id]} />
            )}
            <ReportButton postId={post.id} onHidden={() => onRemove(post.id)} />
          </div>

          <h4 className="mt-6 mb-2 text-sm font-bold text-slate-500 inline-flex items-center gap-1">
            <MessageCircle size={15} aria-hidden />
            {t("reply")} {post.replies.length}
          </h4>
          {post.replies.length === 0 ? (
            <p className="text-sm text-slate-500 rounded-xl bg-slate-50 px-3 py-3">{t("noReplies")}</p>
          ) : (
            <ul className="space-y-2">
              {post.replies.map((r) => (
                <li key={r.id} id={`reply-${r.id}`} className="flex gap-2.5 scroll-mt-24">
                  <Avatar name={r.author} size="md" />
                  <div
                    className={`flex-1 min-w-0 rounded-2xl rounded-tl-md px-3 py-2 ${
                      highlightReplyId === r.id ? "bg-amber-50 ring-2 ring-amber-200" : "bg-slate-50"
                    }`}
                  >
                    <p className="text-xs text-slate-500">
                      <span className="font-semibold text-slate-700">{r.author}</span> · {formatDate(r.createdAt)}
                    </p>
                    <p className="text-sm whitespace-pre-line mt-0.5">{r.body}</p>
                    <div className="mt-1.5 flex justify-end gap-1">
                      {canDelete(r.id) && (
                        <DeleteButton
                          onClick={() => setConfirmDelete({ replyId: r.id })}
                          disabled={busy}
                          admin={isAdmin && !tokens[r.id]}
                        />
                      )}
                      <ReportButton
                        postId={post.id}
                        replyId={r.id}
                        onHidden={() => onUpdate({ ...post, replies: post.replies.filter((x) => x.id !== r.id) })}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </article>
      )}

      <ConfirmSheet
        open={!!confirmDelete}
        title={t(confirmDelete?.replyId ? "deleteReply" : "deletePost")}
        message={t(confirmDelete?.replyId ? "confirmDeleteReply" : "confirmDeletePost")}
        confirmLabel={t("deleteItem")}
        busy={busy}
        onConfirm={() => void remove(confirmDelete?.replyId)}
        onClose={() => setConfirmDelete(null)}
      />
    </Sheet>
  );
}

/** 글쓰기 시트 */
function WriteSheet({ onDone, onCancel }: { onDone: (p: Post) => void; onCancel: () => void }) {
  const { t, tr, region } = useApp();
  const [nickname, setNickname, loggedIn] = useNickname();
  const [, setTokens] = useOwnerTokens();
  const [country, setCountry] = usePersistentState<string>("settle.country", "");
  const [postRegion, setPostRegion] = useState<PlaceRegion>(region === "all" ? "busan" : region);
  const [category, setCategory] = useState<PostCategory>("question");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!nickname.trim() || !title.trim() || !body.trim()) {
      setError(t("required"));
      return;
    }
    setBusy(true);
    setError(null);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ author: nickname, country, region: postRegion, category, title, body }),
      });
      if (!res.ok) throw new Error();
      const { post, ownerToken } = (await res.json()) as { post: Post; ownerToken: string };
      setTokens((prev) => ({ ...prev, [post.id]: ownerToken }));
      onDone(post);
    } catch {
      setError(t("postFailed"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <Sheet
      open
      onClose={onCancel}
      title={t("writePost")}
      closeLabel={t("close")}
      footer={
        <div className="grid grid-cols-[1fr_2fr] gap-2">
          <button type="button" onClick={onCancel} className="h-12 rounded-2xl bg-slate-100 text-slate-700 font-semibold hover:bg-slate-200">
            {t("cancel")}
          </button>
          <button
            type="submit"
            form="write-post"
            disabled={busy}
            className="h-12 rounded-2xl bg-brand-600 text-white font-semibold hover:bg-brand-700 disabled:opacity-50"
          >
            {t("submit")}
          </button>
        </div>
      }
    >
      <form id="write-post" onSubmit={submit} className="grid gap-4">
        <fieldset>
          <legend className="text-sm font-semibold text-slate-500 mb-2">{t("category")}</legend>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((c) => {
              const Icon = c.icon;
              return (
                <Chip key={c.id} active={category === c.id} onClick={() => setCategory(c.id)}>
                  <Icon size={15} aria-hidden />
                  {t(c.key)}
                </Chip>
              );
            })}
          </div>
        </fieldset>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          {t("title")} *
          <input className={`${inputClass} w-full`} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
        </label>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          {t("content")} *
          <textarea className={`${inputClass} w-full`} rows={6} value={body} onChange={(e) => setBody(e.target.value)} maxLength={3000} />
        </label>
        <div className="grid gap-3 grid-cols-2">
          <label className="grid gap-1 text-sm font-medium text-slate-700">
            {loggedIn ? t("postingAs") : `${t("nickname")} *`}
            <input
              className={`${inputClass} w-full read-only:bg-slate-50 read-only:text-slate-600`}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              readOnly={loggedIn}
              maxLength={30}
            />
          </label>
          <label className="grid gap-1 text-sm font-medium text-slate-700">
            {t("region")}
            <select className={`${inputClass} w-full bg-white`} value={postRegion} onChange={(e) => setPostRegion(e.target.value as PlaceRegion)}>
              {POST_REGIONS.map((r) => (
                <option key={r} value={r}>
                  {tr(REGION_LABELS[r])}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="grid gap-1 text-sm font-medium text-slate-700">
          {t("country")}
          <input className={`${inputClass} w-full`} value={country} onChange={(e) => setCountry(e.target.value)} maxLength={40} />
        </label>
        <p className="flex gap-2 text-xs text-slate-500">
          <ShieldAlert size={14} className="shrink-0" aria-hidden />
          {t("communityRule")}
        </p>
        {error && <p className="text-sm text-red-600">{error}</p>}
      </form>
    </Sheet>
  );
}
