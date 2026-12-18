import type { PowerBiLesson } from "./types";

/* Module 13: Kết nối PostgreSQL và dữ liệu thực hành. Dữ liệu: 15 bảng NOVA MANUFACTURING trên PostgreSQL (Supabase hoặc PostgreSQL cục bộ). */

export const module13: PowerBiLesson[] = [
  {
    id: "82",
    module: 13,
    title: "Chuẩn bị: PostgreSQL và bộ dữ liệu NOVA",
    minutes: 40,
    objectives: [
      "Hiểu Supabase là PostgreSQL đám mây, nên Power BI kết nối được như mọi PostgreSQL khác.",
      "Chọn một trong hai cách có dữ liệu NOVA để thực hành.",
    ],
    prerequisites: "Bài 8 (kết nối nguồn dữ liệu trong Power Query) và khóa SQL Basic.",
    explanation: [
      "Supabase là nền tảng xây trên PostgreSQL. Power BI dùng bộ kết nối PostgreSQL để đọc dữ liệu từ đó, giống như đọc từ một máy chủ PostgreSQL bất kỳ.",
      "Bộ dữ liệu NOVA MANUFACTURING gồm 15 bảng, khoảng 28.900 dòng: sản lượng, đơn hàng, máy, dừng máy, kiểm tra chất lượng. File tạo bảng và dữ liệu nằm trong public/data/manufacturing.sql.",
      "Có hai cách để thực hành. Cách 1: tự tạo PostgreSQL riêng (Supabase của bạn hoặc PostgreSQL cài trên máy), rồi chạy manufacturing.sql. Đây là cách an toàn nhất vì không cần mật khẩu của ai. Cách 2: dùng tài khoản chỉ đọc do NOVA cấp, với quyền đọc 15 bảng sản xuất và không có quyền ghi.",
      "Không bao giờ dùng khóa service role hoặc mật khẩu quản trị của database để làm báo cáo. Tài khoản đọc riêng giúp giới hạn rủi ro nếu file báo cáo bị chia sẻ nhầm.",
    ],
    factory: "Đội BI của xưởng được cấp một tài khoản chỉ đọc vào kho dữ liệu sản xuất. Họ xây báo cáo trên Power BI Desktop, không thể sửa hay xóa dữ liệu gốc.",
    practice: [
      {
        question: "Nêu hai lý do nên dùng tài khoản chỉ đọc thay vì tài khoản quản trị khi kết nối Power BI.",
        hint: "Nghĩ đến việc file báo cáo có thể được chia sẻ, và việc sai sót khi kéo thả có thể ghi đè dữ liệu.",
        solution: "Giới hạn quyền: không thể ghi hoặc xóa dữ liệu, kể cả khi thao tác sai; nếu thông tin kết nối bị lộ, phạm vi thiệt hại chỉ là đọc 15 bảng sản xuất.",
      },
      {
        question: "Sau khi chạy manufacturing.sql trên PostgreSQL của bạn, bảng nào có số dòng nhiều nhất và có bao nhiêu dòng?",
        hint: "Chạy SELECT COUNT(*) trên từng bảng lớn, ví dụ production_records.",
        solution: "production_records có 17.208 dòng, là bảng lớn nhất; machine_cycles 8.604 dòng; material_transactions 828 dòng.",
      },
    ],
    mistakes: [
      "Dùng mật khẩu quản trị của database trong Power BI, rồi chia sẻ file .pbix có lưu mật khẩu.",
      "Thử kết nối khi chưa chạy manufacturing.sql, nên Navigator hiện bảng trống hoặc không thấy bảng nào.",
    ],
    summary: [
      "Supabase là PostgreSQL, Power BI kết nối như PostgreSQL thường.",
      "Dùng tài khoản chỉ đọc; không dùng khóa hoặc mật khẩu quản trị.",
    ],
  },
  {
    id: "83",
    module: 13,
    title: "Kết nối Power BI Desktop với PostgreSQL",
    minutes: 45,
    objectives: [
      "Kết nối Power BI Desktop với PostgreSQL bằng Get data.",
      "Chọn đúng bảng trong Navigator và tải vào mô hình.",
    ],
    prerequisites: "Bài 82 của module này. Đã cài Power BI Desktop.",
    explanation: [
      "Chọn Home → Get data → PostgreSQL database. Nhập Server (máy chủ và cổng, ví dụ host:5432) và Database (tên cơ sở dữ liệu, thường là postgres với Supabase).",
      "Chọn Data connectivity mode là Import để dữ liệu được tải về mô hình, giống như file CSV. Chọn DirectQuery chỉ khi cần dữ liệu luôn mới và có kiến thức về hiệu năng.",
      "Ở cửa sổ đăng nhập, chọn Database, nhập tên người dùng và mật khẩu của tài khoản đọc. Navigator hiện danh sách bảng: tick production_records, production_orders, production_lines, machines, products, shifts rồi bấm Load hoặc Transform Data.",
      "Nếu máy chủ yêu cầu SSL, bật mã hóa trong cài đặt nguồn dữ liệu. Thông tin host, cổng và tên người dùng lấy từ phần kết nối của nền tảng PostgreSQL bạn dùng.",
    ],
    factory: "Đội BI kéo sáu bảng vào Power BI Desktop, rồi dựng lại mô hình sao từ bài 12 đến 15 trên dữ liệu thật.",
    practice: [
      {
        question: "Kết nối và tải bảng production_records vào mô hình. Sau khi tải, đếm số dòng bằng một measure COUNTROWS.",
        hint: "Get data → PostgreSQL database → chọn bảng trong Navigator → Load. Measure: Số dòng = COUNTROWS(production_records).",
        solution: "Trên bộ dữ liệu NOVA, COUNTROWS(production_records) cho 17.208 dòng. Nếu khác, kiểm tra xem đã chạy đủ manufacturing.sql chưa.",
      },
      {
        question: "Vì sao nên chọn Import thay vì DirectQuery khi học?",
        hint: "Nghĩ đến tốc độ khi kéo thả biểu đồ và số truy vấn gửi tới máy chủ.",
        solution: "Import tải dữ liệu một lần vào mô hình nên biểu đồ nhanh và dễ học; DirectQuery gửi truy vấn mỗi lần tương tác, chậm hơn và có giới hạn hàm DAX.",
      },
    ],
    mistakes: [
      "Chọn sai cổng hoặc tên database, Power BI báo không kết nối được.",
      "Lưu mật khẩu trong file .pbix rồi gửi cho người khác.",
    ],
    summary: [
      "Get data → PostgreSQL database; nhập Server, Database và thông tin đăng nhập.",
      "Import cho học tập; chọn đúng bảng trong Navigator.",
    ],
  },
  {
    id: "84",
    module: 13,
    title: "Lấy dữ liệu tổng hợp bằng SQL và làm mới từ PostgreSQL",
    minutes: 50,
    objectives: [
      "Viết câu lệnh SQL trong Power BI để lấy sản lượng theo dây chuyền, ca và ngày.",
      "Đặt lịch làm mới cho nguồn PostgreSQL sau khi xuất bản.",
    ],
    prerequisites: "Bài 83 của module này và khóa SQL Basic (JOIN, GROUP BY).",
    explanation: [
      "Trong bước kết nối, mở Advanced options và điền câu lệnh vào SQL statement. Power BI chỉ nhận dữ liệu từ kết quả câu lệnh đó.",
      "Câu lệnh tổng hợp ở phía máy chủ giảm lượng dữ liệu tải về. Ví dụ tổng sản lượng theo dây chuyền, ca và ngày chỉ trả về vài trăm dòng thay vì hàng chục nghìn.",
      "Sau khi xuất bản lên Power BI Service, nguồn PostgreSQL cần thông tin đăng nhập được lưu trên Service. Đặt Scheduled refresh như bài 79 để dữ liệu tự cập nhật.",
      "Kiểm tra Network restrictions trong cài đặt Supabase nếu Service không kết nối được. Với PostgreSQL trên máy riêng, cần cổng dữ liệu (gateway).",
    ],
    factory: "Trưởng ca cần sản lượng tốt và NG theo dây chuyền, ca và ngày mỗi sáng. Câu lệnh tổng hợp trả về đúng bảng đó, và lịch làm mới lúc 6 giờ 15 cập nhật báo cáo.",
    practice: [
      {
        question: "Viết câu lệnh SQL trong Power BI lấy sản lượng tốt và NG theo mã dây chuyền, tên ca và ngày làm việc.",
        hint: "Nối production_records với production_orders, production_lines và shifts; GROUP BY mã dây chuyền, tên ca và DATE(record_time).",
        solution: "SELECT l.line_code, s.shift_name, DATE(r.record_time) AS work_date, SUM(r.good_qty) AS good_qty, SUM(r.ng_qty) AS ng_qty, SUM(r.total_qty) AS total_qty FROM production_records r JOIN production_orders o ON o.order_id = r.order_id JOIN production_lines l ON l.line_id = o.line_id JOIN shifts s ON s.shift_id = r.shift_id GROUP BY l.line_code, s.shift_name, DATE(r.record_time);",
      },
      {
        question: "Sau khi xuất bản, đặt làm mới tự động mỗi ngày lúc 6 giờ 15. Các bước thực hiện ở đâu?",
        hint: "Workspace → dataset → Settings. Nhớ nhập thông tin đăng nhập cho nguồn PostgreSQL.",
        solution: "Trên Power BI Service: workspace → dataset → Settings → Data source credentials (nhập lại tài khoản đọc) → Scheduled refresh → bật và đặt 06:15 hằng ngày.",
      },
    ],
    mistakes: [
      "Kéo toàn bộ bảng production_records về rồi tổng hợp trong Power BI, làm mô hình nặng và chậm.",
      "Chia sẻ thông tin đăng nhập trong file hoặc trong nhóm chat thay vì nhập trên Service.",
    ],
    summary: [
      "Advanced options → SQL statement để tổng hợp ở máy chủ.",
      "Lưu thông tin đăng nhập trên Service và đặt Scheduled refresh.",
    ],
  },
];
