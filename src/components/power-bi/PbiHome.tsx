"use client";

import Link from "next/link";
import { PageHeader } from "@/components/ui";
import { useT } from "@/lib/i18n";
import PowerBiHeaderArt from "./PowerBiHeaderArt";
import type { PbiExercise, PbiModule } from "@/lib/power-bi-course/types";
import PbiOutline, { type OutlineLesson } from "./PbiOutline";

const DATA_FILES = [
  { file: "Production_Jul.xlsx", note: { vi: "Sản lượng tháng 7 (sheet Production)", en: "July output (sheet Production)" } },
  { file: "Production_Aug.xlsx", note: { vi: "Sản lượng tháng 8", en: "August output" } },
  { file: "Production_Sep.xlsx", note: { vi: "Sản lượng tháng 9", en: "September output" } },
  { file: "Product.xlsx", note: { vi: "Danh mục 20 sản phẩm", en: "Catalogue of 20 products" } },
  { file: "Machine.xlsx", note: { vi: "Danh mục 30 máy (Excel)", en: "Catalogue of 30 machines (Excel)" } },
  { file: "Machine.csv", note: { vi: "Danh mục 30 máy (CSV)", en: "Catalogue of 30 machines (CSV)" } },
  { file: "Production_Plan.xlsx", note: { vi: "Kế hoạch theo ngày, dây chuyền, sản phẩm", en: "Plan by day, line and product" } },
  { file: "Defect.xlsx", note: { vi: "Lỗi sản phẩm", en: "Product defects" } },
  { file: "Calendar.xlsx", note: { vi: "Lịch năm 2026", en: "Calendar for 2026" } },
];

/* Trang chủ khóa Power BI: tiêu đề, danh mục bài học và các file dữ liệu thực hành. */
export default function PbiHome({
  modules,
  lessons,
  exercises,
}: {
  modules: PbiModule[];
  lessons: OutlineLesson[];
  exercises: PbiExercise[];
}) {
  const t = useT();
  return (
    <>
      <PageHeader
        eyebrow="Business Intelligence"
        art={<PowerBiHeaderArt />}
        title="Power BI Fundamentals"
        description={t({
          vi: "Từ dữ liệu thô đến dashboard sản xuất hoàn chỉnh. Xuyên suốt khóa học là một nhà máy giả lập NOVA MANUFACTURING: bạn làm sạch, mô hình hóa, tính KPI và xuất bản báo cáo trên cùng một bộ dữ liệu. Miễn phí.",
          en: "From raw data to a complete production dashboard. Throughout the course, you work with one simulated factory, NOVA MANUFACTURING: you clean, model, calculate KPIs and publish reports on the same dataset. Free.",
        })}
      />

      <PbiOutline modules={modules} lessons={lessons} exercises={exercises} />

      <section className="mt-10 space-y-3">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">{t({ vi: "Dữ liệu thực hành", en: "Practice data" })}</h2>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          {t({
            vi: "Tải các file dưới đây để làm bài. Dữ liệu là giả lập; Production có tên sản phẩm chưa đồng nhất và dòng trống để bạn làm sạch ở Module 3.",
            en: "Download the files below to complete the exercises. The data is simulated; Production has inconsistent product names and blank rows for you to clean in Module 3.",
          })}
        </p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {DATA_FILES.map((f) => (
            <li key={f.file}>
              <a href={`/data/powerbi/${f.file}`} className="block rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900">
                <span className="font-semibold text-slate-900 dark:text-white">{f.file}</span>
                <span className="block text-xs text-slate-500">{t(f.note)}</span>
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
