import Link from "next/link";
import { PageHeader } from "@/components/ui";
import PbiOutline from "@/components/power-bi/PbiOutline";
import { getPbiCourse } from "@/lib/power-bi-course/db";

// Danh mục lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;

const DATA_FILES = [
  { file: "Production_Jul.xlsx", note: "Sản lượng tháng 7 (sheet Production)" },
  { file: "Production_Aug.xlsx", note: "Sản lượng tháng 8" },
  { file: "Production_Sep.xlsx", note: "Sản lượng tháng 9" },
  { file: "Product.xlsx", note: "Danh mục 20 sản phẩm" },
  { file: "Machine.xlsx", note: "Danh mục 30 máy (Excel)" },
  { file: "Machine.csv", note: "Danh mục 30 máy (CSV)" },
  { file: "Production_Plan.xlsx", note: "Kế hoạch theo ngày, dây chuyền, sản phẩm" },
  { file: "Defect.xlsx", note: "Lỗi sản phẩm" },
  { file: "Calendar.xlsx", note: "Lịch năm 2026" },
];

export default async function PowerBiPage() {
  const course = await getPbiCourse();
  const lessons = course.lessons.map((l) => ({ id: l.id, module: l.module, title: l.title, minutes: l.minutes }));

  return (
    <>
      <PageHeader
        eyebrow="Business Intelligence"
        title="Power BI Fundamentals"
        description="Từ dữ liệu thô đến dashboard sản xuất hoàn chỉnh. Xuyên suốt khóa học là một nhà máy giả lập NOVA MANUFACTURING: bạn làm sạch, mô hình hóa, tính KPI và xuất bản báo cáo trên cùng một bộ dữ liệu. Miễn phí."
      />

      <PbiOutline modules={course.modules} lessons={lessons} exercises={course.exercises} />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">Dữ liệu thực hành</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          Tải các file dưới đây để làm bài. Dữ liệu là giả lập; Production có tên sản phẩm chưa đồng nhất và dòng trống để bạn làm sạch ở Module 3.
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {DATA_FILES.map((f) => (
            <li key={f.file}>
              <a href={`/data/powerbi/${f.file}`} className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-white">{f.file}</span>
                <span className="block text-xs text-slate-500">{f.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-8 text-sm">
        <Link href="/learn/business-intelligence" className="hover:text-sky-600">
          ← Business Intelligence
        </Link>
      </p>
    </>
  );
}
