-- Migration 028: nội dung 84 bài Power BI nằm trong database để admin sửa từng bài.
-- Chạy trong SQL Editor. Khách đọc được (trang bài học); chỉ admin mới thêm, sửa, xóa.
-- Cấu trúc module vẫn nằm trong code (src/lib/power-bi/index.ts). Dữ liệu bài được nạp bằng script seed sau migration này.

create table if not exists powerbi_lessons (
  id             text primary key,
  module         int not null,
  position       int not null,
  title          text not null,
  minutes        int not null default 30,
  objectives     jsonb not null default '[]'::jsonb,   -- mảng chuỗi
  prerequisites  text not null default '',
  explanation    jsonb not null default '[]'::jsonb,   -- mảng chuỗi (mỗi đoạn một phần tử)
  factory        text not null default '',
  practice       jsonb not null default '[]'::jsonb,   -- mảng {question, hint, solution}
  mistakes       jsonb not null default '[]'::jsonb,   -- mảng chuỗi
  summary        jsonb not null default '[]'::jsonb,   -- mảng chuỗi
  updated_at     timestamptz not null default now()
);

create index if not exists powerbi_lessons_position_idx on powerbi_lessons (position);

alter table powerbi_lessons enable row level security;

drop policy if exists "public read powerbi lessons" on powerbi_lessons;
create policy "public read powerbi lessons" on powerbi_lessons
  for select using (true);

drop policy if exists "admin insert powerbi lessons" on powerbi_lessons;
create policy "admin insert powerbi lessons" on powerbi_lessons
  for insert to authenticated with check (is_admin());

drop policy if exists "admin update powerbi lessons" on powerbi_lessons;
create policy "admin update powerbi lessons" on powerbi_lessons
  for update to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "admin delete powerbi lessons" on powerbi_lessons;
create policy "admin delete powerbi lessons" on powerbi_lessons
  for delete to authenticated using (is_admin());
