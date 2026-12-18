import type { PbiLesson } from "./types";

/* Module 3: Power Query. Kết quả: bộ dữ liệu sạch Production_Cleaned. */

export const module3: PbiLesson[] = [
  {
    id: "3.1",
    module: 3,
    title: "Giới thiệu Power Query",
    minutes: 30,
    objectives: [
      "Mở được Power Query Editor từ Transform data.",
      "Hiểu Applied Steps là gì và vì sao mỗi thao tác được ghi lại.",
    ],
    concept: [
      "Power Query là bộ công cụ làm sạch và biến đổi dữ liệu trước khi đưa vào mô hình. Mọi thao tác bạn làm trong Power Query không sửa file gốc; nó được ghi thành các bước trong Applied Steps.",
      "Applied Steps là danh sách các bước theo thứ tự. Bạn có thể bấm vào từng bước để xem dữ liệu ở thời điểm đó, đổi tên bước, hoặc xóa bước sai. Đây là lý do Power Query an toàn: bạn luôn quay lại được.",
    ],
    example:
      "Production_Jul.xlsx có dòng trống và ngày ở dạng chữ. Khi mở Power Query, bạn thấy các bước: Source (đọc file), Navigation (chọn sheet), Promoted Headers (dùng dòng đầu làm tiêu đề). Mỗi bước là một thao tác bạn đã làm hoặc Power Query đã tự làm.",
    steps: [
      "Trong Power BI Desktop, chọn Home → Transform data để mở Power Query Editor.",
      "Chọn bảng Production_Jul. Ở khung bên phải, xem mục Applied Steps.",
      "Bấm từng bước trong Applied Steps và quan sát bảng thay đổi.",
      "Đổi tên một bước (chuột phải → Rename) thành Load Production Jul. Bấm lại bước cuối cùng.",
    ],
    practice: [
      {
        question: "Vì sao nên để Power Query ghi lại từng bước thay vì sửa tay từng ô?",
        hint: "Nghĩ đến việc kiểm tra lại và làm lại khi có file mới.",
        solution: "Vì các bước được ghi lại, có thể kiểm tra, sửa, và áp dụng lại khi dữ liệu nguồn được cập nhật.",
      },
    ],
    quiz: [
      {
        question: "Applied Steps là gì?",
        options: ["Danh sách bước biến đổi đã áp dụng theo thứ tự", "Bảng tổng kết cuối cùng", "Biểu đồ mặc định", "Mật khẩu file"],
        answer: 0,
        explanation: "Applied Steps ghi lại từng bước biến đổi theo thứ tự.",
      },
      {
        question: "Thao tác trong Power Query có sửa file Excel gốc không?",
        options: ["Có, luôn luôn", "Không, file gốc không bị sửa", "Chỉ khi bấm Save", "Chỉ với CSV"],
        answer: 1,
        explanation: "Power Query không sửa file gốc; nó chỉ biến đổi bản dữ liệu trong Power BI.",
      },
      {
        question: "Cách mở Power Query Editor là gì?",
        options: ["Home → Transform data", "Insert → Text box", "View → Theme", "File → Print"],
        answer: 0,
        explanation: "Transform data trên tab Home mở Power Query Editor.",
      },
      {
        question: "Bạn có thể làm gì với một bước trong Applied Steps?",
        options: ["Chỉ xem", "Xem, đổi tên, xóa hoặc quay lại", "Chỉ xóa", "Không làm được gì"],
        answer: 1,
        explanation: "Bạn có thể bấm để xem, đổi tên, xóa, và quay lại bước trước.",
      },
    ],
    summary: [
      "Power Query làm sạch dữ liệu trước khi đưa vào mô hình.",
      "Applied Steps ghi lại từng thao tác, dễ kiểm tra và sửa.",
    ],
  },
  {
    id: "3.2",
    module: 3,
    title: "Xóa dòng trống và lọc dữ liệu",
    minutes: 30,
    objectives: [
      "Xóa được các dòng trống do file Excel để lại.",
      "Lọc được dữ liệu theo điều kiện, ví dụ chỉ giữ Shift 1.",
    ],
    concept: [
      "Dòng trống trong Excel vẫn được đọc thành một dòng có giá trị null. Chúng làm sai số đếm dòng và phải xóa.",
      "Remove Rows → Remove Blank Rows xóa các dòng mà mọi cột đều trống. Filter (bộ lọc cột) giữ hoặc bỏ các dòng theo điều kiện.",
    ],
    example:
      "Production_Jul.xlsx có khoảng 10 dòng trống rải rác. Nếu bạn đếm dòng mà không xóa, tổng số bản ghi sẽ bị sai. Sau khi xóa, số dòng thực tế được giữ lại để đối chiếu.",
    steps: [
      "Trong Power Query, chọn bảng Production_Jul.",
      "Vào Home → Remove Rows → Remove Blank Rows. Ghi lại số dòng trước và sau khi xóa.",
      "Bấm vào mũi tên ở cột Shift, bỏ tick Shift 3 để chỉ xem Shift 1 và Shift 2.",
      "Đổi lại để có đủ ba ca. Bấm Close & Apply khi đã kiểm tra xong.",
    ],
    practice: [
      {
        question: "Sau khi xóa dòng trống, số dòng của Production_Jul là bao nhiêu? (Ghi lại kết quả của bạn.)",
        hint: "Xem số dòng ở thanh trạng thái hoặc đếm bằng Table view.",
        solution: "Khoảng 1.650 dòng dữ liệu (không tính các dòng trống). Kết quả chính xác phụ thuộc vào file bạn tải về.",
      },
    ],
    quiz: [
      {
        question: "Lệnh nào xóa các dòng trống?",
        options: ["Remove Rows → Remove Blank Rows", "Close & Apply", "Rename", "Change Type"],
        answer: 0,
        explanation: "Remove Blank Rows xóa các dòng mà mọi cột đều trống.",
      },
      {
        question: "Dòng trống trong Excel khi import thường được đọc thành gì?",
        options: ["Số 0", "Dòng có giá trị null", "Dòng không tồn tại", "Lỗi làm dừng import"],
        answer: 1,
        explanation: "Dòng trống được đọc thành null và vẫn được đếm nếu không xóa.",
      },
      {
        question: "Bộ lọc cột dùng để làm gì?",
        options: ["Đổi màu cột", "Giữ hoặc bỏ dòng theo điều kiện", "Tăng tốc máy", "Đổi tên bảng"],
        answer: 1,
        explanation: "Bộ lọc cột giữ hoặc loại bỏ dòng theo điều kiện chọn.",
      },
      {
        question: "Vì sao cần đếm dòng trước và sau khi xóa?",
        options: ["Để in ra giấy", "Để đối chiếu và chắc chắn không mất dữ liệu thật", "Để đổi kiểu dữ liệu", "Không cần"],
        answer: 1,
        explanation: "Đối chiếu số dòng giúp chắc rằng chỉ các dòng trống bị xóa.",
      },
    ],
    summary: [
      "Remove Blank Rows xóa dòng trống; đếm dòng trước và sau để đối chiếu.",
      "Filter giữ hoặc bỏ dòng theo điều kiện cột.",
    ],
  },
  {
    id: "3.3",
    module: 3,
    title: "Đổi tên và biến đổi cột",
    minutes: 35,
    objectives: [
      "Đổi tên cột và chuẩn hóa chữ (cắt khoảng trắng, viết hoa đầu từ).",
      "Tách và gộp cột bằng dấu phân cách.",
    ],
    concept: [
      "Tên cột rõ ràng giúp người xem và các measure dễ đọc. Đổi tên bằng chuột phải → Rename hoặc double-click vào tiêu đề cột.",
      "Chuẩn hóa chữ: Transform → Format → Trim xóa khoảng trắng đầu và cuối; Capitalize Each Word viết hoa chữ đầu mỗi từ. Khoảng trắng đôi ở giữa chữ phải xử lý bằng Replace Values.",
      "Split Column by Delimiter tách một cột thành nhiều cột theo dấu phân cách. Merge Columns gộp nhiều cột thành một.",
    ],
    example:
      "Cột Product Name trong các file có các dạng 'bearing housing a', 'BEARING HOUSING A', 'Bearing  Housing A ' (có khoảng trắng thừa). Sau khi Trim, Capitalize Each Word và Replace Values, cả ba dạng thành 'Bearing Housing A'.",
    steps: [
      "Trong Power Query, chọn cột Product Name. Vào Transform → Format → Trim.",
      "Vẫn giữ cột đó, vào Transform → Format → Capitalize Each Word.",
      "Chọn Transform → Replace Values. Tìm hai khoảng trắng liên tiếp (\"  \") và thay bằng một khoảng trắng (\" \"). Bấm OK.",
      "Chọn cột Date (đang là chữ dạng dd/mm/yyyy). Vào Transform → Data type → Date → Using locale, chọn English (United Kingdom) để đọc đúng ngày trước tháng. Kiểm tra không còn dòng lỗi.",
      "Đổi tên cột Product Name thành Product Name (Clean) để phân biệt với bảng Product. Xem lại tên các cột khác và đổi nếu chưa rõ nghĩa.",
    ],
    practice: [
      {
        question: "Viết ra ba thao tác để chuẩn hóa cột Product Name.",
        hint: "Một thao tác cắt khoảng trắng, một viết hoa, một thay khoảng trắng đôi.",
        solution: "Trim; Capitalize Each Word; Replace Values (\"  \" thành \" \").",
      },
    ],
    quiz: [
      {
        question: "Trim làm gì?",
        options: ["Cắt bớt số dòng", "Xóa khoảng trắng đầu và cuối", "Đổi kiểu số", "Xóa cột"],
        answer: 1,
        explanation: "Trim xóa khoảng trắng thừa ở đầu và cuối chuỗi.",
      },
      {
        question: "Để xử lý hai khoảng trắng liên tiếp ở giữa chữ, bạn dùng gì?",
        options: ["Trim", "Replace Values", "Remove Rows", "Merge"],
        answer: 1,
        explanation: "Trim không xử lý khoảng trắng ở giữa; Replace Values thay thế được.",
      },
      {
        question: "Split Column by Delimiter dùng để làm gì?",
        options: ["Tách một cột thành nhiều cột theo dấu phân cách", "Gộp hai bảng", "Xóa dòng trống", "Đổi kiểu ngày"],
        answer: 0,
        explanation: "Split Column tách cột theo ký tự phân cách, ví dụ dấu gạch ngang.",
      },
      {
        question: "Ba dạng 'bearing housing a', 'BEARING HOUSING A', 'Bearing  Housing A ' sau khi chuẩn hóa là gì?",
        options: ["Ba sản phẩm khác nhau", "Cùng là 'Bearing Housing A'", "Đều bị xóa", "Đều thành số"],
        answer: 1,
        explanation: "Chuẩn hóa đưa ba dạng về cùng một tên, nên chúng được gom đúng.",
      },
    ],
    summary: [
      "Đổi tên cột rõ ràng để người dùng dễ đọc.",
      "Trim, Capitalize Each Word và Replace Values chuẩn hóa chữ.",
      "Split và Merge tách và gộp cột.",
    ],
  },
  {
    id: "3.4",
    module: 3,
    title: "Xử lý dữ liệu thiếu và lỗi",
    minutes: 35,
    objectives: [
      "Nhận biết dữ liệu null và dữ liệu lỗi trong một cột.",
      "Xử lý null theo quy tắc: thay giá trị, hoặc giữ và gắn cờ.",
    ],
    concept: [
      "Null là ô trống. Lỗi (error) xuất hiện khi một phép chuyển đổi không thành công, ví dụ chữ 'abc' bị chuyển thành số.",
      "Với null, bạn có thể Replace Values (thay bằng một giá trị), hoặc giữ nguyên và thêm một cột cờ để báo. Quy tắc phải được ghi rõ trước khi làm, để kết quả có thể giải thích.",
      "Replace Errors thay giá trị lỗi bằng một giá trị cố định, ví dụ 0.",
    ],
    example:
      "Một số dòng sản xuất có Machine ID trống (khoảng 2%). Quy tắc đề bài: thay Machine ID trống bằng 'UNKNOWN' để không mất dòng sản lượng, và thêm cột cờ để báo số dòng cần kiểm tra lại.",
    steps: [
      "Chọn cột Machine ID. Vào Transform → Replace Values. Để ô tìm trống (null), thay bằng UNKNOWN.",
      "Thêm cột cờ: Add Column → Conditional Column. Nếu Machine ID bằng UNKNOWN thì ghi 'Cần kiểm tra', ngược lại ghi 'OK'.",
      "Đếm số dòng 'Cần kiểm tra' bằng cách lọc cột cờ. Ghi lại số này.",
      "Chọn cột Actual Qty. Nếu có lỗi, vào Home → Remove Errors hoặc Replace Errors thay bằng 0.",
    ],
    practice: [
      {
        question: "Vì sao không nên xóa luôn các dòng có Machine ID trống?",
        hint: "Nghĩ đến việc sản lượng của các dòng đó vẫn là thật.",
        solution: "Vì xóa sẽ làm sai tổng sản lượng; nên giữ dòng, gắn UNKNOWN và cờ để kiểm tra.",
      },
    ],
    quiz: [
      {
        question: "Null nghĩa là gì?",
        options: ["Số 0", "Ô trống hoặc không có giá trị", "Lỗi file", "Ngày hôm nay"],
        answer: 1,
        explanation: "Null là ô không có giá trị.",
      },
      {
        question: "Lỗi (error) thường xuất hiện khi nào?",
        options: ["Khi chuyển đổi kiểu không thành công", "Khi lưu file", "Khi đặt tên bảng", "Khi đổi màu"],
        answer: 0,
        explanation: "Error xuất hiện khi phép chuyển đổi không thành công, ví dụ chữ thành số.",
      },
      {
        question: "Vì sao nên có quy tắc trước khi xử lý null?",
        options: ["Để file đẹp hơn", "Để kết quả nhất quán và giải thích được", "Để tăng tốc", "Không cần"],
        answer: 1,
        explanation: "Quy tắc rõ ràng giúp kết quả nhất quán và báo cáo giải thích được.",
      },
      {
        question: "Replace Errors làm gì?",
        options: ["Xóa cột", "Thay giá trị lỗi bằng một giá trị cố định", "Đổi tên bảng", "Gộp bảng"],
        answer: 1,
        explanation: "Replace Errors thay giá trị lỗi bằng giá trị bạn chọn, ví dụ 0.",
      },
    ],
    summary: [
      "Null: thay giá trị theo quy tắc, hoặc giữ và gắn cờ.",
      "Lỗi: Replace Errors hoặc Remove Errors.",
      "Luôn ghi quy tắc xử lý và đếm số dòng bị ảnh hưởng.",
    ],
  },
  {
    id: "3.5",
    module: 3,
    title: "Append và Merge: gộp bảng",
    minutes: 45,
    objectives: [
      "Gộp ba file tháng thành một bảng bằng Append.",
      "Lấy Product ID và Category từ bảng Product bằng Merge.",
    ],
    concept: [
      "Append nối các bảng có cùng cấu trúc cột thành một bảng dài hơn. Dùng khi dữ liệu được chia theo tháng hoặc theo file.",
      "Merge nối hai bảng theo một cột chung (khóa), giống VLOOKUP nhưng trực quan hơn. Join kind Left Outer giữ tất cả dòng của bảng bên trái và thêm thông tin từ bảng bên phải khi khớp.",
    ],
    example:
      "NOVA có ba file: Production_Jul, Production_Aug, Production_Sep. Append gộp ba file thành Production_All. Sau đó, Merge với Product.xlsx theo Product Name (đã chuẩn hóa ở bài 3.3) để lấy Product ID và Category.",
    steps: [
      "Trong Power Query, vào Home → Combine → Append Queries → Append Queries as New. Chọn Production_Jul làm bảng chính, thêm Production_Aug và Production_Sep. Đặt tên Production_All.",
      "Kiểm tra số dòng của Production_All bằng tổng của ba file (không tính dòng trống đã xóa).",
      "Chọn bảng Production_All. Vào Home → Merge Queries. Chọn bảng Product, chọn cột Product Name ở cả hai bảng, Join kind: Left Outer.",
      "Bấm OK, sau đó bấm mũi tên ở cột Product và tick Product ID và Category. Bỏ tick Use original column name as prefix.",
      "Đặt tên bảng cuối là Production_Cleaned. Bấm Close & Apply.",
    ],
    practice: [
      {
        question: "Vì sao cần chuẩn hóa Product Name trước khi Merge?",
        hint: "Nếu tên không khớp từng ký tự, điều gì xảy ra khi Merge?",
        solution: "Vì Merge chỉ khớp khi tên giống nhau; tên chưa chuẩn sẽ không khớp, Product ID và Category bị trống.",
      },
    ],
    quiz: [
      {
        question: "Append dùng để làm gì?",
        options: ["Nối các bảng có cùng cấu trúc thành một bảng dài hơn", "Tách một cột", "Xóa dòng trống", "Đổi kiểu số"],
        answer: 0,
        explanation: "Append nối các bảng cùng cấu trúc theo chiều dọc.",
      },
      {
        question: "Merge khác Append ở điểm nào?",
        options: ["Merge nối theo chiều dọc", "Merge nối theo một cột khóa, lấy thêm cột từ bảng khác", "Không khác", "Merge chỉ dùng với CSV"],
        answer: 1,
        explanation: "Merge kết hợp hai bảng theo khóa; Append nối các dòng.",
      },
      {
        question: "Join kind Left Outer giữ dòng nào?",
        options: ["Chỉ dòng khớp ở cả hai bảng", "Tất cả dòng của bảng bên trái", "Chỉ dòng bảng bên phải", "Không dòng nào"],
        answer: 1,
        explanation: "Left Outer giữ mọi dòng của bảng bên trái và thêm dữ liệu khi khớp.",
      },
      {
        question: "Sau khi Append ba file tháng, số dòng nên thế nào?",
        options: ["Bằng dòng của file lớn nhất", "Bằng tổng số dòng của ba file (sau khi xóa dòng trống)", "Luôn bằng 0", "Luôn bằng 100"],
        answer: 1,
        explanation: "Append cộng các dòng lại, nên tổng phải khớp với tổng các file.",
      },
    ],
    summary: [
      "Append gộp các bảng cùng cấu trúc theo chiều dọc.",
      "Merge (Left Outer) lấy thêm Product ID và Category theo tên đã chuẩn hóa.",
      "Kết quả cuối là bảng Production_Cleaned.",
    ],
  },
];
