-- v4 üretim kuyruğu: 12. haftadan 1. haftaya ilerler; her haftada mevcut v1/v3
-- dersler aynı kuyruğa girer. İnternette İleri Düzey Arama dersi korunur.
create or replace function public.claim_next_interactive_lesson_topic(p_exclude bigint[])
returns bigint
language plpgsql
security definer
set search_path = ''
as $$
declare
  v_topic bigint;
  v_exists boolean;
  v_status text;
begin
  with topic_scope as (
    select t.id as topic_id,
      coalesce(u.order_no, 0) as unit_order,
      coalesce(t.order_no, 0) as topic_order,
      least(max(coalesce(w.end_week, w.start_week)), 12) as effective_week
    from public.topics t
    join public.units u on u.id = t.unit_id
    join public.outcomes o on o.topic_id = t.id and o.is_current
    join public.outcome_weeks w on w.outcome_id = o.id
    where t.slug <> 'internette-ileri-duzey-arama'
    group by t.id, u.order_no, t.order_no
    having min(w.start_week) <= 12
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
  order by e.effective_week desc, e.unit_order desc, e.topic_order desc, e.topic_id desc
  limit 1
  for update of lock_row skip locked;

  if v_topic is null then
    return null;
  end if;

  if v_exists and v_status = 'ready' then
    update public.interactive_lessons
    set status = 'generating', lesson = null, runs = 1,
        voice_done = false, voice_profile = null,
        last_message = '12. haftadan geriye otomatik v4 üretimi başladı',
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

-- Otomatik üretim işini yeniden etkinleştir; yoksa standart aralıkla oluştur.
do $$
declare
  v_job_id bigint;
begin
  select jobid into v_job_id
  from cron.job
  where jobname = 'interactive-lesson-worker-extra'
  limit 1;

  if v_job_id is not null then
    perform cron.alter_job(v_job_id, active := true);
  else
    perform cron.schedule(
      'interactive-lesson-worker-extra',
      '33,53 * * * *',
      $job$
        select net.http_post(
          url := 'https://www.derstakip.net/api/rag/generate-practice-question',
          headers := jsonb_build_object(
            'Content-Type', 'application/json',
            'Authorization', 'Bearer ' || (select decrypted_secret from vault.decrypted_secrets where name = 'rag_queue_worker_secret')
          ),
          body := '{"worker":"secondary","task":"interactive_lesson"}'::jsonb,
          timeout_milliseconds := 360000
        );
      $job$
    );
  end if;
end;
$$;
