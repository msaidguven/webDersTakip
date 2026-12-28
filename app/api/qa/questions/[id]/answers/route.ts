import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { moderateQaSubmission } from '@/app/src/lib/qaModeration';
import { processQaImageToWebp, uploadQaImageToR2 } from '@/app/src/lib/qaImageUpload';

const DAILY_ANSWER_LIMIT = 20;
const MIN_BODY_LEN = 2;
const MAX_BODY_LEN = 1000;

export async function POST(
  request: NextRequest,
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
    return NextResponse.json({ error: 'Cevap yazmak için giriş yapmalısın.' }, { status: 401 });
  }

  let bodyText = '';
  let imageFile: File | null = null;
  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    bodyText = String(formData.get('body') || '').trim();
    const maybeFile = formData.get('image');
    if (maybeFile instanceof File && maybeFile.size > 0) {
      imageFile = maybeFile;
    }
  } else {
    const json = (await request.json().catch(() => null)) as { body?: string } | null;
    bodyText = String(json?.body || '').trim();
  }

  if (bodyText.length < MIN_BODY_LEN || bodyText.length > MAX_BODY_LEN) {
    return NextResponse.json(
      { error: `Cevap ${MIN_BODY_LEN} ile ${MAX_BODY_LEN} karakter arasında olmalıdır.` },
      { status: 400 }
    );
  }

  const service = createServiceClient();

  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const [{ data: question }, { count: recentCount }] = await Promise.all([
    service
      .from('qa_questions')
      .select('id, status, answer_count, grade_id, lesson_id')
      .eq('id', questionId)
      .eq('status', 'published')
      .maybeSingle(),
    service
      .from('qa_answers')
      .select('id', { count: 'exact', head: true })
      .eq('author_id', user.id)
      .gte('created_at', since)
      .neq('status', 'deleted'),
  ]);

  if (!question) {
    return NextResponse.json({ error: 'Soru bulunamadı.' }, { status: 404 });
  }
  if ((recentCount ?? 0) >= DAILY_ANSWER_LIMIT) {
    return NextResponse.json(
      { error: `Günde en fazla ${DAILY_ANSWER_LIMIT} cevap yazabilirsin.` },
      { status: 429 }
    );
  }

  let processedImage: { buffer: Buffer; base64: string; sizeBytes: number } | null = null;
  if (imageFile) {
    try {
      processedImage = await processQaImageToWebp(imageFile);
    } catch (err) {
      return NextResponse.json(
        { error: err instanceof Error ? err.message : 'Fotoğraf işlenemedi.' },
        { status: 400 }
      );
    }
  }

  const mod = await moderateQaSubmission({
    kind: 'answer',
    text: bodyText,
  });

  if (!mod.result.allowed) {
    return NextResponse.json(
      { error: mod.result.reason || 'Cevap yalnızca dersle ilgili olmalıdır.' },
      { status: 422 }
    );
  }

  let imageUrl: string | null = null;
  if (processedImage) {
    try {
      imageUrl = await uploadQaImageToR2({
        scope: 'answers',
        userId: user.id,
        buffer: processedImage.buffer,
      });
    } catch (err) {
      console.error('qa answer r2 upload error:', err instanceof Error ? err.message : err);
      return NextResponse.json({ error: 'Fotoğraf yüklenirken bir hata oluştu.' }, { status: 500 });
    }
  }

  const { data: inserted, error: insertError } = await service
    .from('qa_answers')
    .insert({
      question_id: questionId,
      author_id: user.id,
      body: bodyText,
      image_url: imageUrl,
      status: 'published',
    })
    .select('id, created_at')
    .single();

  if (insertError) return NextResponse.json({ error: insertError.message }, { status: 500 });

  // Yayınlanmış cevap sayısını güncelle
  const { count: totalPublished } = await service
    .from('qa_answers')
    .select('id', { count: 'exact', head: true })
    .eq('question_id', questionId)
    .eq('status', 'published');

  await service
    .from('qa_questions')
    .update({ answer_count: totalPublished ?? question.answer_count + 1 })
    .eq('id', questionId);

  return NextResponse.json({ ok: true, id: inserted.id, imageUrl, createdAt: inserted.created_at }, { status: 201 });
}
