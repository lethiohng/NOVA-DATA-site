"use client";

import Link from "next/link";
import type { PbiExercise, PbiModule } from "@/lib/power-bi-course/types";
import { exerciseUnlocked, lessonUnlocked } from "@/lib/power-bi-course/access";
import { useLang } from "@/lib/i18n";
import { usePbiProgress } from "./usePbiProgress";
import type { OutlineItem } from "./PbiLessonBody";

export type OutlineLesson = OutlineItem & { minutes: number };

/* Danh mục khóa học: module, bài học và bài tập, kèm trạng thái khóa/mở theo tiến độ của người đang đăng nhập. */
export default function PbiOutline({
  modules,
  lessons,
  exercises,
}: {
  modules: PbiModule[];
  lessons: OutlineLesson[];
  exercises: PbiExercise[];
}) {
  const { lang } = useLang();
  const en = lang === "en";
  const { loading, signedIn, passed } = usePbiProgress();
  const totalMinutes = lessons.reduce((s, l) => s + l.minutes, 0);

  return (
    <div className="space-y-10">
      <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {en
            ? `${lessons.length} lessons · ${modules.length} modules · about ${Math.round(totalMinutes / 60)} hours · free`
            : `${lessons.length} bài · ${modules.length} module · khoảng ${Math.round(totalMinutes / 60)} giờ · miễn phí`}
        </p>
        <p className="mt-2 text-sm font-semibold text-slate-900 dark:text-white">
          {loading
            ? en
              ? "Loading your progress…"
              : "Đang tải tiến độ…"
            : en
              ? `Completed ${passed.size}/${lessons.length} lessons`
              : `Đã học ${passed.size}/${lessons.length} bài`}
        </p>
        {!loading && !signedIn && (
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            {en ? "You are viewing the course without signing in. Lesson 1.1 is always open; " : "Bạn đang xem khóa học khi chưa đăng nhập. Bài 1.1 luôn mở; hãy "}
            <Link href="/login" className="font-semibold text-sky-600 hover:underline dark:text-sky-400">
              {en ? "sign in" : "đăng nhập"}
            </Link>{" "}
            {en ? "to save your progress and unlock the next lessons." : "để lưu tiến độ và mở các bài tiếp theo."}
          </p>
        )}
      </div>

      {modules.map((m) => {
        const moduleLessons = lessons.filter((l) => l.module === m.number);
        const exercise = exercises.find((e) => e.module === m.number);
        const mt = en && m.en ? m.en : m;
        return (
          <section key={m.number} className="space-y-3">
            <header>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white">
                Module {m.number}: {mt.title}
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">{mt.description}</p>
              <p className="text-xs text-slate-500">
                {en ? "Outcome: " : "Kết quả: "}
                {mt.output}
              </p>
            </header>

            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {moduleLessons.map((l) => {
                const open = !loading && lessonUnlocked(lessons, l.id, passed);
                const isPassed = passed.has(l.id);
                const title = en && l.titleEn ? l.titleEn : l.title;
                const row = (
                  <div className="flex items-center justify-between gap-4 px-5 py-3">
                    <span className="flex items-center gap-3">
                      <span className="w-8 font-mono text-sm text-slate-400">{l.id}</span>
                      <span className={`font-medium ${open ? "text-slate-900 dark:text-white" : "text-slate-400"}`}>{title}</span>
                    </span>
                    <span className="flex shrink-0 items-center gap-3 text-sm text-slate-500">
                      {isPassed && <span className="font-semibold text-emerald-600">{en ? "✓ Completed" : "✓ Đã học"}</span>}
                      {!open && !loading && <span>🔒</span>}
                      <span>{en ? `${l.minutes} min` : `${l.minutes} phút`}</span>
                    </span>
                  </div>
                );
                return (
                  <li key={l.id}>
                    {open ? (
                      <Link href={`/power-bi/${l.id}`} className="block hover:bg-slate-50 dark:hover:bg-slate-800">
                        {row}
                      </Link>
                    ) : (
                      row
                    )}
                  </li>
                );
              })}
            </ul>

            {exercise && (
              <ExerciseRow exercise={exercise} unlocked={!loading && exerciseUnlocked(lessons, exercise, passed)} />
            )}
          </section>
        );
      })}
    </div>
  );
}

function ExerciseRow({ exercise, unlocked }: { exercise: PbiExercise; unlocked: boolean }) {
  const { lang } = useLang();
  const en = lang === "en";
  const title = en && exercise.en ? exercise.en.title : exercise.title;
  const body = (
    <div className="flex items-center justify-between gap-4 px-5 py-3">
      <span>
        <span className="mr-2 font-semibold text-sky-700 dark:text-sky-300">
          {en ? `Exercise ${exercise.number}` : `Bài tập ${exercise.number}`}
        </span>
        <span className={unlocked ? "text-slate-900 dark:text-white" : "text-slate-400"}>{title}</span>
      </span>
      <span className="shrink-0 text-sm text-slate-500">
        {unlocked ? (en ? "4 levels" : "4 cấp độ") : en ? "🔒 Complete the module to unlock" : "🔒 Hoàn thành module để mở"}
      </span>
    </div>
  );
  return (
    <div className="rounded-2xl border border-dashed border-sky-300 bg-sky-50/50 dark:border-sky-800 dark:bg-slate-900">
      {unlocked ? (
        <Link href={`/power-bi/exercise/${exercise.number}`} className="block hover:bg-sky-50 dark:hover:bg-slate-800">
          {body}
        </Link>
      ) : (
        body
      )}
    </div>
  );
}
