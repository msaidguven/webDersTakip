-- 2026-12-12: Hibrit yazılı yapısı — aktif klasik sorusu (question_type_id = 4) olan her
-- sınıf/ders/dönem-yazılı (9'ar haftalık pencereler: 1-9, 1-18, 19-27, 19-36) için exams
-- kaydını otomatik published yapar; mevcut exam_topics ve MEB senaryoları korunur.

CREATE OR REPLACE FUNCTION public.sync_auto_published_exams()
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
BEGIN
  WITH slots(term, exam_no, week_from, week_to) AS (
    VALUES
      (1::smallint, 1::smallint, 1::smallint, 9::smallint),
      (1::smallint, 2::smallint, 1::smallint, 18::smallint),
      (2::smallint, 1::smallint, 19::smallint, 27::smallint),
      (2::smallint, 2::smallint, 19::smallint, 36::smallint)
  ),
  active_classical_topics AS (
    SELECT DISTINCT
      u.grade_id,
      u.lesson_id,
      t.id AS topic_id,
      COALESCE(MIN(ow.start_week), 1) AS first_week,
      COALESCE(MAX(COALESCE(ow.end_week, ow.start_week)), 36) AS last_week
    FROM public.questions q
    JOIN public.topics t ON t.id = q.topic_id AND t.is_active = true AND NOT t.is_archived
    JOIN public.units u ON u.id = t.unit_id AND u.is_active = true
    LEFT JOIN public.outcomes o ON o.topic_id = t.id AND o.is_current = true
    LEFT JOIN public.outcome_weeks ow ON ow.outcome_id = o.id
    WHERE q.question_type_id = 4
      AND q.is_active = true
    GROUP BY u.grade_id, u.lesson_id, t.id
  ),
  needed_exams AS (
    SELECT DISTINCT
      act.grade_id,
      act.lesson_id,
      s.term,
      s.exam_no,
      s.week_from,
      s.week_to
    FROM active_classical_topics act
    JOIN slots s
      ON (s.term = 1 AND act.first_week <= s.week_to)
      OR (s.term = 2 AND act.last_week >= s.week_from AND act.first_week <= s.week_to)
  )
  INSERT INTO public.exams (grade_id, lesson_id, term, exam_no, week_from, week_to, status)
  SELECT grade_id, lesson_id, term, exam_no, week_from, week_to, 'published'
  FROM needed_exams
  ON CONFLICT (grade_id, lesson_id, term, exam_no) DO UPDATE
    SET status = 'published',
        updated_at = now()
    WHERE public.exams.status = 'draft';
END;
$$;

-- Yeni aktif klasik soru eklendiğinde ilgili sınıf/ders/dönem yazılılarını otomatik aç.
CREATE OR REPLACE FUNCTION public.trg_ensure_auto_exam_for_classical()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $$
DECLARE
  v_grade_id bigint;
  v_lesson_id bigint;
  v_first_week smallint;
  v_last_week smallint;
BEGIN
  IF NEW.question_type_id <> 4 OR NEW.is_active IS NOT TRUE THEN
    RETURN NEW;
  END IF;

  SELECT u.grade_id, u.lesson_id INTO v_grade_id, v_lesson_id
  FROM public.topics t
  JOIN public.units u ON u.id = t.unit_id
  WHERE t.id = NEW.topic_id;

  IF v_grade_id IS NULL OR v_lesson_id IS NULL THEN
    RETURN NEW;
  END IF;

  SELECT
    COALESCE(MIN(ow.start_week), 1)::smallint,
    COALESCE(MAX(COALESCE(ow.end_week, ow.start_week)), 36)::smallint
  INTO v_first_week, v_last_week
  FROM public.outcomes o
  JOIN public.outcome_weeks ow ON ow.outcome_id = o.id
  WHERE o.topic_id = NEW.topic_id AND o.is_current = true;

  INSERT INTO public.exams (grade_id, lesson_id, term, exam_no, week_from, week_to, status)
  SELECT v_grade_id, v_lesson_id, s.term, s.exam_no, s.week_from, s.week_to, 'published'
  FROM (
    VALUES
      (1::smallint, 1::smallint, 1::smallint, 9::smallint),
      (1::smallint, 2::smallint, 1::smallint, 18::smallint),
      (2::smallint, 1::smallint, 19::smallint, 27::smallint),
      (2::smallint, 2::smallint, 19::smallint, 36::smallint)
  ) AS s(term, exam_no, week_from, week_to)
  WHERE (s.term = 1 AND v_first_week <= s.week_to)
     OR (s.term = 2 AND v_last_week >= s.week_from AND v_first_week <= s.week_to)
  ON CONFLICT (grade_id, lesson_id, term, exam_no) DO UPDATE
    SET status = 'published',
        updated_at = now()
    WHERE public.exams.status = 'draft';

  RETURN NEW;
END;
$$;

DROP TRIGGER IF EXISTS trg_questions_auto_exam ON public.questions;
CREATE TRIGGER trg_questions_auto_exam
  AFTER INSERT OR UPDATE OF is_active ON public.questions
  FOR EACH ROW
  WHEN (NEW.question_type_id = 4 AND NEW.is_active = true)
  EXECUTE FUNCTION public.trg_ensure_auto_exam_for_classical();

SELECT public.sync_auto_published_exams();
