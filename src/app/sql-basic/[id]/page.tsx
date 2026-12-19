import { notFound } from "next/navigation";
import { BASIC_LESSONS } from "@/lib/sql-basic";
import { getBasicLessons } from "@/lib/sql-basic/db";
import samples from "@/lib/sql-basic/sample-tables.json";
import BasicLessonView from "./BasicLessonView";

type SampleTable = { table: string; columns: { name: string; type: string }[]; rows: string[][] };
const SAMPLES = samples as Record<string, SampleTable[]>;

// Chỉ dựng các bài có trong khóa; mã bài khác trả về 404.
// Nội dung lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;
export const dynamicParams = false;

export function generateStaticParams() {
  return BASIC_LESSONS.map((l) => ({ id: l.id }));
}

export default async function SqlBasicLessonPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const lessons = await getBasicLessons();
  const idx = lessons.findIndex((l) => l.id === id);
  if (idx < 0) notFound();

  return (
    <BasicLessonView
      lesson={lessons[idx]}
      lessons={lessons}
      prev={lessons[idx - 1]}
      next={lessons[idx + 1]}
      samples={SAMPLES[id] ?? []}
    />
  );
}
