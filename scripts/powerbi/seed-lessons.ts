// Nạp khóa Power BI Fundamentals từ code lên database (chạy sau migration_029).
// Chạy: npm run powerbi:seed   (cần SUPABASE_SERVICE_ROLE_KEY trong .env.local)
// Chạy lại được: upsert theo khóa chính, nên sẽ GHI ĐÈ nội dung đã sửa trong admin bằng nội dung trong code.
import { createClient } from "@supabase/supabase-js";
import WebSocket from "ws";
import { PBI_MODULES, PBI_LESSONS, PBI_EXERCISES } from "../../src/lib/power-bi-course/index";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
if (!url || !key) throw new Error("Thiếu NEXT_PUBLIC_SUPABASE_URL hoặc SUPABASE_SERVICE_ROLE_KEY");

// Node 20 chưa có WebSocket native nên truyền transport của gói ws (như src/lib/supabase.ts).
const db = createClient(url, key, {
  auth: { persistSession: false },
  realtime: { transport: WebSocket as unknown as typeof globalThis.WebSocket },
});

async function check<T extends { error: { message: string } | null }>(label: string, p: PromiseLike<T>) {
  const res = await p;
  if (res.error) throw new Error(`${label}: ${res.error.message}`);
  return res;
}

async function main() {
  const now = new Date().toISOString();

  await check(
    "modules",
    db.from("pbi_modules").upsert(
      PBI_MODULES.map((m) => ({ number: m.number, title: m.title, description: m.description, output: m.output, updated_at: now })),
      { onConflict: "number" },
    ),
  );

  await check(
    "lessons",
    db.from("pbi_lessons").upsert(
      PBI_LESSONS.map((l, i) => ({
        id: l.id,
        module: l.module,
        position: i + 1,
        title: l.title,
        minutes: l.minutes,
        objectives: l.objectives,
        concept: l.concept,
        example: l.example,
        steps: l.steps,
        practice: l.practice,
        quiz: l.quiz,
        summary: l.summary,
        updated_at: now,
      })),
      { onConflict: "id" },
    ),
  );

  await check(
    "exercises",
    db.from("pbi_exercises").upsert(
      PBI_EXERCISES.map((e) => ({
        number: e.number,
        module: e.module,
        title: e.title,
        dataset: e.dataset,
        goal: e.goal,
        levels: e.levels,
        updated_at: now,
      })),
      { onConflict: "number" },
    ),
  );

  const counts = await Promise.all(
    ["pbi_modules", "pbi_lessons", "pbi_exercises"].map(async (t) => {
      const { count, error } = await db.from(t).select("*", { count: "exact", head: true });
      if (error) throw new Error(`Không đếm được ${t}: ${error.message}`);
      return `${t}: ${count}`;
    }),
  );
  console.log(`Đã nạp. ${counts.join(" · ")}`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
