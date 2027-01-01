// app/api/soru-bankasi/unit-solved-questions/route.ts
// Giriş yapmış öğrencinin bir ünitede DAHA ÖNCE ÇÖZDÜĞÜ soruları (filter: wrong | correct | all)
// döner. Ünite sayfasındaki öğrenci karnesinde (Yanlışlarım / Doğrularım / Çözdüklerim)
// tıklandığında lazy-fetch ile çağrılır; çözülmemiş hiçbir sorunun metni/cevap anahtarı sızmaz.
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { getQuestionsByIds, getUnitQuestionPoolIds } from '@/app/src/lib/quizQuestions';
import { fetchAllRows } from '@/app/src/lib/fetchAllRows';

const ALLOWED_FILTERS = new Set(['wrong', 'correct', 'all']);

interface StatRow {
  question_id: number;
  total_attempts: number;
  correct_attempts: number;
  wrong_attempts: number;
  last_answer_correct: boolean | null;
  last_answer_at: string | null;
  is_mastered: boolean | null;
  next_review_at: string | null;
}

export async function GET(request: NextRequest) {
  const unitIdRaw = request.nextUrl.searchParams.get('unitId');
  const unitId = Number(unitIdRaw);
  if (!unitIdRaw || !Number.isInteger(unitId) || unitId <= 0) {
    return NextResponse.json({ error: 'Geçerli unitId gerekli' }, { status: 400 });
  }

  const filterRaw = request.nextUrl.searchParams.get('filter') ?? 'all';
  if (!ALLOWED_FILTERS.has(filterRaw)) {
    return NextResponse.json({ error: 'Geçerli filter gerekli (wrong | correct | all)' }, { status: 400 });
  }
  const statsOnly = request.nextUrl.searchParams.get('statsOnly') === '1';

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const serviceClient = createServiceClient();
  const poolIds = await getUnitQuestionPoolIds(serviceClient, unitId);
  if (!poolIds.length) {
    return NextResponse.json({ questions: [], stats: [] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const statRows = await fetchAllRows<StatRow>((from, to) =>
    serviceClient
      .from('user_question_stats')
      .select('question_id, total_attempts, correct_attempts, wrong_attempts, last_answer_correct, last_answer_at, is_mastered, next_review_at')
      .eq('user_id', user.id)
      .in('question_id', poolIds)
      .gt('total_attempts', 0)
      .order('question_id')
      .range(from, to)
  );

  const filtered = statRows.filter((row) => {
    if (filterRaw === 'wrong') return row.last_answer_correct === false;
    if (filterRaw === 'correct') return row.last_answer_correct !== false;
    return true;
  });

  if (statsOnly) {
    return NextResponse.json(
      { questions: [], stats: filtered },
      { headers: { 'Cache-Control': 'private, no-store' } }
    );
  }

  const ids = filtered.map((r) => r.question_id);
  const questions = ids.length ? await getQuestionsByIds(ids) : [];

  return NextResponse.json(
    { questions, stats: filtered },
    { headers: { 'Cache-Control': 'private, no-store' } }
  );
}
