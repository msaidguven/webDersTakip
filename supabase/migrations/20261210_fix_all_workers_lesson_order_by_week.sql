-- Tüm içerik, soru partisi, etkileşimli ders, hap bilgi kartı ve vurgu worker'larında
-- öncelik sırasını standardize eder:
--   1. week_phase: 0 (bu hafta) -> 1 (gelecek hafta: cur+1) -> 2 (geçmiş haftalar: cur-1, cur-2, ...) -> 3 (ileri haftalar: cur+2+) -> 4 (haftasız)
--   2. week_sort: Faz 0/1 için 0, Faz 2 için -last_week (en yakın geçmişten eskiye), Faz 3 için first_week
--   3. g.order_no, l.order_no, u.order_no, t.order_no: her faz/hafta içinde tüm sınıf ve dersler sırayla işlenir
--      (önceki u.order_no önceliği ve etkileşimli dersteki desc sıralama kaldırıldı).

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
    g.order_no, l.order_no, u.order_no, t.order_no
  limit 1;
$$;

revoke execute on function public.find_next_ai_content_draft_topic() from public, anon, authenticated;
grant execute on function public.find_next_ai_content_draft_topic() to service_role;

create or replace function public.claim_next_topic_batch_step()
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_max_rounds constant int := 3;
  v_cur int := public.get_current_curriculum_week();
  v_topic bigint;
  v_round int;
  v_unit bigint;
  v_lesson bigint;
  v_grade bigint;
  v_section bigint;
  v_draft bigint;
begin
  perform pg_advisory_xact_lock(hashtext('ai_topic_question_batch'));

  update ai_question_drafts set status = 'failed', fail_reason = coalesce(fail_reason, 'zaman aşımı')
  where status = 'generating' and created_at < now() - interval '10 minutes';
  update ai_topic_question_batches set status = 'collecting', claimed_at = null
  where status = 'publishing' and claimed_at < now() - interval '10 minutes';

  -- Başlamış tek parti tamamlanır; ardından yeni konular dinamik hafta ve sınıf/ders sırasından seçilir.
  select topic_id, round_no into v_topic, v_round
  from ai_topic_question_batches where status = 'collecting' order by round_no, started_at limit 1;

  if v_topic is null then
    with elig as (
      select t.id as topic_id, tc.id as tc_id, g.order_no as g_ord, l.order_no as l_ord,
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
        end as week_sort,
        (select count(*) from units u2 where u2.lesson_id = u.lesson_id and u2.grade_id = u.grade_id and u2.is_active and u2.order_no < u.order_no) as u_idx,
        (select count(*) from topics t2 where t2.unit_id = t.unit_id and t2.is_active and not t2.is_archived and t2.order_no < t.order_no) as t_idx
      from topics t
      join units u on u.id = t.unit_id and u.is_active
      join lessons l on l.id = u.lesson_id and l.is_active
      join grades g on g.id = u.grade_id and g.is_active
      join topic_contents tc on tc.topic_id = t.id and tc.is_published and not tc.regen_after_rag
      left join lateral (
        select min(ow.start_week) as first_week,
          max(coalesce(ow.end_week, ow.start_week)) as last_week
        from outcomes o
        join outcome_weeks ow on ow.outcome_id = o.id
        where o.topic_id = t.id and o.is_current
      ) wk on true
      where t.is_active and not t.is_archived
        and exists (select 1 from lesson_grades lg where lg.lesson_id = l.id and lg.grade_id = g.id and lg.is_active)
        and public.unit_rag_source_ready(u.id)
        and not exists (select 1 from ai_topic_question_batches b where b.topic_id = t.id and b.status = 'awaiting_review')
    ),
    levels as (
      select e.*,
        (select min(section_question_rounds(s.id)) from topic_content_sections s
          where s.topic_content_id = e.tc_id and exists (select 1 from topic_content_section_outcomes o where o.section_id = s.id)) as sec_min,
        topic_general_question_rounds(e.topic_id) as gen_cnt,
        coalesce((select max(b.round_no) from ai_topic_question_batches b where b.topic_id = e.topic_id), 0) as batch_max
      from elig e
    ),
    targets as (
      select *, greatest(least(sec_min, gen_cnt), batch_max) + 1 as target
      from levels where sec_min is not null
    )
    select topic_id, target into v_topic, v_round
    from targets
    where target <= v_max_rounds
    order by week_phase, week_sort, target, g_ord, l_ord, u_idx, t_idx, topic_id
    limit 1;

    if v_topic is null then return jsonb_build_object('kind', 'none'); end if;
    insert into ai_topic_question_batches (topic_id, round_no) values (v_topic, v_round);
  end if;

  select u.id, u.lesson_id, u.grade_id into v_unit, v_lesson, v_grade
  from topics t join units u on u.id = t.unit_id where t.id = v_topic;

  select s.id into v_section
  from topic_content_sections s
  join topic_contents tc on tc.id = s.topic_content_id and tc.topic_id = v_topic and tc.is_published
  where exists (select 1 from topic_content_section_outcomes o where o.section_id = s.id)
    and section_question_rounds(s.id) < v_round
    and not exists (
      select 1 from ai_question_drafts d
      where d.batch_topic_id = v_topic and d.batch_round = v_round and d.section_id = s.id and d.status in ('generating', 'batched', 'auto_published')
    )
    and (select count(*) from ai_question_drafts d
         where d.batch_topic_id = v_topic and d.batch_round = v_round and d.section_id = s.id and d.status = 'failed') < 2
  order by s.order_no, s.id
  limit 1;

  if v_section is not null then
    insert into ai_question_drafts (section_id, topic_id, unit_id, lesson_id, grade_id, questions, status, batch_topic_id, batch_round)
    values (v_section, v_topic, v_unit, v_lesson, v_grade, '[]'::jsonb, 'generating', v_topic, v_round)
    returning id into v_draft;
    return jsonb_build_object('kind', 'section', 'draft_id', v_draft, 'topic_id', v_topic, 'round_no', v_round, 'section_id', v_section);
  end if;

  if exists (select 1 from ai_question_drafts d where d.batch_topic_id = v_topic and d.batch_round = v_round and d.status = 'generating') then
    return jsonb_build_object('kind', 'wait', 'topic_id', v_topic, 'round_no', v_round);
  end if;

  if topic_general_question_rounds(v_topic) < v_round
     and not exists (
       select 1 from ai_question_drafts d
       where d.batch_topic_id = v_topic and d.batch_round = v_round and d.section_id is null and d.status in ('batched', 'auto_published')
     )
     and (select count(*) from ai_question_drafts d
          where d.batch_topic_id = v_topic and d.batch_round = v_round and d.section_id is null and d.status = 'failed') < 2
  then
    insert into ai_question_drafts (section_id, topic_id, unit_id, lesson_id, grade_id, questions, status, batch_topic_id, batch_round)
    values (null, v_topic, v_unit, v_lesson, v_grade, '[]'::jsonb, 'generating', v_topic, v_round)
    returning id into v_draft;
    return jsonb_build_object('kind', 'topic', 'draft_id', v_draft, 'topic_id', v_topic, 'round_no', v_round);
  end if;

  update ai_topic_question_batches set status = 'publishing', claimed_at = now() where topic_id = v_topic and round_no = v_round;
  return jsonb_build_object('kind', 'publish', 'topic_id', v_topic, 'round_no', v_round);
end;
$$;

revoke all on function public.claim_next_topic_batch_step() from public, anon, authenticated;
grant execute on function public.claim_next_topic_batch_step() to service_role;

create or replace function public.claim_next_interactive_lesson_topic(p_exclude bigint[])
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_cur integer := public.get_current_curriculum_week();
  v_topic bigint;
  v_exists boolean;
  v_status text;
begin
  with topic_scope as (
    select t.id as topic_id,
      coalesce(g.order_no, 0) as grade_order,
      coalesce(le.order_no, 0) as lesson_order,
      coalesce(u.order_no, 0) as unit_order,
      coalesce(t.order_no, 0) as topic_order,
      min(w.start_week) as first_week,
      max(coalesce(w.end_week, w.start_week)) as last_week,
      case
        when min(w.start_week) <= v_cur and max(coalesce(w.end_week, w.start_week)) >= v_cur then 0
        when min(w.start_week) <= v_cur + 1 and max(coalesce(w.end_week, w.start_week)) >= v_cur + 1 then 1
        when max(coalesce(w.end_week, w.start_week)) < v_cur then 2
        else 3
      end as week_phase,
      case
        when min(w.start_week) <= v_cur and max(coalesce(w.end_week, w.start_week)) >= v_cur then 0
        when min(w.start_week) <= v_cur + 1 and max(coalesce(w.end_week, w.start_week)) >= v_cur + 1 then 0
        when max(coalesce(w.end_week, w.start_week)) < v_cur then -max(coalesce(w.end_week, w.start_week))
        else min(w.start_week)
      end as week_sort
    from public.topics t
    join public.units u on u.id = t.unit_id
    join public.lessons le on le.id = u.lesson_id
    join public.grades g on g.id = u.grade_id
    join public.outcomes o on o.topic_id = t.id and o.is_current
    join public.outcome_weeks w on w.outcome_id = o.id
    where t.slug <> 'internette-ileri-duzey-arama'
    group by t.id, g.order_no, le.order_no, u.order_no, t.order_no
  ), eligible as (
    select s.*,
      l.topic_id is not null as lesson_exists,
      l.status as lesson_status,
      l.voice_done,
      l.runs,
      l.updated_at,
      l.lesson
    from topic_scope s
    join public.topics t on t.id = s.topic_id and t.is_active and not t.is_archived
    join public.units u on u.id = t.unit_id and u.is_active
    join public.lessons le on le.id = u.lesson_id and le.is_active
    join public.grades g on g.id = u.grade_id and g.is_active
    join public.topic_contents c on c.topic_id = s.topic_id and c.is_published
    left join public.interactive_lessons l on l.topic_id = s.topic_id
    where not (s.topic_id = any(coalesce(p_exclude, '{}')))
      and (
        l.topic_id is null
        or (l.runs < 3 and (
          l.status = 'partial'
          or (l.status = 'failed' and l.updated_at < now() - interval '50 minutes')
          or (l.status = 'generating' and l.updated_at < now() - interval '30 minutes')
        ))
        or (l.status = 'ready' and l.voice_done
          and coalesce(l.lesson->>'schemaVersion', '') <> '4.0')
      )
      and (
        select count(*) from public.questions q
        join public.topic_content_sections s2 on s2.id = q.section_id
        join public.topic_contents c2 on c2.id = s2.topic_content_id
        where c2.topic_id = s.topic_id and c2.is_published
          and q.is_active and q.question_type_id in (1, 3)
      ) >= 4
  )
  select e.topic_id, e.lesson_exists, e.lesson_status
  into v_topic, v_exists, v_status
  from eligible e
  join public.topic_contents lock_row on lock_row.topic_id = e.topic_id and lock_row.is_published
  order by e.week_phase, e.week_sort, e.grade_order, e.lesson_order, e.unit_order, e.topic_order, e.topic_id
  limit 1
  for update of lock_row skip locked;

  if v_topic is null then
    return null;
  end if;

  if v_exists and v_status = 'ready' then
    update public.interactive_lessons
    set status = 'generating', lesson = null, runs = 1,
        voice_done = false, voice_profile = null,
        last_message = 'Hafta sırasına göre otomatik v4 üretimi başladı',
        updated_at = now()
    where topic_id = v_topic;
  elsif v_exists then
    update public.interactive_lessons
    set status = 'generating', runs = runs + 1,
        updated_at = now()
    where topic_id = v_topic;
  else
    insert into public.interactive_lessons(topic_id, status, runs)
    values (v_topic, 'generating', 1)
    on conflict (topic_id) do nothing;
  end if;
  return v_topic;
end;
$$;

revoke all on function public.claim_next_interactive_lesson_topic(bigint[]) from public, anon, authenticated;
grant execute on function public.claim_next_interactive_lesson_topic(bigint[]) to service_role;

create or replace function public.find_next_recap_card_topic(p_current_week integer)
returns table(topic_id bigint)
language sql
stable
security definer
set search_path = public
as $$
  with candidates as (
    select tc.topic_id
    from public.topic_contents tc
    join public.topic_content_sections s on s.topic_content_id = tc.id
    where s.recap_card is null and coalesce(btrim(s.body_markdown), '') <> ''
    group by tc.topic_id
  ),
  failures as (
    select r.topic_id, count(*) as n
    from public.ai_content_draft_worker_runs r
    where r.kind = 'recap_card' and not r.generated and r.topic_id is not null
    group by r.topic_id
  ),
  weeks as (
    select o.topic_id,
      min(w.start_week) as first_week,
      max(coalesce(w.end_week, w.start_week)) as last_week
    from public.outcomes o
    join public.outcome_weeks w on w.outcome_id = o.id
    where o.is_current
    group by o.topic_id
  )
  select c.topic_id
  from candidates c
  join public.topics t on t.id = c.topic_id
  join public.units u on u.id = t.unit_id
  join public.lessons l on l.id = u.lesson_id
  join public.grades g on g.id = u.grade_id
  left join failures f on f.topic_id = c.topic_id
  left join weeks w on w.topic_id = c.topic_id
  where coalesce(f.n, 0) < 3
  order by
    case
      when w.first_week is null then 4
      when w.first_week <= p_current_week and w.last_week >= p_current_week then 0
      when w.first_week <= p_current_week + 1 and w.last_week >= p_current_week + 1 then 1
      when w.last_week < p_current_week then 2
      else 3
    end,
    case
      when w.first_week is null then 0
      when w.first_week <= p_current_week and w.last_week >= p_current_week then 0
      when w.first_week <= p_current_week + 1 and w.last_week >= p_current_week + 1 then 0
      when w.last_week < p_current_week then -w.last_week
      else w.first_week
    end,
    g.order_no, l.order_no, u.order_no, t.order_no, c.topic_id
  limit 1;
$$;

revoke execute on function public.find_next_recap_card_topic(integer) from public, anon, authenticated;
grant execute on function public.find_next_recap_card_topic(integer) to service_role;

create or replace function public.find_next_topic_missing_highlights()
returns table(topic_id bigint, topic_content_id bigint, unit_id bigint, lesson_id bigint, grade_id bigint)
language sql
stable
security definer
set search_path = public
as $$
  with cur as (
    select public.get_current_curriculum_week() as w
  ),
  weeks as (
    select o.topic_id,
      min(w.start_week) as first_week,
      max(coalesce(w.end_week, w.start_week)) as last_week
    from public.outcomes o
    join public.outcome_weeks w on w.outcome_id = o.id
    where o.is_current
    group by o.topic_id
  )
  select t.id as topic_id, tc.id as topic_content_id, u.id as unit_id, u.lesson_id, u.grade_id
  from public.topics t
  cross join cur
  join public.units u on u.id = t.unit_id and u.is_active = true
  join public.lessons l on l.id = u.lesson_id and l.is_active = true
  join public.grades g on g.id = u.grade_id and g.is_active = true
  join public.topic_contents tc on tc.topic_id = t.id and tc.is_published = true
  left join weeks w on w.topic_id = t.id
  where t.is_active = true
    and not exists (select 1 from public.topic_content_highlights h where h.topic_content_id = tc.id)
  order by
    case
      when w.first_week is null then 4
      when w.first_week <= cur.w and w.last_week >= cur.w then 0
      when w.first_week <= cur.w + 1 and w.last_week >= cur.w + 1 then 1
      when w.last_week < cur.w then 2
      else 3
    end,
    case
      when w.first_week is null then 0
      when w.first_week <= cur.w and w.last_week >= cur.w then 0
      when w.first_week <= cur.w + 1 and w.last_week >= cur.w + 1 then 0
      when w.last_week < cur.w then -w.last_week
      else w.first_week
    end,
    g.order_no, l.order_no, u.order_no, t.order_no
  limit 1;
$$;

revoke execute on function public.find_next_topic_missing_highlights() from public, anon, authenticated;
grant execute on function public.find_next_topic_missing_highlights() to service_role;
