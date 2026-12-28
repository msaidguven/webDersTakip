import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import {
  isValidUuid,
  MAX_ASSIGNMENT_TITLE_LEN,
  MAX_ASSIGNMENTS_PER_CLASS,
  type TeacherClassAssignmentItem,
} from '@/app/src/lib/teacherClasses';

type AssignmentRow = {
  id: string;
  class_id: string;
  title: string;
  topic_id: number | null;
  target_question_count: number;
  due_date: string | null;
  note: string | null;
  is_active: boolean;
  created_at: string;
};

type AnswerRow = { user_id: string; question_id: number | null; created_at: string };

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ classId: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const { classId } = await params;
  if (!isValidUuid(classId)) {
    return NextResponse.json({ error: 'Geçersiz sınıf kimliği' }, { status: 400 });
  }

  const sb = createServiceClient();
  const { data: cls } = await sb
    .from('teacher_classes')
    .select('id')
    .eq('id', classId)
    .eq('teacher_id', auth.user.id)
    .maybeSingle();

  if (!cls) {
    return NextResponse.json({ error: 'Sınıf bulunamadı' }, { status: 404 });
  }

  const [{ data: assignmentRows }, { data: memberRows }] = await Promise.all([
    sb
      .from('teacher_class_assignments')
      .select('id, class_id, title, topic_id, target_question_count, due_date, note, is_active, created_at')
      .eq('class_id', classId)
      .order('created_at', { ascending: false })
      .limit(MAX_ASSIGNMENTS_PER_CLASS),
    sb
      .from('teacher_class_members')
      .select('student_id')
      .eq('class_id', classId),
  ]);

  const rows = (assignmentRows as AssignmentRow[] | null) ?? [];
  const studentIds = ((memberRows as { student_id: string }[] | null) ?? []).map((m) => m.student_id);

  if (rows.length === 0) {
    return NextResponse.json({ assignments: [] as TeacherClassAssignmentItem[] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const topicIds = [...new Set(rows.map((r) => r.topic_id).filter((id): id is number => id != null))];
  const topicTitleById = new Map<number, string>();
  if (topicIds.length > 0) {
    const { data: topics } = await sb.from('topics').select('id, title').in('id', topicIds);
    for (const t of (topics as { id: number; title: string }[] | null) ?? []) {
      topicTitleById.set(t.id, t.title);
    }
  }

  let answers: AnswerRow[] = [];
  const topicByQuestion = new Map<number, number>();
  if (studentIds.length > 0) {
    const earliest = rows.reduce((min, r) => (r.created_at < min ? r.created_at : min), rows[0].created_at);
    const { data: ansRows } = await sb
      .from('test_session_answers')
      .select('user_id, question_id, created_at')
      .in('user_id', studentIds)
      .gte('created_at', earliest)
      .limit(5000);
    answers = (ansRows as AnswerRow[] | null) ?? [];

    if (topicIds.length > 0 && answers.length > 0) {
      const qIds = [...new Set(answers.map((a) => a.question_id).filter((id): id is number => id != null))];
      if (qIds.length > 0) {
        const { data: qRows } = await sb.from('questions').select('id, topic_id').in('id', qIds.slice(0, 1000));
        for (const q of (qRows as { id: number; topic_id: number | null }[] | null) ?? []) {
          if (q.topic_id != null) topicByQuestion.set(q.id, q.topic_id);
        }
      }
    }
  }

  const assignments: TeacherClassAssignmentItem[] = rows.map((row) => {
    let completedCount = 0;
    if (studentIds.length > 0) {
      const countByUser = new Map<string, number>();
      for (const a of answers) {
        if (a.created_at < row.created_at) continue;
        if (row.topic_id != null) {
          if (a.question_id == null || topicByQuestion.get(a.question_id) !== row.topic_id) continue;
        }
        countByUser.set(a.user_id, (countByUser.get(a.user_id) ?? 0) + 1);
      }
      for (const sid of studentIds) {
        if ((countByUser.get(sid) ?? 0) >= row.target_question_count) {
          completedCount += 1;
        }
      }
    }

    return {
      id: row.id,
      classId: row.class_id,
      title: row.title,
      topicId: row.topic_id,
      topicTitle: row.topic_id != null ? topicTitleById.get(row.topic_id) ?? null : null,
      targetQuestionCount: row.target_question_count,
      dueDate: row.due_date,
      note: row.note,
      isActive: row.is_active,
      createdAt: row.created_at,
      completedCount,
      totalMembers: studentIds.length,
    };
  });

  return NextResponse.json({ assignments }, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(
  req: Request,
  { params }: { params: Promise<{ classId: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const { classId } = await params;
  if (!isValidUuid(classId)) {
    return NextResponse.json({ error: 'Geçersiz sınıf kimliği' }, { status: 400 });
  }

  let body: { title?: unknown; topicId?: unknown; targetQuestionCount?: unknown; dueDate?: unknown; note?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  const title = typeof body.title === 'string' ? body.title.trim() : '';
  if (!title || title.length > MAX_ASSIGNMENT_TITLE_LEN) {
    return NextResponse.json({ error: `Ödev başlığı 1–${MAX_ASSIGNMENT_TITLE_LEN} karakter olmalıdır` }, { status: 400 });
  }

  const rawTarget = Number(body.targetQuestionCount);
  const targetQuestionCount = Number.isInteger(rawTarget) ? Math.min(200, Math.max(1, rawTarget)) : 10;
  const topicId = typeof body.topicId === 'number' && Number.isInteger(body.topicId) && body.topicId > 0 ? body.topicId : null;
  const dueDate = typeof body.dueDate === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(body.dueDate) ? body.dueDate : null;
  const note = typeof body.note === 'string' ? body.note.trim().slice(0, 300) || null : null;

  const sb = createServiceClient();
  const { data: cls } = await sb
    .from('teacher_classes')
    .select('id')
    .eq('id', classId)
    .eq('teacher_id', auth.user.id)
    .maybeSingle();

  if (!cls) {
    return NextResponse.json({ error: 'Sınıf bulunamadı' }, { status: 404 });
  }

  const { count } = await sb
    .from('teacher_class_assignments')
    .select('id', { count: 'exact', head: true })
    .eq('class_id', classId);

  if ((count ?? 0) >= MAX_ASSIGNMENTS_PER_CLASS) {
    return NextResponse.json({ error: `Bir sınıfta en fazla ${MAX_ASSIGNMENTS_PER_CLASS} ödev olabilir` }, { status: 400 });
  }

  const { data, error } = await sb
    .from('teacher_class_assignments')
    .insert({
      class_id: classId,
      teacher_id: auth.user.id,
      title,
      topic_id: topicId,
      target_question_count: targetQuestionCount,
      due_date: dueDate,
      note,
    })
    .select('id, class_id, title, topic_id, target_question_count, due_date, note, is_active, created_at')
    .single();

  if (error || !data) {
    return NextResponse.json({ error: 'Ödev oluşturulamadı' }, { status: 500 });
  }

  return NextResponse.json({ assignment: data }, { status: 201 });
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ classId: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const { classId } = await params;
  const assignmentId = new URL(req.url).searchParams.get('assignmentId') ?? '';
  if (!isValidUuid(classId) || !isValidUuid(assignmentId)) {
    return NextResponse.json({ error: 'Geçersiz kimlik' }, { status: 400 });
  }

  const sb = createServiceClient();
  const { error } = await sb
    .from('teacher_class_assignments')
    .delete()
    .eq('id', assignmentId)
    .eq('class_id', classId)
    .eq('teacher_id', auth.user.id);

  if (error) {
    return NextResponse.json({ error: 'Ödev silinemedi' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
