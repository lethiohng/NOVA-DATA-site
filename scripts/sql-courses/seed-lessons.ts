// Nạp bài SQL Intermediate và SQL Advanced từ code lên database (chạy sau migration_034).
// Chạy: npm run sqlcourses:seed   (cần SUPABASE_SERVICE_ROLE_KEY trong .env.local)
// Chạy lại được: upsert theo khóa chính, nên sẽ GHI ĐÈ nội dung đã sửa trong admin bằng nội dung trong code.
import { createClient } from "@supabase/supabase-js";
import WebSocket from "ws";
import { INTERMEDIATE_LESSONS } from "../../src/lib/sql-intermediate/index";
import { ADVANCED_LESSONS } from "../../src/lib/sql-advanced/index";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY");

const db = createClient(url, key, {
  auth: { persistSession: false },
  realtime: { transport: WebSocket as unknown as typeof globalThis.WebSocket },
});

type AnyLesson = {
  id: string;
  module: number;
  title: string;
  minutes: number;
  objectives: string[];
  prerequisites: string;
  explanation: string[];
  syntax: string;
  example: { sql: string; explain: string[] };
  factory: string;
  practice: { question: string; hint: string; solution: string }[];
  mistakes: string[];
  summary: string[];
  quiz?: { q: string; a: string }[];
  next?: string;
};

async function seed(courseKey: string, lessons: AnyLesson[]) {
  const now = new Date().toISOString();
  const rows = lessons.map((l, i) => ({
    course_key: courseKey,
    id: l.id,
    module: l.module,
    position: i + 1,
    title: l.title,
    minutes: l.minutes,
    objectives: l.objectives,
    prerequisites: l.prerequisites,
    explanation: l.explanation,
    syntax: l.syntax,
    example: l.example,
    factory: l.factory,
    practice: l.practice,
    mistakes: l.mistakes,
    quiz: l.quiz ?? [],
    summary: l.summary,
    next_text: l.next ?? "",
    updated_at: now,
  }));
  const { error } = await db.from("sql_course_lessons").upsert(rows, { onConflict: "course_key,id" });
  if (error) throw new Error(`${courseKey}: ${error.message}`);
  console.log(`Đã nạp ${rows.length} bài ${courseKey}.`);
}

async function main() {
  await seed("sql-intermediate", INTERMEDIATE_LESSONS as AnyLesson[]);
  await seed("sql-advanced", ADVANCED_LESSONS as AnyLesson[]);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
