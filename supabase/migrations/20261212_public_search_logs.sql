-- Genel site araması için popüler terimler ve arama analitiği tablosu (2026-12-12).
-- Her harf vuruşunda değil, yalnızca tamamlanan veya sonuca tıklanan aramalarda güncellenir.
-- Vitrine (en çok arananlar) yalnızca gerçek eşleşmesi olan (matched_count > 0 AND target_href IS NOT NULL)
-- kayıtlar çıkar; eşleşmeyen aramalar içerik boşluğu analizi için saklanır.

CREATE TABLE IF NOT EXISTS public.public_search_terms (
  normalized_term TEXT PRIMARY KEY,
  display_term TEXT NOT NULL,
  search_count BIGINT NOT NULL DEFAULT 1,
  matched_count INT NOT NULL DEFAULT 0,
  target_href TEXT,
  last_searched_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_public_search_terms_popular
  ON public.public_search_terms (search_count DESC, last_searched_at DESC)
  WHERE matched_count > 0 AND target_href IS NOT NULL;

ALTER TABLE public.public_search_terms ENABLE ROW LEVEL SECURITY;

-- Doğrudan tablo okuma/yazma kapalı; erişim yalnızca aşağıdaki SECURITY DEFINER RPC'ler üzerinden yapılır.

CREATE OR REPLACE FUNCTION public.record_public_search(
  p_normalized_term TEXT,
  p_display_term TEXT,
  p_matched_count INT DEFAULT 0,
  p_target_href TEXT DEFAULT NULL
)
RETURNS VOID
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  v_norm TEXT;
  v_disp TEXT;
  v_href TEXT;
BEGIN
  v_norm := left(trim(coalesce(p_normalized_term, '')), 80);
  v_disp := left(trim(coalesce(p_display_term, '')), 80);

  IF char_length(v_norm) < 2 OR char_length(v_disp) < 2 THEN
    RETURN;
  END IF;

  IF p_target_href IS NOT NULL AND left(trim(p_target_href), 1) = '/' THEN
    v_href := left(trim(p_target_href), 240);
  ELSE
    v_href := NULL;
  END IF;

  INSERT INTO public.public_search_terms (
    normalized_term,
    display_term,
    search_count,
    matched_count,
    target_href,
    last_searched_at
  )
  VALUES (
    v_norm,
    v_disp,
    1,
    GREATEST(coalesce(p_matched_count, 0), 0),
    v_href,
    now()
  )
  ON CONFLICT (normalized_term) DO UPDATE SET
    search_count = public.public_search_terms.search_count + 1,
    matched_count = GREATEST(public.public_search_terms.matched_count, EXCLUDED.matched_count),
    target_href = COALESCE(EXCLUDED.target_href, public.public_search_terms.target_href),
    last_searched_at = now();
END;
$$;

CREATE OR REPLACE FUNCTION public.get_popular_search_terms(p_limit INT DEFAULT 8)
RETURNS TABLE (
  display_term TEXT,
  target_href TEXT,
  search_count BIGINT
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT
    t.display_term,
    t.target_href,
    t.search_count
  FROM public.public_search_terms t
  WHERE t.matched_count > 0
    AND t.target_href IS NOT NULL
  ORDER BY t.search_count DESC, t.last_searched_at DESC
  LIMIT LEAST(GREATEST(coalesce(p_limit, 8), 1), 20);
$$;

GRANT EXECUTE ON FUNCTION public.record_public_search(TEXT, TEXT, INT, TEXT) TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_popular_search_terms(INT) TO anon, authenticated;
