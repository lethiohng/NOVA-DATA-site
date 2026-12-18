import type { PowerBiLesson } from "./types";

/* Module 8: Tính toán theo thời gian. Dữ liệu mẫu: Fact_SanLuong và bảng Ngày đã đánh dấu ở module 6. */

export const module08: PowerBiLesson[] = [
  {
    id: "56",
    module: 8,
    title: "Hàm thời gian và điều kiện cần có bảng Ngày",
    minutes: 35,
    objectives: ["Nêu điều kiện để hàm thời gian chạy đúng.", "Biết lỗi thường gặp khi thiếu bảng Ngày."],
    prerequisites: "Module 6 và 7 của khóa Power BI.",
    explanation: [
      "Hàm thời gian như TOTALMTD, SAMEPERIODLAST YEAR cần một bảng Ngày liên tục và được đánh dấu.",
      "Bảng Ngày phải có relationship đến bảng sự kiện qua cột ngày.",
      "Khi kết quả trống hoặc sai, kiểm tra ba điều: bảng Ngày, relationship và đánh dấu.",
    ],
    factory: "Thẻ so sánh cùng kỳ năm trước hiện trống. Nguyên nhân là bảng Ngày chưa được đánh dấu.",
    practice: [
      { question: "Liệt kê ba điều cần kiểm tra khi hàm thời gian không cho kết quả.", hint: "Nghĩ đến bảng Ngày, relationship và đánh dấu.", solution: "Bảng Ngày liên tục; relationship đúng với cột ngày; bảng đã Mark as date table." },
    ],
    mistakes: ["Dùng cột ngày của bảng sự kiện thay vì bảng Ngày.", "Quên đánh dấu bảng Ngày."],
    summary: ["Hàm thời gian cần bảng Ngày đúng.", "Kiểm tra relationship và đánh dấu khi lỗi."],
  },
  {
    id: "57",
    module: 8,
    title: "Tổng lũy kế theo tháng (MTD) và năm (YTD)",
    minutes: 40,
    objectives: ["Viết measure tổng lũy kế trong tháng và trong năm.", "Hiểu khi nào reset về đầu kỳ."],
    prerequisites: "Bài 56 của module này.",
    explanation: [
      "TOTALMTD(biểu thức, Ngày[Ngay]) tính lũy kế từ đầu tháng đến ngày đang chọn.",
      "TOTALYTD(biểu thức, Ngày[Ngay]) tương tự nhưng từ đầu năm.",
      "Lũy kế reset khi sang tháng hoặc năm mới.",
    ],
    factory: "Quản lý muốn biết sản lượng tích lũy từ đầu tháng đến nay để so với kế hoạch tháng.",
    practice: [
      { question: "Viết Sản lượng lũy kế tháng.", hint: "TOTALMTD(SUM(...), Ngay[Ngay]).", solution: "Sản lượng MTD = TOTALMTD(SUM(Fact_SanLuong[good_qty]), Ngay[Ngay])" },
    ],
    mistakes: ["Dùng cột ngày không thuộc bảng Ngày.", "Nhầm MTD với YTD khi cần từ đầu năm."],
    summary: ["TOTALMTD lũy kế trong tháng.", "TOTALYTD lũy kế trong năm."],
  },
  {
    id: "58",
    module: 8,
    title: "So sánh cùng kỳ năm trước (SAMEPERIODLAST YEAR)",
    minutes: 40,
    objectives: ["Viết measure so sánh cùng kỳ năm trước.", "Tính chênh lệch và tỷ lệ thay đổi."],
    prerequisites: "Bài 57 của module này.",
    explanation: [
      "SAMEPERIODLAST YEAR(Ngay[Ngay]) trả về cùng khoảng ngày của năm trước. Dùng trong CALCULATE.",
      "Sản lượng năm trước = CALCULATE(SUM(...), SAMEPERIODLAST YEAR(Ngay[Ngay])).",
      "Chênh lệch = sản lượng hiện tại trừ năm trước.",
    ],
    factory: "Dữ liệu chỉ có một tháng cuối năm 2026, nên so sánh cùng kỳ có thể trống. Báo cáo cần giải thích điều này.",
    practice: [
      { question: "Viết Sản lượng cùng kỳ năm trước.", hint: "CALCULATE với SAMEPERIODLAST YEAR.", solution: "Sản lượng năm trước = CALCULATE(SUM(Fact_SanLuong[good_qty]), SAMEPERIODLAST YEAR(Ngay[Ngay]))" },
    ],
    mistakes: ["Đặt SAMEPERIODLAST YEAR ngoài CALCULATE nên không có tác dụng.", "Không hiểu vì sao trống khi dữ liệu chưa đủ năm trước."],
    summary: ["SAMEPERIODLAST YEAR đổi bộ lọc sang năm trước.", "Dùng trong CALCULATE."],
  },
  {
    id: "59",
    module: 8,
    title: "So sánh với kỳ trước (DATEADD và PREVIOUSMONTH)",
    minutes: 40,
    objectives: ["So sánh với tháng trước bằng PREVIOUSMONTH.", "Hiểu DATEADD để dịch chuyển ngày."],
    prerequisites: "Bài 58 của module này.",
    explanation: [
      "PREVIOUSMONTH(Ngay[Ngay]) trả về các ngày của tháng trước.",
      "DATEADD(Ngay[Ngay], -1, MONTH) dịch chuyển khoảng ngày lùi một tháng, linh hoạt hơn.",
      "Chọn một cách và giữ nhất quán trong báo cáo.",
    ],
    factory: "Trưởng ca muốn so sánh sản lượng tháng này với tháng trước để thấy xu hướng.",
    practice: [
      { question: "Viết Sản lượng tháng trước bằng PREVIOUSMONTH.", hint: "CALCULATE với PREVIOUSMONTH.", solution: "Sản lượng tháng trước = CALCULATE(SUM(Fact_SanLuong[good_qty]), PREVIOUSMONTH(Ngay[Ngay]))" },
    ],
    mistakes: ["Dùng DATEADD không đúng đơn vị (ngày thay vì tháng).", "So sánh tháng chưa đủ dữ liệu."],
    summary: ["PREVIOUSMONTH lấy tháng trước.", "DATEADD dịch chuyển khoảng ngày."],
  },
  {
    id: "60",
    module: 8,
    title: "Trung bình trượt 7 ngày",
    minutes: 45,
    objectives: ["Tính trung bình trượt 7 ngày.", "Hiểu vì sao trung bình trượt làm mượt xu hướng."],
    prerequisites: "Bài 59 của module này.",
    explanation: [
      "Trung bình trượt lấy trung bình của N ngày gần nhất, cùng lúc cho mỗi ngày.",
      "DATESINPERIOD(Ngay[Ngay], MAX(Ngay[Ngay]), -7, DAY) cho các ngày trong 7 ngày gần nhất.",
      "Kết hợp với AVERAGEX để tính trung bình trên các ngày đó.",
    ],
    factory: "Sản lượng hằng ngày dao động mạnh. Trung bình 7 ngày cho thấy xu hướng thật.",
    practice: [
      { question: "Viết Trung bình sản lượng 7 ngày trượt.", hint: "AVERAGEX trên Ngay[Ngay] với DATESINPERIOD.", solution: "TB 7 ngày = AVERAGEX(DATESINPERIOD(Ngay[Ngay], MAX(Ngay[Ngay]), -7, DAY), CALCULATE(SUM(Fact_SanLuong[good_qty])))" },
    ],
    mistakes: ["Trung bình trên cả kỳ thay vì trượt.", "Quên các ngày không có dữ liệu trong bảng Ngày."],
    summary: ["Trung bình trượt làm mượt xu hướng.", "DATESINPERIOD chọn khoảng ngày."],
  },
  {
    id: "61",
    module: 8,
    title: "Tăng trưởng theo phần trăm",
    minutes: 35,
    objectives: ["Tính phần trăm tăng trưởng so với kỳ trước.", "Xử lý trường hợp kỳ trước bằng 0."],
    prerequisites: "Bài 58 và 59 của module này.",
    explanation: [
      "Tăng trưởng % = (hiện tại - kỳ trước) / kỳ trước.",
      "Dùng DIVIDE để tránh chia cho 0 khi kỳ trước không có dữ liệu.",
      "Định dạng measure là phần trăm.",
    ],
    factory: "Quản lý xem sản lượng tháng này tăng hay giảm bao nhiêu phần trăm so với tháng trước.",
    practice: [
      { question: "Viết tăng trưởng % so với tháng trước.", hint: "DIVIDE(hiện tại - trước, trước).", solution: "Tăng trưởng % = DIVIDE([Sản lượng] - [Sản lượng tháng trước], [Sản lượng tháng trước])" },
    ],
    mistakes: ["Dùng phép chia thường nên lỗi khi kỳ trước bằng 0.", "Quên định dạng phần trăm nên hiện số thập phân."],
    summary: ["Tăng trưởng là hiệu chia cho kỳ trước.", "DIVIDE xử lý mẫu bằng 0."],
  },
  {
    id: "62",
    module: 8,
    title: "Báo cáo theo tuần và theo ca cùng lúc",
    minutes: 40,
    objectives: ["Dùng cột tuần trong bảng Ngày.", "Kết hợp lọc tuần và ca trên một trang."],
    prerequisites: "Bài 33 của khóa Power BI và bài 56 của module này.",
    explanation: [
      "Thêm cột Tuần vào bảng Ngày, dùng WEEKNUM hoặc ISOWEEKNUM để nhóm theo tuần.",
      "Khi có cả tuần và ca, người dùng lọc được từng ca trong từng tuần.",
      "Đặt tên tuần rõ ràng, ví dụ 'Tuần 33'.",
    ],
    factory: "Trưởng ca xem sản lượng ca Night của tuần 33 để so với tuần trước.",
    practice: [
      { question: "Thêm cột Tuần vào bảng Ngày dựa trên cột Ngay.", hint: "Dùng hàm WEEKNUM.", solution: "Tuần = \"Tuần \" & WEEKNUM(Ngay[Ngay])" },
    ],
    mistakes: ["Dùng WEEKNUM mà không biết tuần đầu năm được tính khác ISOWEEKNUM.", "Cột tuần là số nên sắp xếp sai khi là chữ."],
    summary: ["Cột tuần trong bảng Ngày.", "Kết hợp lọc tuần và ca."],
  },
];
