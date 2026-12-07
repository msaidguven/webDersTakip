-- Admin "Üye Aktivitesi": üyelerin hangi etkileşimli dersleri kaç defa açtığı ve ne kadar ilerlediği.
-- Kaynaklar:
--   1) content_view_events (interactive_open, interactive_finish) -> açılış / bitiriş sayıları
--   2) user_interactive_lesson_progress (v3) -> tamamlanan bölüm sayısı, aktif bölüm içi ilerleme, tekrar tamamlama sayısı
--   3) interactive_lesson_progress (v1) -> adım indeksi, toplam adım, bitirme durumu
--   4) interactive_lessons -> v3 toplam bölüm sayısı (elle yazılmış dersler için API katmanında registry.ts'ten tamamlanır)
-- Yalnızca service_role çağırır; API route'ları requireAdmin() ile yetkilendirir.

CREATE INDEX IF NOT EXISTS content_view_events_user_kind_idx
  ON public.content_view_events (user_id, kind)
  WHERE user_id IS NOT NULL;

CREATE OR REPLACE FUNCTION public.admin_member_interactive_lessons(p_user_id uuid)
RETURNS TABLE (
  topic_id bigint,
  topic_title text,
  topic_slug text,
  grade_name text,
  lesson_name text,
  lesson_slug text,
  open_count integer,
  finish_count integer,
  last_opened_at timestamptz,
  v3_completed_sections integer,
  v3_total_sections integer,
  v3_has_active_step boolean,
  v3_last_section_idx integer,
  v3_completion_count integer,
  v3_last_completed_at timestamptz,
  v3_updated_at timestamptz,
  v1_step_index integer,
  v1_step_count integer,
  v1_finished boolean,
  v1_updated_at timestamptz,
  last_activity_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  WITH allowed AS (
    SELECT 1
    FROM public.profiles p
    WHERE p.id = p_user_id
      AND p.role IS DISTINCT FROM 'admin'
  ),
  ev AS (
    SELECT
      e.topic_id,
      count(*) FILTER (WHERE e.kind = 'interactive_open')::integer AS open_count,
      count(*) FILTER (WHERE e.kind = 'interactive_finish')::integer AS finish_count,
      max(e.created_at) FILTER (WHERE e.kind = 'interactive_open') AS last_opened_at,
      max(e.created_at) AS last_event_at
    FROM public.content_view_events e
    CROSS JOIN allowed
    WHERE e.user_id = p_user_id
      AND e.kind IN ('interactive_open', 'interactive_finish')
    GROUP BY e.topic_id
  ),
  v3 AS (
    SELECT
      p.topic_id,
      coalesce(cardinality(p.completed_sections), 0)::integer AS completed_sections,
      (p.section_progress IS NOT NULL AND p.section_progress <> '{}'::jsonb) AS has_active_step,
      p.last_section_idx::integer AS last_section_idx,
      p.completion_count::integer AS completion_count,
      p.last_completed_at,
      p.updated_at
    FROM public.user_interactive_lesson_progress p
    CROSS JOIN allowed
    WHERE p.user_id = p_user_id
  ),
  v1 AS (
    SELECT
      p.topic_id,
      p.step_index::integer AS step_index,
      p.step_count::integer AS step_count,
      p.finished,
      p.updated_at
    FROM public.interactive_lesson_progress p
    CROSS JOIN allowed
    WHERE p.user_id = p_user_id
  ),
  all_topics AS (
    SELECT topic_id FROM ev
    UNION
    SELECT topic_id FROM v3
    UNION
    SELECT topic_id FROM v1
  )
  SELECT
    t.id::bigint AS topic_id,
    t.title AS topic_title,
    t.slug AS topic_slug,
    g.name AS grade_name,
    le.name AS lesson_name,
    le.slug AS lesson_slug,
    coalesce(ev.open_count, 0) AS open_count,
    coalesce(ev.finish_count, 0) AS finish_count,
    ev.last_opened_at,
    v3.completed_sections AS v3_completed_sections,
    CASE
      WHEN il.lesson IS NOT NULL AND (il.lesson ? 'sections')
        THEN jsonb_array_length(il.lesson->'sections')::integer
      ELSE NULL
    END AS v3_total_sections,
    coalesce(v3.has_active_step, false) AS v3_has_active_step,
    v3.last_section_idx AS v3_last_section_idx,
    coalesce(v3.completion_count, 0) AS v3_completion_count,
    v3.last_completed_at,
    v3.updated_at AS v3_updated_at,
    v1.step_index AS v1_step_index,
    v1.step_count AS v1_step_count,
    coalesce(v1.finished, false) AS v1_finished,
    v1.updated_at AS v1_updated_at,
    GREATEST(
      coalesce(ev.last_event_at, '-infinity'::timestamptz),
      coalesce(v3.updated_at, '-infinity'::timestamptz),
      coalesce(v1.updated_at, '-infinity'::timestamptz)
    ) AS last_activity_at
  FROM all_topics a
  JOIN public.topics t ON t.id = a.topic_id
  JOIN public.units u ON u.id = t.unit_id
  JOIN public.grades g ON g.id = u.grade_id
  JOIN public.lessons le ON le.id = u.lesson_id
  LEFT JOIN public.interactive_lessons il ON il.topic_id = t.id
  LEFT JOIN ev ON ev.topic_id = t.id
  LEFT JOIN v3 ON v3.topic_id = t.id
  LEFT JOIN v1 ON v1.topic_id = t.id
  ORDER BY last_activity_at DESC;
$$;

CREATE OR REPLACE FUNCTION public.admin_recent_interactive_activity(p_limit integer DEFAULT 40)
RETURNS TABLE (
  user_id uuid,
  full_name text,
  username text,
  topic_id bigint,
  topic_title text,
  topic_slug text,
  grade_name text,
  lesson_name text,
  lesson_slug text,
  open_count integer,
  finish_count integer,
  last_opened_at timestamptz,
  v3_completed_sections integer,
  v3_total_sections integer,
  v3_has_active_step boolean,
  v3_last_section_idx integer,
  v3_completion_count integer,
  v1_step_index integer,
  v1_step_count integer,
  v1_finished boolean,
  last_activity_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = ''
AS $$
  WITH ev AS (
    SELECT
      e.user_id,
      e.topic_id,
      count(*) FILTER (WHERE e.kind = 'interactive_open')::integer AS open_count,
      count(*) FILTER (WHERE e.kind = 'interactive_finish')::integer AS finish_count,
      max(e.created_at) FILTER (WHERE e.kind = 'interactive_open') AS last_opened_at,
      max(e.created_at) AS last_event_at
    FROM public.content_view_events e
    WHERE e.user_id IS NOT NULL
      AND e.kind IN ('interactive_open', 'interactive_finish')
    GROUP BY e.user_id, e.topic_id
  ),
  v3 AS (
    SELECT
      p.user_id,
      p.topic_id,
      coalesce(cardinality(p.completed_sections), 0)::integer AS completed_sections,
      (p.section_progress IS NOT NULL AND p.section_progress <> '{}'::jsonb) AS has_active_step,
      p.last_section_idx::integer AS last_section_idx,
      p.completion_count::integer AS completion_count,
      p.updated_at
    FROM public.user_interactive_lesson_progress p
  ),
  v1 AS (
    SELECT
      p.user_id,
      p.topic_id,
      p.step_index::integer AS step_index,
      p.step_count::integer AS step_count,
      p.finished,
      p.updated_at
    FROM public.interactive_lesson_progress p
  ),
  pairs AS (
    SELECT user_id, topic_id FROM ev
    UNION
    SELECT user_id, topic_id FROM v3
    UNION
    SELECT user_id, topic_id FROM v1
  )
  SELECT
    pr.id AS user_id,
    pr.full_name,
    pr.username,
    t.id::bigint AS topic_id,
    t.title AS topic_title,
    t.slug AS topic_slug,
    g.name AS grade_name,
    le.name AS lesson_name,
    le.slug AS lesson_slug,
    coalesce(ev.open_count, 0) AS open_count,
    coalesce(ev.finish_count, 0) AS finish_count,
    ev.last_opened_at,
    v3.completed_sections AS v3_completed_sections,
    CASE
      WHEN il.lesson IS NOT NULL AND (il.lesson ? 'sections')
        THEN jsonb_array_length(il.lesson->'sections')::integer
      ELSE NULL
    END AS v3_total_sections,
    coalesce(v3.has_active_step, false) AS v3_has_active_step,
    v3.last_section_idx AS v3_last_section_idx,
    coalesce(v3.completion_count, 0) AS v3_completion_count,
    v1.step_index AS v1_step_index,
    v1.step_count AS v1_step_count,
    coalesce(v1.finished, false) AS v1_finished,
    GREATEST(
      coalesce(ev.last_event_at, '-infinity'::timestamptz),
      coalesce(v3.updated_at, '-infinity'::timestamptz),
      coalesce(v1.updated_at, '-infinity'::timestamptz)
    ) AS last_activity_at
  FROM pairs pa
  JOIN public.profiles pr ON pr.id = pa.user_id
  JOIN public.topics t ON t.id = pa.topic_id
  JOIN public.units u ON u.id = t.unit_id
  JOIN public.grades g ON g.id = u.grade_id
  JOIN public.lessons le ON le.id = u.lesson_id
  LEFT JOIN public.interactive_lessons il ON il.topic_id = t.id
  LEFT JOIN ev ON ev.user_id = pa.user_id AND ev.topic_id = pa.topic_id
  LEFT JOIN v3 ON v3.user_id = pa.user_id AND v3.topic_id = pa.topic_id
  LEFT JOIN v1 ON v1.user_id = pa.user_id AND v1.topic_id = pa.topic_id
  WHERE pr.role IS DISTINCT FROM 'admin'
    AND NOT coalesce(pr.is_test_account, false)
  ORDER BY last_activity_at DESC
  LIMIT greatest(1, least(coalesce(p_limit, 40), 200));
$$;

REVOKE ALL ON FUNCTION public.admin_member_interactive_lessons(uuid) FROM public, anon, authenticated;
REVOKE ALL ON FUNCTION public.admin_recent_interactive_activity(integer) FROM public, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_member_interactive_lessons(uuid) TO service_role;
GRANT EXECUTE ON FUNCTION public.admin_recent_interactive_activity(integer) TO service_role;
