"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { CodeBlock, Section, TableWrap } from "@/components/ui";
import { SqlEditor } from "@/components/SqlLab";
import LessonDoneButton from "@/components/LessonDoneButton";
import LessonComments from "@/components/LessonComments";
import { sqlSyntaxEn } from "@/lib/sql-syntax-en";
import LessonVideo from "@/components/LessonVideo";
import LockedNotice from "@/components/LockedNotice";
import { lessonKey, useAccess } from "@/lib/use-access";
import LessonSidebar from "@/components/LessonSidebar";
import LessonHeader from "@/components/LessonHeader";
import type { BasicLesson, BasicLessonEn } from "@/lib/sql-basic/types";
import { BASIC_MODULES, moduleNumber } from "@/lib/sql-basic";
import { renderRichHtml } from "@/lib/rich";
import { BASIC_EN, BASIC_MODULES_EN } from "@/lib/sql-basic/en";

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
    back: "← Khóa SQL",
    minutes: "phút",
    module: "Module",
    otherCourse: "Khóa SQL",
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
    back: "← SQL course",
    minutes: "min",
    module: "Module",
    otherCourse: "SQL course",
  },
} as const;

/* Nội dung bài học SQL Basic, hiển thị theo ngôn ngữ đang chọn. Bản tiếng Anh lấy từ BASIC_EN, thiếu thì dùng tiếng Việt. */
export default function BasicLessonView({
  lesson,
  lessons,
  prev,
  next,
  samples,
}: {
  lesson: BasicLesson;
  lessons: BasicLesson[]; // toàn bộ 27 bài, theo thứ tự (từ database)
  prev?: BasicLesson;
  next?: BasicLesson;
  samples: SampleTable[];
}) {
  const { lang } = useLang();
  const L = LABELS[lang];
  const numberOf = (l: BasicLesson) => lessons.findIndex((x) => x.id === l.id) + 1;
  const rich = (text: string) => ({ __html: renderRichHtml(text) }); // nội dung có định dạng (HTML lọc sẵn) hoặc văn bản thuần cũ
  const en: BasicLessonEn | undefined = BASIC_EN[lesson.id];
  const isEn = lang === "en" && Boolean(en);

  const title = isEn ? en!.title : lesson.title;
  const objectives = isEn ? en!.objectives : lesson.objectives;
  const prerequisites = isEn ? en!.prerequisites : lesson.prerequisites;
  const explanation = isEn ? en!.explanation : lesson.explanation;
  const factory = isEn ? en!.factory : lesson.factory;
  const exampleExplain = isEn ? en!.example.explain : lesson.example.explain;
  const mistakes = isEn ? en!.mistakes : lesson.mistakes;
  const summary = isEn ? en!.summary : lesson.summary;
  const practice = lesson.practice.map((p, i) => ({
    question: isEn ? en!.practice[i]?.question ?? p.question : p.question,
    hint: isEn ? en!.practice[i]?.hint ?? p.hint : p.hint,
    solution: p.solution,
  }));

  const moduleTitle = (m: number) => (isEn ? BASIC_MODULES_EN[m]?.title : BASIC_MODULES.find((x) => x.number === m)?.title);
  const moduleDesc = (m: number) => (isEn ? BASIC_MODULES_EN[m]?.description : BASIC_MODULES.find((x) => x.number === m)?.description);
  const lessonTitle = (l: BasicLesson) => (lang === "en" && BASIC_EN[l.id] ? BASIC_EN[l.id].title : l.title);

  // Bài sau 5 bài đầu chỉ dành cho Pro (hoặc người đã mua khóa này).
  const access = useAccess();
  if (access.ready && access.isLocked("lesson", lessonKey("sql-basic", lesson.id), "sql-basic")) {
    return (
      <div className="max-w-3xl">
        <p className="text-sm">
          <Link href="/sql-basic" className="text-slate-500 hover:text-sky-600">
            ← SQL Basic
          </Link>
        </p>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white">{title}</h1>
        <div className="mt-6">
          <LockedNotice />
        </div>
      </div>
    );
  }

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <LessonSidebar
        heading={L.sidebar}
        modules={BASIC_MODULES.map((m) => ({ number: m.number, label: `${L.module} ${moduleNumber(m.number)}`, title: moduleTitle(m.number) ?? m.title }))}
        lessons={lessons.map((x) => ({ id: x.id, number: numberOf(x), title: lessonTitle(x), module: x.module, minutes: x.minutes }))}
        currentId={lesson.id}
        hrefBase="/sql-basic"
      />

      <article className="min-w-0 max-w-3xl">
        <LessonHeader
          lang={lang}
          course={{ title: "SQL Basic", href: "/sql-basic" }}
          moduleLabel={`${L.module} ${moduleNumber(lesson.module)}`}
          number={numberOf(lesson)}
          title={title}
          minutes={lesson.minutes}
          level="Beginner"
          access={{ label: lang === "en" ? "Free" : "Miễn phí", tone: "green" }}
          totalLessons={lessons.length}
          totalMinutes={lessons.reduce((s, x) => s + x.minutes, 0)}
        />
        <div className="mt-6">
          <LessonDoneButton courseKey="sql-basic" lessonId={lesson.id} />
        </div>

        <div className="mt-8">
          <LessonVideo courseKey="sql-basic" lessonId={lesson.id} title={title} />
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
            <CodeBlock code={isEn ? sqlSyntaxEn(lesson.syntax) : lesson.syntax} />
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

        <LessonComments courseKey="sql-basic" lessonId={lesson.id} />

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
          {prev ? (
            <Link href={`/sql-basic/${prev.id}`} className="font-medium text-sky-600 hover:underline dark:text-sky-400">
              ← {numberOf(prev)}. {lessonTitle(prev)}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/sql-basic/${next.id}`} className="text-right font-medium text-sky-600 hover:underline dark:text-sky-400">
              {numberOf(next)}. {lessonTitle(next)} →
            </Link>
          ) : (
            <span />
          )}
        </div>
        <p className="mt-8 text-sm">
          <Link href="/learn/sql-database" className="hover:text-sky-600">
            {L.back}
          </Link>
        </p>
      </article>
    </div>
  );
}
