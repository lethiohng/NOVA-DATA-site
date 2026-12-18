import type { PowerBiLesson } from "./types";

/* Module 3: Nền tảng mô hình dữ liệu. Dữ liệu mẫu: nova_manufacturing_daily.csv, tách thành bảng fact và các dimension (dây chuyền, ngày, ca). */

export const module03: PowerBiLesson[] = [
  {
    id: "12",
    module: 3,
    title: "Relationship là gì?",
    minutes: 40,
    objectives: [
      "Hiểu relationship là liên kết giữa hai bảng qua một cột khóa chung.",
      "Biết vì sao cần relationship để kết hợp dữ liệu từ nhiều bảng.",
    ],
    prerequisites: "Module 1 và module 2 của khóa Power BI.",
    explanation: [
      "Relationship nối hai bảng bằng một cột chung, ví dụ line_code. Khi bảng sản lượng và bảng dây chuyền có cùng line_code, Power BI biết dòng nào thuộc dây chuyền nào.",
      "Mỗi relationship có một phía một (1) và một phía nhiều (*). Phía một chứa giá trị duy nhất, phía nhiều chứa nhiều dòng có cùng giá trị đó.",
      "Relationship giúp lọc đi theo chiều đã định. Chọn một dây chuyền ở bảng dimension thì bảng fact chỉ hiện các dòng của dây chuyền đó.",
    ],
    factory: "Bảng sản lượng có hàng trăm dòng mỗi tuần, còn tên dây chuyền và khu vực nằm ở bảng riêng. Relationship cho phép báo cáo hiện tên khu vực mà không cần nhập lại tên vào bảng sản lượng.",
    practice: [
      {
        question: "Trong hai bảng 'Dây chuyền' (mỗi line_code một dòng) và 'Sản lượng' (nhiều dòng mỗi ngày), phía nào là phía một?",
        hint: "Phía một là bảng mà giá trị khóa không lặp lại.",
        solution: "Bảng 'Dây chuyền' là phía một; bảng 'Sản lượng' là phía nhiều.",
      },
      {
        question: "Vì sao cột line_code phải được chuẩn hóa trước khi tạo relationship?",
        hint: "Nhớ lại bài về Trim và Upper trong module 2.",
        solution: "Nếu cùng một dây chuyền có khoảng trắng hoặc chữ hoa khác nhau, Power BI coi là hai giá trị khác nhau nên không khớp dòng.",
      },
    ],
    mistakes: [
      "Tạo relationship trên cột có giá trị lặp ở cả hai phía, khiến kết quả bị nhân dòng.",
      "Tạo relationship khi chưa chuẩn hóa khóa, dẫn đến thiếu dòng trong báo cáo.",
    ],
    summary: [
      "Relationship nối hai bảng qua cột khóa chung.",
      "Phía một chứa giá trị duy nhất; phía nhiều chứa các dòng thuộc về giá trị đó.",
    ],
  },
  {
    id: "13",
    module: 3,
    title: "Vì sao Star Schema quan trọng?",
    minutes: 40,
    objectives: [
      "Nêu được cấu trúc star schema gồm một bảng fact ở giữa và các bảng dimension xung quanh.",
      "Giải thích vì sao star schema giúp báo cáo nhanh và dễ hiểu.",
    ],
    prerequisites: "Bài 12 của module này.",
    explanation: [
      "Star schema có một bảng fact chứa số đo, ví dụ sản lượng tốt và NG theo từng dòng. Xung quanh là các bảng dimension mô tả ngữ cảnh: dây chuyền, ngày, ca.",
      "Hình dạng giống ngôi sao vì mỗi dimension chỉ nối trực tiếp với fact. Power BI tính toán nhanh và công thức dễ viết hơn so với các bảng nối vòng quanh.",
      "Star schema cũng giúp người dùng hiểu báo cáo. Mọi lọc đi từ dimension vào fact, nên không ai phải đoán đường nối giữa các bảng.",
    ],
    factory: "Quản lý muốn lọc sản lượng theo dây chuyền, theo tuần và theo ca cùng lúc. Với star schema, ba bộ lọc này đều đi qua bảng fact một cách trực tiếp.",
    practice: [
      {
        question: "Trong nova_manufacturing_daily.csv, cột nào là số đo và cột nào là ngữ cảnh? Nêu hai ví dụ mỗi loại.",
        hint: "Số đo là giá trị bạn muốn cộng hoặc tính trung bình; ngữ cảnh là nhãn để lọc và nhóm.",
        solution: "Số đo: good_qty, ng_qty, total_qty, machine_hours, downtime_min. Ngữ cảnh: line_code, work_date, shift_name.",
      },
    ],
    mistakes: [
      "Đưa tên dây chuyền vào bảng fact thay vì bảng dimension, làm bảng phình to và khó đổi.",
      "Xây mô hình chỉ có một bảng lớn gộp tất cả, khiến mỗi measure phải tự xử lý lại ngữ cảnh.",
    ],
    summary: [
      "Star schema: fact ở giữa, dimension quanh ngoài.",
      "Số đo nằm ở fact; nhãn để lọc nằm ở dimension.",
    ],
  },
  {
    id: "14",
    module: 3,
    title: "Chuẩn bị bảng fact và dimension cho star schema",
    minutes: 50,
    objectives: [
      "Tách một bảng phẳng thành bảng fact và các bảng dimension trong Power Query.",
      "Tạo bảng dimension không trùng bằng Remove Duplicates.",
    ],
    prerequisites: "Bài 12 và 13 của module này, module 2 về Power Query.",
    explanation: [
      "Bảng fact giữ các cột số và khóa dẫn tới dimension, gồm work_date, line_code, shift_name cùng good_qty, ng_qty, total_qty, machine_hours, downtime_min.",
      "Bảng dimension dây chuyền lấy từ cột line_code, rồi chọn Remove Duplicates để mỗi dây chuyền chỉ còn một dòng. Bảng ca và bảng ngày làm tương tự.",
      "Trong Power Query, dùng Reference để tạo bảng mới từ bảng gốc, rồi chỉ giữ các cột cần thiết. Cách này không làm thay đổi bảng gốc.",
    ],
    factory: "Dữ liệu xuất ra là một bảng phẳng. Để báo cáo nhanh và đúng, đội BI tách ra bảng sản lượng và ba bảng danh mục để tên dây chuyền và ca chỉ được ghi một lần.",
    practice: [
      {
        question: "Tạo bảng dimension Dây chuyền chỉ có một cột line_code, không trùng lặp.",
        hint: "Reference bảng gốc, giữ cột line_code, rồi Remove Duplicates.",
        solution: "Chọn bảng gốc → Reference → chọn cột line_code (Remove Other Columns) → Home → Remove Rows → Remove Duplicates. Đặt tên bảng là Dim_DayChuyen.",
      },
      {
        question: "Tạo bảng dimension Ca từ cột shift_name. Có bao nhiêu dòng kết quả?",
        hint: "Remove Duplicates trên cột shift_name.",
        solution: "Dim_Ca có ba dòng: Day, Afternoon, Night.",
      },
    ],
    mistakes: [
      "Xóa cột khóa khỏi bảng fact sau khi tách dimension, khiến không còn cách nối.",
      "Tạo dimension từ bảng gốc rồi sửa trực tiếp bảng gốc, làm hỏng bảng fact.",
    ],
    summary: [
      "Tách fact và dimension bằng Reference và Remove Duplicates.",
      "Mỗi dimension chỉ có một dòng cho mỗi giá trị khóa.",
    ],
  },
  {
    id: "15",
    module: 3,
    title: "Chọn relationship một-nhiều và nhiều-nhiều",
    minutes: 45,
    objectives: [
      "Tạo relationship một-nhiều từ dimension đến fact.",
      "Nhận ra khi nào quan hệ nhiều-nhiều xuất hiện và cách xử lý an toàn.",
    ],
    prerequisites: "Bài 14 của module này.",
    explanation: [
      "Hầu hết relationship trong star schema là một-nhiều: một dây chuyền có nhiều dòng sản lượng. Power BI tự nhận gợi ý khi cột khóa duy nhất ở một phía.",
      "Relationship nhiều-nhiều xảy ra khi cả hai bảng đều có giá trị lặp. Ví dụ hai bảng sản lượng cùng theo ngày nhưng không có khóa duy nhất. Power BI cảnh báo và cần thêm bảng trung gian hoặc đổi khóa.",
      "Với dữ liệu xưởng, nên dùng dimension làm phía một để tránh quan hệ nhiều-nhiều không cần thiết.",
    ],
    factory: "Bảng kế hoạch và bảng sản lượng cùng có ngày làm khóa, nhưng ngày lặp ở cả hai bảng. Nếu nối trực tiếp, số liệu sẽ bị nhân. Giải pháp là nối cả hai qua bảng dimension Ngày.",
    practice: [
      {
        question: "Bảng Dim_Ca và bảng fact có cùng cột shift_name. Relationship nào nên tạo: một-nhiều hay nhiều-nhiều?",
        hint: "Dim_Ca có mỗi ca một dòng.",
        solution: "Một-nhiều, với Dim_Ca là phía một và bảng fact là phía nhiều.",
      },
      {
        question: "Vì sao không nên nối trực tiếp hai bảng sự kiện có cùng ngày làm khóa?",
        hint: "Nghĩ về việc một ngày xuất hiện nhiều lần ở cả hai bảng.",
        solution: "Mỗi ngày có nhiều dòng ở cả hai bảng, nên kết quả nhân chéo và số đo bị tính nhiều lần.",
      },
    ],
    mistakes: [
      "Chấp nhận relationship nhiều-nhiều mà không kiểm tra, dẫn đến số liệu bị nhân.",
      "Tạo relationship giữa hai bảng fact thay vì qua dimension.",
    ],
    summary: [
      "Relationship chuẩn là một-nhiều, từ dimension đến fact.",
      "Quan hệ nhiều-nhiều cần dimension trung gian để tránh nhân số liệu.",
    ],
  },
];
