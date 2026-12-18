"use client";

import { useState } from "react";
import type { QuizQuestion } from "@/lib/power-bi-course/types";
import { minCorrect, quizPassed } from "@/lib/power-bi-course/access";
import { useLang } from "@/lib/i18n";

/* Bộ câu hỏi trắc nghiệm có chấm điểm. Đạt từ 70% số câu đúng. Câu hỏi đã được chọn theo ngôn ngữ ở component cha. */
export default function PbiQuiz({
  questions,
  onGraded,
  initialPassed = false,
}: {
  questions: QuizQuestion[];
  onGraded: (correct: number, total: number) => Promise<void> | void;
  initialPassed?: boolean;
}) {
  const { lang } = useLang();
  const en = lang === "en";
  const [answers, setAnswers] = useState<(number | null)[]>(() => questions.map(() => null));
  const [result, setResult] = useState<{ correct: number; passed: boolean } | null>(null);
  const [missing, setMissing] = useState(false);
  const [busy, setBusy] = useState(false);
  const total = questions.length;

  async function submit() {
    if (answers.some((a) => a === null)) {
      setMissing(true);
      return;
    }
    setMissing(false);
    const correct = questions.reduce((n, q, i) => n + (answers[i] === q.answer ? 1 : 0), 0);
    const passed = quizPassed(correct, total);
    setBusy(true);
    await onGraded(correct, total);
    setBusy(false);
    setResult({ correct, passed });
  }

  function retry() {
    setAnswers(questions.map(() => null));
    setResult(null);
  }

  return (
    <div className="space-y-5">
      {initialPassed && !result && (
        <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-700 dark:bg-emerald-950 dark:text-emerald-300">
          {en
            ? "You have passed this check. You can retake it to review."
            : "Bạn đã đạt bài kiểm tra này. Có thể làm lại để ôn tập."}
        </p>
      )}

      {questions.map((q, qi) => (
        <fieldset key={qi} className="space-y-2 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <legend className="px-1 font-semibold text-slate-900 dark:text-white">
            {en ? `Question ${qi + 1}. ` : `Câu ${qi + 1}. `}
            {q.question}
          </legend>
          {q.options.map((opt, oi) => {
            const checked = answers[qi] === oi;
            const isRight = result && oi === q.answer;
            const isWrong = result && checked && oi !== q.answer;
            return (
              <label
                key={oi}
                className={`flex cursor-pointer items-start gap-3 rounded-lg border p-2.5 text-sm ${
                  isRight
                    ? "border-emerald-500 bg-emerald-50 dark:bg-emerald-950"
                    : isWrong
                      ? "border-rose-500 bg-rose-50 dark:bg-rose-950"
                      : checked
                        ? "border-sky-500 bg-sky-50 dark:bg-slate-800"
                        : "border-slate-200 dark:border-slate-700"
                } ${result ? "cursor-default" : ""}`}
              >
                <input
                  type="radio"
                  name={`q-${qi}`}
                  checked={checked}
                  disabled={!!result}
                  onChange={() => setAnswers(answers.map((a, idx) => (idx === qi ? oi : a)))}
                  className="mt-1"
                />
                <span className="text-slate-800 dark:text-slate-200">{opt}</span>
              </label>
            );
          })}
          {result && (
            <p className="text-sm text-slate-600 dark:text-slate-400">
              <span className="font-semibold">{en ? "Explanation:" : "Giải thích:"}</span> {q.explanation}
            </p>
          )}
        </fieldset>
      ))}

      {missing && (
        <p className="text-sm text-rose-600">
          {en ? "Please answer every question before submitting." : "Hãy trả lời tất cả các câu trước khi nộp bài."}
        </p>
      )}

      {result ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className={`font-semibold ${result.passed ? "text-emerald-600" : "text-rose-600"}`}>
            {en
              ? `Correct: ${result.correct}/${total}. ${
                  result.passed ? "Passed." : `You need at least ${minCorrect(total)} correct answers to pass.`
                }`
              : `Đúng ${result.correct}/${total} câu. ${result.passed ? "Đạt." : `Cần ít nhất ${minCorrect(total)} câu đúng để đạt.`}`}
          </p>
          {!result.passed && (
            <button type="button" onClick={retry} className="rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200">
              {en ? "Try again" : "Làm lại"}
            </button>
          )}
        </div>
      ) : (
        <button
          type="button"
          onClick={submit}
          disabled={busy}
          className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {busy ? (en ? "Submitting…" : "Đang nộp…") : en ? "Submit" : "Nộp bài"}
        </button>
      )}
    </div>
  );
}
