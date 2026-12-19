"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import RichTextEditor from "./RichTextEditor";

/* Sửa nội dung từng bài Power BI (bảng pbi_lessons). Các mục dạng danh sách là ô soạn thảo có định dạng, lưu dưới dạng HTML đã lọc.
   Bộ câu hỏi kiểm tra: mỗi bài nên có 4 câu, đánh dấu đáp án đúng. */

type Practice = { question: string; hint: string; solution: string };
type Quiz = { question: string; options: string[]; answer: number; explanation: string };
type LessonRow = {
  id: string;
  module: number;
  title: string;
  minutes: number;
  objectives: string[];
  concept: string[];
  example: string;
  steps: string[];
  practice: Practice[];
  quiz: Quiz[];
  summary: string[];
};

type Draft = Omit<LessonRow, "id" | "module" | "minutes"> & { minutes: string };

const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950";
const labelCls = "mb-1 block text-sm font-semibold text-slate-900 dark:text-white";
const addBtnCls = "rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300";
const removeCls = "text-xs font-semibold text-rose-600 hover:underline";
/* Bấm Xóa không làm ô đang gõ mất tiêu điểm: tránh lưu nội dung cũ đè lên danh sách vừa xóa. */
const keepFocus = (e: { preventDefault: () => void }) => e.preventDefault();

/* Mục có chữ hoặc ảnh thì giữ lại; mục trống thì bỏ khi lưu. */
const isBlank = (html: string) => !/<img/i.test(html) && !html.replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").trim();

function toDraft(r: LessonRow): Draft {
  return {
    title: r.title,
    minutes: String(r.minutes),
    objectives: [...r.objectives],
    concept: [...r.concept],
    example: r.example,
    steps: [...r.steps],
    practice: r.practice.map((p) => ({ ...p })),
    quiz: r.quiz.map((q) => ({ ...q, options: [...q.options] })),
    summary: [...r.summary],
  };
}

/* Danh sách các ô soạn thảo: thêm, xóa từng mục. */
export function RichList({ label, items, onChange, itemLabel }: { label: string; items: string[]; onChange: (items: string[]) => void; itemLabel: string }) {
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
            <button type="button" onClick={() => onChange(items.filter((_, idx) => idx !== i))} className={removeCls} onMouseDown={keepFocus}>
              Xóa
            </button>
          </div>
          <RichTextEditor label="" value={html} minRows={2} onChange={(v) => onChange(items.map((x, idx) => (idx === i ? v : x)))} />
        </div>
      ))}
    </div>
  );
}

export default function PowerBiLessonEditor({ lessonId }: { lessonId: string }) {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [row, setRow] = useState<LessonRow | null>(null);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    let alive = true;
    supabase
      .from("pbi_lessons")
      .select("id, module, position, title, minutes, objectives, concept, example, steps, practice, quiz, summary")
      .eq("id", lessonId)
      .maybeSingle()
      .then(({ data, error }) => {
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
  }, [supabase, lessonId]);

  function setField<K extends keyof Draft>(key: K, value: Draft[K]) {
    if (draft) setDraft({ ...draft, [key]: value });
  }

  function setPractice(i: number, patch: Partial<Practice>) {
    if (!draft) return;
    setDraft({ ...draft, practice: draft.practice.map((p, idx) => (idx === i ? { ...p, ...patch } : p)) });
  }

  function setQuiz(i: number, patch: Partial<Quiz>) {
    if (!draft) return;
    setDraft({ ...draft, quiz: draft.quiz.map((q, idx) => (idx === i ? { ...q, ...patch } : q)) });
  }

  function setOption(qi: number, oi: number, text: string) {
    if (!draft) return;
    const q = draft.quiz[qi];
    setQuiz(qi, { options: q.options.map((o, idx) => (idx === oi ? text : o)) });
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
    const badQuiz = draft.quiz.findIndex((q) => !q.question.trim() || q.options.some((o) => !o.trim()) || q.answer < 0 || q.answer >= q.options.length);
    if (badQuiz >= 0) {
      setMessage({ ok: false, text: `Câu kiểm tra ${badQuiz + 1} thiếu nội dung hoặc chưa chọn đáp án đúng.` });
      return;
    }
    const keep = (items: string[]) => items.map((s) => s.trim()).filter((s) => !isBlank(s));
    const payload = {
      title: draft.title.trim(),
      minutes,
      objectives: keep(draft.objectives),
      concept: keep(draft.concept),
      example: draft.example.trim(),
      steps: keep(draft.steps),
      practice: draft.practice
        .filter((p) => p.question.trim())
        .map((p) => ({ question: p.question.trim(), hint: p.hint.trim(), solution: p.solution.trim() })),
      quiz: draft.quiz.map((q) => ({ question: q.question.trim(), options: q.options.map((o) => o.trim()), answer: q.answer, explanation: q.explanation.trim() })),
      summary: keep(draft.summary),
      updated_at: new Date().toISOString(),
    };
    setBusy(true);
    setMessage(null);
    const { data, error } = await supabase.from("pbi_lessons").update(payload).eq("id", lessonId).select("id");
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

          <RichList label="2. Khái niệm" itemLabel="Đoạn" items={draft.concept} onChange={(v) => setField("concept", v)} />

          <RichTextEditor label="3. Ví dụ thực tế" value={draft.example} minRows={4} onChange={(v) => setField("example", v)} />

          <RichList label="4. Hướng dẫn từng bước" itemLabel="Bước" items={draft.steps} onChange={(v) => setField("steps", v)} />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={labelCls}>5. Bài tập thực hành</span>
              <button type="button" onClick={() => setField("practice", [...draft.practice, { question: "", hint: "", solution: "" }])} className={addBtnCls}>
                + Thêm bài tập
              </button>
            </div>
            {draft.practice.map((p, i) => (
              <div key={i} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Bài tập {i + 1}</span>
                  <button type="button" onClick={() => setField("practice", draft.practice.filter((_, idx) => idx !== i))} className={removeCls} onMouseDown={keepFocus}>
                    Xóa
                  </button>
                </div>
                <input placeholder="Câu hỏi" value={p.question} onChange={(e) => setPractice(i, { question: e.target.value })} className={inputCls} />
                <RichTextEditor label="Gợi ý" value={p.hint} minRows={2} onChange={(v) => setPractice(i, { hint: v })} />
                <RichTextEditor label="Đáp án" value={p.solution} minRows={2} onChange={(v) => setPractice(i, { solution: v })} />
              </div>
            ))}
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={labelCls}>6. Kiểm tra kiến thức</span>
              <button
                type="button"
                onClick={() =>
                  setField("quiz", [...draft.quiz, { question: "", options: ["", "", "", ""], answer: 0, explanation: "" }])
                }
                className={addBtnCls}
              >
                + Thêm câu hỏi
              </button>
            </div>
            <p className="text-xs text-slate-500">Chọn đáp án đúng bằng nút tròn bên cạnh mỗi phương án. Học viên cần đúng ít nhất 70% số câu.</p>
            {draft.quiz.map((q, qi) => (
              <div key={qi} className="space-y-2 rounded-lg border border-slate-200 p-3 dark:border-slate-700">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-500">Câu {qi + 1}</span>
                  <button type="button" onClick={() => setField("quiz", draft.quiz.filter((_, idx) => idx !== qi))} className={removeCls} onMouseDown={keepFocus}>
                    Xóa
                  </button>
                </div>
                <input placeholder="Nội dung câu hỏi" value={q.question} onChange={(e) => setQuiz(qi, { question: e.target.value })} className={inputCls} />
                {q.options.map((o, oi) => (
                  <label key={oi} className="flex items-center gap-2 text-sm">
                    <input type="radio" name={`ans-${qi}`} checked={q.answer === oi} onChange={() => setQuiz(qi, { answer: oi })} />
                    <input
                      placeholder={`Phương án ${oi + 1}`}
                      value={o}
                      onChange={(e) => setOption(qi, oi, e.target.value)}
                      className={inputCls}
                    />
                  </label>
                ))}
                <input placeholder="Giải thích đáp án" value={q.explanation} onChange={(e) => setQuiz(qi, { explanation: e.target.value })} className={inputCls} />
              </div>
            ))}
          </div>

          <RichList label="7. Tổng kết" itemLabel="Ý" items={draft.summary} onChange={(v) => setField("summary", v)} />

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
