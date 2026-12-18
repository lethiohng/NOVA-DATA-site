import type { PowerBiLesson } from "./types";

/* Module 1: Bắt đầu với Power BI. Dữ liệu mẫu: nova_manufacturing_daily.csv (dây chuyền, ngày, ca). */

export const module01: PowerBiLesson[] = [
  {
    id: "1",
    module: 1,
    title: "Power BI là gì?",
    minutes: 30,
    objectives: [
      "Nêu được Power BI là công cụ phân tích và trực quan hóa dữ liệu của Microsoft.",
      "Phân biệt Power BI Desktop, Power BI Service và ứng dụng di động.",
    ],
    prerequisites: "Không cần kiến thức lập trình. Nên biết Excel ở mức cơ bản.",
    explanation: [
      "Power BI giúp biến dữ liệu thô thành báo cáo và dashboard. Dữ liệu được lấy từ nhiều nguồn, làm sạch, tính toán, rồi hiển thị bằng biểu đồ và bảng.",
      "Power BI Desktop là ứng dụng Windows dùng để kết nối dữ liệu, xây mô hình và thiết kế báo cáo. Đây là nơi bạn làm việc hằng ngày.",
      "Power BI Service là nền tảng trên đám mây. Báo cáo được đưa lên đây để chia sẻ, đặt lịch làm mới dữ liệu và xem trên trình duyệt.",
      "Ứng dụng di động cho phép xem báo cáo trên điện thoại và máy tính bảng, phù hợp khi quản lý cần xem nhanh ngoài xưởng.",
    ],
    factory: "Quản lý xưởng cần biết sản lượng tốt và tỷ lệ NG của từng dây chuyền mỗi ngày. Thay vì chờ file Excel gửi qua email, họ mở báo cáo Power BI trên điện thoại và thấy số liệu đã cập nhật.",
    practice: [
      {
        question: "Power BI Desktop và Power BI Service khác nhau ở điểm nào? Trả lời trong một câu.",
        hint: "Nghĩ về nơi bạn xây báo cáo và nơi người khác xem báo cáo.",
        solution: "Power BI Desktop là ứng dụng Windows để xây mô hình và báo cáo; Power BI Service là nền tảng đám mây để chia sẻ, làm mới dữ liệu và xem báo cáo.",
      },
      {
        question: "Mở file nova_manufacturing_daily.csv và liệt kê các cột có trong file.",
        hint: "Dòng đầu tiên của file là tên cột.",
        solution: "line_code, work_date, shift_name, machine_hours, good_qty, ng_qty, total_qty, downtime_min.",
      },
    ],
    mistakes: [
      "Nghĩ Power BI chỉ là một cách khác để vẽ biểu đồ. Phần quan trọng là kết nối, làm sạch và mô hình hóa dữ liệu.",
      "Xây báo cáo trực tiếp trên Power BI Service. Phần lớn việc xây dựng làm trên Power BI Desktop.",
    ],
    summary: [
      "Power BI biến dữ liệu thô thành báo cáo có thể chia sẻ.",
      "Desktop để xây dựng, Service để chia sẻ, ứng dụng di động để xem nhanh.",
    ],
  },
  {
    id: "2",
    module: 1,
    title: "Vì sao dùng Power BI thay cho Excel?",
    minutes: 35,
    objectives: [
      "So sánh được quy trình làm báo cáo trong Excel và trong Power BI.",
      "Nêu ba lợi ích chính khi dữ liệu có khối lượng lớn và cập nhật thường xuyên.",
    ],
    prerequisites: "Bài 1 của module này.",
    explanation: [
      "Excel làm tốt với bảng nhỏ và phân tích nhanh. Khi dữ liệu có hàng trăm nghìn dòng, hoặc được cập nhật mỗi ngày, Excel chậm và dễ sai.",
      "Power BI có thể làm mới dữ liệu tự động từ nguồn. Khi có dữ liệu mới, mọi biểu đồ được tính lại mà không cần copy, dán và kéo pivot lại.",
      "Mô hình dữ liệu trong Power BI lưu quan hệ giữa các bảng. Một công thức đặt đúng chỗ dùng được cho mọi biểu đồ, thay vì mỗi sheet một cách tính riêng.",
    ],
    factory: "File sản lượng Excel của xưởng có nhiều sheet, mỗi sheet một ca. Mỗi ngày trưởng ca copy số liệu thủ công, và thường xuyên lệch số giữa các sheet. Power BI đọc thẳng file CSV, làm sạch một lần và cập nhật tự động.",
    practice: [
      {
        question: "Nêu hai thao tác trong Excel mà Power BI giúp bỏ được khi làm báo cáo sản lượng hằng ngày.",
        hint: "Nghĩ về việc copy số liệu và làm lại pivot mỗi ngày.",
        solution: "Copy, dán số liệu từ file mới vào file cũ; làm lại PivotTable hoặc công thức sau mỗi lần cập nhật.",
      },
      {
        question: "Với file nova_manufacturing_daily.csv (720 dòng), tại sao Excel vẫn đọc được nhưng báo cáo lặp lại mỗi ngày vẫn tốn công?",
        hint: "Nghĩ xem file mới có số dòng khác, cần làm lại những gì.",
        solution: "Excel không tự kết nối với nguồn; mỗi lần có dữ liệu mới phải mở file, copy và làm lại bảng tổng hợp.",
      },
    ],
    mistakes: [
      "Cho rằng Power BI luôn thay thế Excel hoàn toàn. Với bảng nhỏ và phân tích nhanh, Excel vẫn phù hợp.",
      "Giữ logic tính toán trong nhiều sheet Excel rồi chuyển sang Power BI theo kiểu copy, không xây mô hình.",
    ],
    summary: [
      "Excel phù hợp với phân tích nhanh trên bảng nhỏ.",
      "Power BI phù hợp với dữ liệu lớn, cập nhật thường xuyên và nhiều người cùng xem.",
    ],
  },
  {
    id: "3",
    module: 1,
    title: "Power BI thay thế cách làm báo cáo Excel truyền thống như thế nào?",
    minutes: 35,
    objectives: [
      "Mô tả được chuỗi công việc thủ công trong báo cáo Excel.",
      "Chỉ ra bước nào trong Power BI thay thế từng bước đó.",
    ],
    prerequisites: "Bài 2 của module này.",
    explanation: [
      "Báo cáo Excel truyền thống thường gồm: nhận file, copy vào một sheet tổng hợp, làm pivot, vẽ biểu đồ, rồi gửi file qua email.",
      "Trong Power BI, nguồn dữ liệu được kết nối một lần. Làm sạch và tính toán nằm trong quy trình đã ghi lại. Báo cáo được đưa lên Service để người khác tự xem.",
      "Điểm khác quan trọng là một nguồn dữ liệu duy nhất. Mọi báo cáo dùng cùng một mô hình nên không còn chuyện hai phiên bản số liệu.",
    ],
    factory: "Báo cáo sản lượng tuần trước đây cần khoảng hai giờ mỗi sáng để tổng hợp. Sau khi chuyển sang Power BI, số liệu tự làm mới và trưởng ca chỉ cần mở đường link.",
    practice: [
      {
        question: "Liệt kê ba bước thủ công trong báo cáo Excel và bước Power BI thay thế cho mỗi bước.",
        hint: "Ví dụ: copy dữ liệu, làm pivot, gửi email.",
        solution: "Copy dữ liệu → kết nối nguồn một lần và làm mới; làm pivot → mô hình dữ liệu và measure; gửi email → chia sẻ link trên Power BI Service.",
      },
    ],
    mistakes: [
      "Chuyển từng sheet Excel sang Power BI mà không thiết kế lại mô hình, nên vẫn giữ cách làm cũ.",
      "Quên làm mới dữ liệu định kỳ, khiến báo cáo trên Service hiển thị số liệu cũ.",
    ],
    summary: [
      "Power BI thay các bước copy, pivot và gửi file bằng kết nối nguồn, mô hình và chia sẻ trực tuyến.",
      "Một nguồn dữ liệu duy nhất giúp tránh hai phiên bản số liệu.",
    ],
  },
  {
    id: "4",
    module: 1,
    title: "Hiểu quy trình Power BI từ đầu đến cuối",
    minutes: 40,
    objectives: [
      "Nêu đúng sáu bước của một dự án Power BI.",
      "Biết bước nào làm trong Power BI Desktop và bước nào làm trên Service.",
    ],
    prerequisites: "Bài 1 đến bài 3 của module này.",
    explanation: [
      "Bước 1, lấy dữ liệu (Get data): kết nối tệp CSV, Excel hoặc cơ sở dữ liệu.",
      "Bước 2, biến đổi (Transform data): làm sạch và chuẩn hóa trong Power Query. Đây là phần học ở module 2.",
      "Bước 3, mô hình hóa (Model): tạo quan hệ giữa các bảng, tạo measure bằng DAX.",
      "Bước 4, trực quan hóa (Visualize): chọn biểu đồ, bố trí trang báo cáo.",
      "Bước 5, xuất bản (Publish): đưa báo cáo từ Desktop lên Service.",
      "Bước 6, chia sẻ và làm mới (Share and refresh): gửi cho người xem và đặt lịch làm mới dữ liệu.",
    ],
    factory: "Mỗi sáng lúc 6 giờ, dữ liệu ca đêm được đưa vào thư mục chung. Power BI Service làm mới báo cáo lúc 6 giờ 15, và quản lý xem số liệu ngay khi vào làm.",
    practice: [
      {
        question: "Bước nào trong sáu bước được làm trên Power BI Service thay vì trên Desktop?",
        hint: "Xem bước đưa báo cáo lên đám mây và bước đặt lịch.",
        solution: "Bước 5 (xuất bản) đưa báo cáo lên Service; bước 6 (chia sẻ và làm mới) đặt lịch làm mới và chia sẻ trên Service.",
      },
    ],
    mistakes: [
      "Vẽ biểu đồ trước khi làm sạch và mô hình dữ liệu, dẫn đến số liệu sai.",
      "Bỏ qua bước làm mới định kỳ sau khi xuất bản.",
    ],
    summary: [
      "Quy trình: lấy dữ liệu, biến đổi, mô hình, trực quan hóa, xuất bản, chia sẻ và làm mới.",
      "Ba bước đầu làm trên Desktop, hai bước cuối liên quan đến Service.",
    ],
  },
  {
    id: "5",
    module: 1,
    title: "Xây dựng báo cáo kinh doanh đầu tiên",
    minutes: 45,
    objectives: [
      "Nhập file nova_manufacturing_daily.csv vào Power BI Desktop.",
      "Tạo thẻ KPI và biểu đồ cột so sánh sản lượng theo dây chuyền.",
    ],
    prerequisites: "Bài 1 đến bài 4 của module này. Đã cài Power BI Desktop.",
    explanation: [
      "Chọn Get data, rồi Text/CSV, và chọn file nova_manufacturing_daily.csv. Trong cửa sổ xem trước, bấm Load để đưa dữ liệu vào mô hình.",
      "Kéo cột good_qty vào thẻ (Card) để xem tổng sản lượng tốt. Kéo line_code vào trục và good_qty vào giá trị để có biểu đồ cột theo dây chuyền.",
      "Tỷ lệ NG cần tính bằng tổng NG chia tổng số lượng, không lấy trung bình các tỷ lệ theo dòng. Phần này học ở module DAX.",
    ],
    factory: "Trang đầu của báo cáo cho quản lý sản xuất gồm tổng sản lượng tốt và biểu đồ so sánh các dây chuyền. Đây là hai số đầu tiên mà quản lý muốn thấy mỗi sáng.",
    practice: [
      {
        question: "Tạo một thẻ hiển thị tổng good_qty của toàn bộ dữ liệu.",
        hint: "Chọn biểu đồ Card, kéo good_qty vào trường Fields.",
        solution: "Visualizations → Card → kéo good_qty vào Fields. Power BI tự tính tổng; kết quả là tổng good_qty của 720 dòng.",
      },
      {
        question: "Tạo biểu đồ cột tổng good_qty theo line_code.",
        hint: "Chọn Clustered column chart; line_code vào Axis, good_qty vào Values.",
        solution: "Visualizations → Clustered column chart → line_code vào Axis, good_qty vào Values.",
      },
    ],
    mistakes: [
      "Kéo số đếm dòng thay vì tổng khi cần sản lượng. Kiểm tra trường có biểu tượng tổng Σ hay không.",
      "Quên bấm Load sau khi xem trước dữ liệu, khiến bảng không xuất hiện trong mô hình.",
    ],
    summary: [
      "Nhập CSV qua Get data, rồi Load.",
      "Card cho một con số tổng; biểu đồ cột cho so sánh theo nhóm.",
    ],
  },
];
