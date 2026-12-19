"use client";

import Link from "next/link";
import LessonSidebar from "@/components/LessonSidebar";
import LessonHeader from "@/components/LessonHeader";
import LockedNotice from "@/components/LockedNotice";
import PowerBiLessonImages from "@/components/PowerBiLessonImages";
import { useLang } from "@/lib/i18n";
import type { PbiLesson, PbiModule } from "@/lib/power-bi-course/types";
import { lessonKey, useAccess } from "@/lib/use-access";
import PaymentBox from "@/components/PaymentBox";
import LessonDoneButton from "@/components/LessonDoneButton";
import { POWER_BI_PRICE } from "@/lib/power-bi-course";
import PbiLessonBody from "./PbiLessonBody";

/* Thông tin tối thiểu của mọi bài (dùng cho menu bên trái và chuỗi điều hướng). */
export type LessonNav = { id: string; module: number; title: string; titleEn?: string; minutes: number };

/* Mã khóa Power BI trong bảng free_items (mục loại "lesson" có key "power-bi|<id bài>"). */
const POWER_BI_KEY = "power-bi";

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

  // Bài không được admin tick miễn phí chỉ dành cho Pro.
  const access = useAccess();
  const key = lessonKey(POWER_BI_KEY, lesson.id);
  const locked = access.ready && access.isLocked("lesson", key, POWER_BI_KEY);
  const free = access.isFree("lesson", key);

  if (locked) {
    return (
      <div className="lg:grid lg:grid-cols-[240px_minmax(0,1fr)] lg:items-start lg:gap-8">
        <div className="min-w-0 max-w-3xl lg:col-start-2">
          <p className="text-sm">
            <Link href="/power-bi" className="text-slate-500 hover:text-sky-600">
              ← Power BI
            </Link>
          </p>
          <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 md:text-3xl dark:text-white">{lessonTitle}</h1>
          <div className="mt-6 space-y-4">
            <PaymentBox course="PowerBI" price={POWER_BI_PRICE} />
            <LockedNotice />
          </div>
        </div>
      </div>
    );
  }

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
          access={free ? { label: en ? "Free" : "Miễn phí", tone: "green" } : { label: "Pro", tone: "violet" }}
          totalLessons={lessons.length}
          totalMinutes={totalMinutes}
          lang={lang}
        />

        <LessonDoneButton courseKey={POWER_BI_KEY} lessonId={lesson.id} />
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
