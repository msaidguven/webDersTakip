-- Günün Sorusu (girişli öğrenci) çözümlerini:
--   1. user_question_stats (SRS / Tekrar / Yapamadıklarım / Ustalık) tablosuna işler,
--   2. Liderlik tablosu RPC'lerine (get_weekly_leaderboard, get_monthly_leaderboard,
--      get_public_weekly_top_students) dahil eder.
-- 2026-12-29

-- 1. Girişli öğrencinin Günün Sorusu cevabını user_question_stats'a anlık işleyen trigger.
--    sync_user_question_stats_on_answer ile birebir aynı SRS/ustalık kademelerini kullanır.
CREATE OR REPLACE FUNCTION public.sync_user_question_stats_on_daily_answer()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_grade_id bigint;
BEGIN
  IF NEW.user_id IS NULL THEN
    RETURN NEW;
  END IF;

  SELECT u.grade_id INTO v_grade_id
  FROM public.questions q
  JOIN public.topics t ON t.id = q.topic_id
  JOIN public.units u ON u.id = t.unit_id
  WHERE q.id = NEW.question_id;

  IF v_grade_id IS NULL THEN
    SELECT p.grade_id INTO v_grade_id
    FROM public.profiles p
    WHERE p.id = NEW.user_id;
  END IF;

  IF v_grade_id IS NULL THEN
    RETURN NEW;
  END IF;

  INSERT INTO public.user_question_stats (
    user_id,
    question_id,
    grade_id,
    last_answer_correct,
    last_answer_at,
    total_attempts,
    correct_attempts,
    wrong_attempts,
    next_review_at,
    created_at,
    updated_at,
    current_streak,
    best_streak,
    is_mastered,
    mastered_at
  )
  VALUES (
    NEW.user_id,
    NEW.question_id,
    v_grade_id,
    NEW.is_correct,
    NEW.created_at,
    1,
    CASE WHEN NEW.is_correct THEN 1 ELSE 0 END,
    CASE WHEN NEW.is_correct THEN 0 ELSE 1 END,
    now() + (CASE WHEN NEW.is_correct = false THEN interval '1 day' ELSE interval '3 day' END),
    now(),
    now(),
    CASE WHEN NEW.is_correct = true THEN 1 ELSE 0 END,
    CASE WHEN NEW.is_correct = true THEN 1 ELSE 0 END,
    false,
    NULL
  )
  ON CONFLICT (user_id, question_id, grade_id)
  DO UPDATE SET
    last_answer_correct = EXCLUDED.last_answer_correct,
    last_answer_at      = EXCLUDED.last_answer_at,
    total_attempts      = user_question_stats.total_attempts + 1,
    correct_attempts    = CASE
                            WHEN EXCLUDED.last_answer_correct
                            THEN user_question_stats.correct_attempts + 1
                            ELSE user_question_stats.correct_attempts
                          END,
    wrong_attempts      = CASE
                            WHEN EXCLUDED.last_answer_correct
                            THEN user_question_stats.wrong_attempts
                            ELSE user_question_stats.wrong_attempts + 1
                          END,
    next_review_at      = now() + (
      CASE
        WHEN EXCLUDED.last_answer_correct = false THEN interval '1 day'
        ELSE
          CASE
            WHEN user_question_stats.current_streak = 0 THEN interval '3 day'
            WHEN user_question_stats.current_streak = 1 THEN interval '7 day'
            WHEN user_question_stats.current_streak = 2 THEN interval '15 days'
            WHEN user_question_stats.current_streak = 3 THEN interval '33 days'
            WHEN user_question_stats.current_streak = 4 THEN interval '60 days'
            ELSE interval '90 days'
          END
      END
    ),
    current_streak = CASE
      WHEN EXCLUDED.last_answer_correct = true
      THEN user_question_stats.current_streak + 1
      ELSE 0
    END,
    best_streak = CASE
      WHEN EXCLUDED.last_answer_correct = true
      THEN GREATEST(
        user_question_stats.best_streak,
        user_question_stats.current_streak + 1
      )
      ELSE user_question_stats.best_streak
    END,
    is_mastered = CASE
      WHEN EXCLUDED.last_answer_correct = true
           AND (user_question_stats.current_streak + 1) >= 3
      THEN true
      WHEN EXCLUDED.last_answer_correct = false
      THEN false
      ELSE user_question_stats.is_mastered
    END,
    mastered_at = CASE
      WHEN user_question_stats.is_mastered = false
           AND EXCLUDED.last_answer_correct = true
           AND (user_question_stats.current_streak + 1) >= 3
      THEN now()
      WHEN EXCLUDED.last_answer_correct = false
      THEN NULL
      ELSE user_question_stats.mastered_at
    END,
    updated_at = now();

  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.sync_user_question_stats_on_daily_answer() FROM public, anon, authenticated;

-- Trigger henüz yoksa geçmiş girişli daily_question_answers kayıtlarından yalnızca
-- user_question_stats'ta hiç kaydı olmayanları güvenle ekle (çift sayım yok).
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_trigger
    WHERE tgname = 'trg_sync_user_question_stats_on_daily_answer'
      AND tgrelid = 'public.daily_question_answers'::regclass
  ) THEN
    INSERT INTO public.user_question_stats (
      user_id,
      question_id,
      grade_id,
      last_answer_correct,
      last_answer_at,
      total_attempts,
      correct_attempts,
      wrong_attempts,
      next_review_at,
      created_at,
      updated_at,
      current_streak,
      best_streak,
      is_mastered,
      mastered_at
    )
    SELECT DISTINCT ON (dqa.user_id, dqa.question_id, COALESCE(u.grade_id, p.grade_id))
      dqa.user_id,
      dqa.question_id,
      COALESCE(u.grade_id, p.grade_id) AS grade_id,
      dqa.is_correct,
      dqa.created_at,
      1,
      CASE WHEN dqa.is_correct THEN 1 ELSE 0 END,
      CASE WHEN dqa.is_correct THEN 0 ELSE 1 END,
      dqa.created_at + (CASE WHEN dqa.is_correct = false THEN interval '1 day' ELSE interval '3 day' END),
      now(),
      now(),
      CASE WHEN dqa.is_correct THEN 1 ELSE 0 END,
      CASE WHEN dqa.is_correct THEN 1 ELSE 0 END,
      false,
      NULL
    FROM public.daily_question_answers dqa
    JOIN public.questions q ON q.id = dqa.question_id
    LEFT JOIN public.topics t ON t.id = q.topic_id
    LEFT JOIN public.units u ON u.id = t.unit_id
    LEFT JOIN public.profiles p ON p.id = dqa.user_id
    WHERE dqa.user_id IS NOT NULL
      AND COALESCE(u.grade_id, p.grade_id) IS NOT NULL
    ORDER BY dqa.user_id, dqa.question_id, COALESCE(u.grade_id, p.grade_id), dqa.created_at DESC
    ON CONFLICT (user_id, question_id, grade_id) DO NOTHING;
  END IF;
END $$;

DROP TRIGGER IF EXISTS trg_sync_user_question_stats_on_daily_answer ON public.daily_question_answers;
CREATE TRIGGER trg_sync_user_question_stats_on_daily_answer
  AFTER INSERT ON public.daily_question_answers
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_user_question_stats_on_daily_answer();

-- 2. Liderlik tablosu RPC'leri: test_session_answers + daily_question_answers (girişli).
CREATE OR REPLACE FUNCTION public.get_weekly_leaderboard(p_week_start date)
RETURNS TABLE(rank integer, display_name text, total_questions integer, is_me boolean, public_slug text, avatar_url text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  RETURN QUERY
  WITH combined AS (
    SELECT a.user_id
    FROM public.test_session_answers a
    WHERE a.user_id IS NOT NULL
      AND (a.created_at AT TIME ZONE 'Europe/Istanbul')::date >= p_week_start
      AND (a.created_at AT TIME ZONE 'Europe/Istanbul')::date < (p_week_start + 7)
    UNION ALL
    SELECT d.user_id
    FROM public.daily_question_answers d
    WHERE d.user_id IS NOT NULL
      AND d.question_date >= p_week_start
      AND d.question_date < (p_week_start + 7)
  ),
  weekly_counts AS (
    SELECT c.user_id, COUNT(*)::integer AS total_questions
    FROM combined c
    GROUP BY c.user_id
  )
  SELECT
    (ROW_NUMBER() OVER (ORDER BY w.total_questions DESC, w.user_id))::integer AS rank,
    public.leaderboard_display_name(p.full_name, p.nickname, p.use_nickname) AS display_name,
    w.total_questions,
    (w.user_id = v_user_id) AS is_me,
    CASE WHEN p.public_profile OR w.user_id = v_user_id THEN p.public_slug END AS public_slug,
    CASE WHEN p.public_profile OR w.user_id = v_user_id THEN p.avatar_url END AS avatar_url
  FROM weekly_counts w
  JOIN public.profiles p ON p.id = w.user_id
  WHERE w.total_questions > 0
    AND ((p.role IN ('student', 'admin') AND NOT p.is_banned) OR w.user_id = v_user_id)
  ORDER BY w.total_questions DESC, w.user_id
  LIMIT 100;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_monthly_leaderboard(p_month_start date)
RETURNS TABLE(rank integer, display_name text, total_questions integer, is_me boolean, public_slug text, avatar_url text)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
  v_month_start date := date_trunc('month', p_month_start)::date;
  v_month_end date := (date_trunc('month', p_month_start) + interval '1 month')::date;
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  RETURN QUERY
  WITH combined AS (
    SELECT a.user_id
    FROM public.test_session_answers a
    WHERE a.user_id IS NOT NULL
      AND a.created_at >= (v_month_start::timestamp AT TIME ZONE 'Europe/Istanbul')
      AND a.created_at < (v_month_end::timestamp AT TIME ZONE 'Europe/Istanbul')
    UNION ALL
    SELECT d.user_id
    FROM public.daily_question_answers d
    WHERE d.user_id IS NOT NULL
      AND d.question_date >= v_month_start
      AND d.question_date < v_month_end
  ),
  monthly_counts AS (
    SELECT c.user_id, COUNT(*)::integer AS total_questions
    FROM combined c
    GROUP BY c.user_id
  )
  SELECT
    (ROW_NUMBER() OVER (ORDER BY m.total_questions DESC, m.user_id))::integer AS rank,
    public.leaderboard_display_name(p.full_name, p.nickname, p.use_nickname) AS display_name,
    m.total_questions,
    (m.user_id = v_user_id) AS is_me,
    CASE WHEN p.public_profile OR m.user_id = v_user_id THEN p.public_slug END AS public_slug,
    CASE WHEN p.public_profile OR m.user_id = v_user_id THEN p.avatar_url END AS avatar_url
  FROM monthly_counts m
  JOIN public.profiles p ON p.id = m.user_id
  WHERE m.total_questions > 0
    AND ((p.role IN ('student', 'admin') AND NOT p.is_banned) OR m.user_id = v_user_id)
  ORDER BY m.total_questions DESC, m.user_id
  LIMIT 100;
END;
$function$;

CREATE OR REPLACE FUNCTION public.get_public_weekly_top_students(p_limit integer DEFAULT 5)
RETURNS TABLE(rank integer, display_name text, total_questions integer)
LANGUAGE plpgsql
STABLE SECURITY DEFINER
SET search_path TO 'public'
AS $function$
DECLARE
  v_week_start date := date_trunc('week', now() AT TIME ZONE 'Europe/Istanbul')::date;
  v_limit integer := LEAST(GREATEST(COALESCE(p_limit, 5), 1), 20);
BEGIN
  RETURN QUERY
  WITH combined AS (
    SELECT a.user_id
    FROM public.test_session_answers a
    WHERE a.user_id IS NOT NULL
      AND a.created_at >= (v_week_start::timestamp AT TIME ZONE 'Europe/Istanbul')
      AND a.created_at < ((v_week_start + 7)::timestamp AT TIME ZONE 'Europe/Istanbul')
    UNION ALL
    SELECT d.user_id
    FROM public.daily_question_answers d
    WHERE d.user_id IS NOT NULL
      AND d.question_date >= v_week_start
      AND d.question_date < (v_week_start + 7)
  ),
  weekly_counts AS (
    SELECT c.user_id, COUNT(*)::integer AS total_questions
    FROM combined c
    GROUP BY c.user_id
  )
  SELECT
    (ROW_NUMBER() OVER (ORDER BY w.total_questions DESC, w.user_id))::integer,
    public.leaderboard_display_name(p.full_name, p.nickname, p.use_nickname),
    w.total_questions
  FROM weekly_counts w
  JOIN public.profiles p ON p.id = w.user_id
  WHERE p.role IN ('student', 'admin')
    AND NOT p.is_banned
    AND w.total_questions > 0
  ORDER BY w.total_questions DESC, w.user_id
  LIMIT v_limit;
END;
$function$;
