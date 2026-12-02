import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { getQuestionsByIds } from '@/app/src/lib/quizQuestions';

const MAX_NOTEBOOK_TEST = 15;

// Soru Defterim (Favorilerim / Yapamadıklarım) ekranından tek tıkla mini tekrar testi başlatır.
// mode=wrong → son cevabı yanlış veya sık yanlış yapılan sorular (user_question_stats)
// mode=saved → öğrencinin yıldızladığı/kaydettiği sorular (student_saved_items)
export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });
  }

  const mode = request.nextUrl.searchParams.get('mode') === 'saved' ? 'saved' : 'wrong';
  const lessonName = request.nextUrl.searchParams.get('lesson') || null;
  const { data: profile } = await supabase.from('profiles').select('grade_id').eq('id', user.id).maybeSingle();
  const gradeId = (profile as { grade_id: number | null } | null)?.grade_id ?? null;

  let candidateIds: number[] = [];

  if (mode === 'wrong') {
    const { data, error } = await supabase.rpc('get_my_wrong_questions', {
      p_grade_id: gradeId,
      p_limit: 80,
    });
    if (error) {
      return NextResponse.json({ error: 'Sorular yüklenemedi' }, { status: 500 });
    }
    const rows = (data as { question_id: number; lesson_name: string | null }[] | null) ?? [];
    const filtered = lessonName ? rows.filter((r) => r.lesson_name === lessonName) : rows;
    candidateIds = filtered.slice(0, MAX_NOTEBOOK_TEST).map((r) => Number(r.question_id));
  } else {
    const { data, error } = await supabase.rpc('get_my_saved_items');
    if (error) {
      return NextResponse.json({ error: 'Kaydedilen sorular yüklenemedi' }, { status: 500 });
    }
    type Row = {
      kind: string;
      lesson_name: string | null;
      question_payload?: { question_id?: number | string } | null;
    };
    const rows = ((data as Row[] | null) ?? []).filter((r) => r.kind === 'question' && r.question_payload?.question_id);
    const filtered = lessonName ? rows.filter((r) => r.lesson_name === lessonName) : rows;
    candidateIds = filtered
      .slice(0, MAX_NOTEBOOK_TEST)
      .map((r) => Number(r.question_payload!.question_id));
  }

  const questions = candidateIds.length > 0 ? await getQuestionsByIds(candidateIds) : [];
  // Klasik olmayan (interaktif çözülebilir) soruları öncele, ama hiçbiri yoksa tamamını dön
  const interactive = questions.filter((q) => q.type !== 'classical');
  const finalQuestions = interactive.length > 0 ? interactive : questions;

  return NextResponse.json({ questions: finalQuestions, gradeId });
}
