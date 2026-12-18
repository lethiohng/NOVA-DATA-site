import { notFound } from "next/navigation";
import { PBI_LESSONS, PBI_MODULES } from "@/lib/power-bi-course";
import { getPbiCourse } from "@/lib/power-bi-course/db";
import LessonSidebar from "@/components/LessonSidebar";
import LessonHeader from "@/components/LessonHeader";
import PowerBiLessonImages from "@/components/PowerBiLessonImages";
import PbiLessonBody from "@/components/power-bi/PbiLessonBody";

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
  const lesson = course.lessons[idx];
  const moduleTitle = course.modules.find((m) => m.number === lesson.module)?.title ?? "";
  const outline = course.lessons.map((l) => ({ id: l.id, module: l.module, title: l.title }));

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <LessonSidebar
        heading="Danh sách bài học"
        modules={course.modules.map((m) => ({ number: m.number, label: `Module ${m.number}`, title: m.title }))}
        lessons={course.lessons.map((x, i) => ({ id: x.id, number: i + 1, title: x.title, module: x.module, minutes: x.minutes }))}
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
          totalLessons={course.lessons.length}
          totalMinutes={course.lessons.reduce((s, x) => s + x.minutes, 0)}
        />

        <div className="mt-8">
          <PowerBiLessonImages lessonId={lesson.id} />
          <PbiLessonBody lesson={lesson} outline={outline} />
        </div>
      </article>
    </div>
  );
}
