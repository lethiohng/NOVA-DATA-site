-- Migration 029: khóa Power BI Fundamentals (8 module, 32 bài, 8 bài tập xuyên suốt) thay thế khóa 84 bài cũ.
-- Chạy trong SQL Editor. Chạy SAU migration_027 và 028.
-- Lưu ý: lệnh drop bên dưới xóa bảng powerbi_lessons của khóa cũ (84 bài). Ảnh minh họa của khóa cũ
-- trong bảng lesson_images không bị xóa nhưng sẽ không còn bài nào hiển thị.
--
-- Quyền:
--   - Khách đọc được module, bài học, bài tập (để xem nội dung).
--   - Chỉ admin mới sửa nội dung.
--   - Mỗi người dùng chỉ đọc và ghi tiến độ của chính mình.

drop table if exists powerbi_lessons;

-- Module
create table if not exists pbi_modules (
  number       int primary key,
  title        text not null,
  description  text not null default '',
  output       text not null default '',
  updated_at   timestamptz not null default now()
);

-- Bài học (32 bài). id dạng "1.1" … "8.3".
create table if not exists pbi_lessons (
  id          text primary key,
  module      int not null references pbi_modules(number),
  position    int not null,
  title       text not null,
  minutes     int not null default 30,
  objectives  jsonb not null default '[]'::jsonb,   -- mảng chuỗi
  concept     jsonb not null default '[]'::jsonb,   -- mảng chuỗi (mỗi đoạn một phần tử)
  example     text not null default '',
  steps       jsonb not null default '[]'::jsonb,   -- mảng chuỗi
  practice    jsonb not null default '[]'::jsonb,   -- mảng {question, hint, solution}
  quiz        jsonb not null default '[]'::jsonb,   -- mảng {question, options[], answer, explanation}
  summary     jsonb not null default '[]'::jsonb,   -- mảng chuỗi
  updated_at  timestamptz not null default now()
);
create index if not exists pbi_lessons_position_idx on pbi_lessons (position);

-- Bài tập xuyên suốt (8 bài, mỗi bài 4 cấp độ).
create table if not exists pbi_exercises (
  number      int primary key,
  module      int not null references pbi_modules(number),
  title       text not null,
  dataset     text not null default '',
  goal        text not null default '',
  levels      jsonb not null default '[]'::jsonb,   -- mảng 4 phần tử {kind, title, body[], checks[]?}
  updated_at  timestamptz not null default now()
);

-- Tiến độ bài học của từng người (một dòng cho mỗi người và bài).
create table if not exists pbi_lesson_progress (
  user_id       uuid not null references auth.users(id) on delete cascade,
  lesson_id     text not null references pbi_lessons(id) on delete cascade,
  best_correct  int not null default 0,
  total         int not null default 0,
  attempts      int not null default 0,
  passed        boolean not null default false,
  passed_at     timestamptz,
  updated_at    timestamptz not null default now(),
  primary key (user_id, lesson_id)
);

-- Tiến độ bài tập: mỗi cấp độ có câu trả lời (nếu có) và trạng thái hoàn thành.
create table if not exists pbi_exercise_progress (
  user_id          uuid not null references auth.users(id) on delete cascade,
  exercise_number  int not null references pbi_exercises(number) on delete cascade,
  level            int not null check (level between 1 and 4),
  answer           text not null default '',
  done             boolean not null default false,
  updated_at       timestamptz not null default now(),
  primary key (user_id, exercise_number, level)
);

-- RLS
alter table pbi_modules enable row level security;
alter table pbi_lessons enable row level security;
alter table pbi_exercises enable row level security;
alter table pbi_lesson_progress enable row level security;
alter table pbi_exercise_progress enable row level security;

drop policy if exists "public read pbi modules" on pbi_modules;
create policy "public read pbi modules" on pbi_modules for select using (true);
drop policy if exists "admin write pbi modules" on pbi_modules;
create policy "admin write pbi modules" on pbi_modules for all to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "public read pbi lessons" on pbi_lessons;
create policy "public read pbi lessons" on pbi_lessons for select using (true);
drop policy if exists "admin write pbi lessons" on pbi_lessons;
create policy "admin write pbi lessons" on pbi_lessons for all to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "public read pbi exercises" on pbi_exercises;
create policy "public read pbi exercises" on pbi_exercises for select using (true);
drop policy if exists "admin write pbi exercises" on pbi_exercises;
create policy "admin write pbi exercises" on pbi_exercises for all to authenticated using (is_admin()) with check (is_admin());

drop policy if exists "own lesson progress" on pbi_lesson_progress;
create policy "own lesson progress" on pbi_lesson_progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);

drop policy if exists "own exercise progress" on pbi_exercise_progress;
create policy "own exercise progress" on pbi_exercise_progress
  for all to authenticated using (auth.uid() = user_id) with check (auth.uid() = user_id);
