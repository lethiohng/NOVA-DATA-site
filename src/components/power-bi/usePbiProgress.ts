"use client";

import { useCallback, useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";

/* Tiến độ khóa Power BI của người đang đăng nhập. Khách chưa đăng nhập: không có bài nào đã đạt. */

export type PbiProgressState = {
  loading: boolean;
  signedIn: boolean;
  userId: string | null;
  passed: Set<string>; // id các bài đã đạt
  levels: Map<number, Set<number>>; // số bài tập → các cấp độ đã hoàn thành
};

const EMPTY: PbiProgressState = { loading: true, signedIn: false, userId: null, passed: new Set(), levels: new Map() };

export function usePbiProgress() {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [state, setState] = useState<PbiProgressState>(EMPTY);

  const load = useCallback(async () => {
    const { data: auth } = await supabase.auth.getUser();
    const uid = auth.user?.id ?? null;
    if (!uid) {
      setState({ loading: false, signedIn: false, userId: null, passed: new Set(), levels: new Map() });
      return;
    }
    const [lessons, exercises] = await Promise.all([
      supabase.from("pbi_lesson_progress").select("lesson_id").eq("user_id", uid).eq("passed", true),
      supabase.from("pbi_exercise_progress").select("exercise_number, level").eq("user_id", uid).eq("done", true),
    ]);
    const passed = new Set<string>((lessons.data ?? []).map((r: { lesson_id: string }) => r.lesson_id));
    const levels = new Map<number, Set<number>>();
    for (const r of (exercises.data ?? []) as { exercise_number: number; level: number }[]) {
      const set = levels.get(r.exercise_number) ?? new Set<number>();
      set.add(r.level);
      levels.set(r.exercise_number, set);
    }
    setState({ loading: false, signedIn: true, userId: uid, passed, levels });
  }, [supabase]);

  useEffect(() => {
    void load();
  }, [load]);

  return { ...state, supabase, reload: load };
}
