import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import {
  generateJoinCode,
  isValidUuid,
  MAX_CLASS_NAME_LEN,
  MAX_META_LEN,
  type StrugglingTopicItem,
  type TeacherClassAnalytics,
  type TeacherClassDetail,
  type TeacherClassMemberItem,
} from '@/app/src/lib/teacherClasses';

type ClassRow = {
  id: string;
  teacher_id: string;
  name: string;
  grade_name: string | null;
  lesson_name: string | null;
  join_code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

type MemberRow = { student_id: string; joined_at: string };
type ProfileRow = { id: string; full_name: string | null };
type AnswerRow = { user_id: string; question_id: number | null; is_correct: boolean | null; created_at: string };
type QuestionTopicRow = { id: number; topic_id: number | null };
type TopicTitleRow = { id: number; title: string };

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
    .select('id, teacher_id, name, grade_name, lesson_name, join_code, is_active, created_at, updated_at')
    .eq('id', classId)
    .eq('teacher_id', auth.user.id)
    .maybeSingle();

  if (!cls) {
    return NextResponse.json({ error: 'Sınıf bulunamadı' }, { status: 404 });
  }

  const { data: memberRows } = await sb
    .from('teacher_class_members')
    .select('student_id, joined_at')
    .eq('class_id', classId)
    .order('joined_at', { ascending: false });

  const membersRaw = (memberRows as MemberRow[] | null) ?? [];
  const studentIds = membersRaw.map((m) => m.student_id);

  let members: TeacherClassMemberItem[] = [];
  let analytics: TeacherClassAnalytics = {
    activeThisWeek: 0,
    totalMembers: 0,
    weeklyTotalSolved: 0,
    weeklyAccuracy: null,
    strugglingTopics: [],
  };

  if (studentIds.length > 0) {
    const weekAgoIso = new Date(Date.now() - 7 * 86_400_000).toISOString();
    const [{ data: profiles }, { data: answers }] = await Promise.all([
      sb.from('profiles').select('id, full_name').in('id', studentIds),
      sb
        .from('test_session_answers')
        .select('user_id, question_id, is_correct, created_at')
        .in('user_id', studentIds)
        .gte('created_at', weekAgoIso)
        .limit(5000),
    ]);

    const nameById = new Map<string, string>();
    for (const p of (profiles as ProfileRow[] | null) ?? []) {
      nameById.set(p.id, p.full_name?.trim() || 'Öğrenci');
    }

    const answerRows = (answers as AnswerRow[] | null) ?? [];
    const statsById = new Map<string, { solved: number; correct: number; lastAt: string | null }>();
    let weeklyTotalSolved = 0;
    let weeklyTotalCorrect = 0;

    for (const a of answerRows) {
      const cur = statsById.get(a.user_id) ?? { solved: 0, correct: 0, lastAt: null };
      cur.solved += 1;
      weeklyTotalSolved += 1;
      if (a.is_correct) {
        cur.correct += 1;
        weeklyTotalCorrect += 1;
      }
      if (!cur.lastAt || a.created_at > cur.lastAt) cur.lastAt = a.created_at;
      statsById.set(a.user_id, cur);
    }

    members = membersRaw.map((m) => {
      const st = statsById.get(m.student_id);
      return {
        studentId: m.student_id,
        displayName: nameById.get(m.student_id) ?? 'Öğrenci',
        joinedAt: m.joined_at,
        weeklySolved: st?.solved ?? 0,
        weeklyCorrect: st?.correct ?? 0,
        lastActiveAt: st?.lastAt ?? null,
      };
    });

    // Faz 2: En çok zorlanılan konular (son 7 gün, en az 2 cevaplanan konu)
    const questionIds = [...new Set(answerRows.map((a) => a.question_id).filter((id): id is number => id != null))];
    let strugglingTopics: StrugglingTopicItem[] = [];
    if (questionIds.length > 0) {
      const { data: qRows } = await sb
        .from('questions')
        .select('id, topic_id')
        .in('id', questionIds.slice(0, 1000));

      const topicByQ = new Map<number, number>();
      for (const q of (qRows as QuestionTopicRow[] | null) ?? []) {
        if (q.topic_id != null) topicByQ.set(q.id, q.topic_id);
      }

      const byTopic = new Map<number, { answered: number; correct: number }>();
      for (const a of answerRows) {
        if (a.question_id == null) continue;
        const topicId = topicByQ.get(a.question_id);
        if (topicId == null) continue;
        const cur = byTopic.get(topicId) ?? { answered: 0, correct: 0 };
        cur.answered += 1;
        if (a.is_correct) cur.correct += 1;
        byTopic.set(topicId, cur);
      }

      const topicIds = [...byTopic.entries()]
        .filter(([, st]) => st.answered >= 2)
        .map(([id]) => id);

      if (topicIds.length > 0) {
        const { data: tRows } = await sb.from('topics').select('id, title').in('id', topicIds);
        const titleById = new Map<number, string>();
        for (const t of (tRows as TopicTitleRow[] | null) ?? []) {
          titleById.set(t.id, t.title);
        }

        strugglingTopics = topicIds
          .map((topicId) => {
            const st = byTopic.get(topicId)!;
            return {
              topicId,
              title: titleById.get(topicId) ?? `Konu #${topicId}`,
              answered: st.answered,
              correct: st.correct,
              accuracy: Math.round((st.correct / st.answered) * 100),
            };
          })
          .sort((a, b) => a.accuracy - b.accuracy || b.answered - a.answered)
          .slice(0, 3);
      }
    }

    analytics = {
      activeThisWeek: statsById.size,
      totalMembers: members.length,
      weeklyTotalSolved,
      weeklyAccuracy: weeklyTotalSolved > 0 ? Math.round((weeklyTotalCorrect / weeklyTotalSolved) * 100) : null,
      strugglingTopics,
    };
  }

  const c = cls as ClassRow;
  const detail: TeacherClassDetail = {
    id: c.id,
    name: c.name,
    gradeName: c.grade_name,
    lessonName: c.lesson_name,
    joinCode: c.join_code,
    isActive: c.is_active,
    memberCount: members.length,
    createdAt: c.created_at,
    updatedAt: c.updated_at,
    members,
    analytics,
  };

  return NextResponse.json({ class: detail }, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ classId: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const { classId } = await params;
  if (!isValidUuid(classId)) {
    return NextResponse.json({ error: 'Geçersiz sınıf kimliği' }, { status: 400 });
  }

  let body: { name?: unknown; gradeName?: unknown; lessonName?: unknown; isActive?: unknown; regenerateCode?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (typeof body.name === 'string') {
    const trimmed = body.name.trim();
    if (!trimmed || trimmed.length > MAX_CLASS_NAME_LEN) {
      return NextResponse.json({ error: `Sınıf adı 1–${MAX_CLASS_NAME_LEN} karakter olmalıdır` }, { status: 400 });
    }
    patch.name = trimmed;
  }
  if (body.gradeName !== undefined) {
    patch.grade_name = typeof body.gradeName === 'string' ? body.gradeName.trim().slice(0, MAX_META_LEN) || null : null;
  }
  if (body.lessonName !== undefined) {
    patch.lesson_name = typeof body.lessonName === 'string' ? body.lessonName.trim().slice(0, MAX_META_LEN) || null : null;
  }
  if (typeof body.isActive === 'boolean') {
    patch.is_active = body.isActive;
  }
  if (body.regenerateCode === true) {
    patch.join_code = generateJoinCode();
  }

  const sb = createServiceClient();
  const { data, error } = await sb
    .from('teacher_classes')
    .update(patch)
    .eq('id', classId)
    .eq('teacher_id', auth.user.id)
    .select('id, name, grade_name, lesson_name, join_code, is_active, created_at, updated_at')
    .maybeSingle();

  if (error) {
    return NextResponse.json({ error: 'Sınıf güncellenemedi' }, { status: 500 });
  }
  if (!data) {
    return NextResponse.json({ error: 'Sınıf bulunamadı' }, { status: 404 });
  }

  const c = data as ClassRow;
  return NextResponse.json({
    class: {
      id: c.id,
      name: c.name,
      gradeName: c.grade_name,
      lessonName: c.lesson_name,
      joinCode: c.join_code,
      isActive: c.is_active,
      createdAt: c.created_at,
      updatedAt: c.updated_at,
    },
  });
}

export async function DELETE(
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
  const { error } = await sb
    .from('teacher_classes')
    .delete()
    .eq('id', classId)
    .eq('teacher_id', auth.user.id);

  if (error) {
    return NextResponse.json({ error: 'Sınıf silinemedi' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
