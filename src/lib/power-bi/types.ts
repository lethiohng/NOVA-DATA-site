/* Cấu trúc một bài học Power BI. Nội dung viết bằng tiếng Việt; dữ liệu thực hành lấy từ public/data/nova_manufacturing_daily.csv. */

export type PowerBiPractice = {
  question: string;
  hint: string;
  solution: string; // đáp án là các bước thao tác hoặc công thức DAX, không chạy trong trình duyệt
};

export type PowerBiLesson = {
  id: string; // số thứ tự toàn khóa: "1" đến "11"
  module: number; // số module: 1 hoặc 2
  title: string;
  minutes: number;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  factory: string;
  practice: PowerBiPractice[];
  mistakes: string[];
  summary: string[];
};

export type PowerBiModule = { number: number; title: string; description: string };
