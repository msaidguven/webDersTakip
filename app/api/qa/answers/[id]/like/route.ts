import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

const DAILY_LIKE_LIMIT = 200;

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const answerId = Number(id);
  if (!Number.isFinite(answerId) || answerId <= 0) {
    return NextResponse.json({ error: 'Geçersiz cevap kimliği.' }, { status: 400 });
  }

  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Faydalı olarak işaretlemek için giriş yapmalısın.' }, { status: 401 });
  }

  const service = createServiceClient();

  const { data: answer } = await service
    .from('qa_answers')
    .select('id, status, helpful_count')
    .eq('id', answerId)
    .eq('status', 'published')
    .maybeSingle();

  if (!answer) {
    return NextResponse.json({ error: 'Cevap bulunamadı.' }, { status: 404 });
  }

  const { data: existing } = await service
    .from('qa_answer_likes')
    .select('answer_id')
    .eq('answer_id', answerId)
    .eq('user_id', user.id)
    .maybeSingle();

  let helpful = false;
  if (existing) {
    const { error: delErr } = await service
      .from('qa_answer_likes')
      .delete()
      .eq('answer_id', answerId)
      .eq('user_id', user.id);
    if (delErr) return NextResponse.json({ error: delErr.message }, { status: 500 });
    helpful = false;
  } else {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count: recentLikes } = await service
      .from('qa_answer_likes')
      .select('answer_id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .gte('created_at', since);
    if ((recentLikes ?? 0) >= DAILY_LIKE_LIMIT) {
      return NextResponse.json({ error: 'Bugün çok fazla tepki verdin, yarın tekrar deneyebilirsin.' }, { status: 429 });
    }

    const { error: insErr } = await service
      .from('qa_answer_likes')
      .insert({ answer_id: answerId, user_id: user.id });
    if (insErr && insErr.code !== '23505') {
      return NextResponse.json({ error: insErr.message }, { status: 500 });
    }
    helpful = true;
  }

  const { data: updated } = await service
    .from('qa_answers')
    .select('helpful_count')
    .eq('id', answerId)
    .maybeSingle();

  return NextResponse.json({
    ok: true,
    helpful,
    helpfulCount: (updated?.helpful_count as number | undefined) ?? 0,
  });
}
