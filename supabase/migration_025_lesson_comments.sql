-- 025: Thảo luận và đặt câu hỏi cho từng bài học SQL (Basic, Intermediate, Advanced).
-- Chạy trong SQL Editor của Supabase sau migration_024.
-- Chỉ người đã đăng nhập mới đọc và viết. Người viết xóa được bình luận của mình; admin xóa được mọi bình luận.

create table if not exists lesson_comments (
  id          uuid primary key default gen_random_uuid(),
  course_key  text not null,
  lesson_id   text not null,
  user_id     uuid not null references auth.users(id) on delete cascade,
  body        text not null check (char_length(body) between 1 and 2000),
  created_at  timestamptz not null default now()
);

create index if not exists lesson_comments_lesson_idx on lesson_comments (course_key, lesson_id, created_at desc);

alter table lesson_comments enable row level security;

drop policy if exists "signed-in users read lesson comments" on lesson_comments;
create policy "signed-in users read lesson comments" on lesson_comments
  for select to authenticated using (true);

drop policy if exists "users add own lesson comments" on lesson_comments;
create policy "users add own lesson comments" on lesson_comments
  for insert to authenticated
  with check (auth.uid() = user_id);

drop policy if exists "users or admin delete lesson comments" on lesson_comments;
create policy "users or admin delete lesson comments" on lesson_comments
  for delete to authenticated
  using (auth.uid() = user_id or is_admin());

grant select, insert, delete on lesson_comments to authenticated;
