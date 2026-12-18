import type { PowerBiLesson } from "./types";

/* Module 4: Nền tảng DAX. Dữ liệu mẫu: bảng fact và dimension đã tạo ở module 3 từ nova_manufacturing_daily.csv. */

export const module04: PowerBiLesson[] = [
  {
    id: "16",
    module: 4,
    title: "DAX là gì?",
    minutes: 40,
    objectives: [
      "Nêu được DAX là ngôn ngữ công thức của Power BI dùng để tính toán trên mô hình.",
      "Phân biệt được công thức DAX với công thức Excel ở một điểm chính.",
    ],
    prerequisites: "Module 3 của khóa Power BI.",
    explanation: [
      "DAX (Data Analysis Expressions) là ngôn ngữ công thức dùng trong Power BI. Công thức DAX tính trên bảng đã được mô hình hóa, không tính trên từng ô như Excel.",
      "Công thức Excel tham chiếu đến ô, ví dụ =SUM(B2:B721). DAX tham chiếu đến cột và bảng, ví dụ SUM(Fact_SanLuong[good_qty]), và tự xử lý các relationship.",
      "Kết quả của DAX thay đổi theo bộ lọc đang áp dụng trên báo cáo. Đây là điểm quan trọng nhất cần hiểu khi học DAX.",
    ],
    factory: "Quản lý chọn một dây chuyền trên báo cáo, và tổng sản lượng phải chỉ tính cho dây chuyền đó. Công thức DAX không cần viết lại cho từng lựa chọn, vì nó tự nhận bộ lọc.",
    practice: [
      {
        question: "Khác biệt chính giữa công thức Excel và DAX là gì?",
        hint: "Excel tham chiếu ô; DAX tham chiếu gì và phụ thuộc vào gì?",
        solution: "Excel tham chiếu ô cố định; DAX tham chiếu cột và bảng, và kết quả thay đổi theo bộ lọc của báo cáo.",
      },
    ],
    mistakes: [
      "Viết công thức DAX giống Excel và tham chiếu ô, Power BI không hiểu.",
      "Nghĩ kết quả là một số cố định, không nhận ra nó thay đổi theo bộ lọc.",
    ],
    summary: [
      "DAX tính trên mô hình dữ liệu, không tính trên ô.",
      "Kết quả DAX thay đổi theo bộ lọc trên báo cáo.",
    ],
  },
  {
    id: "17",
    module: 4,
    title: "Measure và cột tính toán: chọn cái nào?",
    minutes: 45,
    objectives: [
      "Phân biệt measure và calculated column.",
      "Chọn đúng loại công thức cho một yêu cầu báo cáo.",
    ],
    prerequisites: "Bài 16 của module này.",
    explanation: [
      "Calculated column là cột mới tính cho từng dòng và được lưu trong bảng. Ví dụ cột Tỷ lệ NG cho từng dòng sản xuất.",
      "Measure là phép tính tổng hợp, được tính lại mỗi khi bộ lọc thay đổi. Ví dụ Tổng sản lượng tốt, hay Tỷ lệ NG cho cả báo cáo.",
      "Quy tắc đơn giản: nếu kết quả cần cộng hoặc tính tỷ lệ theo bộ lọc, dùng measure. Nếu chỉ cần một giá trị phụ cho từng dòng để lọc hoặc nhóm, dùng calculated column.",
    ],
    factory: "Báo cáo cần tỷ lệ NG tổng cho từng dây chuyền. Tỷ lệ này phải được tính lại khi lọc theo ca, nên dùng measure thay vì cột tính toán.",
    practice: [
      {
        question: "Nên dùng measure hay calculated column để tính tổng good_qty theo bộ lọc? Vì sao?",
        hint: "Tổng thay đổi theo bộ lọc.",
        solution: "Measure, vì tổng phải được tính lại theo bộ lọc đang áp dụng.",
      },
      {
        question: "Nên dùng loại nào để tạo cột 'Có NG' cho từng dòng (Có nếu ng_qty lớn hơn 0)?",
        hint: "Kết quả là một giá trị cho mỗi dòng.",
        solution: "Calculated column, vì giá trị được tính riêng cho từng dòng.",
      },
    ],
    mistakes: [
      "Tạo calculated column để tính tổng, khiến số liệu không đúng khi lọc.",
      "Dùng measure cho việc cần một nhãn theo từng dòng để đặt vào trục biểu đồ.",
    ],
    summary: [
      "Measure tính tổng hợp theo bộ lọc.",
      "Calculated column tính giá trị cho từng dòng và lưu trong bảng.",
    ],
  },
  {
    id: "18",
    module: 4,
    title: "Viết measure đầu tiên: SUM, DIVIDE và CALCULATE",
    minutes: 50,
    objectives: [
      "Viết được measure tổng và measure tỷ lệ bằng SUM và DIVIDE.",
      "Dùng CALCULATE để thay đổi bộ lọc trong một measure.",
    ],
    prerequisites: "Bài 16 và 17 của module này.",
    explanation: [
      "SUM(bảng[cột]) cộng tổng một cột. Ví dụ Tổng sản lượng tốt = SUM(Fact_SanLuong[good_qty]).",
      "Tỷ lệ NG phải tính bằng tổng NG chia tổng số lượng, không lấy trung bình các tỷ lệ theo dòng. DIVIDE(tử, mẫu) an toàn hơn phép chia thường vì tự xử lý mẫu bằng 0.",
      "CALCULATE(biểu thức, bộ lọc) tính biểu thức với bộ lọc đã thay đổi. Ví dụ sản lượng tốt của ca Day, dù trên báo cáo đang chọn ca khác.",
    ],
    factory: "Tỷ lệ NG cả tuần phải là tổng NG chia tổng số lượng. Nếu lấy trung bình các tỷ lệ ngày, một ngày có ít số lượng sẽ làm kết quả sai.",
    practice: [
      {
        question: "Viết measure Tỷ lệ NG = DIVIDE(SUM(ng_qty), SUM(total_qty)). Trên bảng dữ liệu, measure này cho kết quả gì nếu bộ lọc là toàn bộ?",
        hint: "Đây là tỷ lệ của cả dữ liệu, không phải trung bình các ngày.",
        solution: "Measure trả về tỷ lệ của toàn bộ dữ liệu (tổng ng_qty chia tổng total_qty). Đặt định dạng Percentage trong nhóm Measure tools để hiển thị dạng phần trăm.",
      },
      {
        question: "Viết measure Sản lượng tốt ca Day, không phụ thuộc bộ lọc ca đang chọn.",
        hint: "Dùng CALCULATE với điều kiện trên shift_name.",
        solution: "Sản lượng ca Day = CALCULATE(SUM(Fact_SanLuong[good_qty]), Dim_Ca[shift_name] = \"Day\").",
      },
    ],
    mistakes: [
      "Dùng AVERAGE của tỷ lệ theo dòng thay vì tổng chia tổng.",
      "Dùng phép chia / thay vì DIVIDE, khiến báo cáo lỗi khi mẫu bằng 0.",
    ],
    summary: [
      "SUM tính tổng cột; DIVIDE tính tỷ lệ an toàn.",
      "CALCULATE thay đổi bộ lọc trong một measure.",
    ],
  },
];
