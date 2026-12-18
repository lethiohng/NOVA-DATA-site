import type { PbiLesson } from "./types";

/* Module 1: Giới thiệu Power BI. Kết quả: báo cáo đầu tiên. */

export const module1: PbiLesson[] = [
  {
    id: "1.1",
    module: 1,
    title: "Power BI là gì?",
    minutes: 25,
    objectives: [
      "Nêu được Power BI là công cụ làm gì và dùng khi nào.",
      "Phân biệt được Power BI với Excel ở cách lưu trữ, số lượng dữ liệu và cách chia sẻ.",
    ],
    concept: [
      "Power BI là công cụ phân tích dữ liệu và làm báo cáo tương tác của Microsoft. Nó lấy dữ liệu từ nhiều nguồn (Excel, CSV, cơ sở dữ liệu), làm sạch, tính toán và hiển thị kết quả bằng biểu đồ, bảng và thẻ KPI.",
      "Excel rất tốt cho bảng tính nhỏ và phân tích nhanh. Khi dữ liệu lớn hơn vài chục nghìn dòng, khi có nhiều file cần gộp, hoặc khi cần làm báo cáo cập nhật hằng ngày cho nhiều người, Excel bắt đầu chậm và khó kiểm soát. Power BI được thiết kế cho những việc đó: nó đọc dữ liệu một lần, lưu vào mô hình, và cho phép nhiều người cùng xem một báo cáo.",
      "Điểm khác biệt quan trọng: trong Excel, công thức nằm rải rác trên từng ô. Trong Power BI, công thức (gọi là measure) được viết một lần trong mô hình và dùng lại ở mọi biểu đồ.",
    ],
    example:
      "Quản lý nhà máy NOVA mỗi sáng muốn biết sản lượng tốt của bốn dây chuyền hôm qua. Với Excel, bạn mở ba file sản xuất, dán lại, lập bảng tổng hợp và làm lại mỗi ngày. Với Power BI, bạn kết nối một lần, đặt lịch làm mới, và báo cáo tự cập nhật. Dữ liệu sản xuất của khóa học có hơn 4.900 dòng, đủ lớn để thấy sự khác biệt.",
    steps: [
      "Không có thao tác trong bài này. Hãy đọc và trả lời các câu hỏi kiểm tra.",
    ],
    practice: [
      {
        question: "Liệt kê hai dấu hiệu cho thấy một bài toán nên chuyển từ Excel sang Power BI.",
        hint: "Nghĩ đến số lượng dòng, số file cần gộp, và việc cập nhật định kỳ.",
        solution: "Ví dụ: dữ liệu vượt vài chục nghìn dòng; phải gộp nhiều file mỗi ngày; nhiều người cần xem cùng một báo cáo cập nhật.",
      },
    ],
    quiz: [
      {
        question: "Điểm khác biệt chính giữa công thức trong Excel và measure trong Power BI là gì?",
        options: [
          "Measure chỉ dùng được với số nguyên.",
          "Measure được viết một lần trong mô hình và dùng lại ở nhiều biểu đồ.",
          "Excel không có công thức.",
          "Measure không thể tính tổng.",
        ],
        answer: 1,
        explanation: "Measure là công thức nằm trong mô hình, được tái sử dụng. Công thức Excel nằm trên từng ô.",
      },
      {
        question: "Khi nào Excel bắt đầu không còn phù hợp?",
        options: [
          "Khi bảng có ít hơn 10 dòng.",
          "Khi dữ liệu lớn, cần gộp nhiều file và cập nhật định kỳ.",
          "Khi không có biểu đồ.",
          "Khi chỉ có một người dùng.",
        ],
        answer: 1,
        explanation: "Dữ liệu lớn, nhiều file và cập nhật định kỳ là những dấu hiệu nên dùng Power BI.",
      },
      {
        question: "Power BI thường lấy dữ liệu từ đâu?",
        options: ["Chỉ từ file Word.", "Excel, CSV và cơ sở dữ liệu.", "Chỉ từ bàn phím.", "Chỉ từ trang web đã in."],
        answer: 1,
        explanation: "Power BI kết nối được nhiều nguồn: Excel, CSV, cơ sở dữ liệu và nhiều dịch vụ khác.",
      },
      {
        question: "Vai trò chính của Power BI là gì?",
        options: ["Soạn văn bản.", "Phân tích dữ liệu và làm báo cáo tương tác.", "Quản lý email.", "Thiết kế logo."],
        answer: 1,
        explanation: "Power BI tập trung vào phân tích dữ liệu và hiển thị kết quả dưới dạng báo cáo tương tác.",
      },
    ],
    summary: [
      "Power BI phân tích dữ liệu và làm báo cáo tương tác.",
      "Khác Excel ở quy mô dữ liệu, khả năng gộp nhiều nguồn và chia sẻ cho nhiều người.",
      "Measure là công thức dùng lại được trong toàn bộ mô hình.",
    ],
  },
  {
    id: "1.2",
    module: 1,
    title: "Hệ sinh thái Power BI",
    minutes: 25,
    objectives: [
      "Phân biệt được Power BI Desktop, Power BI Service và Power BI Mobile.",
      "Xác định được việc nào làm trên máy tính, việc nào làm trên cloud.",
    ],
    concept: [
      "Power BI Desktop là ứng dụng Windows miễn phí. Bạn kết nối dữ liệu, làm sạch, xây mô hình và thiết kế báo cáo ở đây. File làm ra có đuôi .pbix.",
      "Power BI Service là dịch vụ trên trình duyệt. Bạn xuất bản báo cáo lên đó, đặt lịch làm mới dữ liệu, tạo dashboard và chia sẻ cho người khác trong workspace.",
      "Power BI Mobile là ứng dụng trên điện thoại, dùng để xem báo cáo và dashboard đã chia sẻ. Thường người quản lý dùng bản này để xem KPI khi không ở văn phòng.",
    ],
    example:
      "Bạn xây báo cáo Production Overview trên Power BI Desktop trên máy tính. Sau đó bạn xuất bản lên Service. Quản lý nhà máy mở điện thoại và xem thẻ KPI NG Rate trên Power BI Mobile trước giờ họp sáng.",
    steps: [
      "Mở Power BI Desktop, vào menu Help → About để xem phiên bản đang dùng.",
      "Mở trình duyệt, vào Power BI Service và đăng nhập bằng tài khoản công việc hoặc tài khoản học (nếu có).",
      "Ghi lại sự khác nhau: bạn tạo ở đâu, xem ở đâu, chia sẻ ở đâu.",
    ],
    practice: [
      {
        question: "Việc nào dưới đây làm trên Power BI Desktop?",
        hint: "Việc tạo báo cáo và làm sạch dữ liệu thường làm trên máy tính.",
        solution: "Kết nối dữ liệu, làm sạch bằng Power Query, xây mô hình và vẽ biểu đồ.",
      },
    ],
    quiz: [
      {
        question: "File báo cáo Power BI Desktop lưu với đuôi nào?",
        options: [".xlsx", ".pbix", ".docx", ".csv"],
        answer: 1,
        explanation: "Báo cáo Power BI Desktop lưu thành file .pbix.",
      },
      {
        question: "Dịch vụ nào dùng để chia sẻ và đặt lịch làm mới báo cáo?",
        options: ["Power BI Desktop", "Power BI Service", "Notepad", "Paint"],
        answer: 1,
        explanation: "Power BI Service trên cloud cho phép xuất bản, chia sẻ và làm mới theo lịch.",
      },
      {
        question: "Power BI Mobile chủ yếu dùng để làm gì?",
        options: ["Thiết kế mô hình dữ liệu", "Xem báo cáo và dashboard đã chia sẻ", "Viết DAX", "Cài đặt máy in"],
        answer: 1,
        explanation: "Mobile dùng để xem báo cáo và KPI đã được chia sẻ.",
      },
      {
        question: "Power BI Desktop có miễn phí không?",
        options: ["Không bao giờ", "Có, là ứng dụng Windows miễn phí", "Chỉ trả tiền một lần cho mỗi máy", "Chỉ dùng được trên Mac"],
        answer: 1,
        explanation: "Power BI Desktop là ứng dụng Windows miễn phí. Chia sẻ trên Service có thể cần license.",
      },
    ],
    summary: [
      "Desktop để xây dựng, Service để chia sẻ và làm mới, Mobile để xem.",
      "Báo cáo làm trên Desktop (.pbix), xuất bản lên Service.",
    ],
  },
  {
    id: "1.3",
    module: 1,
    title: "Giao diện Power BI Desktop",
    minutes: 30,
    objectives: [
      "Nhận biết ba chế độ xem: Report, Table và Model.",
      "Tìm được các ngăn Data, Visualizations và Filters.",
    ],
    concept: [
      "Giao diện Power BI Desktop có ba chế độ xem ở thanh bên trái. Report view là nơi vẽ biểu đồ và thiết kế trang báo cáo. Table view hiển thị bảng dữ liệu đã tải để kiểm tra từng dòng. Model view hiển thị các bảng và đường nối giữa chúng.",
      "Ngăn Data (bên phải) liệt kê các bảng và trường có sẵn. Ngăn Visualizations chứa các loại biểu đồ và phần định dạng. Ngăn Filters điều khiển bộ lọc ở cấp trang, cấp biểu đồ hoặc cấp toàn báo cáo.",
      "Ruy băng trên cùng có các tab Home, Insert, Modeling, View và Help. Các thao tác thường dùng nằm ở Home (Get data, Transform data) và Insert (Visual, Text box).",
    ],
    example:
      "Sau khi mở file NOVA, bạn bấm Table view để xem 4.924 dòng sản lượng. Bạn bấm Model view để thấy chưa có đường nối nào giữa bảng sản xuất và bảng máy. Đây là điều bạn sẽ sửa ở Module 4.",
    steps: [
      "Mở Power BI Desktop, chọn Blank report.",
      "Bấm biểu tượng thứ hai bên trái để vào Table view. Nếu chưa có dữ liệu, bỏ qua bước này.",
      "Bấm biểu tượng thứ ba để vào Model view. Quan sát vùng trắng và các ô bảng.",
      "Quay lại Report view. Kéo ngăn Visualizations và Filters để làm quen vị trí của chúng.",
    ],
    practice: [
      {
        question: "Nơi nào dùng để kiểm tra từng dòng của bảng dữ liệu?",
        hint: "Chế độ xem có biểu tượng bảng.",
        solution: "Table view.",
      },
    ],
    quiz: [
      {
        question: "Chế độ xem nào dùng để vẽ biểu đồ?",
        options: ["Table view", "Model view", "Report view", "Power Query Editor"],
        answer: 2,
        explanation: "Report view là nơi thiết kế trang báo cáo và biểu đồ.",
      },
      {
        question: "Model view dùng để làm gì?",
        options: ["Đổi màu nền", "Xem các bảng và đường nối giữa chúng", "Gửi email", "Xóa file"],
        answer: 1,
        explanation: "Model view hiển thị mô hình dữ liệu: các bảng và relationship.",
      },
      {
        question: "Ngăn nào chứa các loại biểu đồ?",
        options: ["Data", "Visualizations", "Filters", "Home"],
        answer: 1,
        explanation: "Ngăn Visualizations chứa các loại biểu đồ và phần định dạng.",
      },
      {
        question: "Ngăn Filters dùng để làm gì?",
        options: ["Đặt bộ lọc ở cấp trang, biểu đồ hoặc báo cáo", "Tạo bảng mới", "Đổi tên file", "Xuất PDF"],
        answer: 0,
        explanation: "Filters điều khiển dữ liệu hiển thị ở ba cấp: trang, biểu đồ, báo cáo.",
      },
    ],
    summary: [
      "Ba chế độ xem: Report (vẽ), Table (xem dòng), Model (xem quan hệ).",
      "Các ngăn Data, Visualizations và Filters là nơi làm việc chính.",
    ],
  },
  {
    id: "1.4",
    module: 1,
    title: "Báo cáo đầu tiên",
    minutes: 35,
    objectives: [
      "Tạo được một bảng dữ liệu mẫu bằng Enter data.",
      "Vẽ được biểu đồ cột thể hiện số lượng theo Product Category.",
    ],
    concept: [
      "Để làm quen, bạn không cần file thật. Power BI cho phép nhập một bảng nhỏ trực tiếp bằng Enter data (trên tab Home). Bảng này được lưu trong báo cáo và có thể sửa sau.",
      "Biểu đồ được vẽ bằng cách kéo trường vào ô của biểu đồ. Trục ngang (Axis) thường là danh mục, trục giá trị (Values) là con số cần đo. Power BI tự cộng các giá trị theo danh mục.",
    ],
    example:
      "Bạn nhập bảng mẫu có bốn nhóm sản phẩm của NOVA: Bearing Housing, Drive Shaft, Gear Plate, Motor Bracket, cùng số lượng sản xuất của mỗi nhóm. Biểu đồ cột cho thấy nhóm nào sản xuất nhiều nhất trong bảng mẫu.",
    steps: [
      "Trên tab Home, bấm Enter data.",
      "Đặt tên bảng là Sample_Product. Tạo hai cột: Product Category (chữ) và Quantity (số). Nhập bốn dòng: Bearing Housing 120, Drive Shaft 95, Gear Plate 140, Motor Bracket 80. Bấm Load.",
      "Trong Report view, chọn biểu đồ Clustered column chart ở ngăn Visualizations.",
      "Kéo Product Category vào X-axis (hoặc Axis) và Quantity vào Y-axis (hoặc Values).",
      "Đặt tiêu đề biểu đồ là Sản lượng theo Product Category. Lưu file thành Exercise01.pbix.",
    ],
    practice: [
      {
        question: "Nhóm sản phẩm nào có số lượng lớn nhất trong bảng mẫu?",
        hint: "So sánh bốn con số Quantity.",
        solution: "Gear Plate với 140.",
      },
    ],
    quiz: [
      {
        question: "Enter data dùng để làm gì?",
        options: ["Xuất báo cáo ra PDF", "Nhập một bảng nhỏ trực tiếp trong Power BI", "Gửi báo cáo cho người khác", "Đổi màu biểu đồ"],
        answer: 1,
        explanation: "Enter data cho phép tạo bảng nhỏ trực tiếp, dùng để học hoặc thử nghiệm.",
      },
      {
        question: "Trong biểu đồ cột, trường nào thường đặt ở trục ngang?",
        options: ["Con số cần đo", "Danh mục (ví dụ Product Category)", "Ngày hiện tại", "Tên người làm báo cáo"],
        answer: 1,
        explanation: "Trục ngang là danh mục để so sánh; con số cần đo nằm ở trục giá trị.",
      },
      {
        question: "Power BI xử lý thế nào khi có nhiều dòng cùng danh mục?",
        options: ["Chỉ lấy dòng đầu tiên", "Tự cộng các giá trị theo danh mục", "Báo lỗi và dừng", "Xóa các dòng trùng"],
        answer: 1,
        explanation: "Mặc định Power BI cộng (Sum) các giá trị theo danh mục khi vẽ biểu đồ.",
      },
      {
        question: "Để lưu báo cáo đã làm, bạn dùng định dạng nào?",
        options: [".pbix", ".txt", ".jpg", ".html"],
        answer: 0,
        explanation: "Báo cáo Power BI Desktop lưu thành .pbix.",
      },
    ],
    summary: [
      "Enter data tạo bảng mẫu nhanh để thực hành.",
      "Biểu đồ cột: danh mục ở trục ngang, con số ở trục giá trị.",
      "Lưu báo cáo thành .pbix để dùng ở các module sau.",
    ],
  },
];
