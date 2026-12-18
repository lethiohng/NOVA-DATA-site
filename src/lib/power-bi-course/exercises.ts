import type { PbiExercise } from "./types";

/* 8 bài tập xuyên suốt: cùng một bộ dữ liệu NOVA MANUFACTURING, mỗi bài nối tiếp bài trước.
   Mỗi bài có 4 cấp độ: 1 Kiểm tra kiến thức, 2 Thực hành có hướng dẫn, 3 Tự làm, 4 Tình huống kinh doanh. */

export const PBI_EXERCISES: PbiExercise[] = [
  {
    number: 1,
    module: 1,
    title: "Tạo báo cáo đầu tiên",
    dataset: "Dữ liệu mẫu tạo bằng Enter data",
    goal: "Vẽ được biểu đồ sản lượng theo nhóm sản phẩm từ dữ liệu mẫu.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Biểu đồ cột thường đặt danh mục ở đâu?",
            options: ["Trục ngang", "Trục dọc là con số", "Trong tiêu đề", "Không đặt"],
            answer: 0,
            explanation: "Danh mục nằm trên trục ngang để so sánh.",
          },
          {
            question: "Enter data dùng để làm gì?",
            options: ["Nhập bảng mẫu nhỏ", "Xuất PDF", "Gửi email", "Đổi màu"],
            answer: 0,
            explanation: "Enter data tạo bảng nhỏ trực tiếp.",
          },
          {
            question: "Báo cáo Power BI Desktop lưu thành file nào?",
            options: [".pbix", ".txt", ".jpg", ".zip"],
            answer: 0,
            explanation: "Báo cáo lưu thành .pbix.",
          },
          {
            question: "Power BI cộng các giá trị cùng danh mục theo mặc định khi vẽ biểu đồ?",
            options: ["Có", "Không", "Chỉ với số âm", "Chỉ với chữ"],
            answer: 0,
            explanation: "Mặc định là Sum.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Làm theo bài 1.4: tạo bảng Sample_Product với bốn nhóm sản phẩm và Quantity.",
          "Vẽ biểu đồ cột Clustered column chart, Product Category ở trục ngang, Quantity ở trục giá trị.",
          "Đặt tiêu đề 'Sản lượng theo Product Category' và lưu thành Exercise01.pbix.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Thêm một cột Month vào bảng mẫu (ví dụ Jul, Aug, Sep) và tạo biểu đồ cột thứ hai thể hiện Quantity theo Month.",
          "Ghi lại tháng có Quantity cao nhất.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Quản lý muốn biết nhóm sản phẩm nào đang chiếm phần lớn sản lượng trong bảng mẫu. Viết ba câu trả lời: nhóm nào, chiếm bao nhiêu phần trăm, và bạn đề xuất biểu đồ nào để quản lý xem nhanh hàng ngày.",
        ],
      },
    ],
  },
  {
    number: 2,
    module: 2,
    title: "Kết nối dữ liệu thật",
    dataset: "Production_Jul.xlsx, Machine.csv, Product.xlsx",
    goal: "Import bộ dữ liệu NOVA và vẽ biểu đồ sản lượng theo dây chuyền.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Sheet nào chứa dữ liệu sản xuất trong Production_Jul.xlsx?",
            options: ["Production", "Sheet1", "Product", "Machine"],
            answer: 0,
            explanation: "Sheet tên Production.",
          },
          {
            question: "Actual Qty nên có kiểu dữ liệu nào?",
            options: ["Text", "Whole number", "Date", "Binary"],
            answer: 1,
            explanation: "Cần cộng được nên là số.",
          },
          {
            question: "Dấu phân cách của Machine.csv là gì?",
            options: ["Dấu phẩy", "Khoảng trắng", "Dấu gạch đứng", "Không có"],
            answer: 0,
            explanation: "CSV thường dùng dấu phẩy.",
          },
          {
            question: "Transform data khác Load ở điểm nào?",
            options: ["Transform mở Power Query để làm sạch trước", "Không khác", "Load mở Power Query", "Transform xóa dữ liệu"],
            answer: 0,
            explanation: "Transform data mở Power Query.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Import Production_Jul.xlsx (sheet Production) bằng Get data → Excel workbook. Chọn Transform data để xem.",
          "Import Machine.csv bằng Get data → Text/CSV. Kiểm tra dòng tiêu đề.",
          "Đặt Actual Qty và NG Qty là Whole number.",
          "Vẽ biểu đồ cột: Line ở trục ngang, Actual Qty ở trục giá trị. Lưu thành Exercise02.pbix.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Import Product.xlsx. Ghi lại số sản phẩm và tên cột.",
          "Nhận xét: vì sao chưa thể vẽ sản lượng theo Product Category ngay ở bước này? (Gợi ý: hai bảng chưa được nối.)",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Quản lý yêu cầu một biểu đồ sản lượng tháng 7 theo dây chuyền ngay trong ngày đầu tiên. Viết các bước bạn làm, dữ liệu có vấn đề gì cần báo lại (tên sản phẩm lộn xộn, dòng trống, ngày dạng chữ), và đề xuất thời gian làm sạch.",
        ],
      },
    ],
  },
  {
    number: 3,
    module: 3,
    title: "Làm sạch dữ liệu sản xuất",
    dataset: "Production_Jul.xlsx, Production_Aug.xlsx, Production_Sep.xlsx, Product.xlsx",
    goal: "Tạo bảng Production_Cleaned từ ba file tháng.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Lệnh nào xóa dòng trống?",
            options: ["Remove Blank Rows", "Close & Apply", "Rename", "Merge"],
            answer: 0,
            explanation: "Remove Blank Rows xóa dòng trống.",
          },
          {
            question: "Trim làm gì?",
            options: ["Xóa khoảng trắng đầu và cuối", "Đổi kiểu số", "Gộp bảng", "Xóa cột"],
            answer: 0,
            explanation: "Trim xóa khoảng trắng thừa.",
          },
          {
            question: "Append dùng để làm gì?",
            options: ["Nối các bảng cùng cấu trúc", "Tách cột", "Đổi màu", "Xóa null"],
            answer: 0,
            explanation: "Append nối bảng theo chiều dọc.",
          },
          {
            question: "Join kind Left Outer giữ dòng nào?",
            options: ["Mọi dòng của bảng bên trái", "Chỉ dòng khớp", "Chỉ bảng phải", "Không dòng nào"],
            answer: 0,
            explanation: "Left Outer giữ mọi dòng của bảng trái.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Mở Production_Jul trong Power Query. Remove Blank Rows. Ghi số dòng trước và sau.",
          "Chuyển Date từ chữ sang Date (locale English (United Kingdom)).",
          "Trên Product Name: Trim, Capitalize Each Word, Replace Values hai khoảng trắng thành một.",
          "Append Production_Jul, Aug, Sep thành Production_All. Merge với Product theo Product Name (Left Outer) để lấy Product ID và Category.",
          "Đặt tên bảng cuối là Production_Cleaned. Lưu file.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Xử lý Machine ID trống: thay bằng UNKNOWN và thêm cột cờ 'Cần kiểm tra'. Đếm số dòng bị gắn cờ.",
          "Đối chiếu: số dòng của Production_Cleaned phải bằng tổng số dòng ba file trừ đi các dòng trống. Ghi kết quả đối chiếu.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Trưởng bộ phận BI hỏi: vì sao tổng sản lượng tháng 8 trong báo cáo không khớp với file Excel gốc của phân xưởng? Hãy kiểm tra các nguyên nhân có thể: dòng trống, dòng trùng, tên sản phẩm không khớp khi Merge, và ngày bị đọc sai. Viết một đoạn trả lời ba câu với bằng chứng từ bước làm sạch.",
        ],
      },
    ],
  },
  {
    number: 4,
    module: 4,
    title: "Xây dựng mô hình dữ liệu",
    dataset: "Production_Cleaned, Production_Plan.xlsx, Calendar.xlsx, Product.xlsx, Machine.xlsx",
    goal: "Xây mô hình sao với Dim_Date, Dim_Product, Dim_Machine, Fact_Production và Fact_Plan.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Bảng nào là fact trong mô hình?",
            options: ["Fact_Production", "Dim_Product", "Dim_Date", "Dim_Machine"],
            answer: 0,
            explanation: "Fact chứa số đo của sự kiện sản xuất.",
          },
          {
            question: "Cardinality giữa Dim_Product và Fact_Production là gì?",
            options: ["One to many (1-n)", "Many to many", "One to one", "Không có"],
            answer: 0,
            explanation: "Một sản phẩm có nhiều dòng sản xuất.",
          },
          {
            question: "Hướng lọc mặc định nên là?",
            options: ["Single", "Both", "None", "Random"],
            answer: 0,
            explanation: "Single là lựa chọn an toàn.",
          },
          {
            question: "Vì sao cần Date table đã đánh dấu?",
            options: ["Để các hàm thời gian hoạt động đúng", "Để file đẹp", "Không cần", "Để đổi màu"],
            answer: 0,
            explanation: "Hàm thời gian như TOTALYTD cần Date table.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Load Calendar.xlsx thành Dim_Date. Load Product.xlsx thành Dim_Product. Load Machine.xlsx thành Dim_Machine và thêm dòng UNKNOWN.",
          "Load Production_Cleaned thành Fact_Production. Load Production_Plan.xlsx thành Fact_Plan.",
          "Trong Model view, nối Dim_Date[Date] với hai fact; nối Dim_Product[Product ID] với hai fact; nối Dim_Machine[Machine ID] với Fact_Production.",
          "Chuột phải Dim_Date → Mark as date table, chọn cột Date. Lưu thành Exercise04.pbix.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Kiểm tra từng relationship: Cardinality và hướng lọc. Ghi lại relationship nào Power BI tự tạo và bạn đã sửa gì.",
          "Chọn một tháng trên slicer Date và kiểm tra Fact_Production và Fact_Plan cùng lọc theo tháng đó.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Kế toán hỏi vì sao khi chọn một máy, tổng kế hoạch không đổi? Giải thích dựa trên mô hình: Fact_Plan nối với máy hay không, và vì sao kế hoạch được lập theo dây chuyền và sản phẩm. Đề xuất cách trả lời câu hỏi này trên báo cáo.",
        ],
      },
    ],
  },
  {
    number: 5,
    module: 5,
    title: "Tính KPI bằng DAX",
    dataset: "Mô hình từ bài 4",
    goal: "Tạo 5 KPI: Total Production, Total Plan, Total NG, Achievement %, NG Rate.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Measure khác calculated column ở điểm nào?",
            options: ["Measure tính theo bộ lọc hiện tại", "Measure luôn lưu trong bảng", "Không khác", "Measure chỉ cho số âm"],
            answer: 0,
            explanation: "Measure được tính lại theo ngữ cảnh lọc.",
          },
          {
            question: "Vì sao nên dùng DIVIDE cho tỷ lệ?",
            options: ["Tránh lỗi chia cho 0", "Nhanh hơn luôn", "Chỉ cho số nguyên", "Không cần"],
            answer: 0,
            explanation: "DIVIDE xử lý mẫu số bằng 0.",
          },
          {
            question: "CALCULATE dùng để làm gì?",
            options: ["Tính với bộ lọc đã thay đổi", "Vẽ biểu đồ", "Xóa bảng", "Đổi màu"],
            answer: 0,
            explanation: "CALCULATE thay đổi bộ lọc của biểu thức.",
          },
          {
            question: "TOTALYTD tính gì?",
            options: ["Lũy kế từ đầu năm", "Số dòng", "Trung bình tuần", "Số lỗi"],
            answer: 0,
            explanation: "TOTALYTD là lũy kế từ đầu năm.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Tạo measure Total Production = SUM(Fact_Production[Actual Qty]).",
          "Tạo Total Plan = SUM(Fact_Plan[Plan Qty]) và Total NG = SUM(Fact_Production[NG Qty]).",
          "Tạo Achievement % = DIVIDE([Total Production], [Total Plan]) và NG Rate = DIVIDE([Total NG], [Total Production]). Đặt định dạng phần trăm.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Kiểm tra KPI bằng cách lọc theo từng Product, Machine và Month. Ghi lại Achievement % của một sản phẩm và một tháng.",
          "Viết một measure NG Rate Shift 1 bằng CALCULATE, so sánh với NG Rate chung.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Quản lý tiêu chuẩn đạt là 95% kế hoạch theo từng dây chuyền. Viết measure hoặc dùng bảng để xác định dây chuyền nào không đạt trong tháng 8, và nêu rõ con số Achievement % của từng dây chuyền.",
        ],
      },
    ],
  },
  {
    number: 6,
    module: 6,
    title: "Trang Production Overview",
    dataset: "Mô hình và KPI từ bài 5",
    goal: "Dựng trang Production Overview với KPI, xu hướng, so sánh và slicer.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Biểu đồ nào phù hợp để thể hiện xu hướng theo ngày?",
            options: ["Biểu đồ đường", "Biểu đồ tròn", "Card", "Table"],
            answer: 0,
            explanation: "Biểu đồ đường cho xu hướng theo thời gian.",
          },
          {
            question: "Card dùng để hiển thị gì?",
            options: ["Một con số KPI", "Cả bảng", "Bản đồ", "Ảnh"],
            answer: 0,
            explanation: "Card hiển thị một KPI.",
          },
          {
            question: "Slicer dùng để làm gì?",
            options: ["Lọc dữ liệu bằng chuột", "Vẽ biểu đồ", "Xuất PDF", "Đổi font"],
            answer: 0,
            explanation: "Slicer là bộ lọc trực quan.",
          },
          {
            question: "Drill down đi theo hướng nào?",
            options: ["Từ tổng xuống chi tiết", "Từ chi tiết lên tổng", "Không đi đâu", "Sang file khác"],
            answer: 0,
            explanation: "Drill down đi xuống theo hierarchy.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Tạo ba Card: Total Production, Achievement %, NG Rate.",
          "Tạo biểu đồ đường: Dim_Date[Date] trên trục ngang, Total Production trên trục giá trị.",
          "Tạo biểu đồ thanh: Production by Product (Dim_Product[Product Name], Total Production).",
          "Tạo bảng Machine Performance (Table): Machine ID, Total Production, NG Rate. Thêm ba slicer: Date, Product, Machine.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Sắp xếp bố cục: KPI ở trên, xu hướng ở giữa, bảng ở dưới. Căn chỉnh bằng lưới.",
          "Thêm tooltip hiển thị Achievement % khi di chuột qua biểu đồ đường.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Trưởng ca nhìn trang Production Overview mỗi sáng. Thiết kế lại trang sao cho trong 10 giây, trưởng ca biết ngay: sản lượng hôm qua, dây chuyền nào dưới 95%, và máy nào có NG cao nhất. Mô tả bố cục và lý do.",
        ],
      },
    ],
  },
  {
    number: 7,
    module: 7,
    title: "Phân tích hiệu suất nhà máy",
    dataset: "Dashboard từ bài 6",
    goal: "Trả lời bốn câu hỏi quản lý bằng dashboard và đề xuất hành động.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Phân tích tốt bắt đầu từ đâu?",
            options: ["Câu hỏi kinh doanh", "Màu sắc", "Font chữ", "Tên file"],
            answer: 0,
            explanation: "Câu hỏi quyết định measure và so sánh.",
          },
          {
            question: "Kết luận tốt gồm?",
            options: ["Con số, so sánh, nguyên nhân có thể", "Chỉ con số", "Chỉ màu", "Chỉ tên"],
            answer: 0,
            explanation: "Ba phần giúp kết luận có căn cứ.",
          },
          {
            question: "Định dạng có điều kiện dùng để làm gì?",
            options: ["Tô màu theo giá trị", "Xóa dữ liệu", "Đổi tên bảng", "Gửi báo cáo"],
            answer: 0,
            explanation: "Định dạng có điều kiện đổi màu theo quy tắc.",
          },
          {
            question: "Ngưỡng 95% cần được làm gì khi dùng trong báo cáo?",
            options: ["Ghi rõ", "Giấu đi", "Đổi mỗi ngày", "Bỏ qua"],
            answer: 0,
            explanation: "Quy tắc cần ghi rõ để giải thích được.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Thêm định dạng có điều kiện cho Achievement %: từ 95% trở lên màu xanh, dưới 95% màu đỏ.",
          "Thêm định dạng có điều kiện cho NG Rate của Matrix: từ 3% trở lên tô đỏ.",
          "Tìm Line có sản lượng thấp nhất và ghi lại con số.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Trả lời: Line nào có sản lượng thấp? Sản phẩm nào có NG Rate cao? Tháng nào không đạt kế hoạch? Máy nào cần ưu tiên?",
          "Với mỗi câu, viết một kết luận ba phần (con số, so sánh, nguyên nhân có thể).",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Giám đốc nhà máy có ngân sách cho đúng một hành động cải thiện trong quý tới. Dựa trên dashboard, chọn một hành động (một dây chuyền, một sản phẩm hoặc một máy), nêu số liệu chứng minh, và dự kiến cách đo kết quả sau một tháng.",
        ],
      },
    ],
  },
  {
    number: 8,
    module: 8,
    title: "Xuất bản dự án cuối",
    dataset: "Toàn bộ dự án",
    goal: "Hoàn thành và xuất bản Manufacturing Dashboard lên Power BI Service.",
    levels: [
      {
        kind: "Knowledge Check",
        title: "Kiểm tra kiến thức",
        body: ["Trả lời các câu hỏi dưới đây. Đạt từ 70% là hoàn thành cấp độ."],
        checks: [
          {
            question: "Publish gửi gì lên Power BI Service?",
            options: ["Báo cáo và mô hình", "Chỉ ảnh", "Chỉ email", "Chỉ ghi chú"],
            answer: 0,
            explanation: "Publish đưa báo cáo và mô hình lên Service.",
          },
          {
            question: "Vai trò nào chỉ xem báo cáo?",
            options: ["Viewer", "Admin", "Member", "Contributor"],
            answer: 0,
            explanation: "Viewer chỉ xem.",
          },
          {
            question: "Làm mới theo lịch dùng để làm gì?",
            options: ["Cập nhật dữ liệu tự động trên Service", "Đổi màu", "Xóa dữ liệu", "Tạo biểu đồ"],
            answer: 0,
            explanation: "Giữ dữ liệu mới trên Service.",
          },
          {
            question: "Dự án cuối yêu cầu bao nhiêu KPI?",
            options: ["1", "3", "5", "10"],
            answer: 2,
            explanation: "Năm KPI theo yêu cầu.",
          },
        ],
      },
      {
        kind: "Guided Practice",
        title: "Thực hành có hướng dẫn",
        body: [
          "Chạy danh sách tự kiểm tra: số dòng Production_Cleaned khớp; relationship many to one; Dim_Date là Date table; đủ 5 KPI; trang có ba slicer.",
          "Home → Publish, chọn workspace Nova Manufacturing.",
          "Mở báo cáo trên Service và chụp màn hình trang Production Overview.",
        ],
      },
      {
        kind: "Independent Exercise",
        title: "Tự làm",
        body: [
          "Thêm một đoạn kết luận ba câu vào trang cuối (text box) với con số thật từ dashboard của bạn.",
          "Ghi lại ba điều bạn đã học được từ cả khóa và một điều bạn muốn làm tiếp.",
        ],
      },
      {
        kind: "Business Challenge",
        title: "Tình huống kinh doanh",
        body: [
          "Bạn cần trình bày dashboard trước ban giám đốc trong 5 phút. Viết lời mở đầu, ba số liệu bạn sẽ nêu, một đề xuất hành động, và phần trả lời cho câu hỏi 'Số liệu này đáng tin đến mức nào?' (nêu cách bạn đã làm sạch và kiểm tra dữ liệu).",
        ],
      },
    ],
  },
];
