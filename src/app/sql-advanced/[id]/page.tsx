import { notFound } from "next/navigation";
import { ADVANCED_LESSONS, ADVANCED_MODULES, getAdvancedLesson, advancedLessonNumber } from "@/lib/sql-advanced";
import { ADVANCED_EN } from "@/lib/sql-advanced/en";
import samples from "@/lib/sql-advanced/sample-tables.json";
import SqlPremiumLessonView from "@/components/SqlPremiumLessonView";
import { sqlCourses } from "@/lib/content";

type SampleTable = { table: string; columns: { name: string; type: string }[]; rows: string[][] };
const SAMPLES = samples as Record<string, SampleTable[]>;

// Chỉ dựng các bài có trong danh sách; mã bài khác trả về 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return ADVANCED_LESSONS.map((l) => ({ id: l.id }));
}

export default async function SqlAdvancedLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getAdvancedLesson(id);
  if (!lesson) notFound();

  const idx = ADVANCED_LESSONS.findIndex((l) => l.id === id);
  const prev = ADVANCED_LESSONS[idx - 1];
  const next = ADVANCED_LESSONS[idx + 1];
  const navOf = (x: (typeof ADVANCED_LESSONS)[number]) => ({
    id: x.id,
    number: advancedLessonNumber(x),
    title: x.title,
    titleEn: ADVANCED_EN[x.id]?.title ?? x.title,
  });

  return (
    <SqlPremiumLessonView
      course="sql-advanced"
      courseTitle="SQL Advanced"
      level="Advanced"
      price={sqlCourses.Advanced.price}
      lesson={lesson}
      en={ADVANCED_EN[lesson.id]}
      moduleNo={lesson.module}
      lessonNumber={advancedLessonNumber(lesson)}
      prev={prev ? navOf(prev) : undefined}
      next={next ? navOf(next) : undefined}
      lessons={ADVANCED_LESSONS.map((x) => ({ ...navOf(x), module: x.module, minutes: x.minutes }))}
      modules={ADVANCED_MODULES.map((m) => ({ number: m.number, no: m.number, title: m.title, titleEn: m.title }))}
      samples={SAMPLES[lesson.id] ?? []}
      totalLessons={ADVANCED_LESSONS.length}
      totalMinutes={ADVANCED_LESSONS.reduce((s, x) => s + x.minutes, 0)}
    />
  );
}
