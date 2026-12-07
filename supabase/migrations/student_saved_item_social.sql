-- Öğrenci paylaşımları (student_saved_items) için beğeni ve yorum sistemi (2026-12-07).
-- Her paylaşım kartı (ders notu, soru, konu) kendi saved_item_id'si üzerinden beğeni ve kısa yorum alır.
-- AI @hocam/@kanka tetikleyicisi burada kullanılmaz (kota koruması).

CREATE TABLE IF NOT EXISTS public.student_saved_item_likes (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  saved_item_id bigint NOT NULL REFERENCES public.student_saved_items(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  CONSTRAINT student_saved_item_likes_uniq UNIQUE (saved_item_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_saved_item_likes_item
  ON public.student_saved_item_likes (saved_item_id);

ALTER TABLE public.student_saved_item_likes ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS saved_item_likes_select_public ON public.student_saved_item_likes;
CREATE POLICY saved_item_likes_select_public
  ON public.student_saved_item_likes
  FOR SELECT
  USING (
    EXISTS (
      SELECT 1 FROM public.student_saved_items s
      WHERE s.id = saved_item_id
        AND (s.is_public = true OR s.user_id = auth.uid())
    )
  );

DROP POLICY IF EXISTS saved_item_likes_insert_own ON public.student_saved_item_likes;
CREATE POLICY saved_item_likes_insert_own
  ON public.student_saved_item_likes
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS saved_item_likes_delete_own ON public.student_saved_item_likes;
CREATE POLICY saved_item_likes_delete_own
  ON public.student_saved_item_likes
  FOR DELETE
  USING (auth.uid() = user_id);

-- ---------------------------------------------------------------------------

CREATE TABLE IF NOT EXISTS public.student_saved_item_comments (
  id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  saved_item_id bigint NOT NULL REFERENCES public.student_saved_items(id) ON DELETE CASCADE,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  body text NOT NULL CHECK (char_length(btrim(body)) BETWEEN 2 AND 400),
  status text NOT NULL DEFAULT 'published' CHECK (status IN ('published', 'deleted')),
  created_at timestamp with time zone NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_saved_item_comments_item_created
  ON public.student_saved_item_comments (saved_item_id, status, created_at ASC);

CREATE INDEX IF NOT EXISTS idx_saved_item_comments_user
  ON public.student_saved_item_comments (user_id, created_at DESC);

ALTER TABLE public.student_saved_item_comments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS saved_item_comments_select_public ON public.student_saved_item_comments;
CREATE POLICY saved_item_comments_select_public
  ON public.student_saved_item_comments
  FOR SELECT
  USING (
    status = 'published'
    AND EXISTS (
      SELECT 1 FROM public.student_saved_items s
      WHERE s.id = saved_item_id
        AND (s.is_public = true OR s.user_id = auth.uid())
    )
  );

DROP POLICY IF EXISTS saved_item_comments_insert_own ON public.student_saved_item_comments;
CREATE POLICY saved_item_comments_insert_own
  ON public.student_saved_item_comments
  FOR INSERT
  WITH CHECK (auth.uid() = user_id);

DROP POLICY IF EXISTS saved_item_comments_delete_owner ON public.student_saved_item_comments;
CREATE POLICY saved_item_comments_delete_owner
  ON public.student_saved_item_comments
  FOR UPDATE
  USING (
    auth.uid() = user_id
    OR EXISTS (
      SELECT 1 FROM public.student_saved_items s
      WHERE s.id = saved_item_id AND s.user_id = auth.uid()
    )
  );

-- ---------------------------------------------------------------------------
-- Toplu özet RPC: tek seferde tüm kartların beğeni + yorum sayılarını getirir (N+1 önlenir)
CREATE OR REPLACE FUNCTION public.get_saved_item_social_summary(
  p_item_ids bigint[],
  p_viewer_id uuid DEFAULT NULL
)
RETURNS TABLE (
  saved_item_id bigint,
  like_count integer,
  comment_count integer,
  liked_by_me boolean
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  WITH target_ids AS (
    SELECT unnest(COALESCE(p_item_ids, ARRAY[]::bigint[])) AS id
  ),
  likes_agg AS (
    SELECT
      l.saved_item_id,
      count(*)::integer AS cnt,
      bool_or(p_viewer_id IS NOT NULL AND l.user_id = p_viewer_id) AS liked
    FROM public.student_saved_item_likes l
    JOIN target_ids t ON t.id = l.saved_item_id
    GROUP BY l.saved_item_id
  ),
  comments_agg AS (
    SELECT
      c.saved_item_id,
      count(*)::integer AS cnt
    FROM public.student_saved_item_comments c
    JOIN target_ids t ON t.id = c.saved_item_id
    WHERE c.status = 'published'
    GROUP BY c.saved_item_id
  )
  SELECT
    t.id AS saved_item_id,
    COALESCE(l.cnt, 0) AS like_count,
    COALESCE(c.cnt, 0) AS comment_count,
    COALESCE(l.liked, false) AS liked_by_me
  FROM target_ids t
  LEFT JOIN likes_agg l ON l.saved_item_id = t.id
  LEFT JOIN comments_agg c ON c.saved_item_id = t.id;
$function$;
