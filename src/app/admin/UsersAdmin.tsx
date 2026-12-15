"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { BASIC_LESSONS } from "@/lib/sql-basic";
import { INTERMEDIATE_LESSONS } from "@/lib/sql-intermediate";
import { ADVANCED_LESSONS } from "@/lib/sql-advanced";

/* Kích hoạt quyền truy cập cho người dùng: gói Premium (mở mọi khóa trả phí) hoặc từng khóa riêng.
   Quyền được RLS kiểm tra ở database (migration_020), chỉ admin mới đổi được. */

type User = { id: string; display_name: string | null; email: string | null; is_premium: boolean; created_at: string };
type Progress = { learner_id: string; lesson_counts: Record<string, number>; topic_count: number; exercise_count: number; last_active: string | null };

const PAID = [
  { key: "sql-intermediate", label: "SQL Intermediate" },
  { key: "sql-advanced", label: "SQL Advanced" },
];

const COURSE_SHORT: Record<string, string> = { "sql-basic": "Basic", "sql-intermediate": "Inter", "sql-advanced": "Adv" };

const COURSES = [
  { key: "sql-basic", label: "SQL Basic", lessons: BASIC_LESSONS as { id: string; title: string }[] },
  { key: "sql-intermediate", label: "SQL Intermediate", lessons: INTERMEDIATE_LESSONS as { id: string; title: string }[] },
  { key: "sql-advanced", label: "SQL Advanced", lessons: ADVANCED_LESSONS as { id: string; title: string }[] },
];

type Detail = {
  lessons: { course_key: string; lesson_id: string; completed_at: string }[];
  topics: { slug: string; completed_at: string }[];
  exercises: { exercise_id: string; solved_at: string }[];
};

function fmtDate(iso: string | null) {
  return iso ? new Date(iso).toLocaleDateString("vi-VN") : "—";
}

/* Thống kê tổng quan: số học viên, ai đang học trong 7 ngày, số bài đã xong và số học viên theo từng khóa. */
function Dashboard({ users, progress }: { users: User[]; progress: Map<string, Progress> }) {
  const [now] = useState(() => Date.now());
  const rows = [...progress.values()];
  const weekAgo = now - 7 * 24 * 3600 * 1000;
  const active7 = rows.filter((r) => r.last_active && new Date(r.last_active).getTime() >= weekAgo).length;
  const lessonsDone = rows.reduce((s, r) => s + Object.values(r.lesson_counts).reduce((a, b) => a + b, 0), 0);
  const exercisesDone = rows.reduce((s, r) => s + r.exercise_count, 0);
  const cards = [
    { label: "Tổng học viên", value: users.length },
    { label: "Học trong 7 ngày", value: active7 },
    { label: "Bài học đã xong", value: lessonsDone },
    { label: "Bài tập đã giải", value: exercisesDone },
  ];
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cards.map((c) => (
          <div key={c.label} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
            <div className="text-xs uppercase tracking-wider text-slate-500">{c.label}</div>
            <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">{c.value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-3">
        {COURSES.map((c) => {
          const learners = rows.filter((r) => (r.lesson_counts[c.key] ?? 0) > 0).length;
          const done = rows.reduce((s, r) => s + (r.lesson_counts[c.key] ?? 0), 0);
          const pct = users.length ? Math.round((learners / users.length) * 100) : 0;
          return (
            <div key={c.key} className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-baseline justify-between">
                <span className="text-sm font-semibold text-slate-900 dark:text-white">{c.label}</span>
                <span className="text-xs text-slate-500">{c.lessons.length} bài</span>
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                <div className="h-full bg-sky-600" style={{ width: `${pct}%` }} />
              </div>
              <div className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                {learners} học viên đã bắt đầu · {done} lượt bài đã xong
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* Chi tiết một học viên: bài học đã xong theo khóa, chủ đề và bài tập. */
function LearnerDetail({ supabase, user, onClose }: { supabase: ReturnType<typeof createSupabaseBrowserClient>; user: User; onClose: () => void }) {
  const [data, setData] = useState<Detail | null>(null);
  const [exTitles, setExTitles] = useState<Map<string, string>>(new Map());
  const [err, setErr] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    (async () => {
      const [d, ex] = await Promise.all([
        supabase.rpc("admin_learner_detail", { p_user: user.id }),
        supabase.from("exercises").select("id, title_vi"),
      ]);
      if (!alive) return;
      if (d.error) return setErr(`Không tải được chi tiết: ${d.error.message}`);
      setData(d.data as Detail);
      setExTitles(new Map(((ex.data ?? []) as { id: string; title_vi: string }[]).map((e) => [e.id, e.title_vi])));
    })();
    return () => {
      alive = false;
    };
  }, [supabase, user.id]);

  const total = data ? data.lessons.length + data.topics.length + data.exercises.length : 0;

  return (
    <section className="rounded-xl border border-sky-200 bg-white p-5 dark:border-sky-900 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white">{user.display_name ?? "(chưa có tên)"}</h3>
          <p className="text-xs text-slate-500">{user.email}</p>
        </div>
        <button type="button" onClick={onClose} className="rounded-md border border-slate-300 px-2 py-1 text-xs hover:border-sky-500 dark:border-slate-700">
          Đóng
        </button>
      </div>

      {err && <p className="mt-3 text-sm text-rose-600">{err}</p>}
      {!data && !err && <p className="mt-3 text-sm text-slate-500">Đang tải…</p>}
      {data && total === 0 && <p className="mt-3 text-sm text-slate-500">Chưa hoàn thành mục nào.</p>}

      {data && total > 0 && (
        <div className="mt-4 grid gap-5 md:grid-cols-3">
          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Bài học ({data.lessons.length})</h4>
            {COURSES.map((c) => {
              const items = data.lessons.filter((l) => l.course_key === c.key);
              if (!items.length) return null;
              return (
                <div key={c.key} className="mb-3">
                  <div className="text-sm font-semibold text-slate-800 dark:text-slate-200">{c.label} · {items.length}</div>
                  <ul className="mt-1 space-y-0.5 text-xs text-slate-600 dark:text-slate-400">
                    {items.map((l) => {
                      const title = c.lessons.find((x) => x.id === l.lesson_id)?.title ?? `Bài ${l.lesson_id}`;
                      return (
                        <li key={`${l.course_key}-${l.lesson_id}`}>
                          {title} <span className="text-slate-400">· {fmtDate(l.completed_at)}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
            {data.lessons.length === 0 && <p className="text-xs text-slate-400">Chưa có bài học nào.</p>}
          </div>

          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Chủ đề ({data.topics.length})</h4>
            <ul className="space-y-0.5 text-xs text-slate-600 dark:text-slate-400">
              {data.topics.map((t) => (
                <li key={t.slug}>
                  {t.slug} <span className="text-slate-400">· {fmtDate(t.completed_at)}</span>
                </li>
              ))}
            </ul>
            {data.topics.length === 0 && <p className="text-xs text-slate-400">Chưa có chủ đề nào.</p>}
          </div>

          <div>
            <h4 className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">Bài tập ({data.exercises.length})</h4>
            <ul className="space-y-0.5 text-xs text-slate-600 dark:text-slate-400">
              {data.exercises.map((e) => (
                <li key={e.exercise_id}>
                  {exTitles.get(e.exercise_id) ?? e.exercise_id} <span className="text-slate-400">· {fmtDate(e.solved_at)}</span>
                </li>
              ))}
            </ul>
            {data.exercises.length === 0 && <p className="text-xs text-slate-400">Chưa giải bài tập nào.</p>}
          </div>
        </div>
      )}
    </section>
  );
}

export default function UsersAdmin() {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [users, setUsers] = useState<User[]>([]);
  const [access, setAccess] = useState<Set<string>>(new Set()); // "userId|course"
  const [progress, setProgress] = useState<Map<string, Progress>>(new Map());
  const [selected, setSelected] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  async function load() {
    const [u, a, p] = await Promise.all([
      supabase.from("profiles").select("id, display_name, email, is_premium, created_at").order("created_at", { ascending: false }).limit(300),
      supabase.from("course_access").select("user_id, course"),
      supabase.rpc("admin_progress_summary"),
    ]);
    if (u.error) return setMsg({ ok: false, text: `Không tải được người dùng: ${u.error.message}` });
    if (a.error) return setMsg({ ok: false, text: `Không tải được quyền khóa: ${a.error.message}` });
    setUsers((u.data ?? []) as User[]);
    setAccess(new Set((a.data ?? []).map((r: { user_id: string; course: string }) => `${r.user_id}|${r.course}`)));
    // Tiến độ cần migration_023; nếu chưa chạy thì vẫn hiện danh sách người dùng.
    if (p.error) setMsg({ ok: false, text: `Chưa tải được tiến độ (cần chạy migration_023): ${p.error.message}` });
    else setProgress(new Map(((p.data ?? []) as Progress[]).map((r) => [r.learner_id, r])));
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [supabase]);

  async function togglePremium(u: User) {
    setBusy(u.id);
    setMsg(null);
    const { data, error } = await supabase.from("profiles").update({ is_premium: !u.is_premium }).eq("id", u.id).select("id");
    setBusy(null);
    if (error || !data?.length) return setMsg({ ok: false, text: error ? error.message : "Không đổi được: không có quyền." });
    setUsers(users.map((x) => (x.id === u.id ? { ...x, is_premium: !u.is_premium } : x)));
    setMsg({ ok: true, text: `Đã ${!u.is_premium ? "bật" : "tắt"} Premium cho ${u.email ?? u.display_name ?? "người dùng"}.` });
  }

  async function toggleCourse(u: User, course: string) {
    const k = `${u.id}|${course}`;
    const has = access.has(k);
    setBusy(k);
    setMsg(null);
    const res = has
      ? await supabase.from("course_access").delete().eq("user_id", u.id).eq("course", course).select("user_id")
      : await supabase.from("course_access").insert({ user_id: u.id, course }).select("user_id");
    setBusy(null);
    if (res.error || !res.data?.length) return setMsg({ ok: false, text: res.error ? res.error.message : "Không đổi được: không có quyền." });
    const next = new Set(access);
    if (has) next.delete(k);
    else next.add(k);
    setAccess(next);
    setMsg({ ok: true, text: `Đã ${has ? "thu hồi" : "cấp"} quyền ${course} cho ${u.email ?? u.display_name ?? "người dùng"}.` });
  }

  const term = q.trim().toLowerCase();
  const shown = users.filter((u) => !term || (u.email ?? "").toLowerCase().includes(term) || (u.display_name ?? "").toLowerCase().includes(term));

  return (
    <section className="space-y-4">
      <Dashboard users={users} progress={progress} />
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Tìm theo email hoặc tên…"
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950"
      />
      {msg && <p className={`text-sm ${msg.ok ? "text-emerald-600" : "text-rose-600"}`}>{msg.text}</p>}
      <p className="text-xs text-slate-500">Premium mở mọi khóa trả phí. Có thể cấp riêng từng khóa nếu không bật Premium. Hiển thị {shown.length} / {users.length} người dùng.</p>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-slate-200 text-xs uppercase text-slate-500 dark:border-slate-800">
            <tr>
              <th className="px-3 py-2">Người dùng</th>
              <th className="px-3 py-2 text-center">Premium</th>
              {PAID.map((c) => (
                <th key={c.key} className="px-3 py-2 text-center">
                  {c.label}
                </th>
              ))}
              <th className="px-3 py-2">Tiến độ học</th>
              <th className="px-3 py-2">Hoạt động gần nhất</th>
            </tr>
          </thead>
          <tbody>
            {shown.map((u) => {
              const pr = progress.get(u.id);
              const lessonText = pr
                ? Object.entries(pr.lesson_counts)
                    .filter(([, n]) => n > 0)
                    .map(([k, n]) => `${COURSE_SHORT[k] ?? k} ${n}`)
                    .join(" · ")
                : "";
              return (
              <tr key={u.id} className="border-b border-slate-100 last:border-0 dark:border-slate-800">
                <td className="px-3 py-2">
                  <div className="font-semibold text-slate-900 dark:text-white">{u.display_name ?? "(chưa có tên)"}</div>
                  <div className="text-xs text-slate-500">{u.email}</div>
                  <button
                    type="button"
                    onClick={() => setSelected(selected === u.id ? null : u.id)}
                    className="mt-1 text-xs font-semibold text-sky-600 hover:underline dark:text-sky-400"
                  >
                    {selected === u.id ? "Ẩn chi tiết" : "Xem chi tiết học"}
                  </button>
                </td>
                <td className="px-3 py-2 text-center">
                  <input type="checkbox" checked={u.is_premium} disabled={busy === u.id} onChange={() => togglePremium(u)} className="h-4 w-4 accent-sky-600" aria-label="Premium" />
                </td>
                {PAID.map((c) => {
                  const k = `${u.id}|${c.key}`;
                  const has = access.has(k);
                  return (
                    <td key={c.key} className="px-3 py-2 text-center">
                      <input
                        type="checkbox"
                        checked={has || u.is_premium}
                        disabled={u.is_premium || busy === k}
                        onChange={() => toggleCourse(u, c.key)}
                        className="h-4 w-4 accent-sky-600 disabled:opacity-50"
                        aria-label={c.label}
                        title={u.is_premium ? "Đã có qua Premium" : undefined}
                      />
                    </td>
                  );
                })}
                <td className="px-3 py-2 text-xs text-slate-600 dark:text-slate-400">
                  {pr && (lessonText || pr.topic_count || pr.exercise_count) ? (
                    <>
                      {lessonText && <div>Bài học: {lessonText}</div>}
                      {pr.topic_count > 0 && <div>Chủ đề: {pr.topic_count}</div>}
                      {pr.exercise_count > 0 && <div>Bài tập: {pr.exercise_count}</div>}
                    </>
                  ) : (
                    <span className="text-slate-400">Chưa học</span>
                  )}
                </td>
                <td className="px-3 py-2 text-xs text-slate-600 dark:text-slate-400">{fmtDate(pr?.last_active ?? null)}</td>
              </tr>
              );
            })}
            {shown.length === 0 && (
              <tr>
                <td colSpan={4 + PAID.length} className="px-3 py-6 text-center text-slate-500">
                  Không có người dùng.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {selected && users.find((u) => u.id === selected) && (
        <LearnerDetail key={selected} supabase={supabase} user={users.find((u) => u.id === selected)!} onClose={() => setSelected(null)} />
      )}
    </section>
  );
}
