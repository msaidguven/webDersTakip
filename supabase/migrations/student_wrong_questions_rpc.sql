-- Öğrencinin "Yapamadıklarım" defteri için tek sorgulu güvenli RPC (2026-12-01).
-- user_question_stats tablosundaki yanlış yapılmış aktif soruları (önce son cevabı hâlâ
-- yanlış olanlar, sonra en çok yanlış yapılanlar) StudyNotesCard / InlineQuestionBody
-- bileşeniyle birebir uyumlu question_payload formatında döndürür.

DROP FUNCTION IF EXISTS public.get_my_wrong_questions(bigint, integer);

CREATE OR REPLACE FUNCTION public.get_my_wrong_questions(
  p_grade_id bigint DEFAULT NULL,
  p_limit integer DEFAULT 60
)
RETURNS TABLE (
  question_id bigint,
  topic_id bigint,
  lesson_id bigint,
  grade_name text,
  lesson_name text,
  unit_title text,
  topic_title text,
  href text,
  wrong_attempts integer,
  correct_attempts integer,
  total_attempts integer,
  last_answer_correct boolean,
  last_answer_at timestamp with time zone,
  next_review_at timestamp with time zone,
  is_saved boolean,
  question_payload jsonb
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_user uuid := auth.uid();
  v_banned boolean;
  v_limit integer := GREATEST(1, LEAST(COALESCE(p_limit, 60), 120));
BEGIN
  IF v_user IS NULL THEN
    RETURN;
  END IF;

  SELECT p.is_banned INTO v_banned FROM public.profiles p WHERE p.id = v_user;
  IF v_banned IS DISTINCT FROM false THEN
    RETURN;
  END IF;

  RETURN QUERY
  SELECT
    q.id AS question_id,
    t.id AS topic_id,
    l.id AS lesson_id,
    g.name AS grade_name,
    l.name AS lesson_name,
    u.title AS unit_title,
    t.title AS topic_title,
    CASE
      WHEN g.slug IS NOT NULL AND l.slug IS NOT NULL AND u.slug IS NOT NULL AND t.slug IS NOT NULL
        THEN '/soru-bankasi/' || g.slug || '/' || l.slug || '/' || u.slug || '/' || t.slug || '?soru=' || q.id
      ELSE '/soru/' || q.id
    END AS href,
    COALESCE(uqs.wrong_attempts, 0)::integer AS wrong_attempts,
    COALESCE(uqs.correct_attempts, 0)::integer AS correct_attempts,
    COALESCE(uqs.total_attempts, 0)::integer AS total_attempts,
    COALESCE(uqs.last_answer_correct, false) AS last_answer_correct,
    uqs.last_answer_at,
    uqs.next_review_at,
    EXISTS (
      SELECT 1
      FROM public.student_saved_items s
      WHERE s.user_id = v_user
        AND s.kind = 'question'
        AND s.question_id = q.id
    ) AS is_saved,
    jsonb_build_object(
      'question_id', q.id,
      'question_type',
        CASE
          WHEN q.svg_content IS NOT NULL THEN 'other'
          WHEN q.question_type_id IN (1, 2) AND EXISTS (
            SELECT 1 FROM public.question_choices qc WHERE qc.question_id = q.id
          ) THEN 'multiple_choice'
          WHEN q.question_type_id = 3 AND position('_____' in COALESCE(q.question_text, '')) > 0 AND EXISTS (
            SELECT 1 FROM public.question_blank_options qbo WHERE qbo.question_id = q.id
          ) THEN 'blank'
          WHEN q.question_type_id = 4 THEN 'classical'
          ELSE 'other'
        END,
      'question_text', q.question_text,
      'passage', qp.body,
      'solution_text', q.solution_text,
      'model_answer', qcl.model_answer,
      'choices',
        CASE
          WHEN q.svg_content IS NOT NULL THEN '[]'::jsonb
          WHEN q.question_type_id IN (1, 2) THEN COALESCE(
            (
              SELECT jsonb_agg(
                jsonb_build_object(
                  'id', qc.id,
                  'text', qc.choice_text,
                  'is_correct', qc.is_correct
                )
                ORDER BY qc.id
              )
              FROM public.question_choices qc
              WHERE qc.question_id = q.id
            ),
            '[]'::jsonb
          )
          WHEN q.question_type_id = 3 AND position('_____' in COALESCE(q.question_text, '')) > 0 THEN COALESCE(
            (
              SELECT jsonb_agg(
                jsonb_build_object(
                  'id', qbo.id,
                  'text', qbo.option_text,
                  'is_correct', qbo.is_correct
                )
                ORDER BY qbo.order_no, qbo.id
              )
              FROM public.question_blank_options qbo
              WHERE qbo.question_id = q.id
            ),
            '[]'::jsonb
          )
          ELSE '[]'::jsonb
        END,
      'srs',
        jsonb_build_object(
          'last_answer_correct', uqs.last_answer_correct,
          'last_answer_at', uqs.last_answer_at,
          'next_review_at', uqs.next_review_at,
          'selected_option_id', last_ans.selected_option_id
        )
    ) AS question_payload
  FROM public.user_question_stats uqs
  JOIN public.questions q ON q.id = uqs.question_id AND q.is_active = true
  LEFT JOIN public.question_passages qp ON qp.id = q.passage_id
  LEFT JOIN public.question_classical qcl ON qcl.question_id = q.id
  LEFT JOIN public.topics t ON t.id = q.topic_id
  LEFT JOIN public.units u ON u.id = t.unit_id
  LEFT JOIN public.lessons l ON l.id = u.lesson_id
  LEFT JOIN public.grades g ON g.id = u.grade_id
  LEFT JOIN LATERAL (
    SELECT a.selected_option_id
    FROM public.test_session_answers a
    WHERE a.user_id = v_user
      AND a.question_id = q.id
    ORDER BY a.created_at DESC
    LIMIT 1
  ) last_ans ON true
  WHERE uqs.user_id = v_user
    AND (uqs.wrong_attempts > 0 OR uqs.last_answer_correct = false)
    AND (p_grade_id IS NULL OR uqs.grade_id = p_grade_id OR u.grade_id = p_grade_id)
  ORDER BY
    (CASE WHEN uqs.last_answer_correct = false THEN 0 ELSE 1 END) ASC,
    COALESCE(uqs.wrong_attempts, 0) DESC,
    uqs.last_answer_at DESC NULLS LAST
  LIMIT v_limit;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_my_wrong_questions(bigint, integer) FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_my_wrong_questions(bigint, integer) TO authenticated;
