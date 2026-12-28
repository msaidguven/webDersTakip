-- Günün Sorusu çözümlerini (girişli + misafir) global soru istatistiğine (question_public_stats)
-- ve girişli öğrencinin kendi profil / günlük hedef / seri / İlerlemem istatistiklerine dahil eder.
-- 2026-12-29

-- 1. Öğrencinin kendi daily_question_answers satırlarını (dashboardStreak, profileStats,
--    get_my_daily_activity) okuyabilmesi için yalnızca SELECT policy.
--    INSERT/UPDATE/DELETE hâlâ kapalı: sadece submit_daily_question_answer RPC'si yazar.
DROP POLICY IF EXISTS "daily_question_answers_select_own" ON public.daily_question_answers;
CREATE POLICY "daily_question_answers_select_own"
  ON public.daily_question_answers
  FOR SELECT
  USING (auth.uid() = user_id);

-- Öğrenci bazlı tarih/istatistik sorguları için kısmi indeks.
CREATE INDEX IF NOT EXISTS daily_question_answers_user_created_idx
  ON public.daily_question_answers (user_id, created_at)
  WHERE user_id IS NOT NULL;

-- 2. Hem girişli hem misafir Günün Sorusu çözümlerini question_public_stats'a atomik ekle.
CREATE OR REPLACE FUNCTION public.sync_question_public_stats_on_daily_answer()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  INSERT INTO public.question_public_stats (question_id, attempt_count, correct_count, like_count, updated_at)
  VALUES (
    NEW.question_id,
    1,
    CASE WHEN NEW.is_correct THEN 1 ELSE 0 END,
    0,
    now()
  )
  ON CONFLICT (question_id) DO UPDATE SET
    attempt_count = public.question_public_stats.attempt_count + 1,
    correct_count = public.question_public_stats.correct_count + CASE WHEN NEW.is_correct THEN 1 ELSE 0 END,
    updated_at = now();

  RETURN NEW;
END;
$function$;

REVOKE ALL ON FUNCTION public.sync_question_public_stats_on_daily_answer() FROM public, anon, authenticated;

-- Trigger henüz yoksa geçmiş daily_question_answers kayıtlarını bir kez backfill et
-- (migration tekrar çalıştırılırsa çift saymaması için kontrol edilir).
DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1
    FROM pg_trigger
    WHERE tgname = 'trg_sync_question_public_stats_on_daily_answer'
      AND tgrelid = 'public.daily_question_answers'::regclass
  ) THEN
    INSERT INTO public.question_public_stats (question_id, attempt_count, correct_count, like_count, updated_at)
    SELECT
      dqa.question_id,
      count(*)::integer AS attempt_count,
      count(*) FILTER (WHERE dqa.is_correct)::integer AS correct_count,
      0,
      now()
    FROM public.daily_question_answers dqa
    INNER JOIN public.questions q ON q.id = dqa.question_id
    GROUP BY dqa.question_id
    ON CONFLICT (question_id) DO UPDATE SET
      attempt_count = public.question_public_stats.attempt_count + EXCLUDED.attempt_count,
      correct_count = public.question_public_stats.correct_count + EXCLUDED.correct_count,
      updated_at = now();
  END IF;
END $$;

DROP TRIGGER IF EXISTS trg_sync_question_public_stats_on_daily_answer ON public.daily_question_answers;
CREATE TRIGGER trg_sync_question_public_stats_on_daily_answer
  AFTER INSERT ON public.daily_question_answers
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_question_public_stats_on_daily_answer();

-- 3. İlerlemem gün bazlı aktivite RPC'si: test_session_answers + daily_question_answers (kendi satırları).
CREATE OR REPLACE FUNCTION public.get_my_daily_activity()
RETURNS TABLE (day date, answered integer, correct integer)
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public
AS $$
  WITH combined AS (
    SELECT
      (a.created_at AT TIME ZONE 'Europe/Istanbul')::date AS day,
      a.is_correct
    FROM public.test_session_answers a
    WHERE a.user_id = auth.uid()
    UNION ALL
    SELECT
      d.question_date AS day,
      d.is_correct
    FROM public.daily_question_answers d
    WHERE d.user_id = auth.uid()
  )
  SELECT
    day,
    count(*)::integer AS answered,
    count(*) FILTER (WHERE is_correct)::integer AS correct
  FROM combined
  GROUP BY 1
  ORDER BY 1;
$$;

REVOKE ALL ON FUNCTION public.get_my_daily_activity() FROM public, anon;
GRANT EXECUTE ON FUNCTION public.get_my_daily_activity() TO authenticated;
