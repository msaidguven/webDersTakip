-- Aylık sıralama RPC'si (2026-12-07): verilen takvim ayının (p_month_start = ayın 1'i)
-- ilk 100 öğrencisini soru sayısına göre döndürür. Gizlilik, rol ve avatar kuralları
-- get_weekly_leaderboard (leaderboard_avatars.sql) ile birebir aynıdır.

CREATE OR REPLACE FUNCTION public.get_monthly_leaderboard(p_month_start date)
RETURNS TABLE (
  rank integer,
  display_name text,
  total_questions integer,
  is_me boolean,
  public_slug text,
  avatar_url text
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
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
  WITH monthly_counts AS (
    SELECT a.user_id, COUNT(*)::integer AS total_questions
    FROM public.test_session_answers a
    WHERE a.user_id IS NOT NULL
      AND a.created_at >= (v_month_start::timestamp AT TIME ZONE 'Europe/Istanbul')
      AND a.created_at < (v_month_end::timestamp AT TIME ZONE 'Europe/Istanbul')
    GROUP BY a.user_id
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

REVOKE ALL ON FUNCTION public.get_monthly_leaderboard(date) FROM public;
REVOKE ALL ON FUNCTION public.get_monthly_leaderboard(date) FROM anon;
GRANT EXECUTE ON FUNCTION public.get_monthly_leaderboard(date) TO authenticated;
