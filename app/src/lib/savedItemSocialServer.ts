import type { createServerClient } from '@/utils/supabase/server-public';
import type { SavedItemCommentAuthor } from './savedItemSocial';

type ServiceSupabase = ReturnType<typeof createServerClient>;

export interface ProfileSnippet {
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  public_profile: boolean | null;
  public_slug: string | null;
}

export async function getSavedItemAccess(
  service: ServiceSupabase,
  itemId: number,
  viewerId: string | null
): Promise<{ id: number; user_id: string; is_public: boolean } | null> {
  const { data, error } = await service
    .from('student_saved_items')
    .select('id, user_id, is_public')
    .eq('id', itemId)
    .maybeSingle();

  if (error || !data) return null;
  const row = data as { id: number; user_id: string; is_public: boolean };
  if (!row.is_public && row.user_id !== viewerId) {
    return null;
  }
  return row;
}

export async function getViewerProfileState(
  service: ServiceSupabase,
  viewerId: string
): Promise<{ isBanned: boolean; isAdmin: boolean }> {
  const { data } = await service
    .from('profiles')
    .select('is_banned, role')
    .eq('id', viewerId)
    .maybeSingle();

  const row = data as { is_banned?: boolean | null; role?: string | null } | null;
  return {
    isBanned: Boolean(row?.is_banned),
    isAdmin: row?.role === 'admin',
  };
}

export function formatCommentAuthor(raw: ProfileSnippet | ProfileSnippet[] | null | undefined): SavedItemCommentAuthor {
  const p = Array.isArray(raw) ? raw[0] : raw;
  const rawName = (p?.username || p?.full_name || '').trim();
  const displayName = rawName || 'Öğrenci';
  const parts = displayName.split(/\s+/).filter(Boolean);
  const initials =
    parts.length >= 2
      ? `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase()
      : displayName.slice(0, 2).toUpperCase();

  return {
    displayName,
    avatarUrl: p?.avatar_url ?? null,
    initials: initials || 'Ö',
    profileHref: p?.public_profile && p?.public_slug ? `/uye/${p.public_slug}` : null,
  };
}
