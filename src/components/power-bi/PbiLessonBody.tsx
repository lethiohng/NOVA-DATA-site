"use client";

import Link from "next/link";
import type { PbiLesson } from "@/lib/power-bi-course/types";
import { lessonUnlocked, quizPassed } from "@/lib/power-bi-course/access";
import { renderRichHtml } from "@/lib/rich";
import { useLang } from "@/lib/i18n";
import { Section } from "@/components/ui";
import PbiQuiz from "./PbiQuiz";
import { usePbiProgress } from "./usePbiProgress";

/* titleEn: tên bài tiếng Anh, dùng khi giao diện ở chế độ English. */
export type OutlineItem = { id: string; module: number; title: string; titleEn?: string };

const html = (s: string) => ({ __html: renderRichHtml(s) });
const RICH = "leading-relaxed [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6";

/* Nội dung bài học Power BI: 8 mục theo chuẩn khóa học, kiểm tra và khóa mở bài theo tiến độ. */
export default function PbiLessonBody({ lesson, outline }: { lesson: PbiLesson; outline: OutlineItem[] }) {
  const { lang } = useLang();
  const en = lang === "en";
  const L = en && lesson.en ? lesson.en : lesson;
  const { loading, signedIn, passed, supabase, userId, reload } = usePbiProgress();
  const index = outline.findIndex((o) => o.id === lesson.id);
  const prev = outline[index - 1];
  const next = outline[index + 1];
  const unlocked = lessonUnlocked(outline, lesson.id, passed);
  const isPassed = passed.has(lesson.id);
  const titleOf = (o: OutlineItem) => (en && o.titleEn ? o.titleEn : o.title);

  async function saveQuiz(correct: number, total: number) {
    if (!signedIn || !userId) return;
    const { data: existing } = await supabase
      .from("pbi_lesson_progress")
      .select("best_correct, attempts, passed, passed_at")
      .eq("user_id", userId)
      .eq("lesson_id", lesson.id)
      .maybeSingle();
    const nowPassed = quizPassed(correct, total);
    const wasPassed = Boolean(existing?.passed);
    await supabase.from("pbi_lesson_progress").upsert(
      {
        user_id: userId,
        lesson_id: lesson.id,
        best_correct: Math.max(existing?.best_correct ?? 0, correct),
        total,
        attempts: (existing?.attempts ?? 0) + 1,
        passed: wasPassed || nowPassed,
        passed_at: existing?.passed_at ?? (nowPassed ? new Date().toISOString() : null),
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,lesson_id" },
    );
    await reload();
  }

  if (loading && index > 0) {
    return <p className="text-sm text-slate-500">{en ? "Checking lesson access…" : "Đang kiểm tra quyền truy cập bài học…"}</p>;
  }

  if (!unlocked) {
    return (
      <div className="space-y-4 rounded-2xl border border-amber-200 bg-amber-50 p-6 dark:border-amber-900 dark:bg-amber-950">
        <p className="font-semibold text-amber-900 dark:text-amber-200">{en ? "This lesson is locked." : "Bài này đang khóa."}</p>
        <p className="text-sm text-amber-800 dark:text-amber-300">
          {prev
            ? en
              ? `Pass lesson ${prev.id} (${titleOf(prev)}) with at least 70% correct answers to unlock this lesson.`
              : `Hoàn thành bài ${prev.id} (${prev.title}) với ít nhất 70% câu đúng để mở bài này.`
            : en
              ? "This lesson is not open yet."
              : "Bài này chưa mở."}
        </p>
        {!signedIn && !loading && (
          <p className="text-sm text-amber-800 dark:text-amber-300">
            <Link href="/login" className="font-semibold underline">
              {en ? "Sign in" : "Đăng nhập"}
            </Link>{" "}
            {en ? "to save your progress and unlock the next lessons." : "để lưu tiến độ và mở các bài tiếp theo."}
          </p>
        )}
        {prev && (
          <Link href={`/power-bi/${prev.id}`} className="inline-block rounded-lg bg-amber-600 px-4 py-2 text-sm font-semibold text-white hover:bg-amber-700">
            {en ? "Go to previous lesson" : "Đến bài trước"}
          </Link>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <Section title={en ? "1. Learning objectives" : "1. Mục tiêu học tập"}>
        <ul className="list-disc space-y-1 pl-6">
          {L.objectives.map((o) => (
            <li key={o} className="leading-relaxed">
              {o}
            </li>
          ))}
        </ul>
      </Section>

      <Section title={en ? "2. Key concepts" : "2. Khái niệm"}>
        <div className="space-y-3">
          {L.concept.map((p) => (
            <div key={p} className={RICH} dangerouslySetInnerHTML={html(p)} />
          ))}
        </div>
      </Section>

      <Section title={en ? "3. Real-world example" : "3. Ví dụ thực tế"}>
        <div className={RICH} dangerouslySetInnerHTML={html(L.example)} />
      </Section>

      <Section title={en ? "4. Step-by-step guide" : "4. Hướng dẫn từng bước"}>
        <ol className="list-decimal space-y-2 pl-6">
          {L.steps.map((s) => (
            <li key={s} className={RICH} dangerouslySetInnerHTML={html(s)} />
          ))}
        </ol>
      </Section>

      <Section title={en ? "5. Practice" : "5. Bài tập thực hành"}>
        <div className="space-y-4">
          {L.practice.map((p, i) => (
            <div key={p.question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
              <p className="font-semibold text-slate-900 dark:text-white">
                {en ? `Exercise ${i + 1}: ` : `Bài ${i + 1}: `}
                {p.question}
              </p>
              <details className="mt-3">
                <summary className="cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400">{en ? "Hint" : "Gợi ý"}</summary>
                <div className="mt-2 text-sm text-slate-600 dark:text-slate-400" dangerouslySetInnerHTML={html(p.hint)} />
              </details>
              <details className="mt-2">
                <summary className="cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400">
                  {en ? "Show solution" : "Xem đáp án"}
                </summary>
                <div className="mt-2 text-sm text-slate-700 dark:text-slate-300" dangerouslySetInnerHTML={html(p.solution)} />
              </details>
            </div>
          ))}
        </div>
      </Section>

      <Section title={en ? "6. Knowledge check" : "6. Kiểm tra kiến thức"}>
        <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
          {en
            ? "You need at least 70% correct answers to complete this lesson."
            : "Cần trả lời đúng ít nhất 70% số câu để hoàn thành bài này."}
          {!signedIn && (en ? " Sign in to save your result." : " Đăng nhập để kết quả được lưu lại.")}
        </p>
        <PbiQuiz key={`${lesson.id}-${lang}`} questions={L.quiz} initialPassed={isPassed} onGraded={saveQuiz} />
      </Section>

      <Section title={en ? "7. Summary" : "7. Tổng kết"}>
        <ul className="list-disc space-y-1 pl-6">
          {L.summary.map((s) => (
            <li key={s} className={RICH} dangerouslySetInnerHTML={html(s)} />
          ))}
        </ul>
      </Section>

      <Section title={en ? "8. Next lesson" : "8. Bài tiếp theo"}>
        {next && isPassed ? (
          <Link href={`/power-bi/${next.id}`} className="font-medium text-sky-600 hover:underline dark:text-sky-400">
            {next.id}. {titleOf(next)} →
          </Link>
        ) : next ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {en ? "Pass the check in section 6 to unlock the next lesson." : "Đạt kiểm tra ở mục 6 để mở bài tiếp theo."}
          </p>
        ) : (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {en ? "You have reached the last lesson of the course." : "Bạn đã đến bài cuối của khóa học."}
          </p>
        )}
      </Section>

      <div className="flex items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
        {prev ? (
          <Link href={`/power-bi/${prev.id}`} className="font-medium text-sky-600 hover:underline dark:text-sky-400">
            ← {prev.id}. {titleOf(prev)}
          </Link>
        ) : (
          <span />
        )}
        {next && isPassed ? (
          <Link href={`/power-bi/${next.id}`} className="text-right font-medium text-sky-600 hover:underline dark:text-sky-400">
            {next.id}. {titleOf(next)} →
          </Link>
        ) : (
          <span />
        )}
      </div>
    </div>
  );
}
