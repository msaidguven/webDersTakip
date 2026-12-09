-- Supabase Security Advisor (rls_disabled_in_public) uyarısını gidermek için
-- public şemasında RLS'i kapalı kalan 4 tabloda Row Level Security etkinleştirilir.

-- 1. Dahili sistem/idempotency tabloları: dış istemci (anon/authenticated) erişimi tamamen kapalı.
ALTER TABLE public.function_usage ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.function_usage FROM anon, authenticated;

ALTER TABLE public.processed_test_sessions ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.processed_test_sessions FROM anon, authenticated;

-- 2. question_outcomes: müfredat soru-kazanım eşleşmeleri herkesçe okunabilir,
-- yalnızca admin/teacher (ve RLS'i bypass eden service_role) yazabilir/silebilir.
ALTER TABLE public.question_outcomes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "question_outcomes_public_read" ON public.question_outcomes;
CREATE POLICY "question_outcomes_public_read"
  ON public.question_outcomes
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "question_outcomes_admin_teacher_write" ON public.question_outcomes;
CREATE POLICY "question_outcomes_admin_teacher_write"
  ON public.question_outcomes
  FOR ALL
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role IN ('admin', 'teacher')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = auth.uid()
        AND p.role IN ('admin', 'teacher')
    )
  );

-- 3. topic_content_slides: konu slayt özetleri herkesçe okunabilir,
-- yalnızca admin (ve service_role) yazabilir/güncelleyebilir/silebilir.
ALTER TABLE public.topic_content_slides ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "topic_content_slides_public_read" ON public.topic_content_slides;
CREATE POLICY "topic_content_slides_public_read"
  ON public.topic_content_slides
  FOR SELECT
  TO anon, authenticated
  USING (true);

DROP POLICY IF EXISTS "topic_content_slides_admin_write" ON public.topic_content_slides;
CREATE POLICY "topic_content_slides_admin_write"
  ON public.topic_content_slides
  FOR ALL
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());
