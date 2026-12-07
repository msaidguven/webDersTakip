-- Yazılı soruları (claim_next_yazili_topic) güncellemesi:
-- 1. Sınav tarihleri / senaryo (exam_topics, exams) bağımlılığı kaldırıldı.
-- 2. Dinamik hafta sırası (get_current_curriculum_week: Bu hafta -> +1 -> geriye -> ileriye) uygulandı.
-- 3. Başlama şartı: yayınlanmış konu içeriği + soru bankasında en az 10 aktif soru (klasik dışı).

create or replace function public.claim_next_yazili_topic()
returns bigint
language plpgsql
security definer
set search_path = public
as $$
declare
  v_cur integer := public.get_current_curriculum_week();
  v_topic bigint;
begin
  perform pg_advisory_xact_lock(hashtextextended('claim_next_yazili_topic', 0));

  with elig as (
    select
      t.id as topic_id,
      g.order_no as g_ord,
      l.order_no as l_ord,
      u.order_no as u_ord,
      t.order_no as t_ord,
      case
        when wk.first_week is null then 4
        when wk.first_week <= v_cur and wk.last_week >= v_cur then 0
        when wk.first_week <= v_cur + 1 and wk.last_week >= v_cur + 1 then 1
        when wk.last_week < v_cur then 2
        else 3
      end as week_phase,
      case
        when wk.first_week is null then 0
        when wk.first_week <= v_cur and wk.last_week >= v_cur then 0
        when wk.first_week <= v_cur + 1 and wk.last_week >= v_cur + 1 then 0
        when wk.last_week < v_cur then -wk.last_week
        else wk.first_week
      end as week_sort
    from public.topics t
    join public.units u on u.id = t.unit_id and u.is_active = true
    join public.grades g on g.id = u.grade_id and g.is_active = true
    join public.lessons l on l.id = u.lesson_id and l.is_active = true
    join public.lesson_grades lg on lg.lesson_id = u.lesson_id and lg.grade_id = u.grade_id and lg.is_active = true
    left join lateral (
      select
        min(ow.start_week) as first_week,
        max(coalesce(ow.end_week, ow.start_week)) as last_week
      from public.outcomes o
      join public.outcome_weeks ow on ow.outcome_id = o.id
      where o.topic_id = t.id and o.is_current = true
    ) wk on true
    where t.is_active = true
      and not t.is_archived
      and exists (select 1 from public.topic_contents c where c.topic_id = t.id and c.is_published = true)
      and (
        select count(*)
        from public.questions q
        where q.topic_id = t.id
          and q.is_active = true
          and q.question_type_id <> 4
      ) >= 10
  )
  select e.topic_id into v_topic
  from elig e
  left join public.yazili_generation_runs r on r.topic_id = e.topic_id
  where (
      r.topic_id is null
      or (
        (r.runs < 3 or r.draft is not null)
        and r.status <> 'skipped'
        and (r.status <> 'generating' or r.claimed_at < now() - interval '10 minutes')
      )
    )
    and (
      select count(*)
      from public.questions q
      join public.question_classical c on c.question_id = q.id
      where q.topic_id = e.topic_id and c.prompt_version = 1
    ) < 8
  order by (r.draft is not null) desc, e.week_phase, e.week_sort, e.g_ord, e.l_ord, e.u_ord, e.t_ord
  limit 1;

  if v_topic is null then
    return null;
  end if;

  insert into public.yazili_generation_runs (topic_id, status, runs, claimed_at)
  values (v_topic, 'generating', 1, now())
  on conflict (topic_id) do update
    set status = 'generating',
        runs = public.yazili_generation_runs.runs + case when public.yazili_generation_runs.draft is null then 1 else 0 end,
        claimed_at = now();

  return v_topic;
end;
$$;
