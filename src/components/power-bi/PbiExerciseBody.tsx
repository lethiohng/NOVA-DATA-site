"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { PbiExercise } from "@/lib/power-bi-course/types";
import { exerciseUnlocked, levelUnlocked, quizPassed } from "@/lib/power-bi-course/access";
import { renderRichHtml } from "@/lib/rich";
import { useLang } from "@/lib/i18n";
import { Section } from "@/components/ui";
import PbiQuiz from "./PbiQuiz";
import { usePbiProgress } from "./usePbiProgress";
import type { OutlineItem } from "./PbiLessonBody";

const html = (s: string) => ({ __html: renderRichHtml(s) });
const RICH = "leading-relaxed [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6";
const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950";

/* Bài tập xuyên suốt: 4 cấp độ, mở tuần tự. Cấp 1 chấm tự động; cấp 2-4 lưu bài làm và đánh dấu hoàn thành. */
export default function PbiExerciseBody({ exercise, outline }: { exercise: PbiExercise; outline: OutlineItem[] }) {
  const { lang } = useLang();
  const en = lang === "en";
  const E = en && exercise.en ? exercise.en : exercise;
  const { loading, signedIn, passed, levels, supabase, userId, reload } = usePbiProgress();
  const unlocked = exerciseUnlocked(outline, exercise, passed);
  const done = levels.get(exercise.number) ?? new Set<number>();
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [answersLoaded, setAnswersLoaded] = useState(false);

  useEffect(() => {
    if (!userId) return;
    let alive = true;
    supabase
      .from("pbi_exercise_progress")
      .select("level, answer")
      .eq("user_id", userId)
      .eq("exercise_number", exercise.number)
      .then(({ data }) => {
        if (!alive) return;
        const map: Record<number, string> = {};
        for (const r of (data ?? []) as { level: number; answer: string }[]) map[r.level] = r.answer ?? "";
        setAnswers(map);
        setAnswersLoaded(true);
      });
    return () => {
      alive = false;
    };
  }, [supabase, userId, exercise.number]);

  async function saveLevel(level: number, answer: string, isDone: boolean) {
    if (!userId) return;
    await supabase.from("pbi_exercise_progress").upsert(
      {
        user_id: userId,
        exercise_number: exercise.number,
        level,
        answer,
        done: isDone,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,exercise_number,level" },
    );
    await reload();
  }

  if (loading) return <p className="text-sm text-slate-500">{en ? "Checking access…" : "Đang kiểm tra quyền truy cập…"}</p>;

  if (!unlocked) {
    return (
      <div className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950">
        <p className="font-semibold text-amber-900 dark:text-amber-200">{en ? "This exercise is locked." : "Bài tập này đang khóa."}</p>
        <p className="text-sm text-amber-800 dark:text-amber-300">
          {en
            ? `Complete all lessons of module ${exercise.module} (pass each check with 70%) to unlock this exercise.`
            : `Hoàn thành tất cả bài học của module ${exercise.module} (đạt kiểm tra 70%) để mở bài tập này.`}
        </p>
        {!signedIn && (
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <Link href="/login" className="font-semibold underline">
              {en ? "Sign in" : "Đăng nhập"}
            </Link>{" "}
            {en ? "to save your progress." : "để lưu tiến độ."}
          </p>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <p className="text-sm text-slate-600 dark:text-slate-400">
        <span className="font-semibold">{en ? "Dataset:" : "Dữ liệu:"}</span> {E.dataset}
        {signedIn ? "" : en ? " · Sign in to save your results." : " · Đăng nhập để lưu kết quả."}
      </p>

      {E.levels.map((lv, i) => {
        const level = i + 1;
        const open = levelUnlocked(level, done);
        const isDone = done.has(level);
        return (
          <Section key={level} title={en ? `Level ${level}: ${lv.title}` : `Cấp ${level}: ${lv.title}`}>
            {!open ? (
              <p className="text-sm text-slate-500">
                {en ? `Complete level ${level - 1} to unlock this level.` : `Hoàn thành cấp ${level - 1} để mở cấp này.`}
              </p>
            ) : level === 1 && lv.checks ? (
              <div className="space-y-4">
                {lv.body.map((p) => (
                  <div key={p} className={RICH} dangerouslySetInnerHTML={html(p)} />
                ))}
                <PbiQuiz
                  key={`ex${exercise.number}-l1-${lang}`}
                  questions={lv.checks}
                  initialPassed={isDone}
                  onGraded={(correct, total) => saveLevel(1, "", quizPassed(correct, total))}
                />
              </div>
            ) : (
              <LevelForm
                key={`ex${exercise.number}-l${level}-${lang}-${answersLoaded ? "ready" : "loading"}`}
                kind={lv.kind}
                body={lv.body}
                initialAnswer={answers[level] ?? ""}
                isDone={isDone}
                onSave={(answer) => saveLevel(level, answer, true)}
                onUndo={(answer) => saveLevel(level, answer, false)}
              />
            )}
          </Section>
        );
      })}

      {exercise.number < 8 && done.size >= 4 && (
        <p className="text-sm">
          <Link href={`/power-bi/exercise/${exercise.number + 1}`} className="font-medium text-sky-600 hover:underline dark:text-sky-400">
            {en ? `Next exercise: ${exercise.number + 1} →` : `Bài tập tiếp theo: ${exercise.number + 1} →`}
          </Link>
        </p>
      )}
    </div>
  );
}

function LevelForm({
  kind,
  body,
  initialAnswer,
  isDone,
  onSave,
  onUndo,
}: {
  kind: string;
  body: string[];
  initialAnswer: string;
  isDone: boolean;
  onSave: (answer: string) => Promise<void>;
  onUndo: (answer: string) => Promise<void>;
}) {
  const { lang } = useLang();
  const en = lang === "en";
  // Bài làm đã lưu được truyền vào lúc khởi tạo; parent đặt key theo trạng thái tải để form dựng lại khi có dữ liệu.
  const [answer, setAnswer] = useState(initialAnswer);
  const [busy, setBusy] = useState(false);

  async function run(fn: (a: string) => Promise<void>) {
    setBusy(true);
    await fn(answer);
    setBusy(false);
  }

  return (
    <div className="space-y-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{kind}</p>
      {body.map((p) => (
        <div key={p} className={RICH} dangerouslySetInnerHTML={html(p)} />
      ))}
      <label className="block text-sm font-semibold text-slate-900 dark:text-white">
        {en ? "Your answer (optional)" : "Bài làm của bạn (không bắt buộc)"}
        <textarea
          rows={4}
          value={answer}
          onChange={(e) => setAnswer(e.target.value)}
          className={`${inputCls} mt-1`}
        />
      </label>
      {isDone ? (
        <div className="flex flex-wrap items-center gap-3">
          <p className="text-sm font-semibold text-emerald-600">{en ? "Completed." : "Đã hoàn thành."}</p>
          <button
            type="button"
            disabled={busy}
            onClick={() => run((a) => onUndo(a))}
            className="rounded-lg bg-slate-100 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-200"
          >
            {en ? "Unmark" : "Bỏ đánh dấu"}
          </button>
        </div>
      ) : (
        <button
          type="button"
          disabled={busy}
          onClick={() => run((a) => onSave(a))}
          className="rounded-lg bg-sky-600 px-5 py-2 text-sm font-semibold text-white hover:bg-sky-700 disabled:opacity-50"
        >
          {busy ? (en ? "Saving…" : "Đang lưu…") : en ? "Save and mark as complete" : "Lưu và đánh dấu hoàn thành"}
        </button>
      )}
    </div>
  );
}
