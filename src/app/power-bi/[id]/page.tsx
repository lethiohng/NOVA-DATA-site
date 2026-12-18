import { notFound } from "next/navigation";
import { PBI_LESSONS } from "@/lib/power-bi-course";
import { getPbiCourse } from "@/lib/power-bi-course/db";
import PbiLessonView from "@/components/power-bi/PbiLessonView";

// Chỉ dựng các bài có trong khóa; mã bài khác trả về 404.
// Nội dung lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return PBI_LESSONS.map((l) => ({ id: l.id }));
}

export default async function PowerBiLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const course = await getPbiCourse();
  const idx = course.lessons.findIndex((l) => l.id === id);
  if (idx < 0) notFound();
  const lessons = course.lessons.map((l) => ({ id: l.id, module: l.module, title: l.title, titleEn: l.en?.title, minutes: l.minutes }));

  return (
    <PbiLessonView
      id={id}
      index={idx}
      modules={course.modules}
      lessons={lessons}
      lesson={course.lessons[idx]}
      totalMinutes={course.lessons.reduce((s, x) => s + x.minutes, 0)}
    />
  );
}
