import Link from "next/link";
import { PageHeader, Section } from "@/components/ui";
import { POWER_BI_LESSONS, POWER_BI_MODULES, powerBiLessonNumber } from "@/lib/power-bi";

export default function PowerBiPage() {
  return (
    <>
      <PageHeader
        eyebrow="Business Intelligence"
        title="Power BI"
        description={`${POWER_BI_LESSONS.length} bài học Power BI từ cơ bản đến xây dựng báo cáo sản xuất hoàn chỉnh. Dữ liệu thực hành là dữ liệu sản lượng của dây chuyền NOVA. Miễn phí.`}
      />

      {POWER_BI_MODULES.map((m) => {
        const lessons = POWER_BI_LESSONS.filter((l) => l.module === m.number);
        return (
          <Section key={m.number} title={`Module ${m.number}: ${m.title}`}>
            <p className="mb-4 text-slate-600 dark:text-slate-400">{m.description}</p>
            <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-900">
              {lessons.map((l) => (
                <li key={l.id}>
                  <Link href={`/power-bi/${l.id}`} className="flex items-center justify-between gap-4 px-5 py-3 hover:bg-slate-50 dark:hover:bg-slate-800">
                    <span className="font-medium text-slate-900 dark:text-white">
                      <span className="mr-2 font-mono text-sm text-slate-400">{powerBiLessonNumber(l)}.</span>
                      {l.title}
                    </span>
                    <span className="shrink-0 text-sm text-slate-500">{l.minutes} phút</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Section>
        );
      })}

      <p className="mt-8 text-sm">
        <Link href="/learn/business-intelligence" className="hover:text-sky-600">
          ← Business Intelligence
        </Link>
      </p>
    </>
  );
}
