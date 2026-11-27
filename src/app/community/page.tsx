"use client";

import {
  CircleHelp,
  Coffee,
  Flag,
  HandHeart,
  Lightbulb,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PenLine,
  ShieldAlert,
  ShieldCheck,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import { useApp } from "@/lib/app-context";
import { useAuth } from "@/lib/auth-context";
import { usePersistentState } from "@/lib/store";
import { REGION_LABELS, type DictKey, type PlaceRegion } from "@/lib/i18n";
import type { Post, PostCategory } from "@/lib/community-store";
import { Card, Chip, ChipRow, PageTitle, Skeleton } from "@/components/ui";
import { Sheet } from "@/components/Sheet";

const CATEGORIES: { id: PostCategory; key: DictKey; icon: LucideIcon; tone: string }[] = [
  { id: "question", key: "catQuestion", icon: CircleHelp, tone: "bg-sky-50 text-sky-700" },
  { id: "tip", key: "catTip", icon: Lightbulb, tone: "bg-amber-50 text-amber-700" },
  { id: "mentor", key: "catMentor", icon: HandHeart, tone: "bg-emerald-50 text-emerald-700" },
  { id: "meetup", key: "catMeetup", icon: Coffee, tone: "bg-pink-50 text-pink-700" },
];
const POST_REGIONS: PlaceRegion[] = ["busan", "ulsan", "gyeongnam"];

export default function CommunityPage() {
  const { t, tr, region } = useApp();
  const [posts, setPosts] = useState<Post[] | null>(null);
  const [category, setCategory] = useState<PostCategory | "all">("all");
  const [writing, setWriting] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  /** 신고함 등에서 /community?post=글id&reply=댓글id 로 들어왔을 때 보여 줄 대상 */
  const [focus, setFocus] = useState<{ postId: string; replyId: string | null } | null>(null);
  const [notFound, setNotFound] = useState(false);

  const load = useCallback(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((d: { posts: Post[] }) => {
        setPosts(d.posts);
        const params = new URLSearchParams(window.location.search);
        const postId = params.get("post");
        if (!postId) return;
        if (d.posts.some((p) => p.id === postId)) {
          setOpenId(postId);
          setFocus({ postId, replyId: params.get("reply") });
        } else {
          setNotFound(true);
        }
      })
      .catch(() => setPosts([]));
  }, []);

  useEffect(load, [load]);

  // 바로가기 대상이 화면에 그려지면 그 위치로 스크롤한다.
  useEffect(() => {
    if (!focus || !posts) return;
    const el =
      (focus.replyId && document.getElementById(`reply-${focus.replyId}`)) ||
      document.getElementById(`post-${focus.postId}`);
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [focus, posts]);

  const upsert = (post: Post) =>
    setPosts((prev) => {
      const list = prev ?? [];
      return list.some((p) => p.id === post.id) ? list.map((p) => (p.id === post.id ? post : p)) : [post, ...list];
    });
  const remove = (postId: string) => setPosts((prev) => (prev ?? []).filter((p) => p.id !== postId));

  // 바로가기 대상 글은 지역·분류 필터와 상관없이 보여 준다.
  const visible = (posts ?? []).filter(
    (p) =>
      p.id === focus?.postId ||
      ((region === "all" || p.region === region) && (category === "all" || p.category === category)),
  );

  return (
    <div>
      <PageTitle
        icon={Users}
        title={t("navCommunity")}
        action={
          <button
            type="button"
            onClick={() => setWriting((w) => !w)}
            aria-expanded={writing}
            className="inline-flex items-center gap-1.5 h-10 rounded-full bg-brand-600 text-white px-4 font-semibold hover:bg-brand-700"
          >
            <PenLine size={16} aria-hidden />
            {t("writePost")}
          </button>
        }
      />

      <div className="mb-5 rounded-2xl bg-brand-50 border border-brand-100 p-4 space-y-2">
        <p className="flex gap-2.5 text-[15px] text-brand-900 leading-relaxed">
          <HandHeart size={20} className="shrink-0 mt-0.5 text-brand-600" aria-hidden />
          {t("mentorIntro")}
        </p>
        <p className="flex gap-2.5 text-xs text-slate-600">
          <ShieldAlert size={15} className="shrink-0 text-slate-500" aria-hidden />
          {t("communityRule")}
        </p>
      </div>

      {notFound && (
        <p role="status" className="mb-4 rounded-xl bg-amber-50 border border-amber-100 px-4 py-3 text-sm text-amber-800">
          {t("postNotFound")}
        </p>
      )}

      {writing && (
        <PostForm
          onDone={(post) => {
            upsert(post);
            setWriting(false);
            setOpenId(post.id);
          }}
          onCancel={() => setWriting(false)}
        />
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
        <div className="space-y-3" aria-label={t("loading")}>
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
      ) : visible.length === 0 ? (
        <Card>
          <div className="text-center py-8">
            <MessagesSquare size={36} className="mx-auto text-slate-300" aria-hidden />
            <p className="text-slate-600 mt-3">{t("noPosts")}</p>
          </div>
        </Card>
      ) : (
        <ul className="space-y-3">
          {visible.map((p) => {
            const cat = CATEGORIES.find((c) => c.id === p.category)!;
            const CatIcon = cat.icon;
            const open = openId === p.id;
            return (
              <li key={p.id} id={`post-${p.id}`} className="scroll-mt-24">
                <Card
                  className={
                    focus?.postId === p.id && !focus.replyId
                      ? "border-amber-300 ring-2 ring-amber-200"
                      : open
                        ? "border-brand-200"
                        : ""
                  }
                >
                  <button
                    type="button"
                    onClick={() => setOpenId(open ? null : p.id)}
                    aria-expanded={open}
                    className="w-full text-left"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                      <span className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 font-medium ${cat.tone}`}>
                        <CatIcon size={12} aria-hidden />
                        {t(cat.key)}
                      </span>
                      <span className="inline-flex items-center gap-0.5 text-slate-500">
                        <MapPin size={12} aria-hidden />
                        {tr(REGION_LABELS[p.region])}
                      </span>
                    </div>
                    <p className="font-bold mt-2 leading-snug">{p.title}</p>
                    {!open && <p className="text-sm text-slate-600 mt-1.5 line-clamp-2 whitespace-pre-line">{p.body}</p>}
                    <p className="flex items-center gap-1.5 text-xs text-slate-500 mt-2.5">
                      <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-600 text-[10px] font-bold flex items-center justify-center" aria-hidden>
                        {p.author.slice(0, 1).toUpperCase()}
                      </span>
                      <span className="font-medium text-slate-700">{p.author}</span>
                      {p.country && <span className="truncate">· {p.country}</span>}
                      <span>· {relativeTime(p.createdAt, t)}</span>
                      <span className="ml-auto inline-flex items-center gap-1 shrink-0">
                        <MessageCircle size={13} aria-hidden />
                        {p.replies.length}
                      </span>
                    </p>
                  </button>
                  {open && (
                    <PostDetail
                      post={p}
                      onUpdate={upsert}
                      onDelete={() => remove(p.id)}
                      highlightReplyId={focus?.postId === p.id ? focus.replyId : null}
                    />
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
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

/** 로그인했으면 계정 닉네임(수정 불가, 서버도 이 이름으로 저장), 아니면 기존처럼 직접 입력한 닉네임 */
function useNickname() {
  const { user } = useAuth();
  const [nickname, setNickname] = usePersistentState<string>("settle.nickname", "");
  return [user ? user.nickname : nickname, setNickname, !!user] as const;
}

function PostForm({ onDone, onCancel }: { onDone: (p: Post) => void; onCancel: () => void }) {
  const { t, tr, region } = useApp();
  const [nickname, setNickname, loggedIn] = useNickname();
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
      const { post } = (await res.json()) as { post: Post };
      onDone(post);
    } catch {
      setError(t("postFailed"));
    } finally {
      setBusy(false);
    }
  }

  const input = "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-brand-500";

  return (
    <Card className="mb-4">
      <form onSubmit={submit} className="grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            {t("nickname")} *
            <input
              className={`${input} read-only:bg-slate-50 read-only:text-slate-600`}
              value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              readOnly={loggedIn}
              maxLength={30}
            />
          </label>
          <label className="grid gap-1 text-sm">
            {t("country")}
            <input className={input} value={country} onChange={(e) => setCountry(e.target.value)} maxLength={40} />
          </label>
          <label className="grid gap-1 text-sm">
            {t("region")}
            <select className={input} value={postRegion} onChange={(e) => setPostRegion(e.target.value as PlaceRegion)}>
              {POST_REGIONS.map((r) => (
                <option key={r} value={r}>
                  {tr(REGION_LABELS[r])}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1 text-sm">
            {t("category")}
            <select className={input} value={category} onChange={(e) => setCategory(e.target.value as PostCategory)}>
              {CATEGORIES.map((c) => (
                <option key={c.id} value={c.id}>
                  {t(c.key)}
                </option>
              ))}
            </select>
          </label>
        </div>
        <label className="grid gap-1 text-sm">
          {t("title")} *
          <input className={input} value={title} onChange={(e) => setTitle(e.target.value)} maxLength={120} />
        </label>
        <label className="grid gap-1 text-sm">
          {t("content")} *
          <textarea className={input} rows={5} value={body} onChange={(e) => setBody(e.target.value)} maxLength={3000} />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <div className="flex gap-2 justify-end">
          <button type="button" onClick={onCancel} className="rounded-xl border border-slate-300 px-4 py-2">
            {t("cancel")}
          </button>
          <button type="submit" disabled={busy} className="rounded-xl bg-brand-600 text-white px-5 py-2 font-semibold disabled:opacity-50">
            {t("submit")}
          </button>
        </div>
      </form>
    </Card>
  );
}

/** 관리자 전용 삭제 요청. 성공하면 응답 본문, 실패하면 null. */
async function adminDelete(body: { postId: string; replyId?: string }) {
  try {
    const res = await fetch("/api/posts", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    return res.ok ? ((await res.json()) as { post?: Post }) : null;
  } catch {
    return null;
  }
}

const REPORT_REASONS: { id: string; key: DictKey }[] = [
  { id: "spam", key: "reasonSpam" },
  { id: "abuse", key: "reasonAbuse" },
  { id: "scam", key: "reasonScam" },
  { id: "inappropriate", key: "reasonInappropriate" },
  { id: "other", key: "reasonOther" },
];

/** 글·댓글 신고 버튼과 신고 시트. 관리자에게는 보이지 않고, 비로그인이면 로그인 화면으로 보낸다. */
function ReportButton({ postId, replyId, compact }: { postId: string; replyId?: string; compact?: boolean }) {
  const { t } = useApp();
  const { user } = useAuth();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("spam");
  const [detail, setDetail] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<DictKey | null>(null);

  if (user === undefined || user?.isAdmin) return null;

  function start() {
    if (!user) {
      const back = `/community?post=${encodeURIComponent(postId)}`;
      router.push(`/login?next=${encodeURIComponent(back)}`);
      return;
    }
    setReason("spam");
    setDetail("");
    setResult(null);
    setOpen(true);
  }

  async function submit() {
    setBusy(true);
    try {
      const res = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postId, replyId, reason, detail }),
      });
      setResult(
        res.ok
          ? "reportDone"
          : res.status === 409
            ? "reportDuplicate"
            : res.status === 429
              ? "errTooManyAttempts"
              : "reportFailed",
      );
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
      {compact ? (
        <button
          type="button"
          onClick={start}
          aria-label={label}
          title={label}
          className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-amber-700 hover:bg-amber-50"
        >
          <Flag size={14} aria-hidden />
        </button>
      ) : (
        <button
          type="button"
          onClick={start}
          className="inline-flex items-center gap-1 h-8 rounded-full px-2.5 text-xs font-medium text-slate-500 hover:text-amber-700 hover:bg-amber-50"
        >
          <Flag size={13} aria-hidden />
          {t("report")}
        </button>
      )}
      <Sheet
        open={open}
        onClose={() => setOpen(false)}
        title={label}
        closeLabel={t("close")}
        footer={
          finished ? undefined : (
            <button
              type="button"
              onClick={submit}
              disabled={busy}
              className="w-full h-12 rounded-2xl bg-amber-600 text-white font-semibold hover:bg-amber-700 disabled:opacity-50"
            >
              {t("reportSubmit")}
            </button>
          )
        }
      >
        {finished ? (
          <p role="status" className="py-4 text-center text-slate-700">
            {t(result)}
          </p>
        ) : (
          <div className="grid gap-4">
            <fieldset className="grid gap-2">
              <legend className="text-sm mb-1">{t("reportReason")}</legend>
              {REPORT_REASONS.map((r) => (
                <label
                  key={r.id}
                  className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 cursor-pointer ${
                    reason === r.id ? "border-amber-400 bg-amber-50" : "border-slate-200"
                  }`}
                >
                  <input
                    type="radio"
                    name="report-reason"
                    value={r.id}
                    checked={reason === r.id}
                    onChange={() => setReason(r.id)}
                    className="accent-amber-600"
                  />
                  {t(r.key)}
                </label>
              ))}
            </fieldset>
            <label className="grid gap-1 text-sm">
              {t("reportDetail")}
              <textarea
                rows={3}
                maxLength={500}
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                className="w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-brand-500"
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

function PostDetail({
  post,
  onUpdate,
  onDelete,
  highlightReplyId,
}: {
  post: Post;
  onUpdate: (p: Post) => void;
  onDelete: () => void;
  highlightReplyId: string | null;
}) {
  const { t } = useApp();
  const { user } = useAuth();
  const isAdmin = !!user?.isAdmin;
  const [nickname, setNickname, loggedIn] = useNickname();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: FormEvent) {
    e.preventDefault();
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
      const data = (await res.json()) as { post: Post };
      onUpdate(data.post);
      setText("");
    } catch {
      setError(t("postFailed"));
    } finally {
      setBusy(false);
    }
  }

  async function removePost() {
    if (busy || !window.confirm(t("confirmDeletePost"))) return;
    setBusy(true);
    setError(null);
    const res = await adminDelete({ postId: post.id });
    setBusy(false);
    if (res) onDelete();
    else setError(t("deleteFailed"));
  }

  async function removeReply(replyId: string) {
    if (busy || !window.confirm(t("confirmDeleteReply"))) return;
    setBusy(true);
    setError(null);
    const res = await adminDelete({ postId: post.id, replyId });
    setBusy(false);
    if (res?.post) onUpdate(res.post);
    else setError(t("deleteFailed"));
  }

  return (
    <div className="mt-3">
      {isAdmin && (
        <div className="mb-3 flex items-center justify-between gap-2 rounded-xl bg-red-50 border border-red-100 px-3 py-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-700">
            <ShieldCheck size={14} aria-hidden />
            {t("adminTools")}
          </span>
          <button
            type="button"
            onClick={removePost}
            disabled={busy}
            className="inline-flex items-center gap-1 h-8 rounded-full bg-red-600 text-white px-3 text-sm font-semibold hover:bg-red-700 disabled:opacity-50"
          >
            <Trash2 size={14} aria-hidden />
            {t("deletePost")}
          </button>
        </div>
      )}
      <p className="whitespace-pre-line text-slate-800 leading-relaxed">{post.body}</p>
      <div className="mt-2 flex justify-end">
        <ReportButton postId={post.id} />
      </div>
      <ul className="mt-4 space-y-2 border-t border-slate-100 pt-3">
        {post.replies.map((r) => (
          <li
            key={r.id}
            id={`reply-${r.id}`}
            className={`scroll-mt-24 rounded-xl px-3 py-2 flex items-start gap-2 ${
              highlightReplyId === r.id ? "bg-amber-50 ring-2 ring-amber-300" : "bg-slate-50"
            }`}
          >
            <div className="min-w-0 flex-1">
              <p className="text-xs text-slate-500">
                {r.author} · {formatDate(r.createdAt)}
              </p>
              <p className="text-sm whitespace-pre-line">{r.body}</p>
            </div>
            <ReportButton postId={post.id} replyId={r.id} compact />
            {isAdmin && (
              <button
                type="button"
                onClick={() => removeReply(r.id)}
                disabled={busy}
                aria-label={t("deleteReply")}
                title={t("deleteReply")}
                className="shrink-0 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 disabled:opacity-50"
              >
                <Trash2 size={15} aria-hidden />
              </button>
            )}
          </li>
        ))}
      </ul>
      <form onSubmit={submit} className="mt-3 grid gap-2 sm:grid-cols-[140px_1fr_auto]">
        <input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder={t("nickname")}
          aria-label={t("nickname")}
          readOnly={loggedIn}
          maxLength={30}
          className="rounded-xl border border-slate-300 px-3 py-2 text-base read-only:bg-slate-50 read-only:text-slate-600"
        />
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder={t("reply")}
          maxLength={1000}
          className="rounded-xl border border-slate-300 px-3 py-2 text-base"
        />
        <button type="submit" disabled={busy} className="rounded-xl bg-brand-600 text-white px-4 py-2 font-semibold disabled:opacity-50">
          {t("reply")}
        </button>
      </form>
      {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
    </div>
  );
}
