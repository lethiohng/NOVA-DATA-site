import { BASIC_MODULES } from "@/lib/sql-basic";
import { INTERMEDIATE_MODULES } from "@/lib/sql-intermediate";
import { ADVANCED_MODULES } from "@/lib/sql-advanced";
import type { TreeModule } from "./SqlLessonTree";

/* Ba khóa SQL trong cột trái của trang admin. SQL Basic có bảng riêng; Intermediate và Advanced dùng chung bảng sql_course_lessons. */
export type SqlTree = { key: string; title: string; table: string; courseKey?: string; modules: TreeModule[] };

export const SQL_TREES: SqlTree[] = [
  {
    key: "basic",
    title: "SQL Basic",
    table: "sql_basic_lessons",
    modules: BASIC_MODULES.map((m) => ({ number: m.number, label: `Module ${m.number - 3}`, title: m.title })),
  },
  {
    key: "intermediate",
    title: "SQL Intermediate",
    table: "sql_course_lessons",
    courseKey: "sql-intermediate",
    modules: INTERMEDIATE_MODULES.map((m) => ({ number: m.number, label: `Module ${m.number - 6}`, title: m.title })),
  },
  {
    key: "advanced",
    title: "SQL Advanced",
    table: "sql_course_lessons",
    courseKey: "sql-advanced",
    modules: ADVANCED_MODULES.map((m) => ({ number: m.number, label: `Module ${m.number}`, title: m.title })),
  },
];
