-- Migration 027: ảnh minh họa cho từng bài Power BI.
-- Chạy trong SQL Editor sau migration_014 (dùng bucket 'content-images' và hàm is_admin()).
-- Khách đọc được ảnh (để hiện trên trang bài học); chỉ admin mới thêm, sửa hoặc xóa.

create table if not exists lesson_images (
  id            uuid primary key default gen_random_uuid(),
  course_key    text not null,
  lesson_id     text not null,
  storage_path  text not null,
  image_url     text not null,
  caption       text not null default '',
  position      int not null default 0,
  created_at    timestamptz not null default now()
);

create index if not exists lesson_images_lesson_idx on lesson_images (course_key, lesson_id, position);

alter table lesson_images enable row level security;

drop policy if exists "public read lesson images" on lesson_images;
create policy "public read lesson images" on lesson_images
  for select using (true);

drop policy if exists "admin insert lesson images" on lesson_images;
create policy "admin insert lesson images" on lesson_images
  for insert to authenticated with check (is_admin());

drop policy if exists "admin update lesson images" on lesson_images;
create policy "admin update lesson images" on lesson_images
  for update to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "admin delete lesson images" on lesson_images;
create policy "admin delete lesson images" on lesson_images
  for delete to authenticated using (is_admin());
