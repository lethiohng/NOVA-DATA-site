"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { POWER_BI_LESSONS, POWER_BI_MODULES, powerBiLessonNumber } from "@/lib/power-bi";

/* Quản lý ảnh minh họa cho bài Power BI. Ảnh lưu ở bucket content-images (Supabase Storage), thông tin ở bảng lesson_images. */

const IMAGE_BUCKET = "content-images";
const MAX_IMAGE_MB = 5;
const COURSE_KEY = "power-bi";

type LessonImage = { id: string; storage_path: string; image_url: string; caption: string; position: number };

export default function PowerBiImages() {
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [lessonId, setLessonId] = useState(POWER_BI_LESSONS[0]?.id ?? "");
  const [images, setImages] = useState<LessonImage[]>([]);
  const [caption, setCaption] = useState("");
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let alive = true;
    supabase
      .from("lesson_images")
      .select("id, storage_path, image_url, caption, position")
      .eq("course_key", COURSE_KEY)
      .eq("lesson_id", lessonId)
      .order("position", { ascending: true })
      .order("created_at", { ascending: true })
      .then(({ data, error }) => {
        if (!alive) return;
        if (error) {
          setMessage({ ok: false, text: `Không tải được ảnh: ${error.message}` });
          return;
        }
        setImages((data ?? []) as LessonImage[]);
      });
    return () => {
      alive = false;
    };
  }, [supabase, lessonId, reloadKey]);

  async function upload(file: File) {
    if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
      setMessage({ ok: false, text: `Ảnh quá lớn. Giới hạn ${MAX_IMAGE_MB} MB.` });
      return;
    }
    if (!file.type.startsWith("image/")) {
      setMessage({ ok: false, text: "Chỉ nhận file ảnh (PNG, JPG, WEBP, GIF)." });
      return;
    }
    setBusy(true);
    setMessage(null);
    const safeName = file.name.toLowerCase().replace(/[^a-z0-9.-]+/g, "-");
    const path = `power-bi/${lessonId}/${Date.now()}-${safeName}`;
    const { error: upErr } = await supabase.storage.from(IMAGE_BUCKET).upload(path, file, { contentType: file.type, upsert: false });
    if (upErr) {
      setBusy(false);
      setMessage({ ok: false, text: `Tải ảnh lên thất bại: ${upErr.message}` });
      return;
    }
    const publicUrl = supabase.storage.from(IMAGE_BUCKET).getPublicUrl(path).data.publicUrl;
    const nextPosition = images.reduce((m, i) => Math.max(m, i.position), -1) + 1;
    const { data, error } = await supabase
      .from("lesson_images")
      .insert({ course_key: COURSE_KEY, lesson_id: lessonId, storage_path: path, image_url: publicUrl, caption: caption.trim(), position: nextPosition })
      .select("id");
    if (error || !data?.length) {
      // Ghi bản ghi thất bại thì xóa file vừa tải để không để lại ảnh mồ côi.
      await supabase.storage.from(IMAGE_BUCKET).remove([path]);
      setBusy(false);
      setMessage({ ok: false, text: error ? error.message : "Không lưu được ảnh: không có quyền sửa." });
      return;
    }
    setBusy(false);
    setCaption("");
    setMessage({ ok: true, text: "Đã thêm ảnh." });
    setReloadKey((k) => k + 1);
  }

  async function remove(img: LessonImage) {
    if (!window.confirm("Xóa ảnh này khỏi bài học?")) return;
    setBusy(true);
    setMessage(null);
    const { data, error } = await supabase.from("lesson_images").delete().eq("id", img.id).select("id");
    if (error || !data?.length) {
      setBusy(false);
      setMessage({ ok: false, text: error ? error.message : "Không xóa được: không có quyền sửa." });
      return;
    }
    await supabase.storage.from(IMAGE_BUCKET).remove([img.storage_path]);
    setBusy(false);
    setMessage({ ok: true, text: "Đã xóa ảnh." });
    setReloadKey((k) => k + 1);
  }

  const inputCls = "w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-sky-500 focus:outline-none dark:border-slate-700 dark:bg-slate-950";
  const lesson = POWER_BI_LESSONS.find((l) => l.id === lessonId);

  return (
    <section className="space-y-5">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white">Hình minh họa Power BI</h3>

      {message && <p className={`text-sm ${message.ok ? "text-emerald-600" : "text-rose-600"}`}>{message.text}</p>}

      <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
        <label className="mb-1 block text-sm font-semibold text-slate-900 dark:text-white">Chọn bài</label>
        <select value={lessonId} onChange={(e) => setLessonId(e.target.value)} className={inputCls}>
          {POWER_BI_MODULES.map((m) => (
            <optgroup key={m.number} label={`Module ${m.number}: ${m.title}`}>
              {POWER_BI_LESSONS.filter((l) => l.module === m.number).map((l) => (
                <option key={l.id} value={l.id}>
                  {powerBiLessonNumber(l)}. {l.title}
                </option>
              ))}
            </optgroup>
          ))}
        </select>

        <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
          <input value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="Chú thích (không bắt buộc)" className={inputCls} />
          <label className={`cursor-pointer rounded-lg px-4 py-2 text-center text-sm font-semibold text-white ${busy ? "bg-slate-400" : "bg-sky-600 hover:bg-sky-700"}`}>
            {busy ? "Đang xử lý…" : "Chọn ảnh để tải lên"}
            <input
              type="file"
              accept="image/png,image/jpeg,image/webp,image/gif"
              disabled={busy}
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                e.target.value = "";
                if (f) upload(f);
              }}
            />
          </label>
        </div>
        <p className="mt-2 text-xs text-slate-500">PNG, JPG, WEBP hoặc GIF, tối đa {MAX_IMAGE_MB} MB. Ảnh hiện ngay trên trang bài học.</p>
      </div>

      <div className="space-y-3">
        <p className="text-sm font-semibold text-slate-900 dark:text-white">
          {lesson ? `Bài ${powerBiLessonNumber(lesson)}: ${lesson.title}` : ""} — {images.length} ảnh
        </p>
        {images.length === 0 && <p className="text-sm text-slate-500">Bài này chưa có ảnh.</p>}
        <ul className="grid gap-4 sm:grid-cols-2">
          {images.map((img) => (
            <li key={img.id} className="space-y-2 rounded-xl border border-slate-200 bg-white p-3 dark:border-slate-800 dark:bg-slate-900">
              <img src={img.image_url} alt={img.caption || "Ảnh minh họa"} className="w-full rounded-lg object-contain" />
              <p className="text-xs text-slate-600 dark:text-slate-400">{img.caption || <span className="italic">Không có chú thích</span>}</p>
              <button
                type="button"
                disabled={busy}
                onClick={() => remove(img)}
                className="rounded-lg bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
              >
                Xóa ảnh
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
