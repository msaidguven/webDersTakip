import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

type JoinedProfile = {
  username: string | null;
  full_name: string | null;
  avatar_url: string | null;
  public_profile?: boolean | null;
  public_slug?: string | null;
} | null;
type JoinedRef = { id: number; name: string } | null;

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

export async function GET(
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
    return NextResponse.json({ error: 'Soru detaylarını görmek için giriş yapmalısın.' }, { status: 401 });
  }

  const service = createServiceClient();
  const [{ data: viewerProfile }, { data: q, error: qErr }, { data: answers, error: aErr }] = await Promise.all([
    service.from('profiles').select('role, is_banned').eq('id', user.id).maybeSingle(),
    service
      .from('qa_questions')
      .select(
        `id, author_id, grade_id, lesson_id, category, body, image_url, admin_approved, accepted_answer_id, answer_count, like_count, created_at,
         profiles!qa_questions_author_id_fkey(username, full_name, avatar_url, public_profile, public_slug),
         grades!qa_questions_grade_id_fkey(id, name),
         lessons!qa_questions_lesson_id_fkey(id, name)`
      )
      .eq('id', questionId)
      .eq('status', 'published')
      .maybeSingle(),
    service
      .from('qa_answers')
      .select(
        `id, question_id, author_id, body, image_url, admin_approved, is_accepted, helpful_count, created_at,
         profiles!qa_answers_author_id_fkey(username, full_name, avatar_url, public_profile, public_slug)`
      )
      .eq('question_id', questionId)
      .eq('status', 'published')
      .order('is_accepted', { ascending: false })
      .order('helpful_count', { ascending: false })
      .order('created_at', { ascending: true }),
  ]);

  if (qErr) return NextResponse.json({ error: qErr.message }, { status: 500 });
  if (aErr) return NextResponse.json({ error: aErr.message }, { status: 500 });
  if (!q) return NextResponse.json({ error: 'Soru bulunamadı.' }, { status: 404 });

  const isAdmin = viewerProfile?.role === 'admin' && !viewerProfile?.is_banned;
  const qp = pickOne(q.profiles as JoinedProfile | JoinedProfile[]);
  const grade = pickOne(q.grades as JoinedRef | JoinedRef[]);
  const lesson = pickOne(q.lessons as JoinedRef | JoinedRef[]);
  const qAuthorId = q.author_id as string;

  const answerIds = (answers || []).map((a) => a.id as number);
  const [{ data: qLikeRow }, { data: aLikeRows }] = await Promise.all([
    service
      .from('qa_question_likes')
      .select('question_id')
      .eq('question_id', questionId)
      .eq('user_id', user.id)
      .maybeSingle(),
    answerIds.length > 0
      ? service
          .from('qa_answer_likes')
          .select('answer_id')
          .eq('user_id', user.id)
          .in('answer_id', answerIds)
      : Promise.resolve({ data: [] as { answer_id: number }[] }),
  ]);
  const helpfulAnswerIds = new Set((aLikeRows || []).map((l) => l.answer_id as number));

  return NextResponse.json({
    question: {
      id: q.id as number,
      authorId: qAuthorId,
      authorName: displayNameOf(qp),
      authorAvatarUrl: qp?.avatar_url ?? null,
      authorPublicSlug: publicSlugOf(qp, qAuthorId, user.id, isAdmin),
      gradeId: q.grade_id as number,
      gradeName: grade?.name ?? '',
      lessonId: (q.lesson_id as number | null) ?? null,
      lessonName: q.category === 'general' ? 'Genel / Motivasyon' : lesson?.name ?? 'Genel',
      body: q.body as string,
      imageUrl: (q.image_url as string | null) ?? null,
      acceptedAnswerId: (q.accepted_answer_id as number | null) ?? null,
      answerCount: (q.answer_count as number) ?? 0,
      likeCount: (q.like_count as number | null) ?? 0,
      likedByMe: Boolean(qLikeRow),
      adminApproved: Boolean(q.admin_approved),
      createdAt: q.created_at as string,
    },
    answers: (answers || []).map((a) => {
      const ap = pickOne(a.profiles as JoinedProfile | JoinedProfile[]);
      const aAuthorId = a.author_id as string;
      const aid = a.id as number;
      return {
        id: aid,
        authorId: aAuthorId,
        authorName: displayNameOf(ap),
        authorAvatarUrl: ap?.avatar_url ?? null,
        authorPublicSlug: publicSlugOf(ap, aAuthorId, user.id, isAdmin),
        body: a.body as string,
        imageUrl: (a.image_url as string | null) ?? null,
        isAccepted: Boolean(a.is_accepted),
        helpfulCount: (a.helpful_count as number | null) ?? 0,
        helpfulByMe: helpfulAnswerIds.has(aid),
        adminApproved: Boolean(a.admin_approved),
        createdAt: a.created_at as string,
      };
    }),
  });
}

export async function DELETE(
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
  if (!user) return NextResponse.json({ error: 'Giriş gerekli.' }, { status: 401 });

  const service = createServiceClient();
  const [{ data: q }, { data: profile }] = await Promise.all([
    service.from('qa_questions').select('id, author_id').eq('id', questionId).maybeSingle(),
    service.from('profiles').select('role').eq('id', user.id).maybeSingle(),
  ]);
  if (!q) return NextResponse.json({ error: 'Soru bulunamadı.' }, { status: 404 });

  const isAdmin = profile?.role === 'admin';
  if (q.author_id !== user.id && !isAdmin) {
    return NextResponse.json({ error: 'Bu soruyu silme yetkin yok.' }, { status: 403 });
  }

  const { error } = await service.from('qa_questions').update({ status: 'deleted' }).eq('id', questionId);
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ ok: true });
}
