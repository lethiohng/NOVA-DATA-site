import PbiHome from "@/components/power-bi/PbiHome";
import { getPbiCourse } from "@/lib/power-bi-course/db";

// Danh mục lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;

export default async function PowerBiPage() {
  const course = await getPbiCourse();
  const lessons = course.lessons.map((l) => ({ id: l.id, module: l.module, title: l.title, titleEn: l.en?.title, minutes: l.minutes }));

  return <PbiHome modules={course.modules} lessons={lessons} exercises={course.exercises} />;
}
