-- Faz 1: Lise Okul Türü Çoklu Müfredat (Ortak Çekirdek + Overlay) Şema Genişletmesi
-- 1. yearly_plan_rows school_type constraint güncellemesi (imam_hatip, meslek dahil)
ALTER TABLE public.yearly_plan_rows
  DROP CONSTRAINT IF EXISTS yearly_plan_rows_school_type_check;

ALTER TABLE public.yearly_plan_rows
  ADD CONSTRAINT yearly_plan_rows_school_type_check
  CHECK (school_type = ANY (ARRAY['anadolu'::text, 'fen'::text, 'sosyal_bilimler'::text, 'imam_hatip'::text, 'meslek'::text]));

-- 2. profiles.high_school_type
ALTER TABLE public.profiles
  ADD COLUMN IF NOT EXISTS high_school_type text NULL;

ALTER TABLE public.profiles
  DROP CONSTRAINT IF EXISTS profiles_high_school_type_check;

ALTER TABLE public.profiles
  ADD CONSTRAINT profiles_high_school_type_check
  CHECK (
    high_school_type IS NULL
    OR high_school_type = ANY (ARRAY['anadolu'::text, 'fen'::text, 'sosyal_bilimler'::text, 'imam_hatip'::text, 'meslek'::text])
  );

-- 3. lessons.school_types (NULL = tüm lise türleri için ortak)
ALTER TABLE public.lessons
  ADD COLUMN IF NOT EXISTS school_types text[] NULL;

CREATE INDEX IF NOT EXISTS idx_lessons_school_types_gin
  ON public.lessons USING gin (school_types);

-- 4. outcomes.school_types & outcomes.alt_codes (kod kayması gösterimi için)
ALTER TABLE public.outcomes
  ADD COLUMN IF NOT EXISTS school_types text[] NULL;

ALTER TABLE public.outcomes
  ADD COLUMN IF NOT EXISTS alt_codes jsonb NULL;

CREATE INDEX IF NOT EXISTS idx_outcomes_school_types_gin
  ON public.outcomes USING gin (school_types);

-- 5. outcome_weeks.school_type (opsiyonel hafta farkı override'ı)
ALTER TABLE public.outcome_weeks
  ADD COLUMN IF NOT EXISTS school_type text NULL;

ALTER TABLE public.outcome_weeks
  DROP CONSTRAINT IF EXISTS outcome_weeks_school_type_check;

ALTER TABLE public.outcome_weeks
  ADD CONSTRAINT outcome_weeks_school_type_check
  CHECK (
    school_type IS NULL
    OR school_type = ANY (ARRAY['anadolu'::text, 'fen'::text, 'sosyal_bilimler'::text, 'imam_hatip'::text, 'meslek'::text])
  );

-- 6. 12. Sınıf Biyoloji & Kimya Fen Lisesi ek kazanımları ve kod kayması eşlemeleri
DO $$
DECLARE
  v_outcome_id bigint;
BEGIN
  -- 6a. 12. Sınıf Biyoloji (topic_id = 1085: Genetik Şifre ve Protein Sentezi)
  -- Mevcut ortak 12.1.2.4 Fen Lisesinde 12.1.2.5 olarak geçer
  UPDATE public.outcomes
  SET order_index = 5,
      alt_codes = COALESCE(alt_codes, '{}'::jsonb) || '{"fen": "12.1.2.5"}'::jsonb
  WHERE id = 6382
    AND topic_id = 1085;

  SELECT id INTO v_outcome_id
  FROM public.outcomes
  WHERE topic_id = 1085
    AND code = '12.1.2.4'
    AND school_types @> ARRAY['fen']::text[]
  LIMIT 1;

  IF v_outcome_id IS NULL THEN
    INSERT INTO public.outcomes (
      topic_id, code, description, order_index, curriculum_year, is_current, school_types
    ) VALUES (
      1085,
      '12.1.2.4',
      'Sentetik biyoloji uygulamalarına örnekler verir.',
      4,
      '2026-2027',
      true,
      ARRAY['fen']::text[]
    )
    RETURNING id INTO v_outcome_id;
  END IF;

  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week, school_type)
  VALUES (v_outcome_id, 12, 12, 'fen')
  ON CONFLICT (outcome_id, start_week, end_week) DO NOTHING;

  -- 6b. 12. Sınıf Biyoloji (topic_id = 1091: Bitkilerde Madde Taşınması)
  SELECT id INTO v_outcome_id
  FROM public.outcomes
  WHERE topic_id = 1091
    AND code = '12.3.2.5'
    AND school_types @> ARRAY['fen']::text[]
  LIMIT 1;

  IF v_outcome_id IS NULL THEN
    INSERT INTO public.outcomes (
      topic_id, code, description, order_index, curriculum_year, is_current, school_types
    ) VALUES (
      1091,
      '12.3.2.5',
      'Bitkilerin günlük hayatımızdaki yerini değerlendirir.',
      5,
      '2026-2027',
      true,
      ARRAY['fen']::text[]
    )
    RETURNING id INTO v_outcome_id;
  END IF;

  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week, school_type)
  VALUES (v_outcome_id, 31, 31, 'fen')
  ON CONFLICT (outcome_id, start_week, end_week) DO NOTHING;

  -- 6c. 12. Sınıf Kimya (topic_id = 1325: Anorganik ve Organik Bileşikler)
  -- Mevcut ortak 12.2.1.1 Fen Lisesinde 12.2.1.2 olarak geçer
  UPDATE public.outcomes
  SET order_index = 2,
      alt_codes = COALESCE(alt_codes, '{}'::jsonb) || '{"fen": "12.2.1.2"}'::jsonb
  WHERE id = 7194
    AND topic_id = 1325;

  SELECT id INTO v_outcome_id
  FROM public.outcomes
  WHERE topic_id = 1325
    AND code = '12.2.1.1'
    AND school_types @> ARRAY['fen']::text[]
  LIMIT 1;

  IF v_outcome_id IS NULL THEN
    INSERT INTO public.outcomes (
      topic_id, code, description, order_index, curriculum_year, is_current, school_types
    ) VALUES (
      1325,
      '12.2.1.1',
      'Anorganik ve organik bileşiklerin özelliklerini açıklar.',
      1,
      '2026-2027',
      true,
      ARRAY['fen']::text[]
    )
    RETURNING id INTO v_outcome_id;
  END IF;

  INSERT INTO public.outcome_weeks (outcome_id, start_week, end_week, school_type)
  VALUES (v_outcome_id, 12, 12, 'fen')
  ON CONFLICT (outcome_id, start_week, end_week) DO NOTHING;
END $$;
