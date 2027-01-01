-- Admin API'leri (alerts, members) icin auth.users ust verisini tek DB sorgusuyla ceker.
-- supabase.auth.admin.listUsers({ page: 1, perPage: 1000 }) yerine kullanilir:
--   1) 0 Supabase Auth API istegi (Auth kotasi / auth_logs sifirlanir)
--   2) 1000 kullanici siniri yoktur
--   3) Yalnizca istenen ID'ler doner (dusuk egress)
-- Yalnizca service_role tarafindan cagrilabilir (API rotalarinda requireAdmin() sonrasinda).

CREATE OR REPLACE FUNCTION public.admin_get_auth_users_meta(p_ids uuid[])
RETURNS TABLE (
  id uuid,
  email text,
  email_confirmed_at timestamptz,
  banned_until timestamptz,
  last_sign_in_at timestamptz,
  created_at timestamptz
)
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public, auth
AS $$
  SELECT
    u.id,
    u.email::text,
    u.email_confirmed_at,
    u.banned_until,
    u.last_sign_in_at,
    u.created_at
  FROM auth.users u
  WHERE p_ids IS NOT NULL
    AND cardinality(p_ids) > 0
    AND u.id = ANY(p_ids);
$$;

REVOKE ALL ON FUNCTION public.admin_get_auth_users_meta(uuid[]) FROM PUBLIC, anon, authenticated;
GRANT EXECUTE ON FUNCTION public.admin_get_auth_users_meta(uuid[]) TO service_role;
