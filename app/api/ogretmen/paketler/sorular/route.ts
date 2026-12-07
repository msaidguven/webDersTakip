import { NextRequest, NextResponse } from 'next/server';
import { getTeacherAccess } from '@/app/src/lib/teacherAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { listTeacherQuestionsByTopics } from '@/app/src/lib/teacherQuestionSets';

const VALID_TYPES = new Set<QuizQuestion['type']>(['multiple_choice', 'classical', 'blank', 'matching']);

export async function GET(request: NextRequest) {
  const access = await getTeacherAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.reason === 'login' ? 'Oturum gerekli' : 'Bu alan sadece öğretmenler içindir' },
      { status: access.reason === 'login' ? 401 : 403 }
    );
  }

  const sb = createServiceClient();
  const sp = request.nextUrl.searchParams;

  const topicIdsParam = sp.get('topicIds');
  if (topicIdsParam) {
    const topicIds = topicIdsParam
      .split(',')
      .map((s) => Number(s.trim()))
      .filter((n) => Number.isInteger(n) && n > 0)
      .slice(0, 15);
    if (topicIds.length === 0) {
      return NextResponse.json({ questions: [] });
    }
    const typesParam = sp.get('types');
    const types = typesParam
      ? typesParam
          .split(',')
          .map((t) => t.trim() as QuizQuestion['type'])
          .filter((t) => VALID_TYPES.has(t))
      : undefined;

    const questions = await listTeacherQuestionsByTopics(topicIds, types);
    return NextResponse.json({ questions }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const lessonId = Number(sp.get('lessonId'));
  if (Number.isInteger(lessonId) && lessonId > 0) {
    const { data: unitsData, error } = await sb
      .from('units')
      .select('id, title, order_no, topics(id, title, order_no)')
      .eq('lesson_id', lessonId)
      .order('order_no');

    if (error) return NextResponse.json({ error: 'Üniteler yüklenemedi' }, { status: 500 });

    type UnitRow = {
      id: number;
      title: string;
      order_no: number | null;
      topics: { id: number; title: string; order_no: number | null }[];
    };
    const units = ((unitsData as unknown as UnitRow[] | null) ?? []).map((u) => ({
      id: u.id,
      title: u.title,
      topics: [...(u.topics ?? [])].sort((a, b) => (a.order_no ?? 0) - (b.order_no ?? 0)),
    }));
    return NextResponse.json({ units }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const gradeId = Number(sp.get('gradeId'));
  if (Number.isInteger(gradeId) && gradeId > 0) {
    const { data: lessonsData, error } = await sb
      .from('lessons')
      .select('id, name, slug')
      .eq('grade_id', gradeId)
      .order('name');

    if (error) return NextResponse.json({ error: 'Dersler yüklenemedi' }, { status: 500 });
    return NextResponse.json({ lessons: lessonsData ?? [] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const { data: gradesData, error } = await sb
    .from('grades')
    .select('id, name, slug')
    .order('id');

  if (error) return NextResponse.json({ error: 'Sınıflar yüklenemedi' }, { status: 500 });
  return NextResponse.json({ grades: gradesData ?? [] }, { headers: { 'Cache-Control': 'private, no-store' } });
}
