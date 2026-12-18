import type { PowerBiLesson } from "./types";

/* Module 9: KPI kinh doanh cho sản xuất. Dữ liệu mẫu: Fact_SanLuong (good_qty, ng_qty, total_qty, machine_hours, downtime_min). */

export const module09: PowerBiLesson[] = [
  {
    id: "63",
    module: 9,
    title: "Tỷ lệ đạt và tỷ lệ NG cho dây chuyền",
    minutes: 45,
    objectives: ["Tính tỷ lệ đạt và tỷ lệ NG theo dây chuyền.", "Đặt mục tiêu và so sánh với mục tiêu."],
    prerequisites: "Module 7 và 8 của khóa Power BI.",
    explanation: [
      "Tỷ lệ đạt = sản lượng tốt chia tổng số lượng. Tỷ lệ NG = số NG chia tổng số lượng.",
      "Mục tiêu là một con số cố định hoặc bảng riêng. So sánh bằng hiệu hoặc trạng thái.",
      "Luôn tính bằng tổng chia tổng, không lấy trung bình các tỷ lệ.",
    ],
    factory: "Mục tiêu NG của xưởng là dưới 2%. Thẻ KPI hiện tỷ lệ NG và đổi màu khi vượt mục tiêu.",
    practice: [
      { question: "Viết Tỷ lệ NG và Trạng thái NG: 'Đạt' khi tỷ lệ NG dưới 2%.", hint: "Dùng DIVIDE và IF.", solution: "Tỷ lệ NG = DIVIDE(SUM(ng_qty), SUM(total_qty)); Trạng thái NG = IF([Tỷ lệ NG] < 0.02, \"Đạt\", \"Vượt mục tiêu\")" },
    ],
    mistakes: ["Lấy trung bình tỷ lệ theo dòng.", "Quên đơn vị phần trăm khi so với 2%."],
    summary: ["Tỷ lệ là tổng chia tổng.", "So sánh với mục tiêu bằng IF hoặc SWITCH."],
  },
  {
    id: "64",
    module: 9,
    title: "Thời gian dừng và tỷ lệ dừng máy",
    minutes: 45,
    objectives: ["Tính tổng thời gian dừng.", "Tính tỷ lệ dừng trên thời gian máy chạy."],
    prerequisites: "Bài 63 của module này.",
    explanation: [
      "Thời gian dừng là downtime_min. Tổng dừng là SUM của cột này.",
      "Tỷ lệ dừng = thời gian dừng chia thời gian máy có sẵn. Đổi giờ máy sang phút để cùng đơn vị.",
      "Giá trị null ở downtime_min nghĩa là chưa ghi nhận, khác 0 (xem lại bài 22).",
    ],
    factory: "Dây chuyền dừng nhiều vào buổi tối. Tỷ lệ dừng theo ca cho thấy ca nào cần xử lý.",
    practice: [
      { question: "Viết Tỷ lệ dừng = tổng downtime_min chia (tổng machine_hours nhân 60).", hint: "DIVIDE với SUM của hai cột.", solution: "Tỷ lệ dừng = DIVIDE(SUM(Fact_SanLuong[downtime_min]), SUM(Fact_SanLuong[machine_hours]) * 60)" },
    ],
    mistakes: ["Trộn giờ và phút trong cùng một phép tính.", "Tính tỷ lệ dừng mà quên đổi đơn vị."],
    summary: ["Tổng dừng là SUM của downtime_min.", "Đổi giờ sang phút trước khi chia."],
  },
  {
    id: "65",
    module: 9,
    title: "Xây bảng điểm KPI theo dây chuyền",
    minutes: 50,
    objectives: ["Gom các KPI thành một bảng điểm.", "Dùng định dạng có điều kiện để đánh dấu trạng thái."],
    prerequisites: "Bài 63 và 64 của module này.",
    explanation: [
      "Bảng điểm (scorecard) có một dòng mỗi dây chuyền và các cột KPI: sản lượng tốt, tỷ lệ NG, tỷ lệ dừng.",
      "Định dạng có điều kiện tô màu ô theo ngưỡng để nhìn nhanh.",
      "Thêm hạng để biết dây chuyền nào dẫn đầu.",
    ],
    factory: "Mỗi sáng quản lý xem bảng điểm và biết dây chuyền nào cần họp.",
    practice: [
      { question: "Liệt kê các cột cho bảng điểm dây chuyền gồm sản lượng tốt, tỷ lệ NG và tỷ lệ dừng.", hint: "Dùng bảng Table với các measure.", solution: "Visualizations → Table → Dim_DayChuyen[line_code], [Sản lượng tốt], [Tỷ lệ NG], [Tỷ lệ dừng]." },
    ],
    mistakes: ["Bảng điểm quá nhiều cột, khó đọc.", "Ngưỡng màu không ghi chú, người đọc không hiểu."],
    summary: ["Bảng điểm gom KPI theo dây chuyền.", "Màu theo ngưỡng để đánh dấu nhanh."],
  },
];
