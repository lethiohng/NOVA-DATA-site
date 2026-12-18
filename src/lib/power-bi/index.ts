import type { PowerBiLesson, PowerBiModule } from "./types";
import { module01 } from "./module01";
import { module02 } from "./module02";
import { module03 } from "./module03";
import { module04 } from "./module04";
import { module05 } from "./module05";
import { module06 } from "./module06";
import { module07 } from "./module07";
import { module08 } from "./module08";
import { module09 } from "./module09";
import { module10 } from "./module10";
import { module11 } from "./module11";
import { module12 } from "./module12";
import { module13 } from "./module13";

export type { PowerBiLesson, PowerBiModule } from "./types";

/* Khóa Power BI cho Business Intelligence: 13 module, 84 bài, toàn bộ miễn phí. */

export const POWER_BI_MODULES: PowerBiModule[] = [
  { number: 1, title: "Bắt đầu với Power BI", description: "Power BI là gì, vì sao thay Excel, quy trình từ đầu đến cuối, báo cáo KPI đầu tiên." },
  { number: 2, title: "Nền tảng Power Query", description: "Power Query, kết nối nguồn dữ liệu, kiểu dữ liệu, làm sạch và tách ghép cột văn bản." },
  { number: 3, title: "Nền tảng mô hình dữ liệu", description: "Relationship, star schema, chuẩn bị bảng fact và dimension, quan hệ một-nhiều và nhiều-nhiều." },
  { number: 4, title: "Nền tảng DAX", description: "DAX là gì, measure và calculated column, viết measure đầu tiên với SUM, DIVIDE và CALCULATE." },
  { number: 5, title: "Chuẩn bị dữ liệu", description: "Nguồn dữ liệu, kiểm tra chất lượng, lọc, null, trùng lặp, merge, append, pivot, tham số và xử lý lỗi." },
  { number: 6, title: "Dựng mô hình dữ liệu", description: "Bảng Ngày, hierarchy, role-playing dimension, snowflake, quan hệ nhiều-nhiều và bảng bridge." },
  { number: 7, title: "Viết measure bằng DAX", description: "Cú pháp measure, VAR, CALCULATE, SUMX, FILTER, ALL, IF và SWITCH, RANKX, xử lý BLANK." },
  { number: 8, title: "Tính toán theo thời gian", description: "Lũy kế tháng và năm, so sánh cùng kỳ, kỳ trước, trung bình trượt, tăng trưởng." },
  { number: 9, title: "KPI kinh doanh", description: "Tỷ lệ đạt, tỷ lệ NG, thời gian dừng và bảng điểm KPI theo dây chuyền." },
  { number: 10, title: "Trực quan hóa và thiết kế báo cáo", description: "Chọn biểu đồ, thẻ KPI, biểu đồ kết hợp, bảng và ma trận, slicer, drill-through, theme." },
  { number: 11, title: "Phân tích và kể câu chuyện dữ liệu", description: "Cấu trúc câu chuyện, tiêu đề theo kết luận, chú thích và trả lời câu hỏi." },
  { number: 12, title: "Xuất bản và chia sẻ", description: "Workspace, xuất bản, làm mới theo lịch, row-level security và app." },
  { number: 13, title: "Kết nối PostgreSQL và dữ liệu thực hành", description: "Kết nối Power BI với PostgreSQL (Supabase), tài khoản chỉ đọc, câu lệnh SQL tổng hợp và làm mới tự động." },
];

export const POWER_BI_LESSONS: PowerBiLesson[] = [
  ...module01,
  ...module02,
  ...module03,
  ...module04,
  ...module05,
  ...module06,
  ...module07,
  ...module08,
  ...module09,
  ...module10,
  ...module11,
  ...module12,
  ...module13,
];

export function getPowerBiLesson(id: string): PowerBiLesson | undefined {
  return POWER_BI_LESSONS.find((l) => l.id === id);
}

/** Số thứ tự hiển thị của bài trong khóa (1 đến 84). */
export function powerBiLessonNumber(lesson: PowerBiLesson): number {
  return POWER_BI_LESSONS.indexOf(lesson) + 1;
}
