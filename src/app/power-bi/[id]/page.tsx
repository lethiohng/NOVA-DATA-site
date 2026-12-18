import Link from "next/link";
import { notFound } from "next/navigation";
import { POWER_BI_LESSONS, POWER_BI_MODULES } from "@/lib/power-bi";
import { getPowerBiLessons } from "@/lib/power-bi/db";
import { renderRichHtml } from "@/lib/rich";
import { Section } from "@/components/ui";
import LessonSidebar from "@/components/LessonSidebar";
import LessonHeader from "@/components/LessonHeader";
import PowerBiLessonImages from "@/components/PowerBiLessonImages";

// Chỉ dựng các bài có trong danh sách; mã bài khác trả về 404.
// Nội dung bài lấy từ database; tối đa 60 giây sau khi admin sửa thì trang cập nhật.
export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return POWER_BI_LESSONS.map((l) => ({ id: l.id }));
}

export default async function PowerBiLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lessons = await getPowerBiLessons();
  const idx = lessons.findIndex((l) => l.id === id);
  if (idx < 0) notFound();
  const lesson = lessons[idx];
  const prev = lessons[idx - 1];
  const next = lessons[idx + 1];
  const moduleTitle = POWER_BI_MODULES.find((m) => m.number === lesson.module)?.title ?? "";

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <LessonSidebar
        heading="Danh sách bài học"
        modules={POWER_BI_MODULES.map((m) => ({ number: m.number, label: `Module ${m.number}`, title: m.title }))}
        lessons={lessons.map((x, i) => ({ id: x.id, number: i + 1, title: x.title, module: x.module, minutes: x.minutes }))}
        currentId={id}
        hrefBase="/power-bi"
      />

      <article className="min-w-0 max-w-3xl">
        <LessonHeader
          course={{ title: "Power BI", href: "/power-bi" }}
          moduleLabel={`Module ${lesson.module}: ${moduleTitle}`}
          number={idx + 1}
          title={lesson.title}
          minutes={lesson.minutes}
          level="Beginner"
          access={{ label: "Miễn phí", tone: "green" }}
          totalLessons={lessons.length}
          totalMinutes={lessons.reduce((s, x) => s + x.minutes, 0)}
        />

        <div className="mt-8 space-y-10">
          <Section title="Mục tiêu">
            <ul className="list-disc space-y-1 pl-6">
              {lesson.objectives.map((o) => (
                <li key={o} className="leading-relaxed [&_a]:text-sky-600 [&_a]:underline" dangerouslySetInnerHTML={{ __html: renderRichHtml(o) }} />
              ))}
            </ul>
          </Section>

          <Section title="Kiến thức cần có">
            <div className="leading-relaxed [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg" dangerouslySetInnerHTML={{ __html: renderRichHtml(lesson.prerequisites) }} />
          </Section>

          <Section title="Giải thích">
            <div className="space-y-3">
              {lesson.explanation.map((p) => (
                <div key={p} className="leading-relaxed [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6 [&_h3]:text-lg [&_h3]:font-bold" dangerouslySetInnerHTML={{ __html: renderRichHtml(p) }} />
              ))}
            </div>
          </Section>

          <PowerBiLessonImages lessonId={lesson.id} />

          <Section title="Tình huống nhà máy">
            <div className="leading-relaxed [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg [&_ul]:list-disc [&_ul]:pl-6 [&_ol]:list-decimal [&_ol]:pl-6" dangerouslySetInnerHTML={{ __html: renderRichHtml(lesson.factory) }} />
          </Section>

          <Section title="Bài tập">
            <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">
              Dữ liệu thực hành:{" "}
              <a href="/data/nova_manufacturing_daily.csv" className="font-medium text-sky-600 hover:underline dark:text-sky-400">
                nova_manufacturing_daily.csv
              </a>
            </p>
            <div className="space-y-4">
              {lesson.practice.map((p, i) => (
                <div key={p.question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                  <p className="font-semibold text-slate-900 dark:text-white">
                    Bài {i + 1}: {p.question}
                  </p>
                  <details className="mt-3">
                    <summary className="cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400">Gợi ý</summary>
                    <div className="mt-2 text-sm text-slate-600 dark:text-slate-400 [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg" dangerouslySetInnerHTML={{ __html: renderRichHtml(p.hint) }} />
                  </details>
                  <details className="mt-2">
                    <summary className="cursor-pointer text-sm font-medium text-sky-600 dark:text-sky-400">Xem đáp án</summary>
                    <div className="mt-2 text-sm text-slate-700 dark:text-slate-300 [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg" dangerouslySetInnerHTML={{ __html: renderRichHtml(p.solution) }} />
                  </details>
                </div>
              ))}
            </div>
          </Section>

          <Section title="Lỗi thường gặp">
            <ul className="list-disc space-y-2 pl-6">
              {lesson.mistakes.map((m) => (
                <li key={m} className="leading-relaxed [&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg" dangerouslySetInnerHTML={{ __html: renderRichHtml(m) }} />
              ))}
            </ul>
          </Section>

          <Section title="Tóm tắt">
            <ul className="list-disc space-y-1 pl-6">
              {lesson.summary.map((s) => (
                <li key={s} className="[&_a]:text-sky-600 [&_a]:underline [&_img]:my-2 [&_img]:rounded-lg" dangerouslySetInnerHTML={{ __html: renderRichHtml(s) }} />
              ))}
            </ul>
          </Section>
        </div>

        <div className="mt-10 flex items-center justify-between gap-4 border-t border-slate-200 pt-6 text-sm dark:border-slate-800">
          {prev ? (
            <Link href={`/power-bi/${prev.id}`} className="font-medium text-sky-600 hover:underline dark:text-sky-400">
              ← {idx}. {prev.title}
            </Link>
          ) : (
            <span />
          )}
          {next ? (
            <Link href={`/power-bi/${next.id}`} className="text-right font-medium text-sky-600 hover:underline dark:text-sky-400">
              {idx + 2}. {next.title} →
            </Link>
          ) : (
            <span />
          )}
        </div>
      </article>
    </div>
  );
}
