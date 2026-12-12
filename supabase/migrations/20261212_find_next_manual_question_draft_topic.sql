-- Manuel soru taslağı seçici: AI worker ile çakışmayı önlemek için ilk N uygun konuyu
-- (varsayılan p_skip_topics = 2 -> +2. yani 3. sıradaki konu) atlayıp sıradaki konunun
-- ilk uygun alt başlığını döndürür. Toplam uygun konu sayısı (p_skip_topics + 1)'den
-- azsa en son uygun konuya düşer; böylece sistem asla tıkanmaz.
-- Sıralama ve eleme kuralları find_next_ai_question_draft_section() ile birebir aynıdır.

create or replace function public.find_next_ai_question_draft_topic(p_skip_topics integer default 2)
returns table (
  section_id bigint,
  topic_id bigint,
  unit_id bigint,
  lesson_id bigint,
  grade_id bigint,
  grade_name text,
  lesson_name text,
  unit_title text,
  topic_title text,
  section_heading text,
  round_no integer,
  selected_topic_rank integer,
  total_candidate_topics integer
)
language sql
stable
security definer
set search_path = public
as $$
  with cur as (
    select public.get_current_curriculum_week() as w
  ),
  latest_draft as (
    select distinct on (d.section_id) d.section_id, d.status
    from public.ai_question_drafts d
    order by d.section_id, d.created_at desc
  ),
  draft_counts as (
    select d.section_id,
           count(*) filter (where d.status in ('saved', 'saved_want_more')) as saved_rounds,
           count(*) filter (where d.status = 'rejected') as rejected_cnt
    from public.ai_question_drafts d
    group by d.section_id
  ),
  topic_weeks as (
    select
      o.topic_id,
      min(ow.start_week) as first_week,
      max(coalesce(ow.end_week, ow.start_week)) as last_week
    from public.outcomes o
    join public.outcome_weeks ow on ow.outcome_id = o.id
    where o.is_current = true
    group by o.topic_id
  ),
  candidates as (
    select
      tcs.id as section_id,
      t.id as topic_id,
      u.id as unit_id,
      u.lesson_id,
      u.grade_id,
      g.name as grade_name,
      l.name as lesson_name,
      u.title as unit_title,
      t.title as topic_title,
      tcs.heading as section_heading,
      ld.status as latest_status,
      coalesce(dc.rejected_cnt, 0) as rejected_cnt,
      (coalesce(dc.saved_rounds, 0)
        + case when coalesce(dc.saved_rounds, 0) = 0
                    and exists (select 1 from public.questions q where q.section_id = tcs.id)
               then 1 else 0 end)::integer as round_no,
      case
        when tw.first_week is null then 4
        when tw.first_week <= cur.w and tw.last_week >= cur.w then 0
        when tw.first_week <= cur.w + 1 and tw.last_week >= cur.w + 1 then 1
        when tw.last_week < cur.w then 2
        else 3
      end as week_phase,
      case
        when tw.first_week is null then 0
        when tw.first_week <= cur.w and tw.last_week >= cur.w then 0
        when tw.first_week <= cur.w + 1 and tw.last_week >= cur.w + 1 then 0
        when tw.last_week < cur.w then -tw.last_week
        else tw.first_week
      end as week_sort,
      u.order_no as unit_order, g.order_no as grade_order, l.order_no as lesson_order,
      t.order_no as topic_order, tcs.order_no as section_order
    from cur
    cross join public.topic_content_sections tcs
    join public.topic_contents tc on tc.id = tcs.topic_content_id
    join public.topics t on t.id = tc.topic_id and t.is_active = true
    join public.units u on u.id = t.unit_id and u.is_active = true
    join public.lessons l on l.id = u.lesson_id and l.is_active = true
    join public.grades g on g.id = u.grade_id and g.is_active = true
    left join latest_draft ld on ld.section_id = tcs.id
    left join draft_counts dc on dc.section_id = tcs.id
    left join topic_weeks tw on tw.topic_id = t.id
    where exists (select 1 from public.rag_documents rd where rd.unit_id = u.id)
      and exists (select 1 from public.topic_content_section_outcomes tcso where tcso.section_id = tcs.id)
  ),
  eligible as (
    select
      c.*,
      row_number() over (
        order by coalesce(c.latest_status = 'saved_want_more', false) desc,
                 c.round_no, c.week_phase, c.week_sort,
                 c.grade_order, c.lesson_order, c.unit_order, c.topic_order, c.section_order
      ) as rn
    from candidates c
    where (c.latest_status is null or c.latest_status <> 'pending')
      and not (c.latest_status = 'rejected' and c.rejected_cnt >= 2)
      and (c.round_no < 3 or c.latest_status = 'saved_want_more')
  ),
  ordered_topics as (
    select
      e.topic_id,
      min(e.rn) as first_rn,
      row_number() over (order by min(e.rn))::integer as topic_rank,
      count(*) over ()::integer as total_topics
    from eligible e
    group by e.topic_id
  ),
  picked_topic as (
    select
      ot.topic_id,
      ot.first_rn,
      ot.topic_rank,
      ot.total_topics
    from ordered_topics ot
    where ot.topic_rank = least(greatest(coalesce(p_skip_topics, 0), 0) + 1, ot.total_topics)
  )
  select
    e.section_id,
    e.topic_id,
    e.unit_id,
    e.lesson_id,
    e.grade_id,
    e.grade_name,
    e.lesson_name,
    e.unit_title,
    e.topic_title,
    e.section_heading,
    e.round_no,
    pt.topic_rank as selected_topic_rank,
    pt.total_topics as total_candidate_topics
  from picked_topic pt
  join eligible e on e.rn = pt.first_rn;
$$;

revoke all on function public.find_next_ai_question_draft_topic(integer) from public, anon, authenticated;
grant execute on function public.find_next_ai_question_draft_topic(integer) to service_role;
