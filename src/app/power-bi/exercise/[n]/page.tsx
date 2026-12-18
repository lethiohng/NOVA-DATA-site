import Link from "next/link";
import { notFound } from "next/navigation";
import { PBI_EXERCISES } from "@/lib/power-bi-course";
import { getPbiCourse } from "@/lib/power-bi-course/db";
import { PageHeader } from "@/components/ui";
import PbiExerciseBody from "@/components/power-bi/PbiExerciseBody";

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
  const outline = course.lessons.map((l) => ({ id: l.id, module: l.module, title: l.title }));
  const moduleTitle = course.modules.find((m) => m.number === exercise.module)?.title ?? "";

  return (
    <>
      <PageHeader
        eyebrow={`Module ${exercise.module}: ${moduleTitle}`}
        title={`Bài tập ${exercise.number}: ${exercise.title}`}
        description={exercise.goal}
      />

      <PbiExerciseBody exercise={exercise} outline={outline} />

      <p className="mt-10 text-sm">
        <Link href="/power-bi" className="hover:text-sky-600">
          ← Danh mục khóa học
        </Link>
      </p>
    </>
  );
}
