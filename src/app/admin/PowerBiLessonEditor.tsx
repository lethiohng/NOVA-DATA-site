"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

/* Sửa nội dung từng bài Power BI, lưu vào bảng powerbi_lessons. Mỗi dòng trong ô nhập là một mục. */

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
  objectives: string;
  prerequisites: string;
  explanation: string;
  factory: string;
  practice: Practice[];
  mistakes: string;
  summary: string;
};

const toLines = (items: string[]) => items.join("\n");
const fromLines = (text: string) => text.split("\n").map((s) => s.trim()).filter(Boolean);

function toDraft(r: LessonRow): Draft {
  return {
    title: r.title,
    minutes: String(r.minutes),
    objectives: toLines(r.objectives),
    prerequisites: r.prerequisites,
    explanation: toLines(r.explanation),
    factory: r.factory,
    practice: r.practice.map((p) => ({ ...p })),
    mistakes: toLines(r.mistakes),
    summary: toLines(r.summary),
  };
}

const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950";
const labelCls = "mb-1 block text-sm font-semibold text-slate-900 dark:text-white";
const hintCls = "mb-1 text-xs text-slate-500";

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
    const payload = {
      title: draft.title.trim(),
      minutes,
      objectives: fromLines(draft.objectives),
      prerequisites: draft.prerequisites.trim(),
      explanation: fromLines(draft.explanation),
      factory: draft.factory.trim(),
      practice: draft.practice.filter((p) => p.question.trim()).map((p) => ({ question: p.question.trim(), hint: p.hint.trim(), solution: p.solution.trim() })),
      mistakes: fromLines(draft.mistakes),
      summary: fromLines(draft.summary),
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
    setMessage({ ok: true, text: "Đã lưu bài. Trang bài học cập nhật trong vòng 1 phút." });
  }

  const current = rows.find((r) => r.id === selectedId);

  return (
    <section className="space-y-5">
      {current && <h3 className="text-lg font-bold text-slate-900 dark:text-white">Bài {current.position}: {current.title}</h3>}

      {message && <p className={`text-sm ${message.ok ? "text-emerald-600" : "text-rose-600"}`}>{message.text}</p>}

      {draft && current && (
        <div className="space-y-5 rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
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

          <div>
            <label className={labelCls}>Mục tiêu</label>
            <p className={hintCls}>Mỗi dòng là một mục tiêu.</p>
            <textarea rows={3} value={draft.objectives} onChange={(e) => setField("objectives", e.target.value)} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Kiến thức cần có</label>
            <textarea rows={2} value={draft.prerequisites} onChange={(e) => setField("prerequisites", e.target.value)} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Giải thích</label>
            <p className={hintCls}>Mỗi dòng là một đoạn.</p>
            <textarea rows={6} value={draft.explanation} onChange={(e) => setField("explanation", e.target.value)} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Tình huống nhà máy</label>
            <textarea rows={3} value={draft.factory} onChange={(e) => setField("factory", e.target.value)} className={inputCls} />
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className={labelCls}>Bài tập</label>
              <button
                type="button"
                onClick={() => setField("practice", [...draft.practice, { question: "", hint: "", solution: "" }])}
                className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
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
                <textarea placeholder="Gợi ý" rows={2} value={p.hint} onChange={(e) => setPractice(i, { hint: e.target.value })} className={inputCls} />
                <textarea placeholder="Đáp án" rows={2} value={p.solution} onChange={(e) => setPractice(i, { solution: e.target.value })} className={inputCls} />
              </div>
            ))}
          </div>

          <div>
            <label className={labelCls}>Lỗi thường gặp</label>
            <p className={hintCls}>Mỗi dòng là một lỗi.</p>
            <textarea rows={3} value={draft.mistakes} onChange={(e) => setField("mistakes", e.target.value)} className={inputCls} />
          </div>

          <div>
            <label className={labelCls}>Tóm tắt</label>
            <p className={hintCls}>Mỗi dòng là một ý.</p>
            <textarea rows={3} value={draft.summary} onChange={(e) => setField("summary", e.target.value)} className={inputCls} />
          </div>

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
