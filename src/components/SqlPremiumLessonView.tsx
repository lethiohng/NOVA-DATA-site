"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CodeBlock, Section, TableWrap } from "@/components/ui";
import { SqlEditor } from "@/components/SqlLab";
import PremiumGate from "@/components/PremiumGate";
import LessonDoneButton from "@/components/LessonDoneButton";
import LessonComments from "@/components/LessonComments";
import LessonVideo from "@/components/LessonVideo";
import LessonSidebar from "@/components/LessonSidebar";
import LessonHeader from "@/components/LessonHeader";
import { sqlSyntaxEn } from "@/lib/sql-syntax-en";
import type { SqlLessonEn } from "@/lib/sql-lesson-en";
import { formatVnd } from "@/lib/content";
import { renderRichHtml } from "@/lib/rich";

/* Dữ liệu tối thiểu của một bài SQL có phí (Intermediate, Advanced), tương thích với IntermediateLesson và AdvancedLesson. */
export type PremiumLessonData = {
  id: string;
  module: number;
  title: string;
  minutes: number;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  syntax: string;
  example: { sql: string; explain: string[] };
  factory: string;
  practice: { question: string; hint: string; solution: string }[];
  mistakes: string[];
  summary: string[];
};

export type NavItem = { id: string; number: number; title: string; titleEn: string };
export type SidebarLessonItem = NavItem & { module: number; minutes: number };
export type ModuleItem = { number: number; no: number; title: string; titleEn: string };
type SampleTable = { table: string; columns: { name: string; type: string }[]; rows: string[][] };

const LABELS = {
  vi: {
    sidebar: "Danh sách bài học",
    objectives: "Mục tiêu",
    prerequisites: "Kiến thức cần có",
    explanation: "Giải thích",
    syntax: "Cú pháp",
    example: "Ví dụ",
    factory: "Tình huống nhà máy",
    exercises: "Bài tập",
    tableLabel: "Bảng dữ liệu:",
    practice1: "Bài 1 (có gợi ý)",
    practice2: "Bài 2 (tự làm)",
    hint: "Gợi ý",
    solution: "Xem đáp án",
    mistakes: "Lỗi thường gặp",
    summary: "Tóm tắt",
    placeholder: "-- Viết truy vấn của bạn ở đây",
    module: "Module",
  },
  en: {
    sidebar: "Lessons",
    objectives: "Learning objectives",
    prerequisites: "Prerequisites",
    explanation: "Explanation",
    syntax: "Syntax",
    example: "Example",
    factory: "Factory scenario",
    exercises: "Exercises",
    tableLabel: "Data table:",
    practice1: "Exercise 1 (with hint)",
    practice2: "Exercise 2 (try it yourself)",
    hint: "Hint",
    solution: "Show answer",
    mistakes: "Common mistakes",
    summary: "Summary",
    placeholder: "-- Write your query here",
    module: "Module",
  },
} as const;

/* Nội dung một bài SQL có phí. Chọn tiếng Việt hoặc tiếng Anh theo ngôn ngữ đang chọn; bản tiếng Anh thiếu thì dùng tiếng Việt. */
export default function SqlPremiumLessonView({
  course,
  courseTitle,
  level,
  price,
  lesson,
  en,
  moduleNo,
  lessonNumber,
  prev,
  next,
  lessons,
  modules,
  samples,
  totalLessons,
  totalMinutes,
}: {
  course: "sql-intermediate" | "sql-advanced";
  courseTitle: string;
  level: string;
  price: number | undefined;
  lesson: PremiumLessonData;
  en: SqlLessonEn | undefined;
  moduleNo: number;
  lessonNumber: number;
  prev?: NavItem;
  next?: NavItem;
  lessons: SidebarLessonItem[];
  modules: ModuleItem[];
  samples: SampleTable[];
  totalLessons: number;
  totalMinutes: number;
}) {
  const { lang } = useLang();
  const L = LABELS[lang];
  const t = lang === "en" && en ? en : null;

  const title = t?.title ?? lesson.title;
  const objectives = t?.objectives ?? lesson.objectives;
  const prerequisites = t?.prerequisites ?? lesson.prerequisites;
  const explanation = t?.explanation ?? lesson.explanation;
  const factory = t?.factory ?? lesson.factory;
  const exampleExplain = t?.example.explain ?? lesson.example.explain;
  const mistakes = t?.mistakes ?? lesson.mistakes;
  const summary = t?.summary ?? lesson.summary;
  const syntax = t ? sqlSyntaxEn(lesson.syntax) : lesson.syntax;
  const practice = lesson.practice.map((p, i) => ({
    question: t?.practice[i]?.question ?? p.question,
    hint: t?.practice[i]?.hint ?? p.hint,
    solution: p.solution,
  }));

  const navTitle = (x: NavItem) => (lang === "en" ? x.titleEn : x.title);
  const rich = (text: string) => ({ __html: renderRichHtml(text) }); // nội dung có định dạng (HTML lọc sẵn) hoặc văn bản thuần cũ

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <LessonSidebar
        heading={L.sidebar}
        modules={modules.map((m) => ({ number: m.number, label: `${L.module} ${m.no}`, title: lang === "en" ? m.titleEn : m.title }))}
        lessons={lessons.map((x) => ({ id: x.id, number: x.number, title: navTitle(x), module: x.module, minutes: x.minutes }))}
        currentId={lesson.id}
        hrefBase={`/${course}`}
      />

      <article className="min-w-0 max-w-3xl">
        <LessonHeader
          lang={lang}
          course={{ title: courseTitle, href: `/${course}` }}
          moduleLabel={`${L.module} ${moduleNo}`}
          number={lessonNumber}
          title={title}
          minutes={lesson.minutes}
          level={level}
          access={{ label: `Premium · ${formatVnd(price ?? 0)}`, tone: "violet" }}
          totalLessons={totalLessons}
          totalMinutes={totalMinutes}
        />

        <PremiumGate course={course} courseTitle={courseTitle} price={price} lessonId={lesson.id}>
          <div className="mt-6">
            <LessonDoneButton courseKey={course} lessonId={lesson.id} />
          </div>
          <div className="mt-8">
            <LessonVideo courseKey={course} lessonId={lesson.id} title={title} />
          </div>

          <div className="mt-8 space-y-10">
            <Section title={L.objectives}>
              <ul className="list-disc space-y-1 pl-6">
                {objectives.map((o) => (
                  <li key={o} dangerouslySetInnerHTML={rich(o)} />
                ))}
              </ul>
            </Section>

            <Section title={L.prerequisites}>
              <div className="leading-relaxed" dangerouslySetInnerHTML={rich(prerequisites)} />
            </Section>

            <Section title={L.explanation}>
              <div className="space-y-3">
                {explanation.map((p) => (
                  <div key={p} className="leading-relaxed" dangerouslySetInnerHTML={rich(p)} />
                ))}
              </div>
            </Section>

            <Section title={L.syntax}>
              <CodeBlock code={syntax} />
            </Section>

            <Section title={L.example}>
              <CodeBlock code={lesson.example.sql} />
              <ul className="mt-4 list-disc space-y-1 pl-6 text-sm text-slate-700 dark:text-slate-300">
                {exampleExplain.map((e) => (
                  <li key={e} dangerouslySetInnerHTML={rich(e)} />
                ))}
              </ul>
            </Section>

            <Section title={L.factory}>
              <div className="leading-relaxed" dangerouslySetInnerHTML={rich(factory)} />
            </Section>

            <Section title={L.exercises}>
              {samples.map((s) => (
                <div key={s.table} className="mb-6">
                  <p className="mb-2 text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {L.tableLabel} <span className="font-mono">{s.table}</span>
                  </p>
                  <div className="mb-3 flex flex-wrap gap-1.5">
                    {s.columns.map((c) => (
                      <span key={c.name} className="rounded-md bg-slate-100 px-2 py-0.5 font-mono text-xs dark:bg-slate-800">
                        {c.name} <span className="text-slate-400">{c.type}</span>
                      </span>
                    ))}
                  </div>
                  <TableWrap>
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 dark:bg-slate-800">
                        <tr>
                          {s.columns.map((c) => (
                            <th key={c.name} className="whitespace-nowrap px-3 py-2 font-semibold">
                              {c.name}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {s.rows.map((row, i) => (
                          <tr key={i} className="border-t border-slate-100 dark:border-slate-800">
                            {row.map((v, j) => (
                              <td key={j} className="whitespace-nowrap px-3 py-2 font-mono">
                                {v === "NULL" ? <span className="text-slate-400">NULL</span> : v}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </TableWrap>
                </div>
              ))}
              <div className="space-y-4">
                {practice.map((p, i) => (
                  <div key={lesson.practice[i].question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                    <p className="font-semibold text-slate-900 dark:text-white">
                      {i === 0 ? L.practice1 : L.practice2}: {p.question}
                    </p>
                    <div className="mt-4">
                      <SqlEditor placeholder={L.placeholder} expected={p.solution} />
                    </div>
                    <details className="mt-3">
                      <summary className="cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400">{L.hint}</summary>
                      <div className="mt-2 text-sm text-slate-600 dark:text-slate-400" dangerouslySetInnerHTML={rich(p.hint)} />
                    </details>
                    <details className="mt-2">
                      <summary className="cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400">{L.solution}</summary>
                      <div className="mt-3">
                        <CodeBlock code={p.solution} />
                      </div>
                    </details>
                  </div>
                ))}
              </div>
            </Section>

            <Section title={L.mistakes}>
              <ul className="list-disc space-y-2 pl-6">
                {mistakes.map((m) => (
                  <li key={m} className="leading-relaxed" dangerouslySetInnerHTML={rich(m)} />
                ))}
              </ul>
            </Section>

            <Section title={L.summary}>
              <ul className="list-disc space-y-1 pl-6">
                {summary.map((s) => (
                  <li key={s} dangerouslySetInnerHTML={rich(s)} />
                ))}
              </ul>
            </Section>
          </div>
          <LessonComments courseKey={course} lessonId={lesson.id} />
        </PremiumGate>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
          {prev ? (
            <Link href={`/${course}/${prev.id}`} className="font-medium text-sky-600 hover:underline dark:text-sky-400">
              ← {prev.number}. {navTitle(prev)}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/${course}/${next.id}`} className="text-right font-medium text-sky-600 hover:underline dark:text-sky-400">
              {next.number}. {navTitle(next)} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </article>
    </div>
  );
}
