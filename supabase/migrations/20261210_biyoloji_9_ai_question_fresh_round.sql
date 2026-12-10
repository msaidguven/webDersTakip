-- 9. Sınıf Biyoloji yeni 10 konu (1344..1353) eski 4 konudan taşınan soruları içerdiği için
-- section_question_rounds() bu bölümleri zaten 1. turu tamamlamış sayıp pas geçiyordu.
-- Bu migration, işaretli konular için questions tablosundaki eski/taşınmış soruları
-- tur hesabında yok sayar; böylece AI soru worker'ı sırası gelince her alt bölüm ve genel
-- test için tam 1. tur soruları yeniden üretir (mevcut sorular sitede korunur).

BEGIN;

ALTER TABLE public.topics
  ADD COLUMN IF NOT EXISTS ignore_existing_questions_round boolean NOT NULL DEFAULT false;

UPDATE public.topics
SET ignore_existing_questions_round = true
WHERE id BETWEEN 1344 AND 1353;

CREATE OR REPLACE FUNCTION public.section_question_rounds(p_section_id bigint)
 RETURNS integer
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select (
    coalesce((select count(*) from ai_question_drafts d where d.section_id = p_section_id and d.batch_topic_id is null and d.status in ('saved', 'saved_want_more')), 0)
    + case
        when not coalesce((
          select t.ignore_existing_questions_round
          from topic_content_sections s
          join topic_contents tc on tc.id = s.topic_content_id
          join topics t on t.id = tc.topic_id
          where s.id = p_section_id
        ), false)
         and not exists (select 1 from ai_question_drafts d where d.section_id = p_section_id and d.batch_topic_id is null and d.status in ('saved', 'saved_want_more'))
         and exists (select 1 from questions q where q.section_id = p_section_id)
        then 1 else 0
      end
    + coalesce((select count(*) from ai_question_drafts d where d.section_id = p_section_id and d.batch_topic_id is not null and d.status = 'auto_published'), 0)
  )::integer;
$function$;

CREATE OR REPLACE FUNCTION public.topic_general_question_rounds(p_topic_id bigint)
 RETURNS integer
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select (
    case
      when not coalesce((select t.ignore_existing_questions_round from topics t where t.id = p_topic_id), false)
       and exists (
        select 1 from questions q
        where q.topic_id = p_topic_id and q.section_id is null
          and not exists (select 1 from ai_question_drafts d where d.batch_topic_id = p_topic_id and d.section_id is null and d.status = 'auto_published')
      ) then 1 else 0
    end
    + coalesce((select count(*) from ai_question_drafts d where d.batch_topic_id = p_topic_id and d.section_id is null and d.status = 'auto_published'), 0)
  )::integer;
$function$;

COMMIT;
