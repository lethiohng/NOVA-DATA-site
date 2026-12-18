import { supabase } from "@/lib/supabase";
import { PBI_MODULES, PBI_LESSONS, PBI_EXERCISES, attachModuleEn, attachLessonEn, attachExerciseEn } from "./index";
import type { ExerciseLevel, PbiExercise, PbiLesson, PbiModule } from "./types";

/* Đọc khóa Power BI từ database (chỉ dùng trong server component).
   Nếu chưa có database, lỗi, hoặc bảng trống thì dùng bản trong code để trang không bị trống.
   Bản tiếng Anh luôn lấy từ code (gắn theo ID), nên admin chỉnh nội dung tiếng Việt trong database không ảnh hưởng bản tiếng Anh.
   Trang được làm mới tối đa 60 giây sau khi admin lưu. */

export type PbiCourse = {
  modules: PbiModule[];
  lessons: PbiLesson[];
  exercises: PbiExercise[];
};

const FALLBACK: PbiCourse = { modules: PBI_MODULES, lessons: PBI_LESSONS, exercises: PBI_EXERCISES };

export async function getPbiCourse(): Promise<PbiCourse> {
  if (!supabase) return FALLBACK;

  const [m, l, e] = await Promise.all([
    supabase.from("pbi_modules").select("number, title, description, output").order("number", { ascending: true }),
    supabase
      .from("pbi_lessons")
      .select("id, module, title, minutes, objectives, concept, example, steps, practice, quiz, summary")
      .order("position", { ascending: true }),
    supabase.from("pbi_exercises").select("number, module, title, dataset, goal, levels").order("number", { ascending: true }),
  ]);

  const failed = m.error || l.error || e.error;
  if (failed) {
    console.error("getPbiCourse:", failed.message);
    return FALLBACK;
  }
  if (!l.data || l.data.length === 0) return FALLBACK;

  return {
    modules: ((m.data ?? []) as PbiModule[]).map(attachModuleEn),
    lessons: ((l.data ?? []) as PbiLesson[]).map(attachLessonEn),
    exercises: ((e.data ?? []) as (Omit<PbiExercise, "levels" | "en"> & { levels: ExerciseLevel[] })[]).map((x) =>
      attachExerciseEn({ ...x, levels: x.levels } as PbiExercise),
    ),
  };
}
