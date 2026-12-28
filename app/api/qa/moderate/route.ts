import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { deleteQaImageFromR2ByUrl } from '@/app/src/lib/qaImageUpload';

export async function POST(request: NextRequest) {
  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 });

  const service = createServiceClient();
  const { data: profile } = await service.from('profiles').select('role').eq('id', user.id).maybeSingle();
  if (profile?.role !== 'admin') {
    return NextResponse.json({ error: 'Bu işlem için admin yetkisi gerekli.' }, { status: 403 });
  }

  const body = (await request.json().catch(() => null)) as {
    targetType?: string;
    targetId?: number;
    action?: string;
  } | null;

  const targetType = body?.targetType === 'answer' ? 'answer' : body?.targetType === 'question' ? 'question' : null;
  const action = body?.action === 'approve' ? 'approve' : body?.action === 'reject' ? 'reject' : null;
  const targetId = Number(body?.targetId);

  if (!targetType || !action || !Number.isFinite(targetId) || targetId <= 0) {
    return NextResponse.json({ error: 'Geçersiz istek.' }, { status: 400 });
  }

  if (targetType === 'question') {
    const { data: q } = await service
      .from('qa_questions')
      .select('id, author_id, image_url, status')
      .eq('id', targetId)
      .maybeSingle();
    if (!q) return NextResponse.json({ error: 'Soru bulunamadı.' }, { status: 404 });

    if (action === 'approve') {
      const { error } = await service
        .from('qa_questions')
        .update({ admin_approved: true })
        .eq('id', targetId);
      if (error) return NextResponse.json({ error: error.message }, { status: 500 });
      return NextResponse.json({ ok: true, action: 'approve' });
    }

    // Reddet & Sil: R2 görselini sil, kaydı silindi işaretle, kullanıcıya bildirim gönder.
    await deleteQaImageFromR2ByUrl(q.image_url as string | null);
    const { error } = await service
      .from('qa_questions')
      .update({ status: 'deleted', image_url: null })
      .eq('id', targetId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });

    const message = q.image_url
      ? 'Resim uygun görülmediği için silinmiştir.'
      : 'Paylaştığın soru uygun görülmediği için silinmiştir.';
    await service.from('notifications').insert({
      user_id: q.author_id,
      type: 'qa_moderation',
      title: 'Soru & Cevap Bildirimi',
      body: message,
      link: '/soru-cevap',
    });

    return NextResponse.json({ ok: true, action: 'reject' });
  }

  // Cevap moderasyonu
  const { data: a } = await service
    .from('qa_answers')
    .select('id, question_id, author_id, image_url, status')
    .eq('id', targetId)
    .maybeSingle();
  if (!a) return NextResponse.json({ error: 'Cevap bulunamadı.' }, { status: 404 });

  if (action === 'approve') {
    const { error } = await service
      .from('qa_answers')
      .update({ admin_approved: true })
      .eq('id', targetId);
    if (error) return NextResponse.json({ error: error.message }, { status: 500 });
    return NextResponse.json({ ok: true, action: 'approve' });
  }

  await deleteQaImageFromR2ByUrl(a.image_url as string | null);
  const { error } = await service
    .from('qa_answers')
    .update({ status: 'deleted', image_url: null, is_accepted: false })
    .eq('id', targetId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { count: remaining } = await service
    .from('qa_answers')
    .select('id', { count: 'exact', head: true })
    .eq('question_id', a.question_id)
    .eq('status', 'published');
  await service
    .from('qa_questions')
    .update({ answer_count: remaining ?? 0 })
    .eq('id', a.question_id);

  const message = a.image_url
    ? 'Resim uygun görülmediği için silinmiştir.'
    : 'Yazdığın cevap uygun görülmediği için silinmiştir.';
  await service.from('notifications').insert({
    user_id: a.author_id,
    type: 'qa_moderation',
    title: 'Soru & Cevap Bildirimi',
    body: message,
    link: '/soru-cevap',
  });

  return NextResponse.json({ ok: true, action: 'reject' });
}
