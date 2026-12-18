import type { PbiLesson } from "./types";

/* Module 8: Xuất bản và dự án cuối. Kết quả: portfolio dashboard sản xuất. */

export const module8: PbiLesson[] = [
  {
    id: "8.1",
    module: 8,
    title: "Xuất bản lên Power BI Service",
    minutes: 30,
    objectives: [
      "Xuất bản được báo cáo từ Power BI Desktop lên Service.",
      "Biết vì sao cần đăng nhập và chọn workspace.",
    ],
    concept: [
      "Publish gửi báo cáo (.pbix) và mô hình dữ liệu lên Power BI Service. Bạn chọn một workspace làm nơi lưu.",
      "Sau khi xuất bản, báo cáo hiển thị trên trình duyệt. Dữ liệu có thể cần cấu hình nguồn và làm mới theo lịch (xem bài 8.2).",
    ],
    example:
      "Bạn xuất bản báo cáo NOVA Production Overview vào workspace 'Nova Manufacturing'. Quản lý mở trình duyệt, vào workspace và thấy báo cáo.",
    steps: [
      "Trong Power BI Desktop, bấm Home → Publish. Đăng nhập bằng tài khoản Power BI.",
      "Chọn workspace (ví dụ 'Nova Manufacturing') và bấm Select.",
      "Chờ thông báo thành công, bấm 'Open in Power BI' để mở báo cáo trên Service.",
    ],
    practice: [
      {
        question: "Ghi lại tên workspace bạn đã chọn và đường dẫn báo cáo sau khi xuất bản.",
        hint: "Xem thông báo sau khi publish.",
        solution: "Tên workspace bạn đã chọn và báo cáo hiển thị trong workspace đó.",
      },
    ],
    quiz: [
      {
        question: "Publish gửi gì lên Power BI Service?",
        options: ["Báo cáo và mô hình dữ liệu", "Chỉ ảnh", "Chỉ email", "Chỉ ghi chú"],
        answer: 0,
        explanation: "Publish đưa báo cáo và mô hình lên Service.",
      },
      {
        question: "Workspace là gì?",
        options: ["Nơi lưu và quản lý báo cáo trên Service", "Một loại biểu đồ", "Một cột dữ liệu", "Một bảng DAX"],
        answer: 0,
        explanation: "Workspace là nơi lưu và cộng tác trên Service.",
      },
      {
        question: "Bạn mở báo cáo đã xuất bản ở đâu?",
        options: ["Trên Power BI Service trong trình duyệt", "Trong Notepad", "Trong Word", "Không mở được"],
        answer: 0,
        explanation: "Báo cáo đã xuất bản xem được trên Service.",
      },
      {
        question: "Sau khi xuất bản, dữ liệu có cần làm mới không?",
        options: ["Không bao giờ", "Có thể cần cấu hình và làm mới theo lịch", "Chỉ khi xóa file", "Chỉ với CSV"],
        answer: 1,
        explanation: "Cần cấu hình nguồn và làm mới để dữ liệu luôn mới.",
      },
    ],
    summary: [
      "Home → Publish, chọn workspace, mở trên Service.",
      "Dữ liệu trên Service cần cấu hình và làm mới để cập nhật.",
    ],
  },
  {
    id: "8.2",
    module: 8,
    title: "Chia sẻ và workspace",
    minutes: 30,
    objectives: [
      "Hiểu vai trò của workspace và các quyền cơ bản.",
      "Chia sẻ được báo cáo cho một người khác trong workspace.",
    ],
    concept: [
      "Workspace có các vai trò như Admin, Member, Contributor và Viewer. Vai trò quyết định người dùng được xem, sửa hay quản lý.",
      "Chia sẻ báo cáo cho người dùng cụ thể hoặc tạo app để phát hành cho nhiều người. Các tính năng chia sẻ và cấp phép có thể yêu cầu tài khoản hoặc license phù hợp.",
      "Làm mới theo lịch (scheduled refresh) cập nhật dữ liệu trên Service. Với nguồn Excel đặt trên OneDrive hoặc SharePoint, cần cấu hình đăng nhập cho nguồn dữ liệu.",
    ],
    example:
      "Quản lý nhà máy là Viewer trong workspace Nova Manufacturing: chỉ xem. Trưởng ca là Contributor: có thể sửa nội dung. Trưởng bộ phận BI là Admin: quản lý toàn bộ workspace.",
    steps: [
      "Mở workspace trên Service. Bấm Access (hoặc Manage access) để xem danh sách người dùng.",
      "Thêm một người dùng với vai trò Viewer. Ghi lại vai trò.",
      "Nếu cần, bật làm mới theo lịch trong cài đặt của bộ dữ liệu (Settings → Scheduled refresh).",
    ],
    practice: [
      {
        question: "Vai trò nào chỉ được xem báo cáo, không được sửa?",
        hint: "Tên vai trò thường có chữ 'View'.",
        solution: "Viewer.",
      },
    ],
    quiz: [
      {
        question: "Vai trò Viewer có quyền gì?",
        options: ["Chỉ xem", "Xem và sửa", "Quản lý workspace", "Xóa workspace"],
        answer: 0,
        explanation: "Viewer chỉ xem báo cáo.",
      },
      {
        question: "Làm mới theo lịch dùng để làm gì?",
        options: ["Cập nhật dữ liệu trên Service tự động", "Đổi màu", "Xóa dữ liệu", "Tạo biểu đồ"],
        answer: 0,
        explanation: "Làm mới theo lịch giữ dữ liệu trên Service luôn mới.",
      },
      {
        question: "Vì sao cần cân nhắc tính năng chia sẻ và license?",
        options: ["Vì có thể yêu cầu tài khoản hoặc license phù hợp", "Vì không có tính năng", "Vì miễn phí tuyệt đối", "Không cần"],
        answer: 0,
        explanation: "Một số tính năng chia sẻ và cộng tác cần license phù hợp.",
      },
      {
        question: "Workspace dùng để làm gì?",
        options: ["Quản lý báo cáo và quyền truy cập", "Vẽ biểu đồ", "Viết DAX", "Nhập dữ liệu thô"],
        answer: 0,
        explanation: "Workspace tập trung báo cáo và quyền truy cập trên Service.",
      },
    ],
    summary: [
      "Vai trò workspace quyết định quyền xem và sửa.",
      "Làm mới theo lịch giữ dữ liệu cập nhật.",
    ],
  },
  {
    id: "8.3",
    module: 8,
    title: "Dự án cuối: Manufacturing Dashboard",
    minutes: 60,
    objectives: [
      "Hoàn thành một Manufacturing Dashboard từ dữ liệu thô đến báo cáo đã xuất bản.",
      "Tự kiểm tra được chất lượng của dự án theo danh sách tiêu chí.",
    ],
    concept: [
      "Dự án cuối gom toàn bộ khóa học: làm sạch (Module 3), mô hình sao (Module 4), KPI (Module 5), trực quan (Module 6), thiết kế và phân tích (Module 7), xuất bản (Module 8).",
      "Danh sách tự kiểm tra: dữ liệu đã làm sạch và đối chiếu số dòng; mô hình có relationship đúng và Date table; có đủ 5 KPI; dashboard có KPI ở trên và slicer ngày, sản phẩm, máy; có ít nhất một kết luận bằng số.",
    ],
    example:
      "Sản phẩm cuối: file NOVA_Manufacturing_Dashboard.pbix, đã xuất bản vào workspace, có một đoạn kết luận ba câu trả lời bốn câu hỏi của quản lý ở bài 7.3.",
    steps: [
      "Kiểm tra Production_Cleaned: số dòng khớp với tổng ba file tháng sau khi đã xóa dòng trống.",
      "Kiểm tra mô hình: mọi relationship là many to one, single; Dim_Date đã được đánh dấu Date table.",
      "Kiểm tra 5 KPI: Total Production, Total Plan, Total NG, Achievement %, NG Rate.",
      "Kiểm tra trang Production Overview: ba Card, một biểu đồ đường, một biểu đồ thanh, một Matrix, ba slicer.",
      "Xuất bản và mở trên Service. Chụp màn hình trang để lưu vào portfolio.",
    ],
    practice: [
      {
        question: "Liệt kê ba tiêu chí bạn đã kiểm tra và kết quả của từng tiêu chí.",
        hint: "Lấy từ danh sách tự kiểm tra ở phần khái niệm.",
        solution: "Ví dụ: số dòng khớp (đạt); relationship many to one (đạt); có đủ 5 KPI (đạt). Ghi kết quả thực tế của bạn.",
      },
    ],
    quiz: [
      {
        question: "Bước nào đầu tiên trong dự án cuối?",
        options: ["Kiểm tra dữ liệu đã làm sạch và số dòng", "Xuất bản", "Đổi màu", "In ra giấy"],
        answer: 0,
        explanation: "Dữ liệu sạch và đối chiếu số dòng là nền của mọi bước sau.",
      },
      {
        question: "Dashboard đạt yêu cầu cần có bao nhiêu KPI?",
        options: ["1", "3", "5", "10"],
        answer: 2,
        explanation: "Dự án yêu cầu 5 KPI: Total Production, Total Plan, Total NG, Achievement %, NG Rate.",
      },
      {
        question: "Dashboard cần có slicer nào?",
        options: ["Ngày, sản phẩm, máy", "Màu, font, logo", "Tên tác giả", "Không cần"],
        answer: 0,
        explanation: "Ba slicer ngày, sản phẩm và máy là yêu cầu của dự án.",
      },
      {
        question: "Vì sao dự án cần có ít nhất một kết luận bằng số?",
        options: ["Để thể hiện phân tích, không chỉ hình ảnh", "Để làm file nặng hơn", "Không cần", "Để đổi màu"],
        answer: 0,
        explanation: "Dashboard tốt không chỉ đẹp mà còn trả lời được câu hỏi bằng số.",
      },
    ],
    summary: [
      "Dự án cuối gom toàn bộ kiến thức của khóa học.",
      "Dùng danh sách tự kiểm tra trước khi xuất bản.",
    ],
  },
];
