"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { POWER_BI_MODULES } from "@/lib/power-bi";

/* Danh sách 84 bài Power BI, nhóm theo module, hiện ngay dưới mục Power BI trong cột trái. Tiêu đề lấy từ database. */

type TreeLesson = { id: string; module: number; position: number; title: string };

export default function PowerBiLessonTree({ selectedId, onPick }: { selectedId: string | null; onPick: (id: string) => void }) {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [lessons, setLessons] = useState<TreeLesson[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    supabase
      .from("powerbi_lessons")
      .select("id, module, position, title")
      .order("position", { ascending: true })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) setError(error.message);
        else setLessons((data ?? []) as TreeLesson[]);
      });
    return () => {
      alive = false;
    };
  }, [supabase]);

  if (error) return <p className="px-2 text-xs text-rose-600">Không tải được danh sách bài: {error}</p>;

  return (
    <div className="space-y-1 pt-1">
      {POWER_BI_MODULES.map((m) => {
        const items = lessons.filter((l) => l.module === m.number);
        if (items.length === 0) return null;
        return (
          <details key={m.number} className="rounded-lg bg-slate-50 dark:bg-slate-950">
            <summary className="cursor-pointer select-none px-2 py-1.5 text-xs font-semibold text-slate-600 dark:text-slate-400">
              Module {m.number}: {m.title} <span className="font-normal">({items.length})</span>
            </summary>
            <ul className="space-y-1 p-1.5">
              {items.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => onPick(l.id)}
                    className={`block w-full rounded-md border px-2 py-1.5 text-left text-xs transition ${selectedId === l.id ? "border-sky-500 bg-sky-50 font-semibold dark:bg-slate-800" : "border-slate-200 bg-white hover:border-sky-300 dark:border-slate-800 dark:bg-slate-900"}`}
                  >
                    <span className="mr-1.5 font-mono text-slate-400">{l.position}.</span>
                    <span className="text-slate-900 dark:text-white">{l.title}</span>
                  </button>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
