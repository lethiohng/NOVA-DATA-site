import type { PowerBiLesson } from "./types";

/* Module 12: Xuất bản và chia sẻ. Thao tác trên Power BI Service. */

export const module12: PowerBiLesson[] = [
  {
    id: "77",
    module: 12,
    title: "Workspace và vai trò",
    minutes: 35,
    objectives: ["Hiểu workspace là nơi lưu và cộng tác báo cáo.", "Phân biệt các vai trò Admin, Member, Contributor, Viewer."],
    prerequisites: "Module 11 của khóa Power BI.",
    explanation: [
      "Workspace là không gian trên Power BI Service chứa báo cáo, dataset và dashboard của một nhóm.",
      "Admin quản lý workspace. Member và Contributor tạo và sửa nội dung. Viewer chỉ xem.",
      "Chọn vai trò theo nhu cầu: người xây báo cáo là Contributor, người xem là Viewer.",
    ],
    factory: "Nhóm BI sản xuất có workspace riêng. Quản lý xưởng chỉ được cấp quyền Viewer để tránh sửa nhầm.",
    practice: [
      { question: "Người chỉ cần xem báo cáo nên được cấp vai trò nào?", hint: "Vai trò không được sửa.", solution: "Viewer." },
    ],
    mistakes: ["Cấp quyền Admin cho người chỉ cần xem.", "Đặt báo cáo quan trọng vào workspace cá nhân."],
    summary: ["Workspace là không gian cộng tác.", "Cấp vai trò theo nhu cầu tối thiểu."],
  },
  {
    id: "78",
    module: 12,
    title: "Xuất bản báo cáo lên Power BI Service",
    minutes: 35,
    objectives: ["Xuất bản báo cáo từ Desktop lên Service.", "Mở báo cáo trên trình duyệt."],
    prerequisites: "Bài 77 của module này.",
    explanation: [
      "Trong Power BI Desktop, chọn Publish và chọn workspace đích.",
      "Sau khi xuất bản, báo cáo và dataset xuất hiện trên Service.",
      "Mỗi lần thay đổi, cần xuất bản lại để Service có phiên bản mới.",
    ],
    factory: "Sau khi hoàn thành báo cáo sản lượng, nhóm BI xuất bản lên workspace Sản xuất để quản lý xem trên trình duyệt.",
    practice: [
      { question: "Mô tả các bước xuất bản báo cáo từ Desktop.", hint: "Nút Publish trên thanh công cụ.", solution: "Home → Publish → chọn workspace → chờ thông báo thành công → mở liên kết trên Service." },
    ],
    mistakes: ["Quên xuất bản lại sau khi sửa.", "Xuất bản vào workspace sai."],
    summary: ["Publish đưa báo cáo lên Service.", "Xuất bản lại sau mỗi thay đổi."],
  },
  {
    id: "79",
    module: 12,
    title: "Làm mới dữ liệu theo lịch",
    minutes: 40,
    objectives: ["Đặt lịch làm mới cho dataset.", "Kiểm tra lần làm mới gần nhất."],
    prerequisites: "Bài 78 của module này.",
    explanation: [
      "Dataset trên Service cần được làm mới để cập nhật dữ liệu mới. Cài đặt Scheduled refresh trong phần Settings của dataset.",
      "Đặt giờ làm mới sau khi file xuất hoặc cơ sở dữ liệu cập nhật xong.",
      "Nếu nguồn là file trên máy cá nhân, cần cổng dữ liệu (gateway) để Service đọc được.",
    ],
    factory: "File sản lượng được xuất lúc 6 giờ 00. Đặt làm mới lúc 6 giờ 15 để báo cáo có dữ liệu mới.",
    practice: [
      { question: "Đặt làm mới lúc 6 giờ 15 mỗi ngày. Bước này nằm ở đâu?", hint: "Phần Settings của dataset trên Service.", solution: "Workspace → dataset → Settings → Scheduled refresh → bật và đặt 06:15 hằng ngày." },
    ],
    mistakes: ["Đặt làm mới trước khi file xuất xong.", "Dùng file trên máy cá nhân mà không có cổng dữ liệu."],
    summary: ["Scheduled refresh giữ dữ liệu mới.", "Đặt giờ sau khi nguồn cập nhật."],
  },
  {
    id: "80",
    module: 12,
    title: "Row-level security: mỗi quản lý chỉ thấy dây chuyền của mình",
    minutes: 45,
    objectives: ["Hiểu row-level security (RLS) là lọc dữ liệu theo người xem.", "Tạo một vai trò RLS đơn giản."],
    prerequisites: "Bài 79 và module 6 của khóa Power BI.",
    explanation: [
      "RLS giới hạn dòng dữ liệu mỗi người được thấy. Ví dụ quản lý LINE-A chỉ thấy dòng của LINE-A.",
      "Trong Desktop, Modeling → Manage roles tạo vai trò và đặt điều kiện lọc trên bảng dimension.",
      "Trên Service, gán người dùng vào vai trò trong phần Security của dataset.",
    ],
    factory: "Quản lý mỗi dây chuyền chỉ được xem sản lượng của dây chuyền mình phụ trách.",
    practice: [
      { question: "Tạo vai trò RLS 'LINE-A' với điều kiện lọc Dim_DayChuyen[line_code] = \"LINE-A\".", hint: "Modeling → Manage roles → New.", solution: "Manage roles → New → đặt tên LINE-A → chọn bảng Dim_DayChuyen → nhập [line_code] = \"LINE-A\"." },
    ],
    mistakes: ["Đặt điều kiện trên bảng fact thay vì dimension, lọc không đúng.", "Quên gán người dùng vào vai trò trên Service."],
    summary: ["RLS lọc dòng theo người xem.", "Tạo vai trò trong Desktop, gán trên Service."],
  },
  {
    id: "81",
    module: 12,
    title: "Tạo app và chia sẻ có kiểm soát",
    minutes: 40,
    objectives: ["Đóng gói báo cáo thành app để chia sẻ.", "Chọn cách chia sẻ phù hợp với quyền truy cập."],
    prerequisites: "Bài 77 đến 80 của module này.",
    explanation: [
      "App gom báo cáo và dashboard đã chọn thành một gói, chỉ cho người được cấp quyền xem.",
      "Chia sẻ trực tiếp một báo cáo phù hợp với nhóm nhỏ. App phù hợp với nhiều người và cần giao diện thống nhất.",
      "Luôn kiểm tra quyền trước khi chia sẻ link ra ngoài nhóm.",
    ],
    factory: "Toàn bộ quản lý xưởng nhận một app gồm bốn trang báo cáo. Mỗi người vẫn được lọc theo RLS.",
    practice: [
      { question: "Chọn cách chia sẻ cho năm quản lý cần cùng một bộ báo cáo, và giải thích lý do.", hint: "Nghĩ đến số người và sự thống nhất giao diện.", solution: "Tạo app và cấp quyền cho năm quản lý; app giúp họ có cùng bộ báo cáo, còn RLS lọc đúng dữ liệu của từng người." },
    ],
    mistakes: ["Chia sẻ link báo cáo cho người ngoài nhóm mà chưa kiểm tra quyền.", "Quên cập nhật app sau khi sửa báo cáo."],
    summary: ["App gom báo cáo cho nhiều người.", "Kiểm tra quyền trước khi chia sẻ."],
  },
];
