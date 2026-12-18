"use client";

import { useEffect, useState } from "react";
import { createSupabaseBrowserClient } from "@/lib/supabase-browser";
import { Section } from "@/components/ui";
import { useLang } from "@/lib/i18n";

type LessonImage = { id: string; image_url: string; caption: string };

/* Ảnh minh họa của bài Power BI, lấy từ bảng lesson_images. Không có ảnh thì không hiện mục này. */
export default function PowerBiLessonImages({ lessonId }: { lessonId: string }) {
  const { lang } = useLang();
  const en = lang === "en";
  const [supabase] = useState(() => createSupabaseBrowserClient());
  const [images, setImages] = useState<LessonImage[]>([]);

  useEffect(() => {
    let alive = true;
    supabase
      .from("lesson_images")
      .select("id, image_url, caption")
      .eq("course_key", "power-bi")
      .eq("lesson_id", lessonId)
      .order("position", { ascending: true })
      .order("created_at", { ascending: true })
      .then(({ data }) => {
        if (alive) setImages((data ?? []) as LessonImage[]);
      });
    return () => {
      alive = false;
    };
  }, [supabase, lessonId]);

  if (images.length === 0) return null;

  return (
    <Section title={en ? "Illustrations" : "Hình minh họa"}>
      <div className="space-y-6">
        {images.map((img) => (
          <figure key={img.id} className="space-y-2">
            <img
              src={img.image_url}
              alt={img.caption || (en ? "Lesson illustration" : "Hình minh họa bài học")}
              loading="lazy"
              className="w-full rounded-2xl border border-slate-200 bg-white object-contain shadow-sm dark:border-slate-800"
            />
            {img.caption && <figcaption className="text-center text-sm text-slate-500">{img.caption}</figcaption>}
          </figure>
        ))}
      </div>
    </Section>
  );
}
