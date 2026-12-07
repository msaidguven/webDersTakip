-- Haftalık Sıralama Faz 2: Kalıcı Podyum (İlk 3) ve İlk 10 Anlık Görüntüleri (2026-12-07).
-- 1) weekly_podium_snapshots: Kapanmış haftaların (week_start < bu hafta) kesinleşmiş
--    sıralaması (kullanıcı kararı: ekranda görünen seed'li sıralama baz alınır).
-- 2) get_weekly_real_counts(p_week_start): Cron / backfill için o haftadaki gerçek
--    öğrenci soru sayılarını döndürür (yalnız service_role).
-- 3) get_my_podium_stats(): İlerlemem sayfasındaki rozetler için girişli kullanıcının
--    toplam ilk 3 (podyum), ilk 10 ve en iyi derece bilgisini döndürür.
-- 4) get_public_profile(p_slug): Üye profil kartına weekly_podium_count ve weekly_top10_count ekler.

CREATE TABLE IF NOT EXISTS public.weekly_podium_snapshots (
  week_start date NOT NULL,
  user_id uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  rank integer NOT NULL CHECK (rank >= 1),
  total_questions integer NOT NULL CHECK (total_questions > 0),
  created_at timestamp with time zone NOT NULL DEFAULT now(),
  PRIMARY KEY (week_start, user_id)
);

CREATE INDEX IF NOT EXISTS idx_weekly_podium_snapshots_user_rank
  ON public.weekly_podium_snapshots (user_id, rank);

ALTER TABLE public.weekly_podium_snapshots ENABLE ROW LEVEL SECURITY;
-- Doğrudan tablo erişimi kapalı; okuma SECURITY DEFINER RPC'ler üzerinden, yazma service_role ile yapılır.

CREATE OR REPLACE FUNCTION public.get_weekly_real_counts(p_week_start date)
RETURNS TABLE (
  user_id uuid,
  total_questions integer
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
  SELECT
    a.user_id,
    COUNT(*)::integer AS total_questions
  FROM public.test_session_answers a
  JOIN public.profiles p ON p.id = a.user_id
  WHERE a.user_id IS NOT NULL
    AND (a.created_at AT TIME ZONE 'Europe/Istanbul')::date >= p_week_start
    AND (a.created_at AT TIME ZONE 'Europe/Istanbul')::date < (p_week_start + 7)
    AND p.role IN ('student', 'admin')
    AND NOT p.is_banned
  GROUP BY a.user_id
  HAVING COUNT(*) > 0
  ORDER BY COUNT(*) DESC, a.user_id;
$function$;

REVOKE ALL ON FUNCTION public.get_weekly_real_counts(date) FROM public;
REVOKE ALL ON FUNCTION public.get_weekly_real_counts(date) FROM anon;
REVOKE ALL ON FUNCTION public.get_weekly_real_counts(date) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.get_weekly_real_counts(date) TO service_role;

CREATE OR REPLACE FUNCTION public.get_my_podium_stats()
RETURNS TABLE (
  podium_count integer,
  top10_count integer,
  best_rank integer
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_user_id uuid := auth.uid();
BEGIN
  IF v_user_id IS NULL THEN
    RAISE EXCEPTION 'Authentication required';
  END IF;

  RETURN QUERY
  SELECT
    COUNT(*) FILTER (WHERE s.rank <= 3)::integer AS podium_count,
    COUNT(*) FILTER (WHERE s.rank <= 10)::integer AS top10_count,
    MIN(s.rank)::integer AS best_rank
  FROM public.weekly_podium_snapshots s
  WHERE s.user_id = v_user_id;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_my_podium_stats() FROM public;
REVOKE ALL ON FUNCTION public.get_my_podium_stats() FROM anon;
GRANT EXECUTE ON FUNCTION public.get_my_podium_stats() TO authenticated;

DROP FUNCTION IF EXISTS public.get_public_profile(text);

CREATE FUNCTION public.get_public_profile(p_slug text)
RETURNS TABLE (
  display_name text,
  avatar_url text,
  grade_name text,
  member_since date,
  current_streak integer,
  longest_streak integer,
  active_days integer,
  weekly_questions integer,
  total_questions integer,
  week_active_days boolean[],
  favorite_lesson text,
  viewer_weekly_questions integer,
  clap_count integer,
  fire_count integer,
  rival_count integer,
  my_reaction text,
  weekly_podium_count integer,
  weekly_top10_count integer,
  is_public boolean,
  is_me boolean
)
LANGUAGE plpgsql
STABLE
SECURITY DEFINER
SET search_path = public
AS $function$
DECLARE
  v_viewer uuid := auth.uid();
  v_target uuid;
  v_today date := (now() AT TIME ZONE 'Europe/Istanbul')::date;
  v_week_start date := date_trunc('week', now() AT TIME ZONE 'Europe/Istanbul')::date;
  v_week_start_ts timestamp with time zone := (v_week_start::timestamp AT TIME ZONE 'Europe/Istanbul');
  v_week_end_ts timestamp with time zone := ((v_week_start + 7)::timestamp AT TIME ZONE 'Europe/Istanbul');
BEGIN
  IF p_slug IS NULL OR p_slug !~ '^[A-Za-z0-9]{12}$' THEN
    RETURN;
  END IF;

  SELECT p.id INTO v_target
  FROM public.profiles p
  WHERE p.public_slug = p_slug
    AND NOT p.is_banned
    AND p.role IN ('student', 'admin')
    AND (p.public_profile OR (v_viewer IS NOT NULL AND p.id = v_viewer));

  IF v_target IS NULL THEN
    RETURN;
  END IF;

  RETURN QUERY
  WITH days AS (
    SELECT DISTINCT (a.created_at AT TIME ZONE 'Europe/Istanbul')::date AS d
    FROM public.test_session_answers a
    WHERE a.user_id = v_target
  ),
  islands AS (
    SELECT d, d - (ROW_NUMBER() OVER (ORDER BY d))::integer AS grp FROM days
  ),
  island_lengths AS (
    SELECT grp, MAX(d) AS last_day, COUNT(*)::integer AS len
    FROM islands
    GROUP BY grp
  ),
  last_island AS (
    SELECT il.last_day, il.len
    FROM island_lengths il
    ORDER BY il.last_day DESC
    LIMIT 1
  ),
  streak_totals AS (
    SELECT
      (SELECT COUNT(*)::integer FROM days) AS total_days,
      (SELECT COALESCE(MAX(il.len), 0)::integer FROM island_lengths il) AS max_streak
  ),
  counts AS (
    SELECT
      COUNT(*)::integer AS total_q,
      COUNT(*) FILTER (WHERE a.created_at >= v_week_start_ts AND a.created_at < v_week_end_ts)::integer AS weekly_q
    FROM public.test_session_answers a
    WHERE a.user_id = v_target
  ),
  fav_lesson AS (
    SELECT l.name AS lesson_name
    FROM public.test_session_answers a
    JOIN public.questions q ON q.id = a.question_id
    JOIN public.topics tp ON tp.id = q.topic_id
    JOIN public.units un ON un.id = tp.unit_id
    JOIN public.lessons l ON l.id = un.lesson_id
    WHERE a.user_id = v_target
    GROUP BY l.id, l.name
    ORDER BY COUNT(*) DESC, l.id ASC
    LIMIT 1
  ),
  viewer_counts AS (
    SELECT
      CASE
        WHEN v_viewer IS NULL THEN NULL
        WHEN v_viewer = v_target THEN NULL
        ELSE (
          SELECT COUNT(*)::integer
          FROM public.test_session_answers a
          WHERE a.user_id = v_viewer
            AND a.created_at >= v_week_start_ts
            AND a.created_at < v_week_end_ts
        )
      END AS viewer_q
  ),
  reaction_totals AS (
    SELECT
      COUNT(*) FILTER (WHERE pr.reaction = 'clap')::integer AS claps,
      COUNT(*) FILTER (WHERE pr.reaction = 'fire')::integer AS fires,
      COUNT(*) FILTER (WHERE pr.reaction = 'rival')::integer AS rivals,
      MAX(pr.reaction) FILTER (WHERE v_viewer IS NOT NULL AND pr.sender_user_id = v_viewer) AS mine
    FROM public.profile_reactions pr
    WHERE pr.target_user_id = v_target
  ),
  podium_totals AS (
    SELECT
      COUNT(*) FILTER (WHERE s.rank <= 3)::integer AS podium_cnt,
      COUNT(*) FILTER (WHERE s.rank <= 10)::integer AS top10_cnt
    FROM public.weekly_podium_snapshots s
    WHERE s.user_id = v_target
  )
  SELECT
    public.leaderboard_display_name(p.full_name, p.nickname, p.use_nickname),
    CASE WHEN v_viewer IS NOT NULL THEN p.avatar_url END,
    g.name,
    (u.created_at AT TIME ZONE 'Europe/Istanbul')::date,
    CASE WHEN li.last_day >= v_today - 1 THEN li.len ELSE 0 END,
    st.max_streak,
    st.total_days,
    c.weekly_q,
    c.total_q,
    ARRAY(
      SELECT EXISTS (SELECT 1 FROM days WHERE d = v_week_start + offs)
      FROM generate_series(0, 6) AS offs
    ),
    fl.lesson_name,
    vc.viewer_q,
    rt.claps,
    rt.fires,
    rt.rivals,
    rt.mine,
    pt.podium_cnt,
    pt.top10_cnt,
    p.public_profile,
    (v_viewer IS NOT NULL AND p.id = v_viewer)
  FROM public.profiles p
  LEFT JOIN public.grades g ON g.id = p.grade_id
  LEFT JOIN auth.users u ON u.id = p.id
  CROSS JOIN counts c
  CROSS JOIN streak_totals st
  CROSS JOIN viewer_counts vc
  CROSS JOIN reaction_totals rt
  CROSS JOIN podium_totals pt
  LEFT JOIN last_island li ON true
  LEFT JOIN fav_lesson fl ON true
  WHERE p.id = v_target;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_public_profile(text) FROM public;
GRANT EXECUTE ON FUNCTION public.get_public_profile(text) TO anon, authenticated;
