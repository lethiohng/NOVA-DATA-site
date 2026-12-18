"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import RichTextEditor from "./RichTextEditor";

/* Sửa nội dung từng bài Power BI, lưu vào bảng powerbi_lessons.
   Mỗi mục (đoạn, mục tiêu, lỗi, ý tóm tắt, gợi ý, đáp án) là một ô soạn thảo có định dạng, lưu dưới dạng HTML đã lọc. */

type Practice = { question: string; hint: string; solution: string };
type LessonRow = {
  id: string;
  module: number;
  position: number;
  title: string;
  minutes: number;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  factory: string;
  practice: Practice[];
  mistakes: string[];
  summary: string[];
};

type Draft = {
  title: string;
  minutes: string;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  factory: string;
  practice: Practice[];
  mistakes: string[];
  summary: string[];
};

function toDraft(r: LessonRow): Draft {
  return {
    title: r.title,
    minutes: String(r.minutes),
    objectives: [...r.objectives],
    prerequisites: r.prerequisites,
    explanation: [...r.explanation],
    factory: r.factory,
    practice: r.practice.map((p) => ({ ...p })),
    mistakes: [...r.mistakes],
    summary: [...r.summary],
  };
}

/* Mục có chữ hoặc ảnh thì giữ lại; mục trống thì bỏ khi lưu. */
const isBlank = (html: string) => !/<img/i.test(html) && !html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950";
const labelCls = "mb-1 block text-sm font-semibold text-slate-900 dark:text-white";
const addBtnCls = "rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300";

/* Danh sách các ô soạn thảo: thêm, xóa từng mục. */
function RichList({ label, items, onChange, itemLabel }: { label: string; items: string[]; onChange: (items: string[]) => void; itemLabel: string }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <span className={labelCls}>{label}</span>
        <button type="button" onClick={() => onChange([...items, ""])} className={addBtnCls}>
          + Thêm mục
        </button>
      </div>
      {items.length === 0 && <p className="text-xs text-slate-500">Chưa có mục nào.</p>}
      {items.map((html, i) => (
        <div key={i} className="space-y-1 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-slate-500">
              {itemLabel} {i + 1}
            </span>
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className="text-xs font-semibold text-rose-600 hover:underline">
              Xóa
            </button>
          </div>
          <RichTextEditor
            label=""
            value={html}
            minRows={2}
            onChange={(v) => onChange(items.map((x, idx) => (idx === i ? v : x)))}
          />
        </div>
      ))}
    </div>
  );
}

export default function PowerBiLessonEditor({ lessonId }: { lessonId: string }) {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [rows, setRows] = useState<LessonRow[]>([]);
  const selectedId = lessonId;
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    let alive = true;
    supabase
      .from("powerbi_lessons")
      .select("id, module, position, title, minutes, objectives, prerequisites, explanation, factory, practice, mistakes, summary")
      .eq("id", lessonId)
      .maybeSingle()
      .then(({ data, error }) => {
        if (!alive) return;
        setMessage(null);
        if (error) {
          setRows([]);
          setDraft(null);
          setMessage({ ok: false, text: `Không tải được bài: ${error.message}` });
          return;
        }
        if (!data) {
          setRows([]);
          setDraft(null);
          return;
        }
        const row = data as LessonRow;
        setRows([row]);
        setDraft(toDraft(row));
      });
    return () => {
      alive = false;
    };
  }, [supabase, lessonId]);

  function setField<K extends keyof Draft>(key: K, value: Draft[K]) {
    if (draft) setDraft({ ...draft, [key]: value });
  }

  function setPractice(i: number, patch: Partial<Practice>) {
    if (!draft) return;
    setDraft({ ...draft, practice: draft.practice.map((p, idx) => (idx === i ? { ...p, ...patch } : p)) });
  }

  async function save() {
    if (!draft) return;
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
      factory: draft.factory.trim(),
      practice: draft.practice
        .filter((p) => p.question.trim())
        .map((p) => ({ question: p.question.trim(), hint: p.hint.trim(), solution: p.solution.trim() })),
      mistakes: keep(draft.mistakes),
      summary: keep(draft.summary),
      updated_at: new Date().toISOString(),
    };
    setBusy(true);
    setMessage(null);
    const { data, error } = await supabase.from("powerbi_lessons").update(payload).eq("id", selectedId).select("id");
    setBusy(false);
    if (error || !data?.length) {
      setMessage({ ok: false, text: error ? error.message : "Không lưu được: không có quyền sửa." });
      return;
    }
    setRows(rows.map((r) => (r.id === selectedId ? { ...r, ...payload } : r)));
    setDraft(toDraft({ ...rows[0], ...payload, id: selectedId } as LessonRow));
    setMessage({ ok: true, text: "Đã lưu bài. Trang bài học cập nhật trong vòng 1 phút." });
  }

  const current = rows.find((r) => r.id === selectedId);

  return (
    <section className="space-y-5">
      {current && <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bài {current.position}: {current.title}</h3>}

      {message && <p className={`text-sm ${message.ok ? "text-emerald-600" : "text-rose-600"}`}>{message.text}</p>}

      {draft && current && (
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

          <RichList label="Mục tiêu" itemLabel="Mục tiêu" items={draft.objectives} onChange={(v) => setField("objectives", v)} />

          <RichTextEditor label="Kiến thức cần có" value={draft.prerequisites} minRows={2} onChange={(v) => setField("prerequisites", v)} />

          <RichList label="Giải thích" itemLabel="Đoạn" items={draft.explanation} onChange={(v) => setField("explanation", v)} />

          <RichTextEditor label="Tình huống nhà máy" value={draft.factory} minRows={3} onChange={(v) => setField("factory", v)} />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={labelCls}>Bài tập</span>
              <button
                type="button"
                onClick={() => setField("practice", [...draft.practice, { question: "", hint: "", solution: "" }])}
                className={addBtnCls}
              >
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
                    className="text-xs font-semibold text-rose-600 hover:underline"
                  >
                    Xóa
                  </button>
                </div>
                <input placeholder="Câu hỏi" value={p.question} onChange={(e) => setPractice(i, { question: e.target.value })} className={inputCls} />
                <RichTextEditor label="Gợi ý" value={p.hint} minRows={2} onChange={(v) => setPractice(i, { hint: v })} />
                <RichTextEditor label="Đáp án" value={p.solution} minRows={2} onChange={(v) => setPractice(i, { solution: v })} />
              </div>
            ))}
          </div>

          <RichList label="Lỗi thường gặp" itemLabel="Lỗi" items={draft.mistakes} onChange={(v) => setField("mistakes", v)} />

          <RichList label="Tóm tắt" itemLabel="Ý" items={draft.summary} onChange={(v) => setField("summary", v)} />

          <div className="flex justify-end">
            <button
              type="button"
              disabled={busy}
              onClick={save}
              className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
            >
              {busy ? "Đang lưu…" : "Lưu bài"}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
