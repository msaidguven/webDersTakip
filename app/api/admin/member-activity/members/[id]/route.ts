import { NextRequest, NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import {
  enrichInteractiveActivityRow,
  type RawInteractiveActivityRow,
} from '@/app/src/lib/adminInteractiveActivity';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const ALLOWED_DAYS = new Set([1, 7, 30, 90]);

// Üye Aktivitesi detay paneli: profil doluluğu, dönem özeti, ders bazında tablo (admin_member_detail),
// etkileşimli ders açılış/ilerleme özeti ve kayıt kaynağı (signup_method, acquisition).
export async function GET(request: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const admin = await requireAdmin();
  if (!admin.ok) return admin.response;

  const { id } = await params;
  if (!UUID_RE.test(id)) return NextResponse.json({ error: 'Geçersiz üye' }, { status: 400 });

  const daysParam = Number(request.nextUrl.searchParams.get('days'));
  const days = ALLOWED_DAYS.has(daysParam) ? daysParam : 7;

  const supabase = createServiceClient();
  const [detailRes, originRes, interactiveRes] = await Promise.all([
    supabase.rpc('admin_member_detail', { p_user_id: id, p_days: days }),
    supabase
      .from('profiles')
      .select('signup_method, acquisition, last_device_type, public_slug, public_profile')
      .eq('id', id)
      .maybeSingle(),
    supabase.rpc('admin_member_interactive_lessons', { p_user_id: id }),
  ]);

  if (detailRes.error) return NextResponse.json({ error: detailRes.error.message }, { status: 500 });
  if (!detailRes.data) return NextResponse.json({ error: 'Üye bulunamadı' }, { status: 404 });

  const interactiveLessons = ((interactiveRes.data ?? []) as RawInteractiveActivityRow[]).map(
    enrichInteractiveActivityRow,
  );

  return NextResponse.json({
    detail: {
      ...detailRes.data,
      profile: {
        ...(detailRes.data.profile ?? {}),
        signup_method: originRes.data?.signup_method ?? null,
        acquisition: originRes.data?.acquisition ?? null,
        last_device_type: originRes.data?.last_device_type ?? null,
        public_slug: originRes.data?.public_slug ?? null,
        public_profile: originRes.data?.public_profile ?? null,
      },
      interactiveLessons,
    },
  });
}
