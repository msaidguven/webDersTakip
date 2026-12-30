import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { deleteQaImageFromR2ByUrl } from '@/app/src/lib/qaImageUpload';

export async function DELETE(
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
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 });

  const service = createServiceClient();
  const [{ data: answer }, { data: profile }] = await Promise.all([
    service
      .from('qa_answers')
      .select('id, question_id, author_id, image_url, status, is_accepted')
      .eq('id', answerId)
      .maybeSingle(),
    service.from('profiles').select('role').eq('id', user.id).maybeSingle(),
  ]);

  if (!answer || answer.status === 'deleted') {
    return NextResponse.json({ error: 'Cevap bulunamadı.' }, { status: 404 });
  }

  const { data: question } = await service
    .from('qa_questions')
    .select('id, author_id, accepted_answer_id')
    .eq('id', answer.question_id)
    .maybeSingle();

  const isAdmin = profile?.role === 'admin';
  const isAnswerAuthor = answer.author_id === user.id;
  const isQuestionAuthor = Boolean(question && question.author_id === user.id);

  if (!isAdmin && !isAnswerAuthor && !isQuestionAuthor) {
    return NextResponse.json({ error: 'Bu cevabı silme yetkin yok.' }, { status: 403 });
  }

  await deleteQaImageFromR2ByUrl(answer.image_url as string | null);

  const { error } = await service
    .from('qa_answers')
    .update({ status: 'deleted', image_url: null, is_accepted: false })
    .eq('id', answerId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { count: remaining } = await service
    .from('qa_answers')
    .select('id', { count: 'exact', head: true })
    .eq('question_id', answer.question_id)
    .eq('status', 'published');

  const questionUpdate: { answer_count: number; accepted_answer_id?: null } = {
    answer_count: remaining ?? 0,
  };
  if (question && question.accepted_answer_id === answerId) {
    questionUpdate.accepted_answer_id = null;
  }

  await service.from('qa_questions').update(questionUpdate).eq('id', answer.question_id);

  return NextResponse.json({ ok: true });
}
