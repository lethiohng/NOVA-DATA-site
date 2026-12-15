-- 024: Admin xem chi tiết học viên: bài học, chủ đề và bài tập đã hoàn thành.
-- Chạy sau migration_023. Chỉ admin mới gọi được (kiểm tra bằng is_admin()).

create or replace function admin_learner_detail(p_user uuid)
returns jsonb
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not is_admin() then
    raise exception 'Chỉ admin được xem chi tiết học viên';
  end if;

  return jsonb_build_object(
    'lessons', coalesce((
      select jsonb_agg(jsonb_build_object('course_key', lp.course_key, 'lesson_id', lp.lesson_id, 'completed_at', lp.completed_at)
                       order by lp.course_key, lp.lesson_id)
      from lesson_progress lp where lp.user_id = p_user
    ), '[]'::jsonb),
    'topics', coalesce((
      select jsonb_agg(jsonb_build_object('slug', t.topic_slug, 'completed_at', t.completed_at) order by t.completed_at desc)
      from topic_progress t where t.user_id = p_user
    ), '[]'::jsonb),
    'exercises', coalesce((
      select jsonb_agg(jsonb_build_object('exercise_id', e.exercise_id, 'solved_at', e.solved_at) order by e.solved_at desc)
      from exercise_progress e where e.user_id = p_user
    ), '[]'::jsonb)
  );
end;
$$;

grant execute on function admin_learner_detail(uuid) to authenticated;
