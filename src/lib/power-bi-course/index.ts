import type { PbiExercise, PbiLesson, PbiModule } from "./types";
import { module1 } from "./module1";
import { module2 } from "./module2";
import { module3 } from "./module3";
import { module4 } from "./module4";
import { module5 } from "./module5";
import { module6 } from "./module6";
import { module7 } from "./module7";
import { module8 } from "./module8";
import { PBI_EXERCISES as RAW_EXERCISES } from "./exercises";
import { EN_LESSONS, EN_MODULES, enExercises } from "./en";

export type { PbiExercise, PbiLesson, PbiModule } from "./types";
export { PASS_RATIO } from "./types";

/* Giá khóa Power BI khi mua qua SePay (đồng bộ với COURSE_PRICE trong cấu hình thanh toán). */
export const POWER_BI_PRICE = 199000;

/* Khóa Power BI Fundamentals: 8 module, 32 bài, 8 bài tập xuyên suốt. Bài nào được admin tick miễn phí (free_items) thì mở cho mọi người, còn lại chỉ Pro.
   Đây là nguồn mặc định khi nạp vào database (npm run powerbi:seed) và khi database chưa có dữ liệu.
   Bản tiếng Anh được gắn theo ID (trường `en`), nên luôn có sẵn kể cả khi nội dung tiếng Việt lấy từ database. */

const RAW_MODULES: PbiModule[] = [
  {
    number: 1,
    title: "Introduction to Power BI",
    description: "Làm quen với Power BI, giao diện và quy trình BI.",
    output: "Báo cáo đầu tiên",
  },
  {
    number: 2,
    title: "Data Connection",
    description: "Kết nối và import dữ liệu từ Excel, CSV và hiểu kiểu dữ liệu.",
    output: "Import được bộ dữ liệu nhà máy",
  },
  {
    number: 3,
    title: "Power Query",
    description: "Làm sạch, biến đổi và chuẩn hóa dữ liệu; gộp các file tháng.",
    output: "Bộ dữ liệu sạch (Production_Cleaned)",
  },
  {
    number: 4,
    title: "Data Modeling",
    description: "Relationship, cardinality, star schema và Date table.",
    output: "Data Model hoàn chỉnh",
  },
  {
    number: 5,
    title: "DAX Fundamentals",
    description: "Calculated column, measure và các hàm DAX cơ bản.",
    output: "Bộ KPI sản xuất",
  },
  {
    number: 6,
    title: "Data Visualization",
    description: "Biểu đồ, KPI card, slicer và báo cáo tương tác.",
    output: "Production Dashboard",
  },
  {
    number: 7,
    title: "Report Design & Analysis",
    description: "Thiết kế dashboard chuyên nghiệp và phân tích dữ liệu.",
    output: "Dashboard hoàn thiện",
  },
  {
    number: 8,
    title: "Publish & Final Project",
    description: "Xuất bản, chia sẻ và hoàn thành dự án cuối khóa.",
    output: "Portfolio Project",
  },
];

/* Gắn bản tiếng Anh (trường `en`) cho một module, bài học hoặc bài tập. */
export function attachModuleEn(m: PbiModule): PbiModule {
  return { ...m, en: EN_MODULES[m.number] };
}

export function attachLessonEn(l: PbiLesson): PbiLesson {
  return { ...l, en: EN_LESSONS[l.id] };
}

export function attachExerciseEn(e: PbiExercise): PbiExercise {
  return { ...e, en: enExercises[e.number] };
}

export const PBI_MODULES: PbiModule[] = RAW_MODULES.map(attachModuleEn);

export const PBI_LESSONS: PbiLesson[] = [
  ...module1,
  ...module2,
  ...module3,
  ...module4,
  ...module5,
  ...module6,
  ...module7,
  ...module8,
].map(attachLessonEn);

export const PBI_EXERCISES: PbiExercise[] = RAW_EXERCISES.map(attachExerciseEn);

export function lessonsOfModule(moduleNumber: number): PbiLesson[] {
  return PBI_LESSONS.filter((l) => l.module === moduleNumber);
}
