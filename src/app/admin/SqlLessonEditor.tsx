"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import RichTextEditor from "./RichTextEditor";
import { RichList } from "./PowerBiLessonEditor";

/* Sửa nội dung từng bài SQL (SQL Basic, Intermediate, Advanced). Bảng và mã khóa do component cha truyền vào. Các mục giải thích là ô soạn thảo có định dạng, lưu dưới dạng HTML đã lọc.
   Cú pháp, ví dụ và đáp án là văn bản SQL thuần. Bộ câu hỏi kiểm tra (quiz) giữ nguyên, chưa sửa ở đây. */

type Practice = { question: string; hint: string; solution: string };
type Example = { sql: string; explain: string[] };
type LessonRow = {
  id: string;
  module: number;
  title: string;
  minutes: number;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  syntax: string;
  example: Example;
  factory: string;
  practice: Practice[];
  mistakes: string[];
  summary: string[];
  next_text: string;
};

type Draft = Omit<LessonRow, "id" | "module" | "minutes"> & { minutes: string };

const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950";
const codeCls = `${inputCls} font-mono text-[13px]`;
const labelCls = "mb-1 block text-sm font-semibold text-slate-900 dark:text-white";
const addBtnCls = "rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300";
const removeCls = "text-xs font-semibold text-rose-600 hover:underline";

/* Mục có chữ hoặc ảnh thì giữ lại; mục trống thì bỏ khi lưu. */
const isBlank = (html: string) => !/<img/i.test(html) && !html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

function toDraft(r: LessonRow): Draft {
  return {
    title: r.title,
    minutes: String(r.minutes),
    objectives: [...r.objectives],
    prerequisites: r.prerequisites,
    explanation: [...r.explanation],
    syntax: r.syntax,
    example: { sql: r.example?.sql ?? "", explain: [...(r.example?.explain ?? [])] },
    factory: r.factory,
    practice: r.practice.map((p) => ({ ...p })),
    mistakes: [...r.mistakes],
    summary: [...r.summary],
    next_text: r.next_text,
  };
}

export default function SqlLessonEditor({ table, courseKey, lessonId }: { table: string; courseKey?: string; lessonId: string }) {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [row, setRow] = useState<LessonRow | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    let alive = true;
    const base = supabase
      .from(table)
      .select("id, module, title, minutes, objectives, prerequisites, explanation, syntax, example, factory, practice, mistakes, summary, next_text")
      .eq("id", lessonId);
    const query = courseKey ? base.eq("course_key", courseKey) : base;
    query.maybeSingle().then(({ data, error }) => {
        if (!alive) return;
        setMessage(null);
        if (error) {
          setRow(null);
          setDraft(null);
          setMessage({ ok: false, text: `Không tải được bài: ${error.message}` });
          return;
        }
        if (!data) {
          setRow(null);
          setDraft(null);
          return;
        }
        const r = data as LessonRow;
        setRow(r);
        setDraft(toDraft(r));
      });
    return () => {
      alive = false;
    };
  }, [supabase, table, courseKey, lessonId]);

  function setField<K extends keyof Draft>(key: K, value: Draft[K]) {
    if (draft) setDraft({ ...draft, [key]: value });
  }

  function setPractice(i: number, patch: Partial<Practice>) {
    if (!draft) return;
    setDraft({ ...draft, practice: draft.practice.map((p, idx) => (idx === i ? { ...p, ...patch } : p)) });
  }

  async function save() {
    if (!draft || !row) return;
    const minutes = Number(draft.minutes);
    if (!draft.title.trim()) {
      setMessage({ ok: false, text: "Tiêu đề không được để trống." });
      return;
    }
    if (!Number.isInteger(minutes) || minutes <= 0) {
      setMessage({ ok: false, text: "Số phút phải là số nguyên dương." });
      return;
    }
    const keep = (items: string[]) => items.map((s) => s.trim()).filter((s) => !isBlank(s));
    const payload = {
      title: draft.title.trim(),
      minutes,
      objectives: keep(draft.objectives),
      prerequisites: draft.prerequisites.trim(),
      explanation: keep(draft.explanation),
      syntax: draft.syntax.trim(),
      example: { sql: draft.example.sql.trim(), explain: keep(draft.example.explain) },
      factory: draft.factory.trim(),
      practice: draft.practice
        .filter((p) => p.question.trim())
        .map((p) => ({ question: p.question.trim(), hint: p.hint.trim(), solution: p.solution.trim() })),
      mistakes: keep(draft.mistakes),
      summary: keep(draft.summary),
      next_text: draft.next_text.trim(),
      updated_at: new Date().toISOString(),
    };
    setBusy(true);
    setMessage(null);
    const base = supabase.from(table).update(payload).eq("id", lessonId);
    const { data, error } = await (courseKey ? base.eq("course_key", courseKey) : base).select("id");
    setBusy(false);
    if (error || !data?.length) {
      setMessage({ ok: false, text: error ? error.message : "Không lưu được: không có quyền sửa." });
      return;
    }
    const saved = { ...row, ...payload } as LessonRow;
    setRow(saved);
    setDraft(toDraft(saved));
    setMessage({ ok: true, text: "Đã lưu bài. Trang bài học cập nhật trong vòng 1 phút." });
  }

  return (
    <section className="space-y-5">
      {row && (
        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          Bài {row.id}: {row.title}
        </h3>
      )}

      {message && <p className={`text-sm ${message.ok ? "text-emerald-600" : "text-rose-600"}`}>{message.text}</p>}

      {draft && row && (
        <div className="space-y-6 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <div className="grid gap-4 sm:grid-cols-[1fr_120px]">
            <div>
              <label className={labelCls}>Tiêu đề</label>
              <input value={draft.title} onChange={(e) => setField("title", e.target.value)} className={inputCls} />
            </div>
            <div>
              <label className={labelCls}>Số phút</label>
              <input type="number" min={1} value={draft.minutes} onChange={(e) => setField("minutes", e.target.value)} className={inputCls} />
            </div>
          </div>

          <RichList label="1. Mục tiêu học tập" itemLabel="Mục tiêu" items={draft.objectives} onChange={(v) => setField("objectives", v)} />

          <RichTextEditor label="2. Kiến thức cần có" value={draft.prerequisites} minRows={2} onChange={(v) => setField("prerequisites", v)} />

          <RichList label="3. Giải thích" itemLabel="Đoạn" items={draft.explanation} onChange={(v) => setField("explanation", v)} />

          <div>
            <label className={labelCls}>4. Cú pháp (SQL)</label>
            <textarea rows={3} value={draft.syntax} onChange={(e) => setField("syntax", e.target.value)} className={codeCls} />
          </div>

          <div className="space-y-3 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
            <span className={labelCls}>5. Ví dụ</span>
            <textarea rows={4} placeholder="Câu SQL ví dụ" value={draft.example.sql} onChange={(e) => setField("example", { ...draft.example, sql: e.target.value })} className={codeCls} />
            <RichList
              label="Giải thích ví dụ"
              itemLabel="Ý"
              items={draft.example.explain}
              onChange={(v) => setField("example", { ...draft.example, explain: v })}
            />
          </div>

          <RichTextEditor label="6. Tình huống nhà máy" value={draft.factory} minRows={3} onChange={(v) => setField("factory", v)} />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={labelCls}>7. Bài tập thực hành</span>
              <button type="button" onClick={() => setField("practice", [...draft.practice, { question: "", hint: "", solution: "" }])} className={addBtnCls}>
                + Thêm bài tập
              </button>
            </div>
            {draft.practice.map((p, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Bài tập {i + 1}</span>
                  <button
                    type="button"
                    onClick={() => setField("practice", draft.practice.filter((_, idx) => idx !== i))}
                    className={removeCls}
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    Xóa
                  </button>
                </div>
                <input placeholder="Câu hỏi" value={p.question} onChange={(e) => setPractice(i, { question: e.target.value })} className={inputCls} />
                <RichTextEditor label="Gợi ý" value={p.hint} minRows={2} onChange={(v) => setPractice(i, { hint: v })} />
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-600 dark:text-slate-400">Đáp án (SQL)</label>
                  <textarea rows={3} value={p.solution} onChange={(e) => setPractice(i, { solution: e.target.value })} className={codeCls} />
                </div>
              </div>
            ))}
          </div>

          <RichList label="8. Lỗi thường gặp" itemLabel="Lỗi" items={draft.mistakes} onChange={(v) => setField("mistakes", v)} />

          <RichList label="9. Tóm tắt" itemLabel="Ý" items={draft.summary} onChange={(v) => setField("summary", v)} />

          <div>
            <label className={labelCls}>10. Bài tiếp theo (mô tả ngắn)</label>
            <input value={draft.next_text} onChange={(e) => setField("next_text", e.target.value)} className={inputCls} />
          </div>

          <div className="flex justify-end">
            <button type="button" disabled={busy} onClick={save} className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50">
              {busy ? "Đang lưu…" : "Lưu bài"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
