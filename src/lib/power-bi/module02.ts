import type { PowerBiLesson } from "./types";

/* Module 2: Nền tảng Power Query. Dữ liệu mẫu: nova_manufacturing_daily.csv và các bảng sản xuất của khóa SQL. */

export const module02: PowerBiLesson[] = [
  {
    id: "6",
    module: 2,
    title: "Power Query là gì?",
    minutes: 35,
    objectives: [
      "Nêu được Power Query là công cụ biến đổi dữ liệu trước khi đưa vào mô hình.",
      "Mở được Power Query Editor và hiểu danh sách bước áp dụng (Applied Steps).",
    ],
    prerequisites: "Module 1 của khóa Power BI.",
    explanation: [
      "Power Query là phần làm sạch và biến đổi dữ liệu trong Power BI Desktop. Mỗi thao tác bạn làm trong Power Query được ghi lại thành một bước.",
      "Danh sách Applied Steps ở bên phải ghi lại toàn bộ bước theo đúng thứ tự. Khi dữ liệu nguồn thay đổi, các bước được chạy lại tự động.",
      "Power Query không thay đổi file nguồn. Mọi biến đổi chỉ tồn tại trong báo cáo Power BI.",
    ],
    factory: "File xuất từ hệ thống MES có tên cột tiếng Anh viết thường, một số dòng trống và ngày ở dạng văn bản. Power Query xử lý các lỗi này một lần, và mỗi ngày file mới về là chạy lại tự động.",
    practice: [
      {
        question: "Mở nova_manufacturing_daily.csv trong Power Query Editor và kiểm tra cột nào đang có kiểu dữ liệu Text.",
        hint: "Xem biểu tượng bên trái tên cột trong Power Query Editor.",
        solution: "Get data → Text/CSV → Transform Data. Biểu tượng ABC là Text; các cột số như good_qty có biểu tượng 123, cột work_date có biểu tượng lịch.",
      },
      {
        question: "Đổi tên cột line_code thành Dây chuyền, rồi kiểm tra Applied Steps có thêm bước mới.",
        hint: "Bấm chuột phải vào tên cột và chọn Rename.",
        solution: "Chuột phải line_code → Rename → Dây chuyền. Applied Steps có thêm bước Renamed Columns.",
      },
    ],
    mistakes: [
      "Chỉnh dữ liệu trực tiếp trong file CSV gốc rồi quên, thay vì làm trong Power Query.",
      "Xóa một bước giữa danh sách Applied Steps mà không kiểm tra bước sau có còn chạy đúng không.",
    ],
    summary: [
      "Power Query làm sạch dữ liệu trước khi đưa vào mô hình.",
      "Applied Steps ghi lại mọi biến đổi và chạy lại khi làm mới.",
    ],
  },
  {
    id: "7",
    module: 2,
    title: "Vì sao Power Query quan trọng?",
    minutes: 35,
    objectives: [
      "Giải thích được vì sao làm sạch một lần và chạy lại tiết kiệm công sức.",
      "Nhận ra lỗi dữ liệu thường gặp trong báo cáo sản xuất.",
    ],
    prerequisites: "Bài 6 của module này.",
    explanation: [
      "Trong báo cáo sản xuất, cùng một lỗi lặp lại mỗi ngày: khoảng trắng thừa, ngày ở dạng văn bản, dòng tiêu đề lặp giữa file. Làm tay mỗi lần rất tốn thời gian.",
      "Power Query làm đúng các bước đó cho mọi lần làm mới. Kết quả nhất quán, không phụ thuộc người làm.",
      "Dữ liệu sạch quyết định kết quả của mọi phép tính sau này. Một ngày bị lưu thành chữ sẽ không được tính trong biểu đồ theo tháng.",
    ],
    factory: "Mỗi ca, người nhập liệu gõ tên dây chuyền khác nhau: LINE-A, Line A, LINE-A (có khoảng trắng cuối). Không làm sạch thì biểu đồ theo dây chuyền sẽ tách thành ba cột.",
    practice: [
      {
        question: "Nêu hai lỗi trong dữ liệu sản xuất có thể làm sai biểu đồ, và cách xử lý trong Power Query cho mỗi lỗi.",
        hint: "Nghĩ về tên dây chuyền và kiểu dữ liệu ngày.",
        solution: "Khoảng trắng thừa: Transform → Format → Trim. Ngày là chữ: Transform → Data Type → Date.",
      },
    ],
    mistakes: [
      "Làm sạch tay trên file nguồn thay vì trong Power Query, mỗi lần làm mới lại phải làm lại.",
      "Bỏ qua kiểm tra kiểu dữ liệu, khiến ngày không được nhận là ngày.",
    ],
    summary: [
      "Làm sạch một lần trong Power Query, chạy lại được mọi lần làm mới.",
      "Lỗi nhỏ như khoảng trắng hay kiểu ngày sai làm sai toàn bộ biểu đồ.",
    ],
  },
  {
    id: "8",
    module: 2,
    title: "Kết nối tệp, cơ sở dữ liệu và model dùng chung",
    minutes: 40,
    objectives: [
      "Kết nối được với tệp CSV và cơ sở dữ liệu PostgreSQL.",
      "Hiểu khi nào nên dùng dataset dùng chung thay vì mỗi báo cáo tự kết nối.",
    ],
    prerequisites: "Bài 6 và 7 của module này. Đã học SQL Basic để hiểu bảng và cột.",
    explanation: [
      "Với tệp CSV, dùng Get data → Text/CSV. Với cơ sở dữ liệu, dùng Get data → PostgreSQL database và nhập máy chủ, tên cơ sở dữ liệu. Đây cũng là nguồn các bảng sản xuất trong khóa SQL.",
      "Khi nhiều báo cáo cùng dùng một nguồn, nên đặt dữ liệu chung trong dataset hoặc dataflow trên Power BI Service. Mỗi báo cáo kết nối đến cùng một nguồn, không ai tự làm sạch riêng.",
      "Chọn kết nối theo nhu cầu: CSV cho dữ liệu xuất tay, cơ sở dữ liệu cho dữ liệu liên tục cập nhật.",
    ],
    factory: "Dữ liệu đơn hàng và dữ liệu sản lượng nằm trong cơ sở dữ liệu của xưởng. Báo cáo chất lượng và báo cáo sản lượng cùng dùng một kết nối để hai bên không lệch số liệu.",
    practice: [
      {
        question: "Với dữ liệu xuất tay từ Excel mỗi tuần, nên dùng kết nối CSV hay cơ sở dữ liệu? Vì sao?",
        hint: "Nghĩ xem dữ liệu có được cập nhật liên tục trong hệ thống không.",
        solution: "CSV, vì dữ liệu được xuất thủ công theo tuần; không có bảng liên tục để kết nối.",
      },
      {
        question: "Liệt kê các bước để kết nối đến bảng production_records trong PostgreSQL.",
        hint: "Bắt đầu từ Get data.",
        solution: "Get data → PostgreSQL database → nhập Server và Database → chọn bảng production_records → Load hoặc Transform Data.",
      },
    ],
    mistakes: [
      "Mỗi báo cáo tự kết nối và tự làm sạch, dẫn đến hai báo cáo cho hai con số khác nhau.",
      "Lưu mật khẩu cơ sở dữ liệu trong file báo cáo gửi cho người khác.",
    ],
    summary: [
      "CSV cho dữ liệu xuất tay; cơ sở dữ liệu cho dữ liệu cập nhật liên tục.",
      "Dataset dùng chung giúp mọi báo cáo dùng một nguồn đã làm sạch.",
    ],
  },
  {
    id: "9",
    module: 2,
    title: "Chọn kiểu dữ liệu và chuyển đổi ngày theo locale",
    minutes: 40,
    objectives: [
      "Chọn đúng kiểu dữ liệu cho cột số, cột ngày và cột văn bản.",
      "Chuyển đổi ngày theo đúng định dạng Việt Nam (ngày/tháng/năm).",
    ],
    prerequisites: "Bài 6 đến bài 8 của module này.",
    explanation: [
      "Kiểu dữ liệu quyết định Power BI có tính toán được hay không. Cột số phải là Whole number hoặc Decimal để tính tổng; cột ngày phải là Date.",
      "Định dạng ngày phụ thuộc locale. Ngày 03/04/2026 ở Việt Nam là 3 tháng 4, nhưng ở một số máy được đọc là 4 tháng 3. Cần chọn đúng locale khi đổi kiểu.",
      "Trong Power Query, chọn cột, rồi Transform → Data Type → Using Locale để chỉ định định dạng nguồn.",
    ],
    factory: "File xuất từ hệ thống có ngày dạng 03/04/2026. Nếu đọc sai locale, ngày 3 tháng 4 thành 4 tháng 3 và biểu đồ theo tháng bị lệch.",
    practice: [
      {
        question: "Cột work_date trong nova_manufacturing_daily.csv được Power BI nhận là kiểu gì? Đổi sang Date theo locale Việt Nam như thế nào?",
        hint: "Kiểm tra biểu tượng cột, rồi dùng Using Locale.",
        solution: "Nếu chưa phải Date: chọn cột → Transform → Data Type → Using Locale → Date, chọn locale Vietnamese (Vietnam) hoặc định dạng yyyy-mm-dd tương ứng.",
      },
      {
        question: "Cột good_qty cần kiểu gì để tính tổng?",
        hint: "Tổng cần là số, không phải văn bản.",
        solution: "Whole number (số nguyên) hoặc Decimal number.",
      },
    ],
    mistakes: [
      "Để cột số ở kiểu Text, nên Card hiển thị đếm thay vì tổng.",
      "Đổi kiểu ngày mà không chọn locale, khiến ngày đầu tháng bị hiểu sai.",
    ],
    summary: [
      "Kiểu dữ liệu đúng là điều kiện để tính toán.",
      "Chọn locale khi chuyển ngày để tránh đảo ngày và tháng.",
    ],
  },
  {
    id: "10",
    module: 2,
    title: "Làm sạch và chuẩn hóa giá trị văn bản",
    minutes: 40,
    objectives: [
      "Dùng Trim, Clean, Upper, Lower để chuẩn hóa văn bản.",
      "Dùng Replace Values để sửa một giá trị sai trên toàn cột.",
    ],
    prerequisites: "Bài 6 đến bài 9 của module này.",
    explanation: [
      "Trim xóa khoảng trắng đầu và cuối. Clean xóa ký tự không in được. Upper và Lower đổi chữ hoa, chữ thường để so sánh đúng.",
      "Replace Values thay một giá trị bằng giá trị khác trên toàn cột. Dùng khi một tên dây chuyền được ghi sai ở một vài dòng.",
      "Chuẩn hóa văn bản phải làm trước khi tạo quan hệ giữa các bảng. Hai khóa 'LINE-A' và 'LINE-A ' sẽ không khớp nhau.",
    ],
    factory: "Mã dây chuyền từ hai nguồn có khác nhau: một nguồn ghi LINE-A, nguồn khác ghi LINE-A (có khoảng trắng). Nếu không chuẩn hóa, quan hệ giữa bảng sản lượng và bảng dây chuyền sẽ thiếu dòng.",
    practice: [
      {
        question: "Viết các bước để chuẩn hóa cột line_code về chữ hoa, bỏ khoảng trắng thừa.",
        hint: "Chọn cột, rồi trong nhóm Format dùng Trim và Uppercase.",
        solution: "Chọn line_code → Transform → Format → Trim → Transform → Format → UPPERCASE.",
      },
      {
        question: "Thay toàn bộ giá trị 'LINE A' trong cột line_code thành 'LINE-A'.",
        hint: "Chuột phải vào ô có giá trị cần sửa, chọn Replace Values.",
        solution: "Chuột phải ô 'LINE A' → Replace Values → Value to find: LINE A, Replace with: LINE-A.",
      },
    ],
    mistakes: [
      "Chuẩn hóa sau khi đã tạo quan hệ, khiến quan hệ bị lỗi hoặc thiếu dòng.",
      "Dùng Replace Values trên cột chưa Trim, nên giá trị có khoảng trắng không được thay.",
    ],
    summary: [
      "Trim, Clean, Upper và Lower chuẩn hóa văn bản.",
      "Chuẩn hóa khóa trước khi tạo quan hệ giữa các bảng.",
    ],
  },
  {
    id: "11",
    module: 2,
    title: "Tách, ghép và trích xuất cột văn bản",
    minutes: 45,
    objectives: [
      "Tách một cột thành nhiều cột theo dấu phân cách.",
      "Ghép nhiều cột thành một cột để tạo nhãn báo cáo.",
    ],
    prerequisites: "Bài 6 đến bài 10 của module này.",
    explanation: [
      "Split Column by Delimiter tách một cột theo dấu như gạch ngang, dấu phẩy hoặc khoảng trắng. Ví dụ mã đơn 'PO-2026-0815' có thể tách thành 'PO', '2026', '0815'.",
      "Merge Columns ghép nhiều cột thành một cột mới với dấu phân cách bạn chọn. Dùng để tạo nhãn như 'LINE-A | Day' trên biểu đồ.",
      "Extract cho phép lấy một phần của văn bản, ví dụ vài ký tự đầu. Ghép và tách làm cột mới, không ghi đè cột gốc nếu bạn chọn tạo cột mới.",
    ],
    factory: "Mã đơn sản xuất được ghép từ mã dây chuyền và số thứ tự. Báo cáo cần tách mã dây chuyền ra để nhóm theo dây chuyền, và ghép dây chuyền với ca để tạo nhãn cho biểu đồ.",
    practice: [
      {
        question: "Tạo cột nhãn 'dây chuyền | ca' bằng cách ghép line_code và shift_name trong nova_manufacturing_daily.csv.",
        hint: "Chọn hai cột cùng lúc, rồi Add Column → Merge Columns với dấu phân cách ' | '.",
        solution: "Chọn line_code và shift_name (giữ Ctrl) → Add Column → Merge Columns → Separator: ' | ' → đặt tên cột nhan.",
      },
      {
        question: "Với mã 'LINE-A-2026', tách thành hai cột: phần trước dấu gạch ngang cuối cùng và phần sau nó.",
        hint: "Dùng Split Column by Delimiter với dấu gạch ngang và chọn tách tại dấu gạch ngang bên phải nhất (Right-most delimiter).",
        solution: "Split Column by Delimiter → '-' → Advanced options → Split at: Right-most delimiter. Kết quả: cột 1 là 'LINE-A', cột 2 là '2026'.",
      },
    ],
    mistakes: [
      "Ghi đè cột gốc khi tách, rồi không còn dữ liệu để kiểm tra lại.",
      "Tách theo dấu cách khi tên có khoảng trắng bên trong, khiến một giá trị bị chia thành nhiều phần.",
    ],
    summary: [
      "Split tách một cột theo dấu phân cách.",
      "Merge ghép nhiều cột để tạo nhãn báo cáo.",
    ],
  },
];
