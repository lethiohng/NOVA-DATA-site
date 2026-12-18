import { notFound } from "next/navigation";
import { PBI_EXERCISES } from "@/lib/power-bi-course";
import { getPbiCourse } from "@/lib/power-bi-course/db";
import PbiExerciseView from "@/components/power-bi/PbiExerciseView";

// Chỉ dựng 8 bài tập; số khác trả về 404. Dữ liệu lấy từ database, làm mới tối đa 60 giây sau khi admin lưu.
export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return PBI_EXERCISES.map((e) => ({ n: String(e.number) }));
}

export default async function PowerBiExercisePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const number = Number(n);
  const course = await getPbiCourse();
  const exercise = course.exercises.find((e) => e.number === number);
  if (!exercise) notFound();
  const outline = course.lessons.map((l) => ({ id: l.id, module: l.module, title: l.title, titleEn: l.en?.title }));

  return <PbiExerciseView exercise={exercise} modules={course.modules} outline={outline} />;
}
