import Link from "next/link";
import { INTERMEDIATE_MODULES, intermediateModuleNumber } from "@/lib/sql-intermediate";
import { PageHeader, Section } from "@/components/ui";
import { DatasetNote } from "@/components/DatasetNote";
import LessonList from "@/components/LessonList";
import { getCourseLessons } from "@/lib/sql-courses/db";

// Danh sách bài lấy từ database; tối đa 60 giây sau khi admin lưu thì trang cập nhật.
export const revalidate = 60;

export default async function SqlIntermediatePage() {
  const lessons = await getCourseLessons("sql-intermediate");
  return (
    <>
      <PageHeader
        eyebrow="SQL · Intermediate"
        title="SQL Intermediate"
        description={`${lessons.length} bài học SQL trung cấp trên bộ dữ liệu NOVA MANUFACTURING: JOIN, subquery, CTE, hàm và window function.`}
      />

      <DatasetNote />

      {INTERMEDIATE_MODULES.map((m) => (
        <Section key={m.number} title={`Module ${intermediateModuleNumber(m.number)}: ${m.title}`}>
          <p className="mb-4 text-slate-600 dark:text-slate-400">{m.description}</p>
          <LessonList
            courseKey="sql-intermediate"
            items={lessons
              .filter((l) => l.module === m.number)
              .map((l) => ({
                id: l.id,
                href: `/sql-intermediate/${l.id}`,
                number: lessons.indexOf(l) + 1,
                title: l.title,
                minutes: l.minutes,
              }))}
          />
        </Section>
      ))}

      <p className="mt-8 text-sm">
        <Link href="/learn/sql-database" className="hover:text-sky-600">
          ← Khóa SQL
        </Link>
      </p>
    </>
  );
}
