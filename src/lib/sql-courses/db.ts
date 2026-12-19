import { supabase } from "@/lib/supabase";
import { INTERMEDIATE_LESSONS } from "@/lib/sql-intermediate";
import { ADVANCED_LESSONS } from "@/lib/sql-advanced";

/* Bài học SQL Intermediate và Advanced đọc từ database (chỉ dùng trong server component).
   Nếu chưa có database, lỗi, hoặc không có bài nào thì dùng bản trong code để trang không bị trống. */

export type CourseKey = "sql-intermediate" | "sql-advanced";

export type CourseLesson = {
  id: string;
  module: number;
  title: string;
  minutes: number;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  syntax: string;
  example: { sql: string; explain: string[] };
  factory: string;
  practice: { question: string; hint: string; solution: string }[];
  mistakes: string[];
  summary: string[];
};

const FALLBACK: Record<CourseKey, CourseLesson[]> = {
  "sql-intermediate": INTERMEDIATE_LESSONS,
  "sql-advanced": ADVANCED_LESSONS,
};

export async function getCourseLessons(courseKey: CourseKey): Promise<CourseLesson[]> {
  if (!supabase) return FALLBACK[courseKey];

  const { data, error } = await supabase
    .from("sql_course_lessons")
    .select("id, module, title, minutes, objectives, prerequisites, explanation, syntax, example, factory, practice, mistakes, summary")
    .eq("course_key", courseKey)
    .order("position", { ascending: true });

  if (error) {
    console.error(`getCourseLessons ${courseKey}:`, error.message);
    return FALLBACK[courseKey];
  }
  if (!data || data.length === 0) return FALLBACK[courseKey];
  return data as CourseLesson[];
}
