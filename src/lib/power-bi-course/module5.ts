import type { PbiLesson } from "./types";

/* Module 5: DAX cơ bản. Kết quả: bộ KPI sản xuất. */

export const module5: PbiLesson[] = [
  {
    id: "5.1",
    module: 5,
    title: "Giới thiệu DAX",
    minutes: 30,
    objectives: [
      "Đọc được cấu trúc của một công thức DAX: tên, dấu =, hàm và tham số.",
      "Phân biệt được cột tham chiếu (Table[Column]) và giá trị.",
    ],
    concept: [
      "DAX (Data Analysis Expressions) là ngôn ngữ công thức của Power BI. Công thức DAX có dạng: Tên = Hàm(tham số). Ví dụ SUM(Fact_Production[Actual Qty]) cộng cột Actual Qty của bảng Fact_Production.",
      "Tên bảng có khoảng trắng hoặc dấu gạch ngang phải đặt trong dấu nháy đơn. Tên cột luôn nằm trong ngoặc vuông: Table[Column].",
      "DAX là một ngôn ngữ hàm: mọi thứ đều là hàm trả về một giá trị hoặc một bảng.",
    ],
    example:
      "Bạn muốn biết tổng sản lượng thực tế. Công thức: Total Production = SUM(Fact_Production[Actual Qty]). Đọc: 'tổng cột Actual Qty của bảng Fact_Production'.",
    steps: [
      "Trong Report view, chọn Fact_Production trong ngăn Data. Trên tab Table tools hoặc Home, chọn New measure.",
      "Trong thanh công thức, gõ: Total Production = SUM(Fact_Production[Actual Qty]). Nhấn Enter.",
      "Đặt biểu đồ Card, kéo Total Production vào. Kiểm tra con số hiển thị.",
    ],
    practice: [
      {
        question: "Viết công thức tổng NG (Total NG) từ cột NG Qty.",
        hint: "Dùng SUM và tham chiếu Fact_Production[NG Qty].",
        solution: "Total NG = SUM(Fact_Production[NG Qty])",
      },
    ],
    quiz: [
      {
        question: "Trong công thức SUM(Fact_Production[Actual Qty]), Fact_Production[Actual Qty] là gì?",
        options: ["Một hàm", "Một cột của bảng Fact_Production", "Một biểu đồ", "Một ngày"],
        answer: 1,
        explanation: "Table[Column] tham chiếu đến một cột cụ thể.",
      },
      {
        question: "Vì sao bảng 'Fact Production' (có khoảng trắng) phải đặt trong nháy đơn?",
        options: ["Vì đẹp hơn", "Vì tên có khoảng trắng hoặc ký tự đặc biệt", "Vì bắt buộc với mọi bảng", "Không cần"],
        answer: 1,
        explanation: "Tên có khoảng trắng hoặc ký tự đặc biệt cần nháy đơn.",
      },
      {
        question: "DAX giống với điều gì nhất?",
        options: ["Ngôn ngữ hàm, mọi thứ là hàm", "Ngôn ngữ hình ảnh", "Ngôn ngữ âm thanh", "Ngôn ngữ lập trình thẻ HTML"],
        answer: 0,
        explanation: "DAX là ngôn ngữ hàm: mọi thứ trả về giá trị hoặc bảng.",
      },
      {
        question: "Công thức nào cộng cột Actual Qty?",
        options: ["COUNT(Fact_Production[Actual Qty])", "SUM(Fact_Production[Actual Qty])", "AVERAGE(Fact_Production[Date])", "TODAY()"],
        answer: 1,
        explanation: "SUM cộng các giá trị của cột.",
      },
    ],
    summary: [
      "Công thức DAX: Tên = Hàm(tham số).",
      "Tham chiếu cột: Table[Column]; tên có khoảng trắng đặt trong nháy đơn.",
    ],
  },
  {
    id: "5.2",
    module: 5,
    title: "Calculated column và measure",
    minutes: 35,
    objectives: [
      "Phân biệt được calculated column (tính theo từng dòng) và measure (tính theo ngữ cảnh lọc).",
      "Chọn đúng loại khi làm KPI.",
    ],
    concept: [
      "Calculated column là một cột mới, được tính cho từng dòng và lưu trong bảng. Nó tốn bộ nhớ và không đổi khi bạn lọc báo cáo.",
      "Measure được tính lại mỗi khi biểu đồ thay đổi, theo bộ lọc hiện tại. Measure không lưu trong bảng và tiết kiệm bộ nhớ hơn.",
      "Quy tắc thực hành: làm KPI bằng measure. Dùng calculated column chỉ khi cần phân nhóm theo một giá trị theo từng dòng, ví dụ phân loại NG cao hay thấp.",
    ],
    example:
      "Bạn muốn phân loại mỗi dòng sản xuất là 'Đạt' nếu NG Qty nhỏ hơn 5% sản lượng. Đây là calculated column, vì kết quả thuộc về từng dòng. Nhưng tỷ lệ NG tổng là measure, vì nó phải thay đổi theo bộ lọc.",
    steps: [
      "Chọn Fact_Production, chọn New column. Gõ: NG Flag = IF(Fact_Production[NG Qty] > 0.05 * Fact_Production[Actual Qty], \"Cao\", \"Thấp\").",
      "Chọn New measure và gõ: NG Rate Test = DIVIDE(SUM(Fact_Production[NG Qty]), SUM(Fact_Production[Actual Qty])).",
      "Đặt Card với NG Rate Test. Đổi bộ lọc ngày và quan sát giá trị đổi theo.",
    ],
    practice: [
      {
        question: "Loại nào nên dùng cho Achievement %: calculated column hay measure? Vì sao?",
        hint: "Achievement phụ thuộc vào bộ lọc đang chọn.",
        solution: "Measure, vì nó phải được tính lại theo ngày, dây chuyền, sản phẩm đang lọc.",
      },
    ],
    quiz: [
      {
        question: "Calculated column được tính ở đâu?",
        options: ["Cho từng dòng và lưu trong bảng", "Chỉ khi xuất PDF", "Trong Excel", "Không tính"],
        answer: 0,
        explanation: "Calculated column được tính cho từng dòng và lưu trong bảng.",
      },
      {
        question: "Measure khác calculated column ở điểm nào?",
        options: ["Measure tính theo ngữ cảnh lọc hiện tại", "Measure luôn lưu trong bảng", "Không khác", "Measure chỉ dùng cho văn bản"],
        answer: 0,
        explanation: "Measure được tính lại theo bộ lọc đang áp dụng.",
      },
      {
        question: "Nên làm KPI tổng (ví dụ tỷ lệ NG) bằng loại nào?",
        options: ["Calculated column", "Measure", "Text box", "Slicer"],
        answer: 1,
        explanation: "KPI tổng phải thay đổi theo bộ lọc, nên dùng measure.",
      },
      {
        question: "Vì sao measure tiết kiệm bộ nhớ hơn?",
        options: ["Vì không lưu kết quả cho từng dòng", "Vì làm file nhỏ hơn bằng nén", "Vì không dùng dữ liệu", "Vì chạy ngoài Power BI"],
        answer: 0,
        explanation: "Measure không lưu giá trị cho từng dòng như calculated column.",
      },
    ],
    summary: [
      "Calculated column: tính theo từng dòng, lưu trong bảng.",
      "Measure: tính theo bộ lọc hiện tại; dùng cho hầu hết KPI.",
    ],
  },
  {
    id: "5.3",
    module: 5,
    title: "Hàm tổng hợp cơ bản",
    minutes: 35,
    objectives: [
      "Dùng được SUM, AVERAGE, COUNTROWS và DIVIDE để tạo KPI.",
      "Tránh lỗi chia cho 0 bằng DIVIDE.",
    ],
    concept: [
      "SUM cộng các giá trị của một cột. AVERAGE tính trung bình. COUNTROWS đếm số dòng của một bảng, ví dụ số bản ghi sản xuất.",
      "Tỷ lệ luôn dùng DIVIDE thay cho dấu /. DIVIDE trả về BLANK khi mẫu số bằng 0 (hoặc giá trị thay thế bạn chọn), nên biểu đồ không bị lỗi.",
    ],
    example:
      "Achievement % = DIVIDE(Total Production, Total Plan). Nếu một ngày không có kế hoạch, Total Plan bằng 0 và DIVIDE trả về trống, thay vì báo lỗi chia cho 0.",
    steps: [
      "Tạo measure Total Production = SUM(Fact_Production[Actual Qty]).",
      "Tạo measure Total Plan = SUM(Fact_Plan[Plan Qty]).",
      "Tạo measure Achievement % = DIVIDE([Total Production], [Total Plan]). Đặt định dạng phần trăm (Measure tools → Format).",
      "Tạo measure Record Count = COUNTROWS(Fact_Production) và đặt một Card để xem số bản ghi.",
    ],
    practice: [
      {
        question: "Viết measure Average Qty per Record: trung bình Actual Qty trên mỗi bản ghi sản xuất.",
        hint: "Dùng AVERAGE trên cột Actual Qty.",
        solution: "Average Qty per Record = AVERAGE(Fact_Production[Actual Qty])",
      },
    ],
    quiz: [
      {
        question: "COUNTROWS(Fact_Production) trả về gì?",
        options: ["Tổng Actual Qty", "Số dòng của bảng Fact_Production", "Số sản phẩm", "Số máy"],
        answer: 1,
        explanation: "COUNTROWS đếm số dòng của bảng.",
      },
      {
        question: "Vì sao nên dùng DIVIDE thay cho dấu /?",
        options: ["DIVIDE nhanh hơn luôn", "DIVIDE tránh lỗi chia cho 0", "DIVIDE chỉ dùng cho số nguyên", "Không khác"],
        answer: 1,
        explanation: "DIVIDE xử lý khi mẫu số bằng 0, tránh lỗi trên biểu đồ.",
      },
      {
        question: "AVERAGE(Fact_Production[Actual Qty]) làm gì?",
        options: ["Cộng các giá trị", "Tính trung bình các giá trị", "Đếm dòng", "Lấy giá trị lớn nhất"],
        answer: 1,
        explanation: "AVERAGE tính trung bình cộng của cột.",
      },
      {
        question: "Achievement % được viết đúng như thế nào?",
        options: [
          "Achievement % = [Total Plan] / [Total Production]",
          "Achievement % = DIVIDE([Total Production], [Total Plan])",
          "Achievement % = SUM([Total Plan])",
          "Achievement % = COUNTROWS([Total Production])",
        ],
        answer: 1,
        explanation: "Đạt = sản lượng thực tế chia cho kế hoạch, dùng DIVIDE.",
      },
    ],
    summary: [
      "SUM, AVERAGE, COUNTROWS là ba hàm tổng hợp nền tảng.",
      "Tỷ lệ luôn dùng DIVIDE để tránh chia cho 0.",
    ],
  },
  {
    id: "5.4",
    module: 5,
    title: "Hàm lọc: CALCULATE và FILTER",
    minutes: 45,
    objectives: [
      "Dùng CALCULATE để thay đổi bộ lọc của một measure.",
      "Dùng FILTER để chọn các dòng theo điều kiện trong measure.",
    ],
    concept: [
      "CALCULATE tính một biểu thức với bộ lọc được thay đổi hoặc thêm vào. Ví dụ, tính sản lượng chỉ cho một dây chuyền, bất kể người dùng đang chọn gì trên slicer.",
      "FILTER trả về một bảng các dòng thỏa điều kiện. Thường dùng trong CALCULATE để đưa điều kiện phức tạp vào.",
    ],
    example:
      "Quản lý muốn biết sản lượng của LINE-A. Measure: Production LINE-A = CALCULATE([Total Production], Dim_Product[Category] = \"Bearing Housing\"). Dù người dùng chọn gì, measure này luôn tính đúng nhóm Bearing Housing.",
    steps: [
      "Tạo measure Production Bearing = CALCULATE([Total Production], Dim_Product[Category] = \"Bearing Housing\").",
      "Đặt một Card với Production Bearing và một Card với Total Production để so sánh.",
      "Tạo measure High NG Production = CALCULATE([Total Production], FILTER(Fact_Production, Fact_Production[NG Qty] > 10)). Đọc kết quả.",
    ],
    practice: [
      {
        question: "Viết measure Production Shift 1 = sản lượng chỉ của Shift 1, dùng CALCULATE.",
        hint: "CALCULATE([Total Production], Fact_Production[Shift] = \"Shift 1\").",
        solution: "Production Shift 1 = CALCULATE([Total Production], Fact_Production[Shift] = \"Shift 1\")",
      },
    ],
    quiz: [
      {
        question: "CALCULATE dùng để làm gì?",
        options: ["Vẽ biểu đồ", "Tính biểu thức với bộ lọc đã thay đổi", "Xóa dòng", "Đổi màu"],
        answer: 1,
        explanation: "CALCULATE thay đổi hoặc thêm bộ lọc trước khi tính.",
      },
      {
        question: "FILTER trả về gì?",
        options: ["Một con số", "Một bảng các dòng thỏa điều kiện", "Một màu", "Một tên file"],
        answer: 1,
        explanation: "FILTER trả về bảng các dòng thỏa điều kiện.",
      },
      {
        question: "Measure Production Bearing có tính đúng khi người dùng chọn một dây chuyền khác trên slicer không?",
        options: ["Không bao giờ", "Có, vì CALCULATE đặt bộ lọc riêng cho measure", "Chỉ khi xóa slicer", "Chỉ với CSV"],
        answer: 1,
        explanation: "CALCULATE đặt điều kiện riêng cho measure, nên kết quả nhất quán.",
      },
      {
        question: "Vì sao FILTER thường đặt trong CALCULATE?",
        options: ["Để đẹp công thức", "Để đưa điều kiện phức tạp vào bộ lọc", "Để xóa bảng", "Không cần"],
        answer: 1,
        explanation: "FILTER cho phép điều kiện phức tạp hơn so với điều kiện đơn giản.",
      },
    ],
    summary: [
      "CALCULATE thay đổi bộ lọc của một biểu thức.",
      "FILTER trả về bảng các dòng theo điều kiện, thường dùng trong CALCULATE.",
    ],
  },
  {
    id: "5.5",
    module: 5,
    title: "Thời gian cơ bản: TOTALYTD và DATEADD",
    minutes: 40,
    objectives: [
      "Tính được lũy kế từ đầu năm bằng TOTALYTD.",
      "Hiểu DATEADD dùng để dịch chuyển ngày, làm nền cho so sánh kỳ trước.",
    ],
    concept: [
      "TOTALYTD tính lũy kế từ đầu năm đến ngày đang chọn. Nó cần một Date table được đánh dấu đúng (Module 4).",
      "DATEADD dịch chuyển một tập ngày theo số đơn vị, ví dụ -1 năm. Đây là nền tảng cho so sánh cùng kỳ năm trước (Module 8).",
    ],
    example:
      "Sản lượng lũy kế từ 01/01/2026 đến 30/09/2026 là YTD Production. Dữ liệu NOVA chỉ có từ tháng 7 đến tháng 9, nên giá trị YTD bằng tổng tháng 7, 8, 9 cho đến ngày đang chọn.",
    steps: [
      "Tạo measure YTD Production = TOTALYTD([Total Production], Dim_Date[Date]).",
      "Đặt một Line chart: trục X là Dim_Date[Month], giá trị là Total Production và YTD Production.",
      "Quan sát đường YTD tăng dần qua tháng 7, 8, 9.",
    ],
    practice: [
      {
        question: "Vì sao YTD Production tăng đều qua các tháng?",
        hint: "Lũy kế cộng dồn từ đầu kỳ.",
        solution: "Vì mỗi tháng cộng thêm sản lượng vào tổng trước đó, nên giá trị chỉ tăng hoặc giữ nguyên.",
      },
    ],
    quiz: [
      {
        question: "TOTALYTD tính gì?",
        options: ["Lũy kế từ đầu năm đến ngày đang chọn", "Trung bình theo tuần", "Số dòng", "Số lỗi"],
        answer: 0,
        explanation: "TOTALYTD là lũy kế từ đầu năm.",
      },
      {
        question: "TOTALYTD cần điều kiện nào để hoạt động đúng?",
        options: ["Date table được đánh dấu đúng", "Chữ in hoa", "Không cần gì", "File CSV"],
        answer: 0,
        explanation: "Cần Date table đầy đủ và được đánh dấu là date table.",
      },
      {
        question: "DATEADD(Dim_Date[Date], -1, YEAR) làm gì?",
        options: ["Cộng một năm", "Dịch chuyển ngày lùi một năm", "Xóa một năm", "Đổi tên năm"],
        answer: 1,
        explanation: "DATEADD với -1 YEAR dịch chuyển các ngày lùi một năm.",
      },
      {
        question: "Vì sao YTD Production chỉ tăng qua các tháng?",
        options: ["Vì cộng dồn từ đầu kỳ", "Vì dữ liệu bị lỗi", "Vì đổi màu", "Vì có nhiều file"],
        answer: 0,
        explanation: "Lũy kế cộng dồn nên không giảm.",
      },
    ],
    summary: [
      "TOTALYTD: lũy kế từ đầu năm; cần Date table đã đánh dấu.",
      "DATEADD dịch chuyển ngày, là nền cho so sánh kỳ trước.",
    ],
  },
];
