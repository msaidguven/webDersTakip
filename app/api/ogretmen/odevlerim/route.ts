import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import type { StudentAssignmentItem } from '@/app/src/lib/teacherClasses';

type MembershipRow = { class_id: string };
type ClassRow = { id: string; name: string };
type AssignmentRow = {
  id: string;
  class_id: string;
  title: string;
  topic_id: number | null;
  target_question_count: number;
  due_date: string | null;
  note: string | null;
  created_at: string;
};
type AnswerRow = { question_id: number | null; created_at: string };

// Faz 3: öğrencinin katıldığı sınıflardaki aktif ödevleri (şimdilik yalnız admin testi).
export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const sb = createServiceClient();
  const { data: memberships } = await sb
    .from('teacher_class_members')
    .select('class_id')
    .eq('student_id', auth.user.id);

  const classIds = ((memberships as MembershipRow[] | null) ?? []).map((m) => m.class_id);
  if (classIds.length === 0) {
    return NextResponse.json({ assignments: [] as StudentAssignmentItem[] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const [{ data: classes }, { data: rows }] = await Promise.all([
    sb.from('teacher_classes').select('id, name').in('id', classIds).eq('is_active', true),
    sb
      .from('teacher_class_assignments')
      .select('id, class_id, title, topic_id, target_question_count, due_date, note, created_at')
      .in('class_id', classIds)
      .eq('is_active', true)
      .order('created_at', { ascending: false })
      .limit(30),
  ]);

  const classNameById = new Map(((classes as ClassRow[] | null) ?? []).map((c) => [c.id, c.name]));
  const list = ((rows as AssignmentRow[] | null) ?? []).filter((r) => classNameById.has(r.class_id));
  if (list.length === 0) {
    return NextResponse.json({ assignments: [] as StudentAssignmentItem[] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const topicIds = [...new Set(list.map((r) => r.topic_id).filter((id): id is number => id != null))];
  const topicTitleById = new Map<number, string>();
  if (topicIds.length > 0) {
    const { data: topics } = await sb.from('topics').select('id, title').in('id', topicIds);
    for (const t of (topics as { id: number; title: string }[] | null) ?? []) {
      topicTitleById.set(t.id, t.title);
    }
  }

  const earliest = list.reduce((min, r) => (r.created_at < min ? r.created_at : min), list[0].created_at);
  const { data: ansRows } = await sb
    .from('test_session_answers')
    .select('question_id, created_at')
    .eq('user_id', auth.user.id)
    .gte('created_at', earliest)
    .limit(5000);

  const answers = (ansRows as AnswerRow[] | null) ?? [];
  const topicByQuestion = new Map<number, number>();
  if (topicIds.length > 0 && answers.length > 0) {
    const qIds = [...new Set(answers.map((a) => a.question_id).filter((id): id is number => id != null))];
    if (qIds.length > 0) {
      const { data: qRows } = await sb.from('questions').select('id, topic_id').in('id', qIds.slice(0, 1000));
      for (const q of (qRows as { id: number; topic_id: number | null }[] | null) ?? []) {
        if (q.topic_id != null) topicByQuestion.set(q.id, q.topic_id);
      }
    }
  }

  const assignments: StudentAssignmentItem[] = list.map((row) => {
    let solvedCount = 0;
    for (const a of answers) {
      if (a.created_at < row.created_at) continue;
      if (row.topic_id != null) {
        if (a.question_id == null || topicByQuestion.get(a.question_id) !== row.topic_id) continue;
      }
      solvedCount += 1;
    }

    return {
      id: row.id,
      classId: row.class_id,
      className: classNameById.get(row.class_id) ?? 'Sınıf',
      title: row.title,
      topicTitle: row.topic_id != null ? topicTitleById.get(row.topic_id) ?? null : null,
      targetQuestionCount: row.target_question_count,
      solvedCount,
      dueDate: row.due_date,
      note: row.note,
      createdAt: row.created_at,
    };
  });

  return NextResponse.json({ assignments }, { headers: { 'Cache-Control': 'private, no-store' } });
}
