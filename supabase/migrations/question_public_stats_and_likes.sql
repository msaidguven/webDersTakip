-- Sorular için global çözüm/doğruluk istatistikleri (question_public_stats) ve
-- faydalı/beğeni tepkileri (question_likes).
--
-- Tasarım kararları:
-- 1. Ayrı özet tablo (question_public_stats): Her cevapta questions satırını kilitlememek
--    ve okuma sırasında COUNT(*) maliyeti çıkarmamak için O(1) trigger/RPC ile güncellenir.
-- 2. Misafir çözümleri: record_guest_question_attempt RPC'si ile yalnızca aktif sorular
--    için ve istemci tarafında oturum/cihaz başına tekil korumayla sayılır ("Cevabı Göster" hariç).
-- 3. 3. aşama hazırlığı: attempt_count >= 10 üzerinde doğruluk oranı kısmi indeksi ve
--    like_count indeksi şimdiden oluşturulur (özel test modları veri olgunlaşınca açılacak).

CREATE TABLE IF NOT EXISTS public.question_public_stats (
  question_id bigint PRIMARY KEY REFERENCES public.questions(id) ON DELETE CASCADE,
  attempt_count integer NOT NULL DEFAULT 0,
  correct_count integer NOT NULL DEFAULT 0,
  like_count integer NOT NULL DEFAULT 0,
  updated_at timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT question_public_stats_non_negative CHECK (
    attempt_count >= 0 AND correct_count >= 0 AND like_count >= 0 AND correct_count <= attempt_count
  )
);

CREATE INDEX IF NOT EXISTS question_public_stats_attempt_idx
  ON public.question_public_stats (attempt_count DESC);

CREATE INDEX IF NOT EXISTS question_public_stats_like_idx
  ON public.question_public_stats (like_count DESC)
  WHERE like_count > 0;

CREATE INDEX IF NOT EXISTS question_public_stats_challenging_idx
  ON public.question_public_stats ((correct_count::numeric / attempt_count))
  WHERE attempt_count >= 10;

ALTER TABLE public.question_public_stats ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "question_public_stats_select_all" ON public.question_public_stats;
CREATE POLICY "question_public_stats_select_all"
  ON public.question_public_stats
  FOR SELECT
  USING (true);

-- Kullanıcı bazlı "Faydalı / Beğen" tablosu
CREATE TABLE IF NOT EXISTS public.question_likes (
  question_id bigint NOT NULL REFERENCES public.questions(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES auth.users(id) ON DELETE CASCADE,
  created_at timestamptz NOT NULL DEFAULT now(),
  PRIMARY KEY (question_id, user_id)
);

CREATE INDEX IF NOT EXISTS question_likes_user_idx
  ON public.question_likes (user_id, question_id);

ALTER TABLE public.question_likes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "question_likes_select_own" ON public.question_likes;
CREATE POLICY "question_likes_select_own"
  ON public.question_likes
  FOR SELECT
  USING (auth.uid() = user_id);

DROP POLICY IF EXISTS "question_likes_insert_own" ON public.question_likes;
CREATE POLICY "question_likes_insert_own"
  ON public.question_likes
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS "question_likes_delete_own" ON public.question_likes;
CREATE POLICY "question_likes_delete_own"
  ON public.question_likes
  FOR DELETE
  USING (auth.uid() = user_id);

-- Kayıtlı kullanıcı cevapladığında question_public_stats'ı atomik artır
CREATE OR REPLACE FUNCTION public.sync_question_public_stats_on_answer()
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

REVOKE ALL ON FUNCTION public.sync_question_public_stats_on_answer() FROM public, anon, authenticated;

DROP TRIGGER IF EXISTS trg_sync_question_public_stats_on_answer ON public.test_session_answers;
CREATE TRIGGER trg_sync_question_public_stats_on_answer
  AFTER INSERT ON public.test_session_answers
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_question_public_stats_on_answer();

-- Beğeni eklendiğinde / silindiğinde like_count'u atomik güncelle
CREATE OR REPLACE FUNCTION public.sync_question_public_stats_on_like()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  IF TG_OP = 'INSERT' THEN
    INSERT INTO public.question_public_stats (question_id, attempt_count, correct_count, like_count, updated_at)
    VALUES (NEW.question_id, 0, 0, 1, now())
    ON CONFLICT (question_id) DO UPDATE SET
      like_count = public.question_public_stats.like_count + 1,
      updated_at = now();
    RETURN NEW;
  ELSIF TG_OP = 'DELETE' THEN
    UPDATE public.question_public_stats
    SET
      like_count = GREATEST(0, like_count - 1),
      updated_at = now()
    WHERE question_id = OLD.question_id;
    RETURN OLD;
  END IF;
  RETURN NULL;
END;
$function$;

REVOKE ALL ON FUNCTION public.sync_question_public_stats_on_like() FROM public, anon, authenticated;

DROP TRIGGER IF EXISTS trg_sync_question_public_stats_on_like ON public.question_likes;
CREATE TRIGGER trg_sync_question_public_stats_on_like
  AFTER INSERT OR DELETE ON public.question_likes
  FOR EACH ROW
  EXECUTE FUNCTION public.sync_question_public_stats_on_like();

-- Misafir (anon) çözüm istatistiği kaydı
CREATE OR REPLACE FUNCTION public.record_guest_question_attempt(
  p_question_id bigint,
  p_is_correct boolean
)
RETURNS void
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $function$
BEGIN
  IF p_question_id IS NULL THEN
    RETURN;
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM public.questions q
    WHERE q.id = p_question_id AND q.is_active = true
  ) THEN
    RETURN;
  END IF;

  INSERT INTO public.question_public_stats (question_id, attempt_count, correct_count, like_count, updated_at)
  VALUES (
    p_question_id,
    1,
    CASE WHEN p_is_correct THEN 1 ELSE 0 END,
    0,
    now()
  )
  ON CONFLICT (question_id) DO UPDATE SET
    attempt_count = public.question_public_stats.attempt_count + 1,
    correct_count = public.question_public_stats.correct_count + CASE WHEN p_is_correct THEN 1 ELSE 0 END,
    updated_at = now();
END;
$function$;

REVOKE ALL ON FUNCTION public.record_guest_question_attempt(bigint, boolean) FROM public;
GRANT EXECUTE ON FUNCTION public.record_guest_question_attempt(bigint, boolean) TO anon, authenticated;

-- Geçmiş test_session_answers verisinden backfill
INSERT INTO public.question_public_stats (question_id, attempt_count, correct_count, like_count, updated_at)
SELECT
  tsa.question_id,
  count(*)::integer AS attempt_count,
  count(*) FILTER (WHERE tsa.is_correct)::integer AS correct_count,
  0,
  now()
FROM public.test_session_answers tsa
INNER JOIN public.questions q ON q.id = tsa.question_id
GROUP BY tsa.question_id
ON CONFLICT (question_id) DO UPDATE SET
  attempt_count = EXCLUDED.attempt_count,
  correct_count = EXCLUDED.correct_count,
  updated_at = now();
