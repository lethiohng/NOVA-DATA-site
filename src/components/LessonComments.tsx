"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import type { User } from "@supabase/supabase-js";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { addLessonComment, deleteLessonComment, fetchLessonComments, type LessonComment } from "@/lib/lesson-comments";
import { useLang } from "@/lib/i18n";
import Avatar from "@/components/Avatar";

const MAX_LENGTH = 2000;
const COLLAPSE_AT = 300;

/* Thảo luận và đặt câu hỏi cho một bài học SQL. Khách không thấy khu này; người đã đăng nhập đọc, viết và xóa bình luận của mình.
   Admin xóa được mọi bình luận (quyền kiểm tra ở database, migration_025). */
export default function LessonComments({ courseKey, lessonId }: { courseKey: string; lessonId: string }) {
  const { lang } = useLang();
  const vi = lang === "vi";
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [user, setUser] = useState<User | null>(null);
  const [adminUserId, setAdminUserId] = useState<string | null>(null); // id của người dùng đã được xác nhận là admin
  const [comments, setComments] = useState<LessonComment[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getUser().then(({ data }) => setUser(data.user));
    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    return () => sub.subscription.unsubscribe();
  }, [supabase]);

  useEffect(() => {
    if (!user) return;
    let alive = true;
    supabase
      .from("profiles")
      .select("is_admin")
      .eq("id", user.id)
      .maybeSingle()
      .then(({ data }) => {
        if (alive && data?.is_admin) setAdminUserId(user.id);
      });
    return () => {
      alive = false;
    };
  }, [supabase, user]);

  const isAdmin = Boolean(user && adminUserId === user.id);

  useEffect(() => {
    let alive = true;
    fetchLessonComments(supabase, courseKey, lessonId)
      .then((list) => {
        if (!alive) return;
        setComments(list);
        setLoaded(true);
      })
      .catch(() => {
        if (!alive) return;
        setError(vi ? "Không tải được thảo luận." : "Could not load the discussion.");
        setLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [supabase, courseKey, lessonId, reloadKey, vi]);

  const send = async () => {
    const text = draft.trim();
    if (!text || busy) return;
    setBusy(true);
    setError(null);
    try {
      await addLessonComment(supabase, courseKey, lessonId, text);
      setDraft("");
      setReloadKey((k) => k + 1);
    } catch {
      setError(vi ? "Không gửi được câu hỏi. Thử lại sau." : "Could not post your question. Try again.");
    }
    setBusy(false);
  };

  const remove = async (id: string) => {
    setError(null);
    try {
      await deleteLessonComment(supabase, id);
      setReloadKey((k) => k + 1);
    } catch {
      setError(vi ? "Không xóa được bình luận." : "Could not delete the comment.");
    }
  };

  return (
    <section className="mt-10 border-t border-slate-200 pt-6 dark:border-slate-800">
      <h3 className="mb-1 text-lg font-semibold text-slate-900 dark:text-white">{vi ? "Hỏi đáp và thảo luận" : "Questions and discussion"}</h3>
      <p className="mb-4 text-sm text-slate-500">
        {vi ? "Đặt câu hỏi về bài học hoặc chia sẻ cách làm của bạn. Bình luận chỉ hiện với người đã đăng nhập." : "Ask about this lesson or share your approach. Comments are visible to signed-in learners only."}
      </p>

      {user ? (
        <div className="mb-6">
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
                e.preventDefault();
                send();
              }
            }}
            maxLength={MAX_LENGTH}
            rows={3}
            aria-label={vi ? "Viết câu hỏi" : "Write a question"}
            placeholder={vi ? "Ví dụ: Vì sao câu này dùng LEFT JOIN thay vì INNER JOIN?" : "e.g. Why use LEFT JOIN instead of INNER JOIN here?"}
            className="w-full rounded-xl border border-slate-300 bg-white p-3 text-sm leading-relaxed focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-900"
          />
          <div className="mt-2 flex items-center justify-between gap-3 text-xs text-slate-500">
            <span>
              {draft.length}/{MAX_LENGTH} · {vi ? "Ctrl + Enter để gửi" : "Ctrl + Enter to post"}
            </span>
            <button
              type="button"
              onClick={send}
              disabled={busy || !draft.trim()}
              className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-700 disabled:opacity-50"
            >
              {busy ? (vi ? "Đang gửi…" : "Posting…") : vi ? "Gửi câu hỏi" : "Post question"}
            </button>
          </div>
        </div>
      ) : (
        <div className="mb-6 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
          {vi ? "Đăng nhập để đặt câu hỏi về bài này." : "Sign in to ask a question about this lesson."}{" "}
          <Link href="/login" className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
            {vi ? "Đăng nhập" : "Sign in"}
          </Link>
        </div>
      )}

      {error && <p className="mb-4 text-sm text-rose-600">{error}</p>}

      {loaded && comments.length === 0 && !error && (
        <p className="text-sm text-slate-500">{vi ? "Chưa có câu hỏi nào. Hãy là người đầu tiên." : "No questions yet. Be the first."}</p>
      )}

      <ul className="space-y-6">
        {comments.map((c) => (
          <CommentItem key={c.id} comment={c} canDelete={user?.id === c.userId || isAdmin} onDelete={() => remove(c.id)} />
        ))}
      </ul>
    </section>
  );
}

function CommentItem({ comment, canDelete, onDelete }: { comment: LessonComment; canDelete: boolean; onDelete: () => void }) {
  const { lang } = useLang();
  const vi = lang === "vi";
  const [expanded, setExpanded] = useState(false);

  const long = comment.body.length > COLLAPSE_AT;
  const shown = long && !expanded ? `${comment.body.slice(0, COLLAPSE_AT)}…` : comment.body;
  const name = comment.name || (vi ? "Người học" : "Learner");
  const date = new Date(comment.createdAt).toLocaleDateString(vi ? "vi-VN" : "en-US");

  return (
    <li className="flex gap-3">
      <Avatar src={comment.avatar} name={name} className="h-9 w-9 shrink-0" />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="font-semibold text-slate-900 dark:text-white">{name}</span>
          <span className="text-xs text-slate-500">{date}</span>
          {canDelete && (
            <button type="button" onClick={onDelete} className="ml-auto text-xs font-medium text-slate-500 hover:text-rose-600">
              {vi ? "Xóa" : "Delete"}
            </button>
          )}
        </div>
        <div className="mt-2 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-950">
          <p className="whitespace-pre-wrap break-words text-sm leading-relaxed">{shown}</p>
          {long && (
            <button type="button" onClick={() => setExpanded((v) => !v)} className="mt-2 text-sm font-medium text-sky-600 hover:underline dark:text-sky-400">
              {expanded ? (vi ? "Thu gọn" : "Show less") : vi ? "Xem thêm" : "Show more"}
            </button>
          )}
        </div>
      </div>
    </li>
  );
}
