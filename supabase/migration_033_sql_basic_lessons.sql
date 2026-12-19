-- Migration 033: bài học SQL Basic (27 bài) lưu trong database để admin sửa được, giống Power BI.
-- Chạy trong SQL Editor sau migration_029 (cần hàm is_admin() từ migration_013).
-- Sau đó nạp nội dung bằng: npm run sqlbasic:seed

create table if not exists sql_basic_lessons (
  id           text primary key,                          -- ví dụ "04-01"
  module       int not null check (module in (4, 5, 6, 7)),
  position     int not null,
  title        text not null,
  minutes      int not null default 30,
  objectives   jsonb not null default '[]'::jsonb,        -- mảng chuỗi
  prerequisites text not null default '',
  explanation  jsonb not null default '[]'::jsonb,        -- mảng chuỗi (mỗi đoạn một phần tử)
  syntax       text not null default '',
  example      jsonb not null default '{"sql":"","explain":[]}'::jsonb,  -- {sql, explain[]}
  factory      text not null default '',
  practice     jsonb not null default '[]'::jsonb,        -- mảng {question, hint, solution}
  mistakes     jsonb not null default '[]'::jsonb,        -- mảng chuỗi
  quiz         jsonb not null default '[]'::jsonb,        -- giữ nguyên từ code, admin chưa sửa
  summary      jsonb not null default '[]'::jsonb,        -- mảng chuỗi
  next_text    text not null default '',
  updated_at   timestamptz not null default now()
);
create index if not exists sql_basic_lessons_position_idx on sql_basic_lessons (position);

alter table sql_basic_lessons enable row level security;

drop policy if exists "public read sql basic lessons" on sql_basic_lessons;
create policy "public read sql basic lessons" on sql_basic_lessons
  for select using (true);

drop policy if exists "admin write sql basic lessons" on sql_basic_lessons;
create policy "admin write sql basic lessons" on sql_basic_lessons
  for all to authenticated using (is_admin()) with check (is_admin());
