-- 023: Admin xem tiến độ học của học viên.
-- Chạy sau migration_022. Hàm chỉ trả về số liệu tổng hợp, không lộ nội dung bài làm.

create or replace function admin_progress_summary()
returns table (
  learner_id uuid,
  lesson_counts jsonb,
  topic_count int,
  exercise_count int,
  last_active timestamptz
)
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not is_admin() then
    raise exception 'Chỉ admin được xem tiến độ';
  end if;

  return query
  with lc as (
    select lp.user_id, lp.course_key, count(*)::int as n
    from lesson_progress lp
    group by lp.user_id, lp.course_key
  ),
  lj as (
    select lc.user_id, jsonb_object_agg(lc.course_key, lc.n) as counts
    from lc
    group by lc.user_id
  ),
  tp as (
    select t.user_id, count(*)::int as n, max(t.completed_at) as last_at
    from topic_progress t
    group by t.user_id
  ),
  ep as (
    select e.user_id, count(*)::int as n, max(e.solved_at) as last_at
    from exercise_progress e
    group by e.user_id
  ),
  lt as (
    select lp.user_id, max(lp.completed_at) as last_at
    from lesson_progress lp
    group by lp.user_id
  ),
  ids as (
    select user_id from lj
    union select user_id from tp
    union select user_id from ep
  )
  select
    ids.user_id,
    coalesce(lj.counts, '{}'::jsonb),
    coalesce(tp.n, 0),
    coalesce(ep.n, 0),
    greatest(lt.last_at, tp.last_at, ep.last_at)
  from ids
  left join lj on lj.user_id = ids.user_id
  left join tp on tp.user_id = ids.user_id
  left join ep on ep.user_id = ids.user_id
  left join lt on lt.user_id = ids.user_id;
end;
$$;

grant execute on function admin_progress_summary() to authenticated;
