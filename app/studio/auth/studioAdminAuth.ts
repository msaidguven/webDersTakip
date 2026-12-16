import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createClient } from '@/utils/supabase/server';

export interface StudioAdminSessionResult {
  authenticated: boolean;
  isAdmin: boolean;
  isReadOnly: boolean;
  userId?: string;
}

/**
 * Server Component (RSC) guard for `/studio` and draft previews in `/studio/izle/[id]`.
 */
export async function getStudioAdminSession(): Promise<StudioAdminSessionResult> {
  try {
    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return { authenticated: false, isAdmin: false, isReadOnly: false };
    }

    const { data: profile } = await supabase
      .from('profiles')
      .select('role, is_banned')
      .eq('id', user.id)
      .maybeSingle();

    const row = profile as { role: string | null; is_banned?: boolean | null } | null;
    if (row?.is_banned) {
      return { authenticated: true, isAdmin: false, isReadOnly: false, userId: user.id };
    }

    return {
      authenticated: true,
      isAdmin: row?.role === 'admin',
      isReadOnly: user.app_metadata?.read_only === true,
      userId: user.id,
    };
  } catch {
    return { authenticated: false, isAdmin: false, isReadOnly: false };
  }
}

/**
 * Route Handler guard for all `/api/studio/*` endpoints.
 * - Blocks unauthenticated requests (401) and non-admin users (403).
 * - Blocks read-only demo admin accounts on mutating or paid AI/TTS generation endpoints unless `allowReadOnly` is true.
 */
export async function requireStudioAdmin(options?: { allowReadOnly?: boolean }) {
  const admin = await requireAdmin();
  if (!admin.ok) {
    return admin;
  }

  const isReadOnly = admin.user.app_metadata?.read_only === true;
  if (isReadOnly && !options?.allowReadOnly) {
    return {
      ok: false as const,
      response: NextResponse.json(
        { error: 'Bu demo hesabı salt okunurdur; stüdyo üretim, güncelleme veya silme işlemi yapılamaz.' },
        { status: 403, headers: { 'x-demo-readonly': 'write' } }
      ),
    };
  }

  return { ok: true as const, user: admin.user, isReadOnly };
}
