import { notFound } from "next/navigation";
import { INTERMEDIATE_LESSONS, INTERMEDIATE_MODULES } from "@/lib/sql-intermediate";
import { INTERMEDIATE_EN, INTERMEDIATE_MODULE_TITLES_EN } from "@/lib/sql-intermediate/en";
import samples from "@/lib/sql-intermediate/sample-tables.json";
import SqlPremiumLessonView from "@/components/SqlPremiumLessonView";
import { sqlCourses } from "@/lib/content";
import { getCourseLessons, type CourseLesson } from "@/lib/sql-courses/db";

type SampleTable = { table: string; columns: { name: string; type: string }[]; rows: string[][] };
const SAMPLES = samples as Record<string, SampleTable[]>;

// Chỉ dựng các bài có trong khóa; mã bài khác trả về 404.
// Nội dung lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return INTERMEDIATE_LESSONS.map((l) => ({ id: l.id }));
}

export default async function SqlIntermediateLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lessons = await getCourseLessons("sql-intermediate");
  const idx = lessons.findIndex((l) => l.id === id);
  if (idx < 0) notFound();
  const lesson = lessons[idx];

  const navOf = (x: CourseLesson, i: number) => ({
    id: x.id,
    number: i + 1,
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
      moduleNo={lesson.module - 6}
      lessonNumber={idx + 1}
      prev={idx > 0 ? navOf(lessons[idx - 1], idx - 1) : undefined}
      next={idx < lessons.length - 1 ? navOf(lessons[idx + 1], idx + 1) : undefined}
      lessons={lessons.map((x, i) => ({ ...navOf(x, i), module: x.module, minutes: x.minutes }))}
      modules={INTERMEDIATE_MODULES.map((m) => ({
        number: m.number,
        no: m.number - 6,
        title: m.title,
        titleEn: INTERMEDIATE_MODULE_TITLES_EN[m.number] ?? m.title,
      }))}
      samples={SAMPLES[lesson.id] ?? []}
      totalLessons={lessons.length}
      totalMinutes={lessons.reduce((s, x) => s + x.minutes, 0)}
    />
  );
}
