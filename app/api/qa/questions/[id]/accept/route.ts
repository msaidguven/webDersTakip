import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export async function POST(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const questionId = Number(id);
  const body = (await request.json().catch(() => null)) as { answerId?: number } | null;
  const answerId = Number(body?.answerId);

  if (!Number.isFinite(questionId) || !Number.isFinite(answerId) || answerId <= 0) {
    return NextResponse.json({ error: 'Geçersiz istek.' }, { status: 400 });
  }

  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 });

  const service = createServiceClient();
  const [{ data: q }, { data: profile }] = await Promise.all([
    service.from('qa_questions').select('id, author_id').eq('id', questionId).maybeSingle(),
    service.from('profiles').select('role').eq('id', user.id).maybeSingle(),
  ]);
  if (!q) return NextResponse.json({ error: 'Soru bulunamadı.' }, { status: 404 });

  if (q.author_id !== user.id && profile?.role !== 'admin') {
    return NextResponse.json({ error: 'Yalnızca soru sahibi en iyi cevabı seçebilir.' }, { status: 403 });
  }

  await service.from('qa_answers').update({ is_accepted: false }).eq('question_id', questionId);
  const { error: aErr } = await service
    .from('qa_answers')
    .update({ is_accepted: true })
    .eq('id', answerId)
    .eq('question_id', questionId);
  if (aErr) return NextResponse.json({ error: aErr.message }, { status: 500 });

  await service.from('qa_questions').update({ accepted_answer_id: answerId }).eq('id', questionId);

  return NextResponse.json({ ok: true });
}
