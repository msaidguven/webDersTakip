import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export async function POST(request: NextRequest) {
  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Bildirmek için giriş yapmalısın.' }, { status: 401 });

  const body = (await request.json().catch(() => null)) as {
    targetType?: string;
    targetId?: number;
    reason?: string;
  } | null;

  const targetType = body?.targetType === 'answer' ? 'answer' : body?.targetType === 'question' ? 'question' : null;
  const targetId = Number(body?.targetId);
  const reason = String(body?.reason || '').trim().slice(0, 300);

  if (!targetType || !Number.isFinite(targetId) || targetId <= 0) {
    return NextResponse.json({ error: 'Geçersiz bildirim.' }, { status: 400 });
  }

  const service = createServiceClient();
  const { error } = await service
    .from('qa_reports')
    .upsert(
      {
        reporter_id: user.id,
        target_type: targetType,
        target_id: targetId,
        reason,
      },
      { onConflict: 'reporter_id,target_type,target_id' }
    );

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ ok: true });
}
