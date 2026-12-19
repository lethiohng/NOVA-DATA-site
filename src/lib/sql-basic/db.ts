import { supabase } from "@/lib/supabase";
import { BASIC_LESSONS } from "./index";
import type { BasicLesson } from "./types";

/* Đọc 27 bài SQL Basic từ database (chỉ dùng trong server component).
   Nếu chưa có database, lỗi, hoặc bảng trống thì dùng bản trong code để trang không bị trống.
   Trang được làm mới tối đa 60 giây sau khi admin lưu. */
export async function getBasicLessons(): Promise<BasicLesson[]> {
  if (!supabase) return BASIC_LESSONS;

  const { data, error } = await supabase
    .from("sql_basic_lessons")
    .select("id, module, title, minutes, objectives, prerequisites, explanation, syntax, example, factory, practice, mistakes, quiz, summary, next_text")
    .order("position", { ascending: true });

  if (error) {
    console.error("getBasicLessons:", error.message);
    return BASIC_LESSONS;
  }
  if (!data || data.length === 0) return BASIC_LESSONS;

  return data.map((r) => ({
    id: r.id,
    module: r.module as BasicLesson["module"],
    title: r.title,
    minutes: r.minutes,
    objectives: r.objectives,
    prerequisites: r.prerequisites,
    explanation: r.explanation,
    syntax: r.syntax,
    example: r.example,
    factory: r.factory,
    practice: r.practice,
    mistakes: r.mistakes,
    quiz: r.quiz,
    summary: r.summary,
    next: r.next_text,
  }));
}
