import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

export const dynamic = 'force-dynamic';

const SLUG_RE = /^[A-Za-z0-9]{12}$/;
const ITEM_LIMIT = 20;

type JoinedQuestion = {
  id: number;
  body: string;
  status: string;
} | null;

function pickOne<T>(val: T | T[] | null | undefined): T | null {
  if (!val) return null;
  return Array.isArray(val) ? val[0] ?? null : val;
}

export async function GET(
  _request: NextRequest,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  if (!SLUG_RE.test(slug)) {
    return NextResponse.json({ error: 'Geçersiz profil kimliği.' }, { status: 400 });
  }

  const service = createServiceClient();
  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();

  let isAdmin = false;
  if (user) {
    const { data: viewerProfile } = await service
      .from('profiles')
      .select('role, is_banned')
      .eq('id', user.id)
      .maybeSingle();
    isAdmin = viewerProfile?.role === 'admin' && !viewerProfile?.is_banned;
  }

  const { data: targetProfile, error: targetError } = await service
    .from('profiles')
    .select('id, public_profile, role, is_banned')
    .eq('public_slug', slug)
    .maybeSingle();

  if (targetError || !targetProfile || targetProfile.is_banned) {
    return NextResponse.json({ questions: [], answers: [] }, { status: 404 });
  }

  if (targetProfile.role !== 'student' && targetProfile.role !== 'admin') {
    return NextResponse.json({ questions: [], answers: [] }, { status: 404 });
  }

  const isOwner = Boolean(user && user.id === targetProfile.id);
  if (!targetProfile.public_profile && !isOwner && !isAdmin) {
    return NextResponse.json({ questions: [], answers: [] }, { status: 404 });
  }

  const [questionsRes, answersRes] = await Promise.all([
    service
      .from('qa_questions')
      .select('id, body, answer_count, accepted_answer_id, created_at')
      .eq('author_id', targetProfile.id)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(ITEM_LIMIT),
    service
      .from('qa_answers')
      .select(
        'id, question_id, body, is_accepted, created_at, qa_questions!qa_answers_question_id_fkey(id, body, status)'
      )
      .eq('author_id', targetProfile.id)
      .eq('status', 'published')
      .order('created_at', { ascending: false })
      .limit(ITEM_LIMIT),
  ]);

  if (questionsRes.error || answersRes.error) {
    return NextResponse.json({ error: 'Soru-cevap kayıtları alınamadı.' }, { status: 500 });
  }

  const questions = (questionsRes.data ?? []).map((q) => ({
    id: q.id as number,
    body: q.body as string,
    answerCount: (q.answer_count as number) ?? 0,
    hasAccepted: Boolean(q.accepted_answer_id),
    createdAt: q.created_at as string,
  }));

  const answers = (answersRes.data ?? [])
    .map((a) => {
      const parent = pickOne(a.qa_questions as JoinedQuestion | JoinedQuestion[]);
      if (!parent || parent.status !== 'published') return null;
      return {
        id: a.id as number,
        questionId: parent.id,
        questionBody: parent.body,
        body: a.body as string,
        isAccepted: Boolean(a.is_accepted),
        createdAt: a.created_at as string,
      };
    })
    .filter((item): item is NonNullable<typeof item> => item !== null);

  return NextResponse.json(
    { questions, answers },
    { headers: { 'Cache-Control': 'private, no-store' } }
  );
}
