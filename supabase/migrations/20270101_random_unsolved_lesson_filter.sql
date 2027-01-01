-- Karışık 5 Soru RPC'lerine opsiyonel p_lesson_id filtresi ekler.
-- Eski imzalar (tek parametreli / 3 parametreli) drop edilip yeni varsayılanlı imzalar
-- oluşturulur; böylece Postgres'te çakışan overload oluşmaz.

DROP FUNCTION IF EXISTS public.get_random_unsolved_questions(integer);
DROP FUNCTION IF EXISTS public.start_random_mix_session(uuid, bigint, bigint[]);

CREATE OR REPLACE FUNCTION public.get_random_unsolved_questions(
  p_limit integer DEFAULT 5,
  p_lesson_id bigint DEFAULT NULL
)
RETURNS jsonb
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_grade_id bigint;
  v_limit integer := LEAST(GREATEST(COALESCE(p_limit, 5), 1), 20);
  v_current_week integer;
  v_max_week integer;
  v_picked_ids bigint[];
  v_used_fallback boolean := false;
  v_questions jsonb;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  SELECT p.grade_id INTO v_grade_id
  FROM public.profiles p
  WHERE p.id = v_user_id;

  v_current_week := GREATEST(1, COALESCE(public.get_current_curriculum_week(), 1));
  v_max_week := CASE WHEN v_current_week <= 1 THEN 1 ELSE v_current_week - 1 END;

  IF v_grade_id IS NULL THEN
    RETURN jsonb_build_object(
      'grade_id', NULL,
      'lesson_id', p_lesson_id,
      'current_week', v_current_week,
      'max_week', v_max_week,
      'all_caught_up', true,
      'used_fallback', false,
      'questions', '[]'::jsonb
    );
  END IF;

  -- 1. Ana havuz: hafta 1 ise <= 1, hafta > 1 ise <= hafta - 1 (yalnız önceki haftalar)
  SELECT array_agg(sub.id)
  INTO v_picked_ids
  FROM (
    SELECT q.id
    FROM public.questions q
    JOIN public.topics t ON t.id = q.topic_id
    JOIN public.units u ON u.id = t.unit_id
    JOIN public.lessons l ON l.id = u.lesson_id
    JOIN public.lesson_grades lg ON lg.lesson_id = u.lesson_id AND lg.grade_id = u.grade_id
    WHERE u.grade_id = v_grade_id
      AND (p_lesson_id IS NULL OR u.lesson_id = p_lesson_id)
      AND q.is_active = true
      AND q.question_type_id <> 4
      AND t.is_active = true
      AND t.is_archived = false
      AND u.is_active = true
      AND l.is_active = true
      AND lg.is_active = true
      AND EXISTS (
        SELECT 1
        FROM public.outcomes o
        JOIN public.outcome_weeks ow ON ow.outcome_id = o.id
        WHERE o.topic_id = t.id
          AND o.is_current = true
          AND ow.start_week <= v_max_week
      )
      AND NOT EXISTS (
        SELECT 1
        FROM public.user_question_stats uqs
        WHERE uqs.user_id = v_user_id
          AND uqs.question_id = q.id
          AND uqs.total_attempts > 0
      )
      AND (
        (SELECT count(*) FROM public.question_choices qc WHERE qc.question_id = q.id) >= 2
        OR (
          q.question_text LIKE '%_____%'
          AND (SELECT count(*) FROM public.question_blank_options qbo WHERE qbo.question_id = q.id) >= 2
        )
        OR (SELECT count(*) FROM public.question_matching_pairs qmp WHERE qmp.question_id = q.id) >= 2
      )
    ORDER BY random()
    LIMIT v_limit
  ) sub;

  -- 2. Fallback: hafta > 1 ve önceki haftalarda hiç çözülmemiş soru kalmadıysa mevcut haftayı da dahil et
  IF (v_picked_ids IS NULL OR array_length(v_picked_ids, 1) IS NULL) AND v_current_week > 1 THEN
    v_used_fallback := true;
    SELECT array_agg(sub.id)
    INTO v_picked_ids
    FROM (
      SELECT q.id
      FROM public.questions q
      JOIN public.topics t ON t.id = q.topic_id
      JOIN public.units u ON u.id = t.unit_id
      JOIN public.lessons l ON l.id = u.lesson_id
      JOIN public.lesson_grades lg ON lg.lesson_id = u.lesson_id AND lg.grade_id = u.grade_id
      WHERE u.grade_id = v_grade_id
        AND (p_lesson_id IS NULL OR u.lesson_id = p_lesson_id)
        AND q.is_active = true
        AND q.question_type_id <> 4
        AND t.is_active = true
        AND t.is_archived = false
        AND u.is_active = true
        AND l.is_active = true
        AND lg.is_active = true
        AND EXISTS (
          SELECT 1
          FROM public.outcomes o
          JOIN public.outcome_weeks ow ON ow.outcome_id = o.id
          WHERE o.topic_id = t.id
            AND o.is_current = true
            AND ow.start_week <= v_current_week
        )
        AND NOT EXISTS (
          SELECT 1
          FROM public.user_question_stats uqs
          WHERE uqs.user_id = v_user_id
            AND uqs.question_id = q.id
            AND uqs.total_attempts > 0
        )
        AND (
          (SELECT count(*) FROM public.question_choices qc WHERE qc.question_id = q.id) >= 2
          OR (
            q.question_text LIKE '%_____%'
            AND (SELECT count(*) FROM public.question_blank_options qbo WHERE qbo.question_id = q.id) >= 2
          )
          OR (SELECT count(*) FROM public.question_matching_pairs qmp WHERE qmp.question_id = q.id) >= 2
        )
      ORDER BY random()
      LIMIT v_limit
    ) sub;
  END IF;

  IF v_picked_ids IS NULL OR array_length(v_picked_ids, 1) IS NULL THEN
    RETURN jsonb_build_object(
      'grade_id', v_grade_id,
      'lesson_id', p_lesson_id,
      'current_week', v_current_week,
      'max_week', CASE WHEN v_used_fallback THEN v_current_week ELSE v_max_week END,
      'all_caught_up', true,
      'used_fallback', v_used_fallback,
      'questions', '[]'::jsonb
    );
  END IF;

  SELECT COALESCE(jsonb_agg(item), '[]'::jsonb)
  INTO v_questions
  FROM (
    SELECT jsonb_build_object(
      'id', q.id,
      'question_text', q.question_text,
      'solution_text', q.solution_text,
      'svg_content', q.svg_content,
      'svg_position', q.svg_position,
      'passage', qp.body,
      'choices', COALESCE((
        SELECT jsonb_agg(jsonb_build_object(
          'id', qc.id,
          'text', qc.choice_text,
          'is_correct', qc.is_correct
        ) ORDER BY random())
        FROM public.question_choices qc
        WHERE qc.question_id = q.id
      ), '[]'::jsonb),
      'options', COALESCE((
        SELECT jsonb_agg(jsonb_build_object(
          'id', qbo.id,
          'text', qbo.option_text,
          'is_correct', qbo.is_correct
        ) ORDER BY random())
        FROM public.question_blank_options qbo
        WHERE qbo.question_id = q.id
      ), '[]'::jsonb),
      'pairs', COALESCE((
        SELECT jsonb_agg(jsonb_build_object(
          'id', qmp.id,
          'left_text', qmp.left_text,
          'right_text', qmp.right_text
        ) ORDER BY random())
        FROM public.question_matching_pairs qmp
        WHERE qmp.question_id = q.id
      ), '[]'::jsonb)
    ) AS item
    FROM public.questions q
    LEFT JOIN public.question_passages qp ON qp.id = q.passage_id
    WHERE q.id = ANY(v_picked_ids)
    ORDER BY random()
  ) rows;

  RETURN jsonb_build_object(
    'grade_id', v_grade_id,
    'lesson_id', p_lesson_id,
    'current_week', v_current_week,
    'max_week', CASE WHEN v_used_fallback THEN v_current_week ELSE v_max_week END,
    'all_caught_up', false,
    'used_fallback', v_used_fallback,
    'questions', v_questions
  );
END;
$function$;

REVOKE ALL ON FUNCTION public.get_random_unsolved_questions(integer, bigint) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.get_random_unsolved_questions(integer, bigint) TO authenticated;

CREATE OR REPLACE FUNCTION public.start_random_mix_session(
  p_client_id uuid,
  p_grade_id bigint,
  p_question_ids bigint[],
  p_lesson_id bigint DEFAULT NULL
)
RETURNS bigint
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_session_id bigint;
BEGIN
  IF auth.uid() IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  IF p_question_ids IS NULL OR array_length(p_question_ids, 1) IS NULL THEN
    RETURN NULL;
  END IF;

  IF array_length(p_question_ids, 1) > 20 THEN
    RAISE EXCEPTION 'Too many questions in random mix session';
  END IF;

  INSERT INTO public.test_sessions (
    user_id,
    unit_id,
    lesson_id,
    grade_id,
    client_id,
    question_ids,
    settings
  )
  VALUES (
    auth.uid(),
    NULL,
    p_lesson_id,
    p_grade_id,
    p_client_id,
    p_question_ids,
    jsonb_build_object('type', 'random_mix')
  )
  RETURNING id INTO v_session_id;

  INSERT INTO public.test_session_questions (test_session_id, question_id, order_no)
  SELECT
    v_session_id,
    q.question_id,
    q.ord::integer
  FROM unnest(p_question_ids) WITH ORDINALITY AS q(question_id, ord);

  RETURN v_session_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.start_random_mix_session(uuid, bigint, bigint[], bigint) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.start_random_mix_session(uuid, bigint, bigint[], bigint) TO authenticated;
