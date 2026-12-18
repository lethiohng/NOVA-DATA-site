// Nạp 84 bài Power BI từ code lên bảng powerbi_lessons (chạy sau migration_028).
// Chạy: npm run powerbi:seed   (cần SUPABASE_SERVICE_ROLE_KEY trong .env.local)
// Chạy lại được: upsert theo id, nên sẽ GHI ĐÈ nội dung đã sửa trong admin bằng nội dung trong code.
import { createClient } from "@supabase/supabase-js";
import WebSocket from "ws";
import { POWER_BI_LESSONS } from "../../src/lib/power-bi/index";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY");

// Node 20 chưa có WebSocket native nên truyền transport của gói ws (như src/lib/supabase.ts).
const db = createClient(url, key, {
  auth: { persistSession: false },
  realtime: { transport: WebSocket as unknown as typeof globalThis.WebSocket },
});

async function main() {
  const rows = POWER_BI_LESSONS.map((l, i) => ({
    id: l.id,
    module: l.module,
    position: i + 1,
    title: l.title,
    minutes: l.minutes,
    objectives: l.objectives,
    prerequisites: l.prerequisites,
    explanation: l.explanation,
    factory: l.factory,
    practice: l.practice,
    mistakes: l.mistakes,
    summary: l.summary,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await db.from("powerbi_lessons").upsert(rows, { onConflict: "id" });
  if (error) throw new Error(`Nạp bài thất bại: ${error.message}`);

  const { count, error: cErr } = await db.from("powerbi_lessons").select("id", { count: "exact", head: true });
  if (cErr) throw new Error(`Không đếm được: ${cErr.message}`);
  console.log(`Đã nạp ${rows.length} bài. Số dòng trong powerbi_lessons: ${count}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
