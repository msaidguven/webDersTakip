-- Yalnızca admin (role = 'admin' ve banlı değil) gizli profilleri de /uye/<slug> sayfasında görebilir.
-- Öğrenci, öğretmen ve anon kullanıcılar için gizli profiller kapalı kalmaya devam eder.

CREATE OR REPLACE FUNCTION public.get_public_profile(p_slug text)
 RETURNS TABLE(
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
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_viewer uuid := auth.uid();
  v_is_admin boolean := false;
  v_target uuid;
  v_today date := (now() AT TIME ZONE 'Europe/Istanbul')::date;
  v_week_start date := date_trunc('week', now() AT TIME ZONE 'Europe/Istanbul')::date;
  v_week_start_ts timestamp with time zone := (v_week_start::timestamp AT TIME ZONE 'Europe/Istanbul');
  v_week_end_ts timestamp with time zone := ((v_week_start + 7)::timestamp AT TIME ZONE 'Europe/Istanbul');
BEGIN
  IF p_slug IS NULL OR p_slug !~ '^[A-Za-z0-9]{12}$' THEN
    RETURN;
  END IF;

  IF v_viewer IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1
      FROM public.profiles ap
      WHERE ap.id = v_viewer
        AND ap.role = 'admin'
        AND NOT ap.is_banned
    ) INTO v_is_admin;
  END IF;

  SELECT p.id INTO v_target
  FROM public.profiles p
  WHERE p.public_slug = p_slug
    AND NOT p.is_banned
    AND p.role IN ('student', 'admin')
    AND (p.public_profile OR (v_viewer IS NOT NULL AND p.id = v_viewer) OR v_is_admin);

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

CREATE OR REPLACE FUNCTION public.get_public_saved_items(p_slug text)
 RETURNS TABLE(
  id bigint,
  kind text,
  grade_name text,
  lesson_name text,
  unit_title text,
  topic_title text,
  section_heading text,
  excerpt text,
  href text,
  is_public boolean,
  created_at timestamp with time zone,
  question_payload jsonb
)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_viewer uuid := auth.uid();
  v_is_admin boolean := false;
  v_target uuid;
  v_is_owner boolean := false;
BEGIN
  IF p_slug IS NULL OR p_slug !~ '^[A-Za-z0-9]{12}$' THEN
    RETURN;
  END IF;

  IF v_viewer IS NOT NULL THEN
    SELECT EXISTS (
      SELECT 1
      FROM public.profiles ap
      WHERE ap.id = v_viewer
        AND ap.role = 'admin'
        AND NOT ap.is_banned
    ) INTO v_is_admin;
  END IF;

  SELECT p.id INTO v_target
  FROM public.profiles p
  WHERE p.public_slug = p_slug
    AND NOT p.is_banned
    AND p.role IN ('student', 'admin')
    AND (p.public_profile OR (v_viewer IS NOT NULL AND p.id = v_viewer) OR v_is_admin);

  IF v_target IS NULL THEN
    RETURN;
  END IF;

  v_is_owner := (v_viewer IS NOT NULL AND v_viewer = v_target);

  RETURN QUERY
  SELECT
    s.id,
    s.kind,
    g.name AS grade_name,
    l.name AS lesson_name,
    u.title AS unit_title,
    t.title AS topic_title,
    s.section_heading,
    CASE
      WHEN s.kind = 'question' THEN COALESCE(s.excerpt, left(regexp_replace(COALESCE(q.question_text, ''), '\*+', '', 'g'), 280))
      ELSE s.excerpt
    END AS excerpt,
    CASE
      WHEN s.kind = 'question' THEN
        CASE
          WHEN g.slug IS NOT NULL AND l.slug IS NOT NULL AND u.slug IS NOT NULL AND t.slug IS NOT NULL
            THEN '/soru-bankasi/' || g.slug || '/' || l.slug || '/' || u.slug || '/' || t.slug || '?soru=' || s.question_id
          ELSE '/soru/' || s.question_id
        END
      ELSE
        CASE
          WHEN g.slug IS NOT NULL AND l.slug IS NOT NULL AND u.slug IS NOT NULL AND t.slug IS NOT NULL
            THEN '/' || g.slug || '/' || l.slug || '/' || u.slug || '/' || t.slug
                 || CASE WHEN s.section_anchor IS NOT NULL AND s.section_anchor <> '' THEN '#' || s.section_anchor ELSE '' END
          ELSE '/ders'
        END
    END AS href,
    s.is_public,
    s.created_at,
    CASE
      WHEN s.kind = 'question' AND q.id IS NOT NULL THEN
        jsonb_build_object(
          'question_id', q.id,
          'question_type',
            CASE
              WHEN q.svg_content IS NOT NULL THEN 'other'
              WHEN q.question_type_id IN (1, 2) AND EXISTS (
                SELECT 1 FROM public.question_choices qc WHERE qc.question_id = q.id
              ) THEN 'multiple_choice'
              WHEN q.question_type_id = 3 AND position('_____' in COALESCE(q.question_text, '')) > 0 AND EXISTS (
                SELECT 1 FROM public.question_blank_options qbo WHERE qbo.question_id = q.id
              ) THEN 'blank'
              WHEN q.question_type_id = 4 THEN 'classical'
              ELSE 'other'
            END,
          'question_text', q.question_text,
          'passage', qp.body,
          'solution_text', q.solution_text,
          'model_answer', qcl.model_answer,
          'choices',
            CASE
              WHEN q.svg_content IS NOT NULL THEN '[]'::jsonb
              WHEN q.question_type_id IN (1, 2) THEN COALESCE(
                (
                  SELECT jsonb_agg(
                    jsonb_build_object(
                      'id', qc.id,
                      'text', qc.choice_text,
                      'is_correct', qc.is_correct
                    )
                    ORDER BY qc.id
                  )
                  FROM public.question_choices qc
                  WHERE qc.question_id = q.id
                ),
                '[]'::jsonb
              )
              WHEN q.question_type_id = 3 AND position('_____' in COALESCE(q.question_text, '')) > 0 THEN COALESCE(
                (
                  SELECT jsonb_agg(
                    jsonb_build_object(
                      'id', qbo.id,
                      'text', qbo.option_text,
                      'is_correct', qbo.is_correct
                    )
                    ORDER BY qbo.order_no, qbo.id
                  )
                  FROM public.question_blank_options qbo
                  WHERE qbo.question_id = q.id
                ),
                '[]'::jsonb
              )
              ELSE '[]'::jsonb
            END,
          'srs',
            CASE
              WHEN v_viewer IS NOT NULL AND uqs.question_id IS NOT NULL THEN
                jsonb_build_object(
                  'last_answer_correct', uqs.last_answer_correct,
                  'last_answer_at', uqs.last_answer_at,
                  'next_review_at', uqs.next_review_at,
                  'selected_option_id', last_ans.selected_option_id
                )
              ELSE NULL
            END
        )
      ELSE NULL
    END AS question_payload
  FROM public.student_saved_items s
  LEFT JOIN public.questions q ON q.id = s.question_id AND q.is_active = true
  LEFT JOIN public.question_passages qp ON qp.id = q.passage_id
  LEFT JOIN public.question_classical qcl ON qcl.question_id = q.id
  LEFT JOIN public.topics t ON t.id = COALESCE(s.topic_id, q.topic_id)
  LEFT JOIN public.units u ON u.id = t.unit_id
  LEFT JOIN public.lessons l ON l.id = u.lesson_id
  LEFT JOIN public.grades g ON g.id = u.grade_id
  LEFT JOIN LATERAL (
    SELECT st.question_id, st.last_answer_correct, st.last_answer_at, st.next_review_at
    FROM public.user_question_stats st
    WHERE v_viewer IS NOT NULL
      AND s.kind = 'question'
      AND q.id IS NOT NULL
      AND st.user_id = v_viewer
      AND st.question_id = q.id
    ORDER BY st.last_answer_at DESC NULLS LAST
    LIMIT 1
  ) uqs ON true
  LEFT JOIN LATERAL (
    SELECT a.selected_option_id
    FROM public.test_session_answers a
    WHERE v_viewer IS NOT NULL
      AND s.kind = 'question'
      AND q.id IS NOT NULL
      AND a.user_id = v_viewer
      AND a.question_id = q.id
    ORDER BY a.created_at DESC
    LIMIT 1
  ) last_ans ON true
  WHERE s.user_id = v_target
    AND (v_is_owner OR v_is_admin OR s.is_public = true)
  ORDER BY s.created_at DESC
  LIMIT 100;
END;
$function$;

REVOKE ALL ON FUNCTION public.get_public_saved_items(text) FROM public;
GRANT EXECUTE ON FUNCTION public.get_public_saved_items(text) TO anon, authenticated;
