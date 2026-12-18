"use client";

import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { useLang } from "@/lib/i18n";
import type { PbiExercise, PbiModule } from "@/lib/power-bi-course/types";
import PbiExerciseBody from "./PbiExerciseBody";
import type { OutlineItem } from "./PbiLessonBody";

/* Khung trang bài tập: tiêu đề, nội dung 4 cấp độ và liên kết quay lại danh mục. */
export default function PbiExerciseView({
  exercise,
  modules,
  outline,
}: {
  exercise: PbiExercise;
  modules: PbiModule[];
  outline: OutlineItem[];
}) {
  const { lang } = useLang();
  const en = lang === "en";
  const E = en && exercise.en ? exercise.en : exercise;
  const m = modules.find((x) => x.number === exercise.module);
  const moduleTitle = m ? (en && m.en ? m.en.title : m.title) : "";

  return (
    <>
      <PageHeader
        eyebrow={`Module ${exercise.module}: ${moduleTitle}`}
        title={en ? `Exercise ${exercise.number}: ${E.title}` : `Bài tập ${exercise.number}: ${E.title}`}
        description={E.goal}
      />

      <PbiExerciseBody exercise={exercise} outline={outline} />

      <p className="mt-10 text-sm">
        <Link href="/power-bi" className="hover:text-sky-600">
          {en ? "← Course outline" : "← Danh mục khóa học"}
        </Link>
      </p>
    </>
  );
}
