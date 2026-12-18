import type { PbiLesson } from "./types";

/* Module 7: Thiết kế báo cáo và phân tích. Kết quả: dashboard hoàn thiện. */

export const module7: PbiLesson[] = [
  {
    id: "7.1",
    module: 7,
    title: "Bố cục dashboard",
    minutes: 35,
    objectives: [
      "Sắp xếp được bố cục một trang: KPI ở trên, xu hướng ở giữa, chi tiết ở dưới.",
      "Căn chỉnh và nhóm các hình để trang dễ đọc.",
    ],
    concept: [
      "Người quản lý thường đọc từ trên xuống. Đặt KPI quan trọng nhất ở trên cùng, biểu đồ xu hướng ở giữa, bảng chi tiết ở dưới.",
      "Dùng lưới (Snap to grid) và các đường căn chỉnh để các hình thẳng hàng. Quá nhiều hình trên một trang làm người xem mất tập trung.",
    ],
    example:
      "Trang Production Overview của NOVA: hàng trên là ba Card (Sản lượng, Achievement %, NG Rate). Giữa là biểu đồ đường xu hướng theo ngày. Dưới là Matrix NG Rate theo Line và Month. Slicer đặt ở cột bên trái.",
    steps: [
      "Tạo một trang mới, đặt tên 'Production Overview'. Bật View → Snap to grid.",
      "Đặt ba Card ở hàng trên, cùng chiều cao và chiều rộng.",
      "Đặt biểu đồ đường ở giữa, chiếm toàn bộ chiều rộng.",
      "Đặt Matrix ở dưới. Đặt ba slicer ở cột trái hoặc hàng trên cùng.",
    ],
    practice: [
      {
        question: "Vì sao KPI nên đặt ở trên cùng?",
        hint: "Người đọc nhìn vào đâu đầu tiên?",
        solution: "Vì người xem đọc từ trên xuống, KPI quan trọng nhất cần thấy ngay.",
      },
    ],
    quiz: [
      {
        question: "Vị trí hợp lý cho KPI chính trên dashboard là đâu?",
        options: ["Dưới cùng", "Trên cùng", "Ngoài trang", "Trong một tab ẩn"],
        answer: 1,
        explanation: "KPI nên đặt trên cùng vì người đọc nhìn thấy đầu tiên.",
      },
      {
        question: "Snap to grid giúp gì?",
        options: ["Căn các hình thẳng hàng", "Xóa dữ liệu", "Đổi màu", "Tăng tốc"],
        answer: 0,
        explanation: "Lưới giúp các hình căn thẳng và gọn.",
      },
      {
        question: "Quá nhiều hình trên một trang gây ra điều gì?",
        options: ["Làm người xem mất tập trung", "Làm dữ liệu đúng hơn", "Không ảnh hưởng", "Tăng KPI"],
        answer: 0,
        explanation: "Trang quá đông làm người đọc khó nắm ý chính.",
      },
      {
        question: "Thứ tự đọc hợp lý trên dashboard là gì?",
        options: ["KPI, xu hướng, chi tiết", "Chi tiết, KPI, xu hướng", "Ngẫu nhiên", "Bảng nhỏ nhất trước"],
        answer: 0,
        explanation: "Đi từ tổng quan (KPI), đến xu hướng, rồi chi tiết.",
      },
    ],
    summary: [
      "Đọc từ trên xuống: KPI, xu hướng, chi tiết.",
      "Dùng lưới để căn các hình thẳng hàng.",
    ],
  },
  {
    id: "7.2",
    module: 7,
    title: "Định dạng và định dạng có điều kiện",
    minutes: 40,
    objectives: [
      "Đặt màu và định dạng số cho biểu đồ và Card.",
      "Tạo định dạng có điều kiện để tô màu KPI theo trạng thái.",
    ],
    concept: [
      "Định dạng nên đơn giản và nhất quán: một bảng màu, số làm tròn hợp lý, phần trăm có một chữ số thập phân.",
      "Định dạng có điều kiện đổi màu theo giá trị. Ví dụ Achievement % từ 95% trở lên tô xanh, dưới 95% tô đỏ. Ngưỡng 95% là quy tắc cần ghi rõ.",
    ],
    example:
      "Achievement % của Line: nếu đạt từ 95%, ô hiển thị màu xanh; từ 90% đến dưới 95%, màu vàng; dưới 90%, màu đỏ. Người quản lý nhìn màu là biết dây chuyền nào cần chú ý.",
    steps: [
      "Chọn Card Achievement %. Vào Format → Data label, đặt định dạng phần trăm với một chữ số thập phân.",
      "Chọn Matrix NG Rate. Bấm mũi tên cột giá trị → Conditional formatting → Background color.",
      "Đặt quy tắc: nếu NG Rate lớn hơn hoặc bằng 3% tô đỏ, nhỏ hơn 3% tô xanh.",
      "Kiểm tra màu đổi đúng khi thay đổi slicer ngày.",
    ],
    practice: [
      {
        question: "Viết quy tắc định dạng có điều kiện: Achievement % từ 95% trở lên màu xanh, dưới 95% màu đỏ.",
        hint: "Dùng hộp thoại Conditional formatting với giá trị measure.",
        solution: "Nếu Achievement % >= 0.95 thì nền xanh; nếu < 0.95 thì nền đỏ.",
      },
    ],
    quiz: [
      {
        question: "Định dạng có điều kiện làm gì?",
        options: ["Đổi màu theo giá trị", "Xóa dữ liệu", "Đổi tên bảng", "Gửi báo cáo"],
        answer: 0,
        explanation: "Định dạng có điều kiện thay đổi màu theo quy tắc.",
      },
      {
        question: "Phần trăm nên hiển thị bao nhiêu chữ số thập phân?",
        options: ["Càng nhiều càng tốt", "Thường một chữ số, nhất quán", "Không hiển thị", "Luôn là số nguyên"],
        answer: 1,
        explanation: "Một chữ số thập phân nhất quán giúp đọc dễ.",
      },
      {
        question: "Ngưỡng 95% trong định dạng có điều kiện nên được làm sao?",
        options: ["Ghi rõ quy tắc để mọi người hiểu", "Giấu đi", "Đổi mỗi ngày", "Không cần"],
        answer: 0,
        explanation: "Quy tắc cần ghi rõ để kết quả có thể giải thích.",
      },
      {
        question: "Vì sao không nên dùng quá nhiều màu?",
        options: ["Làm khó đọc và mất ý nghĩa", "Làm dữ liệu sai", "Làm file nặng hơn nhiều", "Không ảnh hưởng"],
        answer: 0,
        explanation: "Quá nhiều màu làm khó nhận ra trạng thái quan trọng.",
      },
    ],
    summary: [
      "Định dạng đơn giản, nhất quán.",
      "Định dạng có điều kiện tô màu theo trạng thái với ngưỡng rõ ràng.",
    ],
  },
  {
    id: "7.3",
    module: 7,
    title: "Phân tích kinh doanh từ dashboard",
    minutes: 45,
    objectives: [
      "Dùng dashboard để trả lời câu hỏi quản lý về dây chuyền, sản phẩm, tháng và máy.",
      "Chọn được máy cần ưu tiên cải thiện dựa trên số liệu.",
    ],
    concept: [
      "Phân tích bắt đầu từ câu hỏi, không phải từ biểu đồ. Mỗi câu hỏi có một measure và một chiều so sánh.",
      "Một kết luận tốt có ba phần: con số, so sánh, và nguyên nhân có thể. Ví dụ: 'NG Rate của LINE-C là 4,2%, cao hơn trung bình 2,8%; phần lớn lỗi là Porosity trên máy M017.'",
    ],
    example:
      "Quản lý hỏi bốn câu: Line nào có sản lượng thấp? Sản phẩm nào có NG Rate cao? Tháng nào không đạt kế hoạch? Máy nào cần ưu tiên? Bạn dùng Matrix và Card để trả lời từng câu, rồi tóm tắt thành ba đề xuất.",
    steps: [
      "Viết bốn câu hỏi ra giấy. Với mỗi câu, ghi measure và chiều so sánh.",
      "Trên trang Production Overview, dùng slicer và Matrix để trả lời từng câu.",
      "Lọc tháng không đạt kế hoạch: đặt Achievement % nhỏ hơn 95% là điều kiện.",
      "Viết một đoạn kết luận ba câu cho mỗi câu hỏi.",
    ],
    practice: [
      {
        question: "Viết một kết luận ba phần về máy cần ưu tiên cải thiện (con số, so sánh, nguyên nhân có thể).",
        hint: "Dùng NG Rate của máy và so sánh với trung bình nhà máy.",
        solution: "Ví dụ mẫu: 'Máy M0xx có NG Rate là x%, cao hơn trung bình nhà máy y%; phần lớn lỗi là Z. Nên kiểm tra máy này trước.' Kết quả thực tế phụ thuộc vào số liệu.",
      },
    ],
    quiz: [
      {
        question: "Phân tích tốt bắt đầu từ đâu?",
        options: ["Từ câu hỏi kinh doanh", "Từ màu sắc", "Từ font chữ", "Từ tên file"],
        answer: 0,
        explanation: "Câu hỏi quyết định measure và chiều so sánh.",
      },
      {
        question: "Kết luận tốt gồm những phần nào?",
        options: ["Con số, so sánh, nguyên nhân có thể", "Chỉ con số", "Chỉ màu", "Chỉ tên người làm"],
        answer: 0,
        explanation: "Kết luận có số, so sánh và nguyên nhân giả định để kiểm tra.",
      },
      {
        question: "Để tìm tháng không đạt kế hoạch, bạn lọc Achievement % thế nào?",
        options: ["Nhỏ hơn 95%", "Bằng 0", "Lớn hơn 0", "Không lọc"],
        answer: 0,
        explanation: "Đạt dưới 95% là không đạt theo quy tắc của khóa.",
      },
      {
        question: "Vì sao cần so sánh khi kết luận về một máy?",
        options: ["Để biết máy đó tốt hay xấu so với mức chung", "Để đổi màu", "Để xóa máy", "Không cần"],
        answer: 0,
        explanation: "Một con số chỉ có nghĩa khi so với mức chung.",
      },
    ],
    summary: [
      "Bắt đầu từ câu hỏi, chọn measure và chiều so sánh.",
      "Kết luận: con số, so sánh, nguyên nhân có thể để kiểm tra.",
    ],
  },
];
