import type { PbiLesson } from "./types";

/* Module 4: Mô hình dữ liệu. Kết quả: mô hình sao (star schema) hoàn chỉnh. */

export const module4: PbiLesson[] = [
  {
    id: "4.1",
    module: 4,
    title: "Mô hình dữ liệu là gì?",
    minutes: 30,
    objectives: [
      "Phân biệt được bảng fact và bảng dimension.",
      "Nêu được vì sao phải tách dữ liệu thành các bảng riêng trước khi phân tích.",
    ],
    concept: [
      "Mô hình dữ liệu là cách các bảng được tổ chức và nối với nhau. Trong Power BI, mô hình quyết định việc lọc và tính toán có đúng không.",
      "Bảng fact chứa các sự kiện đo được, mỗi dòng là một sự kiện: sản lượng, số lỗi, số phút dừng máy. Các cột số nằm ở đây.",
      "Bảng dimension chứa thông tin mô tả sự kiện: ngày, sản phẩm, máy. Mỗi dòng là một đối tượng duy nhất, ví dụ một sản phẩm.",
    ],
    example:
      "Trong sản xuất NOVA, Fact_Production có một dòng cho mỗi bản ghi sản xuất (ngày, máy, sản phẩm, số lượng). Dim_Product có 20 dòng, mỗi sản phẩm một dòng với tên và nhóm. Nếu không tách, tên và nhóm sản phẩm phải lặp lại hàng nghìn lần.",
    steps: [
      "Mở Model view trong Power BI Desktop để xem các bảng đã tải.",
      "Ghi vào ghi chú: bảng nào là fact (có cột số đo), bảng nào là dimension (có cột mô tả).",
    ],
    practice: [
      {
        question: "Bảng Product (20 sản phẩm) là fact hay dimension? Bảng Production (sản lượng) thì sao?",
        hint: "Fact chứa số đo theo sự kiện; dimension chứa thông tin mô tả.",
        solution: "Product là dimension; Production là fact.",
      },
    ],
    quiz: [
      {
        question: "Bảng fact thường chứa loại dữ liệu nào?",
        options: ["Tên và mô tả đối tượng", "Các sự kiện đo được (số lượng, số lỗi)", "Chỉ ngày tháng", "Màu sắc"],
        answer: 1,
        explanation: "Fact chứa các số đo của từng sự kiện.",
      },
      {
        question: "Bảng dimension chứa gì?",
        options: ["Các sự kiện đo được", "Thông tin mô tả: ngày, sản phẩm, máy", "Công thức DAX", "Biểu đồ"],
        answer: 1,
        explanation: "Dimension chứa thông tin mô tả để lọc và nhóm dữ liệu.",
      },
      {
        question: "Vì sao không nên để tên sản phẩm lặp lại trong bảng fact?",
        options: ["Vì làm bảng nặng và khó quản lý", "Vì Power BI không đọc được chữ", "Vì không được phép", "Không vấn đề gì"],
        answer: 0,
        explanation: "Lặp lại làm bảng nặng, khó cập nhật và dễ sai khi đổi tên.",
      },
      {
        question: "Mỗi dòng trong bảng dimension Product đại diện cho gì?",
        options: ["Một sự kiện sản xuất", "Một sản phẩm duy nhất", "Một ngày", "Một máy"],
        answer: 1,
        explanation: "Dimension Product mỗi dòng là một sản phẩm duy nhất.",
      },
    ],
    summary: [
      "Fact: sự kiện và số đo. Dimension: thông tin mô tả.",
      "Tách bảng giúp mô hình gọn và lọc đúng.",
    ],
  },
  {
    id: "4.2",
    module: 4,
    title: "Relationship: nối các bảng",
    minutes: 35,
    objectives: [
      "Tạo được relationship giữa Fact_Production và Dim_Product bằng Product ID.",
      "Kiểm tra relationship đã hoạt động bằng cách lọc một biểu đồ.",
    ],
    concept: [
      "Relationship là đường nối giữa hai bảng qua một cột chung (khóa). Khi lọc bảng dimension, bảng fact được lọc theo.",
      "Power BI thường tự tạo relationship khi tên cột giống nhau. Bạn vẫn phải kiểm tra, vì tự động có thể nối sai cột.",
    ],
    example:
      "Fact_Production có cột Product ID. Dim_Product cũng có Product ID. Khi bạn chọn 'Bearing Housing A' ở Dim_Product, chỉ các dòng sản xuất của sản phẩm đó được tính.",
    steps: [
      "Vào Model view. Kéo cột Product ID từ Fact_Production sang Product ID trong Dim_Product.",
      "Kiểm tra hộp thoại: Cardinality là Many to one (nhiều-một), Cross filter direction là Single.",
      "Bấm OK. Đường nối xuất hiện giữa hai bảng.",
      "Quay lại Report view, tạo một Table visual có Product ID và Dim_Product[Product Name]. Thêm Actual Qty từ Fact_Production. Chọn một sản phẩm ở slicer để kiểm tra.",
    ],
    practice: [
      {
        question: "Relationship giữa Fact_Production và Dim_Product có Cardinality nào?",
        hint: "Một sản phẩm xuất hiện nhiều lần trong fact, nhưng chỉ một lần trong dimension.",
        solution: "Many to one (nhiều-một), từ Fact_Production sang Dim_Product.",
      },
    ],
    quiz: [
      {
        question: "Relationship là gì?",
        options: ["Một biểu đồ", "Đường nối giữa hai bảng qua cột chung", "Một file Excel", "Một loại màu"],
        answer: 1,
        explanation: "Relationship nối hai bảng qua cột khóa chung.",
      },
      {
        question: "Khi lọc bảng dimension Product, điều gì xảy ra với Fact_Production?",
        options: ["Không thay đổi", "Được lọc theo sản phẩm đã chọn", "Bị xóa", "Bị đổi tên"],
        answer: 1,
        explanation: "Với relationship đúng, bảng fact được lọc theo dimension.",
      },
      {
        question: "Power BI có thể tự tạo relationship không?",
        options: ["Không bao giờ", "Có, khi tên cột giống nhau, nhưng vẫn cần kiểm tra", "Chỉ với CSV", "Chỉ khi xóa bảng"],
        answer: 1,
        explanation: "Power BI có thể tự tạo, nhưng bạn phải kiểm tra vì có thể nối sai.",
      },
      {
        question: "Cardinality Many to one nghĩa là gì?",
        options: [
          "Một dòng fact nối với nhiều dòng dimension",
          "Nhiều dòng fact nối với một dòng dimension",
          "Hai bảng dimension nối nhau",
          "Không có quan hệ",
        ],
        answer: 1,
        explanation: "Nhiều dòng fact (sản xuất) nối với một dòng dimension (sản phẩm).",
      },
    ],
    summary: [
      "Relationship nối bảng qua khóa chung và cho phép lọc.",
      "Kiểm tra Cardinality và hướng lọc sau khi tạo.",
    ],
  },
  {
    id: "4.3",
    module: 4,
    title: "Cardinality và hướng lọc",
    minutes: 35,
    objectives: [
      "Phân biệt được One to many, Many to many và One to one.",
      "Giải thích được hướng lọc Single và Both, và khi nào nên dùng từng loại.",
    ],
    concept: [
      "Cardinality mô tả số dòng ở hai đầu relationship. One to many (1-n) là kiểu phổ biến nhất: một dòng dimension nối với nhiều dòng fact.",
      "Hướng lọc Single nghĩa là lọc đi từ dimension sang fact. Both cho phép lọc hai chiều, nhưng dễ gây tính toán chồng chéo và chậm. Mặc định nên dùng Single.",
      "Many to many (n-n) có thể làm kết quả nhân lên. Thường phải có bảng trung gian (bridge). Module 6 sẽ đề cập.",
    ],
    example:
      "Relationship giữa Dim_Machine và Fact_Production là one to many: mỗi máy có nhiều dòng sản xuất. Hướng lọc Single từ Dim_Machine sang Fact_Production là đúng. Nếu chọn Both, một số biểu đồ có thể tính sai khi có nhiều bảng cùng lọc lẫn nhau.",
    steps: [
      "Vào Model view. Bấm vào đường nối giữa Fact_Production và Dim_Machine.",
      "Trong Properties, kiểm tra Cardinality: Many to one. Cross filter direction: Single.",
      "Thử đổi sang Both trong một bản sao, quan sát biểu đồ, rồi đổi lại Single.",
    ],
    practice: [
      {
        question: "Vì sao mặc định nên dùng hướng lọc Single?",
        hint: "Nghĩ đến số đường lọc và kết quả tính toán.",
        solution: "Single đơn giản, dự đoán được và nhanh; Both dễ tạo vòng lọc và kết quả không rõ ràng.",
      },
    ],
    quiz: [
      {
        question: "One to many (1-n) nghĩa là gì?",
        options: ["Một dòng nối với một dòng", "Một dòng dimension nối với nhiều dòng fact", "Nhiều dòng dimension nối với nhiều dòng fact", "Không có dòng nào"],
        answer: 1,
        explanation: "Một máy có nhiều dòng sản xuất là one to many.",
      },
      {
        question: "Hướng lọc Single nghĩa là gì?",
        options: ["Lọc đi từ một phía (dimension sang fact)", "Lọc hai chiều", "Không lọc", "Chỉ lọc theo ngày"],
        answer: 0,
        explanation: "Single lọc một chiều, thường từ dimension sang fact.",
      },
      {
        question: "Vì sao Both có thể gây vấn đề?",
        options: ["Làm file lớn hơn", "Tạo vòng lọc và kết quả khó đoán", "Không tính được tổng", "Không hiển thị được biểu đồ"],
        answer: 1,
        explanation: "Lọc hai chiều có thể tạo vòng lọc, làm kết quả khó kiểm soát.",
      },
      {
        question: "Nên dùng hướng lọc nào mặc định?",
        options: ["Both", "Single", "None", "Random"],
        answer: 1,
        explanation: "Single là lựa chọn mặc định an toàn và đơn giản.",
      },
    ],
    summary: [
      "One to many là kiểu phổ biến nhất cho mô hình sao.",
      "Dùng hướng lọc Single làm mặc định; chỉ đổi khi hiểu rõ lý do.",
    ],
  },
  {
    id: "4.4",
    module: 4,
    title: "Star schema và Date table",
    minutes: 45,
    objectives: [
      "Xây dựng được mô hình sao gồm Dim_Date, Dim_Product, Dim_Machine và Fact_Production.",
      "Đánh dấu được bảng Calendar là Date table và kiểm tra lọc theo thời gian.",
    ],
    concept: [
      "Mô hình sao có một bảng fact ở giữa và các dimension xung quanh, giống ngôi sao. Đây là cấu trúc Power BI xử lý tốt nhất.",
      "Date table là bảng ngày đầy đủ, mỗi ngày một dòng, có các cột Month, Quarter, Year. Đánh dấu bảng này là Date table để các hàm thời gian hoạt động đúng (Module 5, 8).",
      "Với Plan Qty: kế hoạch có grain khác sản lượng (một dòng cho mỗi ngày, dây chuyền và sản phẩm). Vì vậy Production_Plan là một fact riêng, nối với cùng Dim_Date và Dim_Product. Đây là điều bình thường trong mô hình có nhiều fact.",
      "Dim_Machine nên có thêm một dòng UNKNOWN để các dòng có Machine ID trống (từ module 3) vẫn được lọc và không bị mất khi nối.",
    ],
    example:
      "Mô hình NOVA: Fact_Production nối với Dim_Date (qua Date), Dim_Product (qua Product ID), Dim_Machine (qua Machine ID). Fact_Plan (Production_Plan) nối với Dim_Date và Dim_Product. Khi bạn chọn tháng 8 ở slicer, cả sản lượng và kế hoạch cùng lọc theo tháng 8.",
    steps: [
      "Trong Power Query hoặc Home → Enter data, tạo Calendar: nếu đã có Calendar.xlsx, Load file này và đổi tên bảng thành Dim_Date.",
      "Load Product.xlsx thành Dim_Product, Machine.xlsx thành Dim_Machine (thêm dòng UNKNOWN nếu cần). Load Production_Cleaned thành Fact_Production, Production_Plan thành Fact_Plan.",
      "Trong Model view, nối Dim_Date[Date] với Fact_Production[Date] và Fact_Plan[Date] (many to one, single).",
      "Nối Dim_Product[Product ID] với Fact_Production[Product ID] và Fact_Plan[Product ID]. Nối Dim_Machine[Machine ID] với Fact_Production[Machine ID].",
      "Chuột phải vào Dim_Date → Mark as date table → chọn cột Date. Kiểm tra mô hình có dạng ngôi sao.",
    ],
    practice: [
      {
        question: "Nêu hai lý do cần một Date table riêng thay vì dùng cột Date của bảng fact.",
        hint: "Nghĩ đến ngày không có dữ liệu và các cột Month, Quarter.",
        solution: "Date table có đủ mọi ngày (kể cả ngày không sản xuất), và có sẵn Month, Quarter, Year để lọc và so sánh theo thời gian.",
      },
    ],
    quiz: [
      {
        question: "Mô hình sao có đặc điểm gì?",
        options: ["Một bảng duy nhất", "Một bảng fact ở giữa, các dimension xung quanh", "Mọi bảng nối nhau vòng tròn", "Không có khóa"],
        answer: 1,
        explanation: "Mô hình sao: fact ở giữa, dimension bao quanh.",
      },
      {
        question: "Date table là gì?",
        options: ["Bảng chứa ngày đầy đủ, mỗi ngày một dòng", "Bảng chứa lỗi", "Bảng chứa công thức", "Bảng chứa màu"],
        answer: 0,
        explanation: "Date table là bảng ngày đầy đủ, dùng cho lọc và tính toán thời gian.",
      },
      {
        question: "Vì sao Production_Plan nên là một fact riêng?",
        options: ["Vì nó có grain khác với sản lượng", "Vì nó quá nhỏ", "Vì không có ngày", "Vì không có số"],
        answer: 0,
        explanation: "Kế hoạch có grain khác sản lượng, nên tách thành fact riêng.",
      },
      {
        question: "Vì sao nên thêm dòng UNKNOWN vào Dim_Machine?",
        options: ["Để đẹp hơn", "Để dòng có Machine ID trống vẫn được giữ khi nối", "Để tăng tốc", "Không cần"],
        answer: 1,
        explanation: "Dòng UNKNOWN giữ các dòng không khớp máy, tránh mất dữ liệu khi lọc.",
      },
    ],
    summary: [
      "Mô hình sao: fact ở giữa, dimension quanh.",
      "Date table đầy đủ, đánh dấu bằng Mark as date table.",
      "Plan và sản lượng là hai fact, cùng dùng Dim_Date và Dim_Product.",
    ],
  },
];
