import { supabase } from "@/lib/supabase";
import { POWER_BI_LESSONS } from "./index";
import type { PowerBiLesson } from "./types";

/*
 * Đọc bài Power BI từ bảng powerbi_lessons (chỉ dùng trong server component).
 * Nếu chưa có database, lỗi, hoặc bảng trống thì dùng bản trong code để trang không bị trống.
 */

type LessonRow = PowerBiLesson & { position: number };

export async function getPowerBiLessons(): Promise<PowerBiLesson[]> {
  if (!supabase) return POWER_BI_LESSONS;

  const { data, error } = await supabase
    .from("powerbi_lessons")
    .select("id, module, position, title, minutes, objectives, prerequisites, explanation, factory, practice, mistakes, summary")
    .order("position", { ascending: true });

  if (error) {
    console.error("getPowerBiLessons:", error.message);
    return POWER_BI_LESSONS;
  }
  if (!data || data.length === 0) return POWER_BI_LESSONS;

  return (data as LessonRow[]).map((r) => ({
    id: r.id,
    module: r.module,
    title: r.title,
    minutes: r.minutes,
    objectives: r.objectives,
    prerequisites: r.prerequisites,
    explanation: r.explanation,
    factory: r.factory,
    practice: r.practice,
    mistakes: r.mistakes,
    summary: r.summary,
  }));
}
