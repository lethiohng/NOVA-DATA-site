/* Bản tiếng Anh của một bài SQL có phí (Intermediate, Advanced): chỉ các trường chữ hiển thị.
   SQL, bảng dữ liệu, đáp án và bài tập chấm điểm dùng chung với bản tiếng Việt. */
export type SqlLessonEn = {
  title: string;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  factory: string;
  example: { explain: string[] };
  practice: { question: string; hint: string }[];
  mistakes: string[];
  summary: string[];
  next?: string;
};
