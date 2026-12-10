-- 20261209_ai_content_worker_allow_grade_8_12.sql içinde find_next_ai_content_draft_topic()
-- ORDER BY'ındaki ilk CASE bloğunda week_phase (0/1/2/3/4) yerine yanlışlıkla
-- `-tw.last_week` ve `tw.first_week` yazılmıştı. Negatif sayılar 0 ve 1'den küçük olduğu
-- için geçmiş haftaların konuları bu haftanın (cur.w) önüne geçiyordu.
-- İlk CASE bloğu 20261207_dynamic_week_queue_priority.sql'deki gibi 0/1/2/3/4 fazlarına döndürülür.

create or replace function public.find_next_ai_content_draft_topic()
returns table (
  topic_id bigint,
  unit_id bigint,
  lesson_id bigint,
  grade_id bigint,
  source_kind text
)
language sql stable security definer set search_path = public
as $$
  with cur as (
    select public.get_current_curriculum_week() as w
  ),
  latest_draft as (
    select distinct on (d.topic_id) d.topic_id, d.status
    from public.topic_section_content_drafts d
    order by d.topic_id, d.created_at desc
  ),
  rejected_counts as (
    select d.topic_id, count(*) as cnt
    from public.topic_section_content_drafts d
    where d.status = 'rejected'
    group by d.topic_id
  ),
  topic_weeks as (
    select o.topic_id,
      min(w.start_week) as first_week,
      max(coalesce(w.end_week, w.start_week)) as last_week
    from public.outcomes o
    join public.outcome_weeks w on w.outcome_id = o.id
    where o.is_current = true
    group by o.topic_id
  )
  select
    t.id as topic_id, u.id as unit_id, u.lesson_id, u.grade_id,
    case
      when exists (
        select 1 from public.rag_documents rd
        where rd.topic_id = t.id and rd.source = 'ai_generated' and rd.is_synthesis = true
      ) and u.rag_dedup_checked_at is not null then 'synthesis'
      else 'book'
    end as source_kind
  from public.topics t
  cross join cur
  join public.units u on u.id = t.unit_id and u.is_active = true
  join public.lessons l on l.id = u.lesson_id and l.is_active = true
  join public.grades g on g.id = u.grade_id and g.is_active = true
  join public.lesson_grades lg on lg.lesson_id = u.lesson_id
    and lg.grade_id = u.grade_id
    and lg.is_active = true
    and (lg.tymm_verified = true or u.grade_id in (8, 12))
  left join latest_draft ld on ld.topic_id = t.id
  left join rejected_counts rc on rc.topic_id = t.id
  left join topic_weeks tw on tw.topic_id = t.id
  where t.is_active = true
    and (
      (
        exists (
          select 1 from public.rag_documents rd
          where rd.topic_id = t.id and rd.source = 'ai_generated' and rd.is_synthesis = true
        )
        and u.rag_dedup_checked_at is not null
      )
      or exists (
        select 1 from public.rag_documents rd
        where rd.unit_id = u.id and rd.source <> 'ai_generated'
      )
    )
    and not exists (select 1 from public.topic_contents tc where tc.topic_id = t.id)
    and not exists (
      select 1 from public.outcomes o
      where o.topic_id = t.id and o.is_current = true and (o.code is null or trim(o.code) = '')
    )
    and exists (select 1 from public.outcomes o where o.topic_id = t.id and o.is_current = true)
    and (ld.topic_id is null or ld.status <> 'pending')
    and (ld.status is null or ld.status <> 'rejected' or coalesce(rc.cnt, 0) < 2)
  order by
    case
      when tw.first_week is null then 4
      when tw.first_week <= cur.w and tw.last_week >= cur.w then 0
      when tw.first_week <= cur.w + 1 and tw.last_week >= cur.w + 1 then 1
      when tw.last_week < cur.w then 2
      else 3
    end,
    case
      when tw.first_week is null then 0
      when tw.first_week <= cur.w and tw.last_week >= cur.w then 0
      when tw.first_week <= cur.w + 1 and tw.last_week >= cur.w + 1 then 0
      when tw.last_week < cur.w then -tw.last_week
      else tw.first_week
    end,
    u.order_no, g.order_no, l.order_no, t.order_no
  limit 1;
$$;

revoke execute on function public.find_next_ai_content_draft_topic() from public, anon, authenticated;
grant execute on function public.find_next_ai_content_draft_topic() to service_role;
