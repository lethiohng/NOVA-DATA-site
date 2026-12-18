/* Cấu trúc khóa Power BI Fundamentals: 8 module, 32 bài, 8 bài tập xuyên suốt (một bộ dữ liệu NOVA MANUFACTURING).
   Nội dung gốc là tiếng Việt. Bản tiếng Anh nằm ở trường `en` (gắn theo ID trong index.ts), cùng thứ tự đáp án. */

export type QuizQuestion = {
  question: string;
  options: string[];
  answer: number; // chỉ số (từ 0) của đáp án đúng trong options
  explanation: string;
};

/* Các trường nội dung có bản dịch của một bài học. */
export type LessonText = {
  title: string;
  objectives: string[]; // 1. Mục tiêu học tập
  concept: string[]; // 2. Khái niệm (mỗi đoạn một phần tử)
  example: string; // 3. Ví dụ thực tế (dữ liệu NOVA)
  steps: string[]; // 4. Hướng dẫn từng bước
  practice: { question: string; hint: string; solution: string }[]; // 5. Bài tập thực hành
  quiz: QuizQuestion[]; // 6. Kiểm tra (4 câu, đạt từ 70%)
  summary: string[]; // 7. Tổng kết
};

export type PbiLesson = LessonText & {
  id: string; // "1.1" … "8.3"
  module: number;
  minutes: number;
  en?: LessonText; // bản tiếng Anh (gắn trong index.ts)
};

export type ModuleText = { title: string; description: string; output: string };

export type PbiModule = ModuleText & {
  number: number;
  en?: ModuleText;
};

export type ExerciseKind = "Knowledge Check" | "Guided Practice" | "Independent Exercise" | "Business Challenge";

export type ExerciseLevel = {
  kind: ExerciseKind;
  title: string;
  body: string[]; // đoạn mô tả nhiệm vụ
  checks?: QuizQuestion[]; // chỉ cấp 1 (Knowledge Check) có câu hỏi chấm tự động
};

export type ExerciseText = {
  title: string;
  dataset: string; // file dữ liệu dùng trong bài
  goal: string;
  levels: ExerciseLevel[]; // đúng 4 cấp độ
};

export type PbiExercise = ExerciseText & {
  number: number; // 1 … 8
  module: number; // mở sau khi hoàn thành module này
  en?: ExerciseText;
};

/* Đạt bài kiểm tra khi đúng từ 70% số câu. */
export const PASS_RATIO = 0.7;
