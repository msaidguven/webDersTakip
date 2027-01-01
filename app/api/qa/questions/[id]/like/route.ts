import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

const DAILY_LIKE_LIMIT = 200;

export async function POST(
  _request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const questionId = Number(id);
  if (!Number.isFinite(questionId) || questionId <= 0) {
    return NextResponse.json({ error: 'Geçersiz soru kimliği.' }, { status: 400 });
  }

  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Beğenmek için giriş yapmalısın.' }, { status: 401 });
  }

  const service = createServiceClient();

  const { data: question } = await service
    .from('qa_questions')
    .select('id, status, like_count')
    .eq('id', questionId)
    .eq('status', 'published')
    .maybeSingle();

  if (!question) {
    return NextResponse.json({ error: 'Soru bulunamadı.' }, { status: 404 });
  }

  const { data: existing } = await service
    .from('qa_question_likes')
    .select('question_id')
    .eq('question_id', questionId)
    .eq('user_id', user.id)
    .maybeSingle();

  let liked = false;
  if (existing) {
    const { error: delErr } = await service
      .from('qa_question_likes')
      .delete()
      .eq('question_id', questionId)
      .eq('user_id', user.id);
    if (delErr) return NextResponse.json({ error: delErr.message }, { status: 500 });
    liked = false;
  } else {
    const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
    const { count: recentLikes } = await service
      .from('qa_question_likes')
      .select('question_id', { count: 'exact', head: true })
      .eq('user_id', user.id)
      .gte('created_at', since);
    if ((recentLikes ?? 0) >= DAILY_LIKE_LIMIT) {
      return NextResponse.json({ error: 'Bugün çok fazla beğeni yaptın, yarın tekrar deneyebilirsin.' }, { status: 429 });
    }

    const { error: insErr } = await service
      .from('qa_question_likes')
      .insert({ question_id: questionId, user_id: user.id });
    if (insErr && insErr.code !== '23505') {
      return NextResponse.json({ error: insErr.message }, { status: 500 });
    }
    liked = true;
  }

  const { data: updated } = await service
    .from('qa_questions')
    .select('like_count')
    .eq('id', questionId)
    .maybeSingle();

  return NextResponse.json({
    ok: true,
    liked,
    likeCount: (updated?.like_count as number | undefined) ?? 0,
  });
}
