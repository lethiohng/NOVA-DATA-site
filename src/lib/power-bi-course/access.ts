import type { PbiExercise } from "./types";
import { PASS_RATIO } from "./types";

type LessonRef = { id: string; module: number };

/* Quy tắc mở khóa, dùng chung cho server và trình duyệt (không phụ thuộc DOM).
   - Bài đầu tiên luôn mở. Mỗi bài mở khi bài liền trước đã đạt (bài đầu module kế tiếp cần bài cuối module trước đã đạt).
   - Bài tập n mở khi mọi bài của module n đã đạt.
   - Cấp độ k của bài tập mở khi cấp độ k-1 đã hoàn thành (cấp 1 mở ngay khi bài tập mở). */

/** Đạt bài kiểm tra khi số câu đúng đạt tối thiểu 70%. */
export function quizPassed(correct: number, total: number): boolean {
  if (total <= 0) return false;
  return correct / total >= PASS_RATIO;
}

/** Số câu đúng tối thiểu để đạt, ví dụ 4 câu → 3 câu. */
export function minCorrect(total: number): number {
  return Math.ceil(total * PASS_RATIO);
}

export function lessonUnlocked(lessons: LessonRef[], lessonId: string, passedIds: Set<string>): boolean {
  const idx = lessons.findIndex((l) => l.id === lessonId);
  if (idx <= 0) return idx === 0;
  return passedIds.has(lessons[idx - 1].id);
}

export function exerciseUnlocked(lessons: LessonRef[], exercise: Pick<PbiExercise, "module">, passedIds: Set<string>): boolean {
  const moduleLessons = lessons.filter((l) => l.module === exercise.module);
  return moduleLessons.length > 0 && moduleLessons.every((l) => passedIds.has(l.id));
}

export function levelUnlocked(level: number, doneLevels: Set<number>): boolean {
  if (level <= 1) return true;
  return doneLevels.has(level - 1);
}
