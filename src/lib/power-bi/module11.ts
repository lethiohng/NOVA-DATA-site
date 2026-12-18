import type { PowerBiLesson } from "./types";

/* Module 11: Phân tích và kể câu chuyện dữ liệu. Dữ liệu mẫu: báo cáo sản lượng và KPI đã xây ở các module trước. */

export const module11: PowerBiLesson[] = [
  {
    id: "75",
    module: 11,
    title: "Cấu trúc một câu chuyện dữ liệu",
    minutes: 40,
    objectives: ["Nêu được cấu trúc ba phần của một câu chuyện dữ liệu.", "Viết tiêu đề trang theo kết luận."],
    prerequisites: "Module 10 của khóa Power BI.",
    explanation: [
      "Một câu chuyện dữ liệu có ba phần: tình huống (điều đang xảy ra), phát hiện (điều dữ liệu cho thấy), hành động (việc nên làm).",
      "Tiêu đề trang nên là kết luận, như 'Dây chuyền B tăng NG tuần này', thay vì 'Báo cáo NG'.",
      "Mỗi trang chỉ nên có một thông điệp chính.",
    ],
    factory: "Trước cuộc họp sản xuất, trưởng bộ phận cần biết điểm cần xử lý trong một trang, không phải 20 biểu đồ.",
    practice: [
      { question: "Viết tiêu đề trang theo kết luận cho biểu đồ tỷ lệ NG theo dây chuyền.", hint: "Nêu dây chuyền và xu hướng cụ thể.", solution: "Ví dụ: 'LINE-A có tỷ lệ NG cao nhất tuần 33, cần kiểm tra ca Night'." },
    ],
    mistakes: ["Tiêu đề chung chung không nói kết luận.", "Một trang chứa quá nhiều thông điệp."],
    summary: ["Tình huống, phát hiện và hành động.", "Tiêu đề là kết luận."],
  },
  {
    id: "76",
    module: 11,
    title: "Ghi chú, chú thích và trả lời câu hỏi từ quản lý",
    minutes: 35,
    objectives: ["Thêm chú thích để giải thích con số bất thường.", "Chuẩn bị trả lời câu hỏi thường gặp."],
    prerequisites: "Bài 75 của module này.",
    explanation: [
      "Chú thích (text box) giải thích vì sao một con số cao hoặc thấp, ví dụ do bảo trì máy.",
      "Khi người xem hỏi vì sao có một con số, hãy trả lời bằng dữ liệu: nêu ngày, ca và nguyên nhân đã biết.",
      "Ghi lại các câu hỏi thường gặp để thêm vào báo cáo lần sau.",
    ],
    factory: "Sản lượng ngày 15 giảm mạnh vì máy bảo trì. Chú thích giải thích để người xem không hiểu nhầm là lỗi dữ liệu.",
    practice: [
      { question: "Viết một chú thích giải thích sản lượng giảm vào ngày 15 do bảo trì.", hint: "Nêu ngày, nguyên nhân và tác động.", solution: "Ví dụ: 'Ngày 15: giảm do bảo trì máy đóng gói 4 giờ theo lịch PM.'" },
    ],
    mistakes: ["Không giải thích con số bất thường, người xem cho là lỗi.", "Chú thích dài và khó đọc."],
    summary: ["Chú thích giải thích số bất thường.", "Trả lời câu hỏi bằng dữ liệu cụ thể."],
  },
];
