"use client";

import LessonSidebar from "@/components/LessonSidebar";
import LessonHeader from "@/components/LessonHeader";
import PowerBiLessonImages from "@/components/PowerBiLessonImages";
import { useLang } from "@/lib/i18n";
import type { PbiLesson, PbiModule } from "@/lib/power-bi-course/types";
import PbiLessonBody from "./PbiLessonBody";

/* Thông tin tối thiểu của mọi bài (dùng cho menu bên trái và chuỗi điều hướng). */
export type LessonNav = { id: string; module: number; title: string; titleEn?: string; minutes: number };

/* Khung trang bài học Power BI: menu bài, tiêu đề, ảnh minh họa và nội dung. Chọn ngôn ngữ theo nút VI/EN. */
export default function PbiLessonView({
  id,
  index,
  modules,
  lessons,
  lesson,
  totalMinutes,
}: {
  id: string;
  index: number; // vị trí bài (từ 0)
  modules: PbiModule[];
  lessons: LessonNav[];
  lesson: PbiLesson;
  totalMinutes: number;
}) {
  const { lang } = useLang();
  const en = lang === "en";
  const moduleOf = (n: number) => {
    const m = modules.find((x) => x.number === n);
    return m ? (en && m.en ? m.en.title : m.title) : "";
  };
  const titleOf = (l: LessonNav) => (en && l.titleEn ? l.titleEn : l.title);
  const lessonTitle = en && lesson.en ? lesson.en.title : lesson.title;

  return (
    <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
      <LessonSidebar
        heading={en ? "Lesson list" : "Danh sách bài học"}
        modules={modules.map((m) => ({ number: m.number, label: `Module ${m.number}`, title: en && m.en ? m.en.title : m.title }))}
        lessons={lessons.map((x, i) => ({ id: x.id, number: i + 1, title: titleOf(x), module: x.module, minutes: x.minutes }))}
        currentId={id}
        hrefBase="/power-bi"
      />

      <article className="min-w-0 max-w-3xl">
        <LessonHeader
          course={{ title: "Power BI", href: "/power-bi" }}
          moduleLabel={`Module ${lesson.module}: ${moduleOf(lesson.module)}`}
          number={index + 1}
          title={lessonTitle}
          minutes={lesson.minutes}
          level="Beginner"
          access={{ label: en ? "Free" : "Miễn phí", tone: "green" }}
          totalLessons={lessons.length}
          totalMinutes={totalMinutes}
          lang={lang}
        />

        <div className="mt-8">
          <PowerBiLessonImages lessonId={lesson.id} />
          <PbiLessonBody
            lesson={lesson}
            outline={lessons.map((l) => ({ id: l.id, module: l.module, title: l.title, titleEn: l.titleEn }))}
          />
        </div>
      </article>
    </div>
  );
}
