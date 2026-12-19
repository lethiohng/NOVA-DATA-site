-- Migration 034: bài học SQL Intermediate và SQL Advanced lưu trong database để admin sửa được.
-- Chạy trong SQL Editor sau migration_033. Nạp nội dung bằng: npm run sqlcourses:seed

create table if not exists sql_course_lessons (
  course_key    text not null check (course_key in ('sql-intermediate', 'sql-advanced')),
  id            text not null,                           -- số thứ tự trong khóa: "1", "2", ...
  module        int not null,
  position      int not null,
  title         text not null,
  minutes       int not null default 30,
  objectives    jsonb not null default '[]'::jsonb,
  prerequisites text not null default '',
  explanation   jsonb not null default '[]'::jsonb,
  syntax        text not null default '',
  example       jsonb not null default '{"sql":"","explain":[]}'::jsonb,
  factory       text not null default '',
  practice      jsonb not null default '[]'::jsonb,
  mistakes      jsonb not null default '[]'::jsonb,
  quiz          jsonb not null default '[]'::jsonb,
  summary       jsonb not null default '[]'::jsonb,
  next_text     text not null default '',
  updated_at    timestamptz not null default now(),
  primary key (course_key, id)
);
create index if not exists sql_course_lessons_position_idx on sql_course_lessons (course_key, position);

alter table sql_course_lessons enable row level security;

drop policy if exists "public read sql course lessons" on sql_course_lessons;
create policy "public read sql course lessons" on sql_course_lessons
  for select using (true);

drop policy if exists "admin write sql course lessons" on sql_course_lessons;
create policy "admin write sql course lessons" on sql_course_lessons
  for all to authenticated using (is_admin()) with check (is_admin());
