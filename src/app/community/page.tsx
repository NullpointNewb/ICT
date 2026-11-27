"use client";

import {
  CircleHelp,
  Flag,
  Coffee,
  HandHeart,
  Lightbulb,
  MapPin,
  MessageCircle,
  MessagesSquare,
  PenLine,
  ShieldAlert,
  Trash2,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { useApp } from "@/lib/app-context";
import { usePersistentState } from "@/lib/store";
import { REGION_LABELS, type DictKey, type PlaceRegion } from "@/lib/i18n";
import type { Post, PostCategory } from "@/lib/community-store";
import { Card, Chip, ChipRow, PageTitle, Skeleton } from "@/components/ui";
import { useHashChange } from "@/lib/use-hash";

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

  const load = useCallback(() => {
    fetch("/api/posts")
      .then((r) => r.json())
      .then((d: { posts: Post[] }) => setPosts(d.posts))
      .catch(() => setPosts([]));
  }, []);

  useEffect(load, [load]);

  // 홈 추천 피드·서비스 아이콘에서 들어온 경우: #post-글id 는 그 글을 펼치고, #mentor 같은 분류 이름은 그 분류만 보여준다.
  const scrollTarget = useRef<string | null>(null);
  useHashChange((hash) => {
    if (hash.startsWith("post-")) {
      setCategory("all");
      setOpenId(hash.slice("post-".length));
      scrollTarget.current = hash;
      requestAnimationFrame(() => scrollToPending(scrollTarget));
    } else if (CATEGORIES.some((c) => c.id === hash)) {
      setCategory(hash as PostCategory);
    }
  });
  useEffect(() => {
    if (posts) requestAnimationFrame(() => scrollToPending(scrollTarget));
  }, [posts]);

  const upsert = (post: Post) =>
    setPosts((prev) => {
      const list = prev ?? [];
      return list.some((p) => p.id === post.id) ? list.map((p) => (p.id === post.id ? post : p)) : [post, ...list];
    });

  const remove = (postId: string) => setPosts((prev) => (prev ?? []).filter((p) => p.id !== postId));

  const visible = (posts ?? []).filter(
    (p) => (region === "all" || p.region === region) && (category === "all" || p.category === category),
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
              <li key={p.id} id={`post-${p.id}`}>
                <Card className={open ? "border-brand-200" : ""}>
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
                  {open && <PostDetail post={p} onUpdate={upsert} onRemove={remove} />}
                </Card>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/** 글 목록이 그려진 뒤에 기다리던 글로 스크롤한다. */
function scrollToPending(target: { current: string | null }) {
  const el = target.current && document.getElementById(target.current);
  if (!el) return;
  target.current = null;
  el.scrollIntoView({ behavior: "smooth", block: "start" });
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

function useNickname() {
  return usePersistentState<string>("settle.nickname", "");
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
  "inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[11px] font-medium leading-4 disabled:opacity-60";

function DeleteButton({ onClick, disabled }: { onClick: () => void; disabled?: boolean }) {
  const { t } = useApp();
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`${smallBtn} border-slate-300 text-slate-600 hover:bg-slate-100`}
    >
      <Trash2 size={11} aria-hidden />
      {t("deleteItem")}
    </button>
  );
}

function ReportButton({
  postId,
  replyId,
  onHidden,
  onError,
}: {
  postId: string;
  replyId?: string;
  onHidden: () => void;
  onError: (msg: string | null) => void;
}) {
  const { t } = useApp();
  const [reported, setReported] = useReported();
  const [reporterId, setReporterId] = usePersistentState<string>("settle.reporterId", "");
  const [busy, setBusy] = useState(false);
  const id = replyId ?? postId;
  const done = reported.includes(id);

  async function report() {
    if (done || !window.confirm(t("reportConfirm"))) return;
    let rid = reporterId;
    if (!rid) {
      rid = crypto.randomUUID();
      setReporterId(rid);
    }
    setBusy(true);
    onError(null);
    try {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "report", postId, replyId, reporterId: rid }),
      });
      if (!res.ok) throw new Error();
      const data = (await res.json()) as { hidden: boolean };
      setReported((prev) => [...prev, id].slice(-500));
      if (data.hidden) onHidden();
    } catch {
      onError(t("reportFailed"));
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={report}
      disabled={busy || done}
      className={`${smallBtn} border-red-200 text-red-600 hover:bg-red-50`}
    >
      <Flag size={11} aria-hidden />
      {done ? t("reported") : t("reportItem")}
    </button>
  );
}

function PostForm({ onDone, onCancel }: { onDone: (p: Post) => void; onCancel: () => void }) {
  const { t, tr, region } = useApp();
  const [nickname, setNickname] = useNickname();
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

  const input = "w-full rounded-xl border border-slate-300 px-3 py-2.5 text-base focus:outline-none focus:ring-2 focus:ring-brand-500";

  return (
    <Card className="mb-4">
      <form onSubmit={submit} className="grid gap-3">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="grid gap-1 text-sm">
            {t("nickname")} *
            <input className={input} value={nickname} onChange={(e) => setNickname(e.target.value)} maxLength={30} />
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

function PostDetail({
  post,
  onUpdate,
  onRemove,
}: {
  post: Post;
  onUpdate: (p: Post) => void;
  onRemove: (postId: string) => void;
}) {
  const { t } = useApp();
  const [nickname, setNickname] = useNickname();
  const [tokens, setTokens] = useOwnerTokens();
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const forgetToken = (id: string) =>
    setTokens((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });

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

  async function remove(replyId?: string) {
    const id = replyId ?? post.id;
    const token = tokens[id];
    if (!token || !window.confirm(t(replyId ? "deleteReplyConfirm" : "deletePostConfirm"))) return;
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
    }
  }

  return (
    <div className="mt-3">
      <p className="whitespace-pre-line text-slate-800 leading-relaxed">{post.body}</p>
      <div className="mt-3 flex justify-end gap-1.5">
        {tokens[post.id] && <DeleteButton onClick={() => remove()} disabled={busy} />}
        <ReportButton postId={post.id} onHidden={() => onRemove(post.id)} onError={setError} />
      </div>
      <ul className="mt-3 space-y-2 border-t border-slate-100 pt-3">
        {post.replies.map((r) => (
          <li key={r.id} className="rounded-xl bg-slate-50 px-3 py-2">
            <div className="flex items-start gap-2">
              <p className="text-xs text-slate-500 min-w-0 flex-1">
                {r.author} · {formatDate(r.createdAt)}
              </p>
              <div className="flex shrink-0 gap-1">
                {tokens[r.id] && <DeleteButton onClick={() => remove(r.id)} disabled={busy} />}
                <ReportButton
                  postId={post.id}
                  replyId={r.id}
                  onHidden={() => onUpdate({ ...post, replies: post.replies.filter((x) => x.id !== r.id) })}
                  onError={setError}
                />
              </div>
            </div>
            <p className="text-sm whitespace-pre-line">{r.body}</p>
          </li>
        ))}
      </ul>
      <form onSubmit={submit} className="mt-3 grid gap-2 sm:grid-cols-[140px_1fr_auto]">
        <input
          value={nickname}
          onChange={(e) => setNickname(e.target.value)}
          placeholder={t("nickname")}
          maxLength={30}
          className="rounded-xl border border-slate-300 px-3 py-2 text-base"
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
