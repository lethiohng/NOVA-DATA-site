// Nạp 27 bài SQL Basic từ code lên database (chạy sau migration_033).
// Chạy: npm run sqlbasic:seed   (cần SUPABASE_SERVICE_ROLE_KEY trong .env.local)
// Chạy lại được: upsert theo khóa chính, nên sẽ GHI ĐÈ nội dung đã sửa trong admin bằng nội dung trong code.
import { createClient } from "@supabase/supabase-js";
import WebSocket from "ws";
import { BASIC_LESSONS } from "../../src/lib/sql-basic/index";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY");

const db = createClient(url, key, {
  auth: { persistSession: false },
  realtime: { transport: WebSocket as unknown as typeof globalThis.WebSocket },
});

async function main() {
  const now = new Date().toISOString();
  const rows = BASIC_LESSONS.map((l, i) => ({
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
    quiz: l.quiz,
    summary: l.summary,
    next_text: l.next,
    updated_at: now,
  }));
  const { error } = await db.from("sql_basic_lessons").upsert(rows, { onConflict: "id" });
  if (error) throw new Error(`sql_basic_lessons: ${error.message}`);
  console.log(`Đã nạp ${rows.length} bài SQL Basic.`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
