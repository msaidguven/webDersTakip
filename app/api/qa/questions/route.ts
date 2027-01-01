import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { moderateQaSubmission } from '@/app/src/lib/qaModeration';
import { processQaImageToWebp, uploadQaImageToR2 } from '@/app/src/lib/qaImageUpload';

const DAILY_QUESTION_LIMIT = 5;
const MIN_BODY_LEN = 5;
const MAX_BODY_LEN = 600;

type JoinedProfile = {
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  public_profile?: boolean | null;
  public_slug?: string | null;
} | null;
type JoinedRef = { id: number; name: string; slug: string | null } | null;

function pickOne<T>(val: T | T[] | null | undefined): T | null {
  if (!val) return null;
  return Array.isArray(val) ? val[0] ?? null : val;
}

function displayNameOf(profile: JoinedProfile): string {
  return profile?.username?.trim() || profile?.full_name?.trim() || 'Öğrenci';
}

function publicSlugOf(
  profile: JoinedProfile,
  authorId: string,
  viewerId: string,
  viewerIsAdmin: boolean
): string | null {
  if (!profile?.public_slug) return null;
  if (profile.public_profile || authorId === viewerId || viewerIsAdmin) {
    return profile.public_slug;
  }
  return null;
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const tab = sp.get('tab') || 'unanswered';
  const gradeIdParam = sp.get('gradeId');
  const lessonIdParam = sp.get('lessonId');
  const limitParam = Number(sp.get('limit') || 30);
  const limit = Number.isFinite(limitParam) ? Math.min(Math.max(limitParam, 1), 50) : 30;

  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Soru & Cevap alanını görmek için giriş yapmalısın.' }, { status: 401 });
  }

  const service = createServiceClient();

  const userId = user.id;

  let query = service
    .from('qa_questions')
    .select(
      `id, author_id, grade_id, lesson_id, topic_id, category, body, image_url, status, admin_approved, accepted_answer_id, answer_count, like_count, created_at,
       profiles!qa_questions_author_id_fkey(username, full_name, avatar_url, public_profile, public_slug),
       grades!qa_questions_grade_id_fkey(id, name, slug),
       lessons!qa_questions_lesson_id_fkey(id, name, slug)`
    )
    .eq('status', 'published');

  if (tab === 'mine' && userId) {
    query = query.eq('author_id', userId);
  } else if (tab === 'pending_review') {
    query = query.eq('admin_approved', false);
  } else if (tab === 'unanswered') {
    query = query.eq('answer_count', 0);
  }

  const gradeId = gradeIdParam ? Number(gradeIdParam) : null;
  if (gradeId && Number.isFinite(gradeId)) query = query.eq('grade_id', gradeId);
  if (lessonIdParam === 'general') {
    query = query.eq('category', 'general');
  } else {
    const lessonId = lessonIdParam ? Number(lessonIdParam) : null;
    if (lessonId && Number.isFinite(lessonId)) query = query.eq('lesson_id', lessonId);
  }

  // Admin yetkisi yalnızca pending_review sekmesinde erişimi engellediği için diğer sekmelerde
  // profil, soru listesi, cevap sayımı ve beğeni sorgularını paralel çalıştırarak sıralı ağ turlarını azaltıyoruz.
  let isAdmin = false;
  if (tab === 'pending_review') {
    const { data: viewerProfile } = await service
      .from('profiles')
      .select('role, is_banned')
      .eq('id', user.id)
      .maybeSingle();
    isAdmin = viewerProfile?.role === 'admin' && !viewerProfile?.is_banned;
    if (!isAdmin) {
      return NextResponse.json({ error: 'Bu liste için admin yetkisi gerekli.' }, { status: 403 });
    }
  }

  const [viewerProfileRes, questionsRes, ansRowsRes, myLikesRes] = await Promise.all([
    tab === 'pending_review'
      ? Promise.resolve(null)
      : service.from('profiles').select('role, is_banned').eq('id', user.id).maybeSingle(),
    query.order('created_at', { ascending: false }).limit(limit),
    service.from('qa_answers').select('question_id').eq('status', 'published'),
    service.from('qa_question_likes').select('question_id').eq('user_id', userId),
  ]);

  if (tab !== 'pending_review') {
    const viewerProfile = viewerProfileRes?.data;
    isAdmin = viewerProfile?.role === 'admin' && !viewerProfile?.is_banned;
  }

  const { data, error } = questionsRes;
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const actualAnswerCounts = new Map<number, number>();
  for (const a of ansRowsRes.data || []) {
    const qid = a.question_id as number;
    actualAnswerCounts.set(qid, (actualAnswerCounts.get(qid) ?? 0) + 1);
  }
  const likedQuestionIds = new Set<number>();
  for (const l of myLikesRes.data || []) {
    likedQuestionIds.add(l.question_id as number);
  }

  const items = (data || []).map((row) => {
    const profile = pickOne(row.profiles as JoinedProfile | JoinedProfile[]);
    const grade = pickOne(row.grades as JoinedRef | JoinedRef[]);
    const lesson = pickOne(row.lessons as JoinedRef | JoinedRef[]);
    const qid = row.id as number;
    const authorId = row.author_id as string;
    return {
      id: qid,
      authorId,
      authorName: displayNameOf(profile),
      authorAvatarUrl: profile?.avatar_url ?? null,
      authorPublicSlug: publicSlugOf(profile, authorId, userId, isAdmin),
      gradeId: row.grade_id as number,
      gradeName: grade?.name ?? '',
      lessonId: (row.lesson_id as number | null) ?? null,
      lessonName: row.category === 'general' ? 'Genel / Motivasyon' : lesson?.name ?? 'Genel',
      category: (row.category as string) === 'general' ? 'general' : 'lesson',
      topicId: (row.topic_id as number | null) ?? null,
      body: row.body as string,
      imageUrl: (row.image_url as string | null) ?? null,
      acceptedAnswerId: (row.accepted_answer_id as number | null) ?? null,
      answerCount: actualAnswerCounts.get(qid) ?? 0,
      likeCount: (row.like_count as number | null) ?? 0,
      likedByMe: likedQuestionIds.has(qid),
      adminApproved: Boolean(row.admin_approved),
      createdAt: row.created_at as string,
    };
  });

  return NextResponse.json({ items });
}

export async function POST(request: NextRequest) {
  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();
  if (!user) {
    return NextResponse.json({ error: 'Soru sormak için giriş yapmalısın.' }, { status: 401 });
  }

  let bodyText = '';
  let gradeId = 0;
  let lessonIdRaw = '';
  let imageFile: File | null = null;

  const contentType = request.headers.get('content-type') || '';
  if (contentType.includes('multipart/form-data')) {
    const formData = await request.formData();
    bodyText = String(formData.get('body') || '').trim();
    gradeId = Number(formData.get('gradeId'));
    lessonIdRaw = String(formData.get('lessonId') || '').trim();
    const maybeFile = formData.get('image');
    if (maybeFile instanceof File && maybeFile.size > 0) {
      imageFile = maybeFile;
    }
  } else {
    const json = (await request.json().catch(() => null)) as {
      body?: string;
      gradeId?: number;
      lessonId?: number | string;
    } | null;
    bodyText = String(json?.body || '').trim();
    gradeId = Number(json?.gradeId);
    lessonIdRaw = String(json?.lessonId || '').trim();
  }

  const isGeneral = lessonIdRaw === 'general';
  const lessonId = isGeneral ? null : Number(lessonIdRaw);

  if (!Number.isFinite(gradeId) || gradeId <= 0 || (!isGeneral && (!lessonId || !Number.isFinite(lessonId) || lessonId <= 0))) {
    return NextResponse.json({ error: 'Sınıf ve ders/kategori seçimi zorunludur.' }, { status: 400 });
  }
  if (bodyText.length < MIN_BODY_LEN || bodyText.length > MAX_BODY_LEN) {
    return NextResponse.json(
      { error: `Soru metni ${MIN_BODY_LEN} ile ${MAX_BODY_LEN} karakter arasında olmalıdır.` },
      { status: 400 }
    );
  }

  const service = createServiceClient();

  // Günlük hız sınırı kontrolü
  const since = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const { count: recentCount } = await service
    .from('qa_questions')
    .select('id', { count: 'exact', head: true })
    .eq('author_id', user.id)
    .gte('created_at', since)
    .neq('status', 'deleted');

  if ((recentCount ?? 0) >= DAILY_QUESTION_LIMIT) {
    return NextResponse.json(
      { error: `Günde en fazla ${DAILY_QUESTION_LIMIT} soru sorabilirsin. Yarın tekrar deneyebilirsin.` },
      { status: 429 }
    );
  }

  // Sınıf ve (varsa) ders adlarını doğrula
  const { data: grade } = await service.from('grades').select('id, name').eq('id', gradeId).maybeSingle();
  if (!grade) {
    return NextResponse.json({ error: 'Geçersiz sınıf seçildi.' }, { status: 400 });
  }
  let validLessonId: number | null = null;
  if (!isGeneral && lessonId) {
    const { data: lesson } = await service.from('lessons').select('id, name').eq('id', lessonId).eq('is_active', true).maybeSingle();
    if (!lesson) {
      return NextResponse.json({ error: 'Geçersiz ders seçildi.' }, { status: 400 });
    }
    validLessonId = lesson.id;
  }

  // Görsel varsa önce bellek içinde WebP'ye küçült (reddedilirse R2'ye hiç yüklenmez!)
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

  // Ücretsiz yerel güvenlik kontrolü (API kotası kullanılmaz; onay admin tarafından verilir)
  const mod = await moderateQaSubmission({
    kind: 'question',
    text: bodyText,
  });

  if (!mod.result.allowed) {
    return NextResponse.json(
      { error: mod.result.reason || 'Bu alan yalnızca ders soruları içindir.' },
      { status: 422 }
    );
  }

  let imageUrl: string | null = null;
  if (processedImage) {
    try {
      imageUrl = await uploadQaImageToR2({
        scope: 'questions',
        userId: user.id,
        buffer: processedImage.buffer,
      });
    } catch (err) {
      console.error('qa r2 upload error:', err instanceof Error ? err.message : err);
      return NextResponse.json({ error: 'Fotoğraf yüklenirken bir hata oluştu.' }, { status: 500 });
    }
  }

  const { data: inserted, error: insertError } = await service
    .from('qa_questions')
    .insert({
      author_id: user.id,
      grade_id: grade.id,
      lesson_id: validLessonId,
      category: isGeneral ? 'general' : 'lesson',
      body: bodyText,
      image_url: imageUrl,
      status: 'published',
    })
    .select('id, created_at')
    .single();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ ok: true, id: inserted.id, imageUrl, createdAt: inserted.created_at }, { status: 201 });
}
