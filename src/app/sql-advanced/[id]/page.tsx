import { notFound } from "next/navigation";
import { ADVANCED_LESSONS, ADVANCED_MODULES } from "@/lib/sql-advanced";
import { ADVANCED_EN } from "@/lib/sql-advanced/en";
import samples from "@/lib/sql-advanced/sample-tables.json";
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
  return ADVANCED_LESSONS.map((l) => ({ id: l.id }));
}

export default async function SqlAdvancedLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lessons = await getCourseLessons("sql-advanced");
  const idx = lessons.findIndex((l) => l.id === id);
  if (idx < 0) notFound();
  const lesson = lessons[idx];

  const navOf = (x: CourseLesson, i: number) => ({
    id: x.id,
    number: i + 1,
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
      lessonNumber={idx + 1}
      prev={idx > 0 ? navOf(lessons[idx - 1], idx - 1) : undefined}
      next={idx < lessons.length - 1 ? navOf(lessons[idx + 1], idx + 1) : undefined}
      lessons={lessons.map((x, i) => ({ ...navOf(x, i), module: x.module, minutes: x.minutes }))}
      modules={ADVANCED_MODULES.map((m) => ({ number: m.number, no: m.number, title: m.title, titleEn: m.title }))}
      samples={SAMPLES[lesson.id] ?? []}
      totalLessons={lessons.length}
      totalMinutes={lessons.reduce((s, x) => s + x.minutes, 0)}
    />
  );
}
