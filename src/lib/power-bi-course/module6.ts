import type { PbiLesson } from "./types";

/* Module 6: Trực quan hóa dữ liệu. Kết quả: trang Production Overview. */

export const module6: PbiLesson[] = [
  {
    id: "6.1",
    module: 6,
    title: "Biểu đồ cơ bản: cột, thanh và đường",
    minutes: 35,
    objectives: [
      "Chọn đúng loại biểu đồ cho một câu hỏi: so sánh, xu hướng, thành phần.",
      "Vẽ được biểu đồ đường thể hiện xu hướng theo ngày.",
    ],
    concept: [
      "Biểu đồ cột và thanh so sánh các nhóm (sản phẩm, dây chuyền). Biểu đồ đường thể hiện xu hướng theo thời gian. Biểu đồ tròn chỉ nên dùng khi có ít nhóm và muốn xem tỷ trọng.",
      "Quy tắc chọn: câu hỏi 'so sánh đâu nhiều hơn' dùng cột hoặc thanh; 'thay đổi thế nào theo ngày' dùng đường; 'chiếm bao nhiêu phần trăm' dùng tròn hoặc cột xếp chồng.",
    ],
    example:
      "Quản lý hỏi: sản lượng từng ngày trong tháng 8 thay đổi thế nào? Dùng biểu đồ đường: trục X là Dim_Date[Date], giá trị là Total Production. Hỏi: nhóm sản phẩm nào sản xuất nhiều nhất? Dùng biểu đồ thanh: trục là Dim_Product[Category], giá trị là Total Production.",
    steps: [
      "Tạo Line chart: trục X là Dim_Date[Date], giá trị là Total Production. Đặt tiêu đề 'Xu hướng sản lượng theo ngày'.",
      "Tạo Clustered bar chart: trục là Dim_Product[Category], giá trị là Total Production. Sắp xếp giảm dần.",
    ],
    practice: [
      {
        question: "Chọn loại biểu đồ cho: 'Dây chuyền nào có NG Rate cao nhất?'",
        hint: "So sánh các dây chuyền với nhau.",
        solution: "Biểu đồ cột hoặc thanh, trục là Line, giá trị là NG Rate.",
      },
    ],
    quiz: [
      {
        question: "Biểu đồ đường phù hợp nhất để thể hiện điều gì?",
        options: ["Xu hướng theo thời gian", "Tỷ trọng nhỏ", "Danh sách tên", "Một con số"],
        answer: 0,
        explanation: "Biểu đồ đường thể hiện thay đổi theo thời gian.",
      },
      {
        question: "Biểu đồ thanh phù hợp nhất để làm gì?",
        options: ["So sánh các nhóm với nhau", "Vẽ ảnh", "Hiển thị tên file", "Đếm dòng văn bản"],
        answer: 0,
        explanation: "Biểu đồ thanh so sánh giá trị giữa các nhóm.",
      },
      {
        question: "Biểu đồ tròn nên dùng khi nào?",
        options: ["Khi có nhiều nhóm nhỏ", "Khi có ít nhóm và muốn xem tỷ trọng", "Khi xem theo ngày", "Khi so sánh năm"],
        answer: 1,
        explanation: "Biểu đồ tròn phù hợp với ít nhóm và tỷ trọng.",
      },
      {
        question: "Câu hỏi 'sản lượng từng ngày thay đổi thế nào' nên dùng biểu đồ nào?",
        options: ["Biểu đồ đường", "Biểu đồ tròn", "Bảng văn bản", "Ảnh"],
        answer: 0,
        explanation: "Thay đổi theo thời gian là việc của biểu đồ đường.",
      },
    ],
    summary: [
      "Cột và thanh để so sánh; đường để xem xu hướng.",
      "Tròn chỉ khi ít nhóm và cần tỷ trọng.",
    ],
  },
  {
    id: "6.2",
    module: 6,
    title: "KPI Card và bảng (Table, Matrix)",
    minutes: 35,
    objectives: [
      "Tạo thẻ KPI (Card) hiển thị một con số quan trọng.",
      "Tạo bảng Matrix có hàng, cột và giá trị.",
    ],
    concept: [
      "Card hiển thị một con số, thường là một measure. Dùng cho KPI chính như Total Production, Achievement %, NG Rate.",
      "Table hiển thị các dòng và cột. Matrix hiển thị dạng bảng chéo, có hàng và cột nhóm, giống PivotTable trong Excel.",
    ],
    example:
      "Thẻ KPI: Achievement % cho biết cả nhà máy đạt bao nhiêu kế hoạch. Matrix: hàng là Line, cột là Month, giá trị là NG Rate, cho thấy dây chuyền nào tháng nào NG cao.",
    steps: [
      "Tạo Card với measure Total Production. Đặt tiêu đề 'Sản lượng'.",
      "Tạo Card với Achievement %, và Card với NG Rate (tạo measure nếu chưa có: NG Rate = DIVIDE([Total NG], [Total Production])).",
      "Tạo Matrix: hàng là Dim_Machine[Line] (hoặc Fact_Production[Line]), cột là Dim_Date[Month], giá trị là NG Rate.",
    ],
    practice: [
      {
        question: "Đặt Matrix có hàng là Line, cột là Month, giá trị NG Rate. Ô nào cao nhất và thuộc dây chuyền nào?",
        hint: "Đọc các ô trong Matrix và so sánh tỷ lệ.",
        solution: "Kết quả phụ thuộc vào dữ liệu bạn có; hãy ghi lại ô cao nhất và kiểm tra lại bằng Table view.",
      },
    ],
    quiz: [
      {
        question: "Card dùng để hiển thị gì?",
        options: ["Một con số KPI chính", "Cả bảng dài", "Một bản đồ", "Ảnh chụp"],
        answer: 0,
        explanation: "Card hiển thị một con số, thường là KPI.",
      },
      {
        question: "Matrix khác Table ở điểm nào?",
        options: ["Matrix có hàng và cột nhóm như PivotTable", "Matrix không có số", "Không khác", "Matrix chỉ có một cột"],
        answer: 0,
        explanation: "Matrix có hàng và cột nhóm, giúp so sánh chéo.",
      },
      {
        question: "NG Rate nên là loại gì?",
        options: ["Measure", "Cột văn bản", "Ngày", "Tên bảng"],
        answer: 0,
        explanation: "NG Rate là tỷ lệ tổng, nên tạo measure.",
      },
      {
        question: "Matrix phù hợp khi nào?",
        options: ["Khi cần so sánh hai chiều nhóm", "Khi chỉ có một con số", "Khi không có dữ liệu", "Khi vẽ ảnh"],
        answer: 0,
        explanation: "Matrix so sánh theo hai chiều: hàng và cột.",
      },
    ],
    summary: [
      "Card cho KPI chính.",
      "Matrix cho bảng hai chiều, giống PivotTable.",
    ],
  },
  {
    id: "6.3",
    module: 6,
    title: "Slicer và bộ lọc",
    minutes: 35,
    objectives: [
      "Thêm slicer cho ngày, sản phẩm và máy.",
      "Phân biệt được bộ lọc ở cấp trang, cấp biểu đồ và cấp báo cáo.",
    ],
    concept: [
      "Slicer là một ô chọn hiển thị trên trang, cho người dùng lọc dữ liệu bằng chuột. Slicer ảnh hưởng đến mọi biểu đồ có cùng quan hệ với nó.",
      "Bộ lọc cấp biểu đồ chỉ áp dụng cho một hình. Cấp trang áp dụng cho mọi hình trên trang. Cấp báo cáo áp dụng cho mọi trang.",
    ],
    example:
      "Trang Production Overview có ba slicer: Date (khoảng thời gian), Product (Category), Machine. Khi chọn 'Gear Plate' ở slicer Product, mọi KPI và biểu đồ đều chỉ tính cho nhóm đó.",
    steps: [
      "Tạo slicer với Dim_Date[Date]. Đổi sang kiểu Between để chọn khoảng ngày.",
      "Tạo slicer với Dim_Product[Category]. Đổi sang kiểu List.",
      "Tạo slicer với Dim_Machine[Machine ID]. Kiểm tra mọi KPI đổi theo khi chọn một máy.",
    ],
    practice: [
      {
        question: "Chọn một máy trong slicer. Total Production có thay đổi không? Vì sao?",
        hint: "Machine ID nằm trong Dim_Machine, nối với Fact_Production.",
        solution: "Có. Vì Dim_Machine lọc Fact_Production qua relationship, nên sản lượng chỉ tính cho máy đã chọn.",
      },
    ],
    quiz: [
      {
        question: "Slicer dùng để làm gì?",
        options: ["Vẽ biểu đồ", "Lọc dữ liệu bằng chuột trên trang", "Xuất PDF", "Đổi màu"],
        answer: 1,
        explanation: "Slicer là bộ lọc trực quan trên trang báo cáo.",
      },
      {
        question: "Bộ lọc cấp biểu đồ áp dụng cho?",
        options: ["Chỉ một biểu đồ", "Mọi trang", "Mọi báo cáo", "Không áp dụng"],
        answer: 0,
        explanation: "Bộ lọc cấp biểu đồ chỉ tác động một hình.",
      },
      {
        question: "Kiểu slicer Between dùng cho cột nào?",
        options: ["Cột ngày hoặc số", "Cột màu", "Cột tên máy", "Cột logo"],
        answer: 0,
        explanation: "Between chọn một khoảng giá trị, hợp với ngày và số.",
      },
      {
        question: "Chọn một Category trong slicer có ảnh hưởng đến biểu đồ khác không?",
        options: ["Không bao giờ", "Có, nếu biểu đồ đó dùng cùng bảng dimension qua relationship", "Chỉ khi xóa slicer", "Chỉ với CSV"],
        answer: 1,
        explanation: "Slicer lọc mọi biểu đồ có relationship với bảng dimension tương ứng.",
      },
    ],
    summary: [
      "Slicer: bộ lọc trực quan cho ngày, sản phẩm và máy.",
      "Phân biệt bộ lọc cấp biểu đồ, cấp trang và cấp báo cáo.",
    ],
  },
  {
    id: "6.4",
    module: 6,
    title: "Báo cáo tương tác: drill down, drill through, tooltip",
    minutes: 40,
    objectives: [
      "Dùng được drill down để xem chi tiết theo cấp.",
      "Tạo được trang drill through và tooltip tùy chỉnh.",
    ],
    concept: [
      "Drill down đi từ tổng xuống chi tiết theo hierarchy: Năm → Quý → Tháng → Ngày. Dùng nút mũi tên trên biểu đồ.",
      "Drill through chuyển sang một trang khác, đã lọc theo đối tượng người dùng chọn. Ví dụ, từ một máy chuyển sang trang chi tiết máy đó.",
      "Tooltip là khung hiện khi di chuột, có thể là một trang riêng để hiển thị thêm thông tin.",
    ],
    example:
      "Quản lý thấy tháng 8 có NG cao. Bấm drill down để xem theo ngày, rồi chọn một ngày. Nếu muốn xem máy trong ngày đó, dùng drill through sang trang Machine Detail.",
    steps: [
      "Tạo hierarchy: trong Dim_Date, chuột phải Year → Add to hierarchy, thêm Quarter, Month, Date theo thứ tự.",
      "Tạo Line chart trên hierarchy này. Dùng nút drill down để đi từ tháng xuống ngày.",
      "Tạo trang mới 'Machine Detail'. Kéo Machine ID vào vùng Drill through. Thêm một bảng bên trong.",
      "Trở lại trang Overview, chuột phải vào một máy và chọn Drill through → Machine Detail.",
    ],
    practice: [
      {
        question: "Liệt kê thứ tự hierarchy ngày từ cao xuống thấp.",
        hint: "Đi từ phạm vi lớn đến nhỏ.",
        solution: "Year → Quarter → Month → Date.",
      },
    ],
    quiz: [
      {
        question: "Drill down làm gì?",
        options: ["Đi từ tổng xuống chi tiết theo hierarchy", "Xóa dữ liệu", "Đổi màu", "Gửi email"],
        answer: 0,
        explanation: "Drill down đi xuống các cấp chi tiết.",
      },
      {
        question: "Drill through khác drill down ở điểm nào?",
        options: ["Chuyển sang trang khác đã lọc theo đối tượng", "Không khác", "Chỉ đổi màu", "Chỉ xóa bảng"],
        answer: 0,
        explanation: "Drill through mở trang khác, đã lọc theo đối tượng được chọn.",
      },
      {
        question: "Hierarchy ngày thường có thứ tự nào?",
        options: ["Date → Year → Month → Quarter", "Year → Quarter → Month → Date", "Month → Date → Year", "Không có thứ tự"],
        answer: 1,
        explanation: "Từ năm xuống quý, tháng và ngày.",
      },
      {
        question: "Tooltip dùng để làm gì?",
        options: ["Hiện thêm thông tin khi di chuột", "Xóa biểu đồ", "Đổi tên file", "In báo cáo"],
        answer: 0,
        explanation: "Tooltip hiện thông tin bổ sung khi di chuột vào hình.",
      },
    ],
    summary: [
      "Drill down: đi xuống theo hierarchy.",
      "Drill through: mở trang chi tiết đã lọc; tooltip hiện thông tin khi di chuột.",
    ],
  },
];
