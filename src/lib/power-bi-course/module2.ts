import type { PbiLesson } from "./types";

/* Module 2: Kết nối dữ liệu. Kết quả: import được bộ dữ liệu nhà máy NOVA. */

export const module2: PbiLesson[] = [
  {
    id: "2.1",
    module: 2,
    title: "Hiểu các nguồn dữ liệu",
    minutes: 25,
    objectives: [
      "Phân biệt được Excel, CSV và SQL về cấu trúc và cách dùng.",
      "Chọn đúng nguồn dữ liệu cho một câu hỏi kinh doanh.",
    ],
    concept: [
      "Excel (.xlsx) có thể chứa nhiều sheet, định dạng ô, công thức và bảng. Khi import, Power BI đọc từng sheet như một bảng.",
      "CSV là file văn bản thuần, mỗi dòng là một bản ghi và các cột ngăn cách bằng dấu phẩy. CSV nhẹ, dễ chia sẻ, nhưng không có kiểu dữ liệu và công thức.",
      "SQL là cơ sở dữ liệu quan hệ (SQL Server, PostgreSQL, ...). Dữ liệu lớn và luôn cập nhật thường nằm ở đây. Power BI kết nối trực tiếp và có thể lọc ngay trên máy chủ.",
    ],
    example:
      "NOVA có Production_Jul.xlsx (sản lượng tháng 7), Machine.csv (danh sách máy) và cơ sở dữ liệu sản xuất đầy đủ. Với câu hỏi 'sản lượng theo tháng', bạn dùng file Excel. Với danh sách máy đơn giản, dùng CSV. Với dữ liệu cập nhật hằng ngày, dùng SQL.",
    steps: [
      "Mở thư mục dữ liệu của khóa học và liệt kê các file: Production_Jul.xlsx, Machine.csv, Product.xlsx.",
      "Ghi vào một ô ghi chú: loại file, số dòng ước lượng, và có cập nhật thường xuyên không.",
    ],
    practice: [
      {
        question: "Nguồn nào phù hợp nhất để lấy dữ liệu cập nhật hằng ngày từ hệ thống sản xuất?",
        hint: "Dữ liệu lớn và luôn thay đổi thường nằm trong cơ sở dữ liệu.",
        solution: "SQL (cơ sở dữ liệu quan hệ), vì có thể kết nối trực tiếp và làm mới theo lịch.",
      },
    ],
    quiz: [
      {
        question: "CSV khác Excel ở điểm nào?",
        options: ["CSV có nhiều sheet", "CSV là văn bản thuần, không có công thức và sheet", "CSV không mở được", "CSV luôn lớn hơn"],
        answer: 1,
        explanation: "CSV là văn bản thuần, mỗi dòng là một bản ghi; không có sheet hay công thức.",
      },
      {
        question: "Excel có thể chứa điều gì mà CSV không có?",
        options: ["Dòng dữ liệu", "Nhiều sheet và công thức", "Tiêu đề cột", "Dấu phẩy"],
        answer: 1,
        explanation: "Excel có nhiều sheet, công thức và định dạng; CSV chỉ có chữ và dấu phân cách.",
      },
      {
        question: "Nguồn nào phù hợp với dữ liệu lớn và luôn cập nhật?",
        options: ["File Word", "Cơ sở dữ liệu SQL", "Ảnh chụp màn hình", "Ghi chú tay"],
        answer: 1,
        explanation: "Cơ sở dữ liệu SQL xử lý dữ liệu lớn và có thể cập nhật liên tục.",
      },
      {
        question: "Khi mở Power BI, Excel được đọc theo đơn vị nào?",
        options: ["Từng ô riêng lẻ", "Từng sheet, mỗi sheet như một bảng", "Từng màu", "Từng công thức"],
        answer: 1,
        explanation: "Power BI đọc mỗi sheet (hoặc bảng) như một bảng dữ liệu.",
      },
    ],
    summary: [
      "Excel: nhiều sheet, phù hợp file vừa và nhỏ.",
      "CSV: văn bản thuần, nhẹ, dễ chia sẻ.",
      "SQL: dữ liệu lớn, cập nhật thường xuyên, kết nối trực tiếp.",
    ],
  },
  {
    id: "2.2",
    module: 2,
    title: "Import dữ liệu từ Excel",
    minutes: 35,
    objectives: [
      "Import được file Production_Jul.xlsx vào Power BI Desktop.",
      "Chọn đúng sheet và nhận biết các bảng đã tải.",
    ],
    concept: [
      "Khi chọn Get data → Excel workbook, Power BI mở hộp thoại Navigator. Navigator liệt kê các sheet và bảng trong file. Bạn tick sheet cần dùng rồi bấm Load hoặc Transform data.",
      "Load tải dữ liệu vào mô hình ngay. Transform data mở Power Query để làm sạch trước khi tải. Ở module này bạn chọn Load để làm quen; module 3 sẽ dùng Transform data.",
    ],
    example:
      "Bạn import Production_Jul.xlsx. Navigator hiện sheet 'Production'. Bạn tick sheet này và chọn Transform data để chuẩn bị cho module 3. File này có khoảng 1.650 dòng sản xuất của tháng 7, kèm một số dòng trống mà bạn sẽ xóa sau.",
    steps: [
      "Trong Power BI Desktop, vào Home → Get data → Excel workbook.",
      "Chọn file Production_Jul.xlsx trong thư mục khóa học.",
      "Trong Navigator, tick sheet Production. Xem phần xem trước (preview) để thấy các cột: Record ID, Date, Shift, Line, Machine ID, Product Name, Actual Qty, NG Qty.",
      "Bấm Transform data để mở Power Query. Quan sát số dòng ở bảng xem trước.",
      "Bấm Close & Apply để quay lại Power BI Desktop.",
    ],
    practice: [
      {
        question: "Tên sheet và số cột của Production_Jul.xlsx là gì?",
        hint: "Xem phần preview trong Navigator.",
        solution: "Sheet 'Production' với 8 cột: Record ID, Date, Shift, Line, Machine ID, Product Name, Actual Qty, NG Qty.",
      },
    ],
    quiz: [
      {
        question: "Hộp thoại nào liệt kê các sheet để bạn chọn khi import Excel?",
        options: ["Navigator", "Visualizations", "Filters", "Slicer"],
        answer: 0,
        explanation: "Navigator liệt kê sheet và bảng trong file để bạn chọn.",
      },
      {
        question: "Load và Transform data khác nhau ở điểm nào?",
        options: [
          "Load mở Power Query; Transform data tải ngay",
          "Load tải dữ liệu ngay; Transform data mở Power Query để làm sạch trước",
          "Không khác nhau",
          "Load xóa dữ liệu",
        ],
        answer: 1,
        explanation: "Transform data mở Power Query để biến đổi trước khi tải.",
      },
      {
        question: "Sau khi chỉnh trong Power Query, bạn bấm gì để áp dụng?",
        options: ["Close & Apply", "Delete", "Print", "Share"],
        answer: 0,
        explanation: "Close & Apply đóng Power Query và đưa thay đổi vào mô hình.",
      },
      {
        question: "Production_Jul.xlsx có bao nhiêu cột?",
        options: ["3", "5", "8", "12"],
        answer: 2,
        explanation: "Sheet Production có 8 cột như đã liệt kê.",
      },
    ],
    summary: [
      "Get data → Excel workbook, chọn đúng sheet trong Navigator.",
      "Transform data để làm sạch trước khi tải; Load để tải ngay.",
    ],
  },
  {
    id: "2.3",
    module: 2,
    title: "Import dữ liệu từ CSV",
    minutes: 25,
    objectives: [
      "Import được file Machine.csv.",
      "Kiểm tra được dấu phân cách và tiêu đề cột khi import CSV.",
    ],
    concept: [
      "Với CSV, Power BI cần biết dấu phân cách (thường là dấu phẩy) và mã hóa (UTF-8 để hiển thị đúng tiếng Việt). Hộp thoại xem trước cho thấy cách Power BI đã hiểu file.",
      "Nếu dòng đầu tiên là tiêu đề, Power BI dùng nó làm tên cột. Nếu không, bạn phải bật tùy chọn này.",
    ],
    example:
      "Machine.csv liệt kê 30 máy với các cột Machine ID, Line, Station, Machine Type. Khi import, bạn kiểm tra dòng tiêu đề đã thành tên cột và các máy đã được tách đúng cột.",
    steps: [
      "Vào Home → Get data → Text/CSV.",
      "Chọn Machine.csv. Kiểm tra dấu phân cách là Comma và mã hóa là UTF-8.",
      "Xem preview: dòng đầu tiên phải là tên cột, không phải dữ liệu.",
      "Bấm Load.",
    ],
    practice: [
      {
        question: "Machine.csv có bao nhiêu máy, và các cột là gì?",
        hint: "Xem bảng xem trước sau khi import.",
        solution: "30 máy với các cột Machine ID, Line, Station, Machine Type.",
      },
    ],
    quiz: [
      {
        question: "Dấu phân cách thông thường của CSV là gì?",
        options: ["Dấu chấm phẩy luôn luôn", "Dấu phẩy", "Dấu gạch chéo", "Khoảng trắng bắt buộc"],
        answer: 1,
        explanation: "CSV thường dùng dấu phẩy, nhưng một số hệ thống dùng dấu chấm phẩy; cần kiểm tra khi import.",
      },
      {
        question: "Mã hóa UTF-8 quan trọng vì sao?",
        options: ["Để file nhỏ hơn", "Để hiển thị đúng tiếng Việt", "Để tăng tốc", "Để xóa dòng trống"],
        answer: 1,
        explanation: "UTF-8 giữ đúng dấu tiếng Việt khi đọc file.",
      },
      {
        question: "Nếu dòng đầu tiên của CSV là dữ liệu, bạn cần làm gì?",
        options: ["Bỏ qua file", "Tắt tùy chọn dùng dòng đầu làm tiêu đề", "Đổi tên file", "Xóa dòng đầu"],
        answer: 1,
        explanation: "Khi không có tiêu đề, bạn phải tắt tùy chọn để dòng đầu được đọc là dữ liệu.",
      },
      {
        question: "Machine.csv có các cột nào?",
        options: [
          "Date, Shift, Qty",
          "Machine ID, Line, Station, Machine Type",
          "Product Name, Price",
          "Plan Qty, Defect Type",
        ],
        answer: 1,
        explanation: "Machine.csv có bốn cột: Machine ID, Line, Station, Machine Type.",
      },
    ],
    summary: [
      "Text/CSV: kiểm tra dấu phân cách, mã hóa UTF-8 và dòng tiêu đề.",
      "Xem preview trước khi Load để tránh cột bị lệch.",
    ],
  },
  {
    id: "2.4",
    module: 2,
    title: "Kiểu dữ liệu",
    minutes: 30,
    objectives: [
      "Nhận biết được các kiểu: Text, Whole number, Decimal number, Date.",
      "Đổi được kiểu dữ liệu của một cột để tính toán đúng.",
    ],
    concept: [
      "Mỗi cột có một kiểu dữ liệu. Số phải là Whole number hoặc Decimal để tính tổng được. Ngày phải là Date để so sánh theo thời gian. Chữ là Text.",
      "Nếu cột số bị đọc thành Text, Power BI không cộng được. Biểu tượng bên cạnh tên cột cho biết kiểu hiện tại.",
      "Ngày dạng chữ như '01/07/2026' thường bị đọc sai. Bạn cần chuyển sang Date ở module 3 với Power Query.",
    ],
    example:
      "Trong Production_Jul.xlsx, cột Actual Qty phải là Whole number để tính tổng sản lượng. Nếu Power BI đọc thành Text, biểu đồ sẽ đếm dòng thay vì cộng số.",
    steps: [
      "Mở Table view hoặc Transform data.",
      "Chọn cột Actual Qty. Trên tab Column tools (hoặc Home trong Power Query), xem mục Data type.",
      "Nếu chưa phải Whole number, đổi sang Whole number.",
      "Làm tương tự với NG Qty. Với cột Date, ghi chú lại để xử lý ở module 3.",
    ],
    practice: [
      {
        question: "Cột nào trong Production_Jul.xlsx phải là Whole number và vì sao?",
        hint: "Cột nào được cộng để tính sản lượng?",
        solution: "Actual Qty và NG Qty, vì cần cộng để tính tổng sản lượng và tổng NG.",
      },
    ],
    quiz: [
      {
        question: "Kiểu dữ liệu nào cần cho cột số để cộng được?",
        options: ["Text", "Whole number hoặc Decimal number", "Date", "Boolean"],
        answer: 1,
        explanation: "Số nguyên hoặc số thập phân mới tính tổng được.",
      },
      {
        question: "Cột Date nên có kiểu dữ liệu nào?",
        options: ["Text", "Date", "Whole number", "Binary"],
        answer: 1,
        explanation: "Kiểu Date cho phép so sánh và lọc theo thời gian.",
      },
      {
        question: "Vì sao cột số bị đọc thành Text là vấn đề?",
        options: ["Vì file to hơn", "Vì không cộng được, biểu đồ sẽ sai", "Vì không hiển thị được", "Không vấn đề gì"],
        answer: 1,
        explanation: "Text không tính tổng được, nên kết quả sẽ sai.",
      },
      {
        question: "Biểu tượng cạnh tên cột cho biết điều gì?",
        options: ["Màu cột", "Kiểu dữ liệu hiện tại", "Số dòng", "Ngày tạo"],
        answer: 1,
        explanation: "Biểu tượng thể hiện kiểu dữ liệu của cột.",
      },
    ],
    summary: [
      "Số: Whole number hoặc Decimal để cộng được.",
      "Ngày: Date để lọc và so sánh theo thời gian.",
      "Kiểm tra kiểu dữ liệu sau mỗi lần import.",
    ],
  },
];
