import { notFound } from "next/navigation";
import {
  INTERMEDIATE_LESSONS,
  INTERMEDIATE_MODULES,
  getIntermediateLesson,
  intermediateLessonNumber,
  intermediateModuleNumber,
} from "@/lib/sql-intermediate";
import { INTERMEDIATE_EN, INTERMEDIATE_MODULE_TITLES_EN } from "@/lib/sql-intermediate/en";
import samples from "@/lib/sql-intermediate/sample-tables.json";
import SqlPremiumLessonView from "@/components/SqlPremiumLessonView";
import { sqlCourses } from "@/lib/content";

type SampleTable = { table: string; columns: { name: string; type: string }[]; rows: string[][] };
const SAMPLES = samples as Record<string, SampleTable[]>;

// Chỉ dựng các bài có trong danh sách; mã bài khác trả về 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return INTERMEDIATE_LESSONS.map((l) => ({ id: l.id }));
}

export default async function SqlIntermediateLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lesson = getIntermediateLesson(id);
  if (!lesson) notFound();

  const idx = INTERMEDIATE_LESSONS.findIndex((l) => l.id === id);
  const prev = INTERMEDIATE_LESSONS[idx - 1];
  const next = INTERMEDIATE_LESSONS[idx + 1];
  const navOf = (x: (typeof INTERMEDIATE_LESSONS)[number]) => ({
    id: x.id,
    number: intermediateLessonNumber(x),
    title: x.title,
    titleEn: INTERMEDIATE_EN[x.id]?.title ?? x.title,
  });

  return (
    <SqlPremiumLessonView
      course="sql-intermediate"
      courseTitle="SQL Intermediate"
      level="Intermediate"
      price={sqlCourses.Intermediate.price}
      lesson={lesson}
      en={INTERMEDIATE_EN[lesson.id]}
      moduleNo={intermediateModuleNumber(lesson.module)}
      lessonNumber={intermediateLessonNumber(lesson)}
      prev={prev ? navOf(prev) : undefined}
      next={next ? navOf(next) : undefined}
      lessons={INTERMEDIATE_LESSONS.map((x) => ({ ...navOf(x), module: x.module, minutes: x.minutes }))}
      modules={INTERMEDIATE_MODULES.map((m) => ({
        number: m.number,
        no: intermediateModuleNumber(m.number),
        title: m.title,
        titleEn: INTERMEDIATE_MODULE_TITLES_EN[m.number] ?? m.title,
      }))}
      samples={SAMPLES[lesson.id] ?? []}
      totalLessons={INTERMEDIATE_LESSONS.length}
      totalMinutes={INTERMEDIATE_LESSONS.reduce((s, x) => s + x.minutes, 0)}
    />
  );
}
