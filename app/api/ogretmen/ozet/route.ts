import { NextResponse } from 'next/server';
import { getTeacherAccess } from '@/app/src/lib/teacherAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { listTeacherExams } from '@/app/src/lib/yazili/teacher';

export type TeacherDraftSummary = {
  examId: number;
  gradeName: string;
  lessonName: string;
  label: string;
  title: string;
  href: string;
  itemCount: number;
  updatedAt: string;
};

export type TeacherQuestionSetSummary = {
  id: string;
  title: string;
  gradeName: string | null;
  lessonName: string | null;
  questionCount: number;
  updatedAt: string;
};

export type TeacherUpcomingExam = {
  id: number;
  gradeName: string;
  lessonName: string;
  label: string;
  examDate: string;
};

export type TeacherActivityItem = {
  id: string;
  kind: 'download' | 'draft' | 'set';
  title: string;
  subtitle: string;
  href: string;
  at: string;
};

export type TeacherDashboardSummary = {
  schoolName: string | null;
  stats: {
    lessonCount: number;
    setCount: number;
    setQuestionCount: number;
    draftCount: number;
    downloadCount: number;
  };
  drafts: TeacherDraftSummary[];
  questionSets: TeacherQuestionSetSummary[];
  upcomingExams: TeacherUpcomingExam[];
  activities: TeacherActivityItem[];
};

const FORMAT_LABELS: Record<string, string> = {
  pdf: 'PDF Yazılı Kağıdı',
  key: 'Cevap Anahtarı PDF',
  word: 'Word Yazılı Kağıdı',
};

export async function GET() {
  const auth = await getTeacherAccess();
  if (!auth.ok) {
    return NextResponse.json(
      { error: auth.reason === 'login' ? 'Oturum gerekli' : 'Bu alan sadece öğretmenler içindir' },
      { status: auth.reason === 'login' ? 401 : 403 }
    );
  }

  const sb = createServiceClient();
  const userId = auth.user.id;

  const [
    exams,
    draftRes,
    setsRes,
    downloadsRes,
    downloadCountRes,
    lessonsCountRes,
    profileRes,
  ] = await Promise.all([
    listTeacherExams(auth),
    sb
      .from('teacher_paper_drafts')
      .select('exam_id, items, title, updated_at')
      .eq('teacher_id', userId)
      .order('updated_at', { ascending: false })
      .limit(12),
    sb
      .from('teacher_question_sets')
      .select('id, title, grade_name, lesson_name, question_ids, updated_at')
      .eq('teacher_id', userId)
      .order('updated_at', { ascending: false })
      .limit(12),
    sb
      .from('teacher_paper_events')
      .select('id, exam_id, format, question_ids, created_at')
      .eq('teacher_id', userId)
      .eq('kind', 'download')
      .order('created_at', { ascending: false })
      .limit(8),
    sb
      .from('teacher_paper_events')
      .select('id', { count: 'exact', head: true })
      .eq('teacher_id', userId)
      .eq('kind', 'download'),
    sb
      .from('teacher_lessons')
      .select('lesson_id', { count: 'exact', head: true })
      .eq('teacher_id', userId),
    sb
      .from('profiles')
      .select('school_name, schools(name)')
      .eq('id', userId)
      .maybeSingle(),
  ]);

  const examById = new Map(exams.map((e) => [e.id, e]));

  type DraftRow = { exam_id: number; items: unknown; title: string | null; updated_at: string };
  const drafts: TeacherDraftSummary[] = ((draftRes.data as DraftRow[] | null) ?? []).flatMap((row) => {
    const exam = examById.get(row.exam_id);
    const itemCount = Array.isArray(row.items) ? row.items.length : 0;
    if (!exam || itemCount === 0) return [];
    return [{
      examId: exam.id,
      gradeName: exam.gradeName,
      lessonName: exam.lessonName,
      label: exam.label,
      title: row.title?.trim() || `${exam.gradeName} ${exam.lessonName} · ${exam.label}`,
      href: exam.path,
      itemCount,
      updatedAt: row.updated_at,
    }];
  });

  type SetRow = {
    id: string;
    title: string;
    grade_name: string | null;
    lesson_name: string | null;
    question_ids: number[] | null;
    updated_at: string;
  };
  const rawSets = (setsRes.data as SetRow[] | null) ?? [];
  const questionSets: TeacherQuestionSetSummary[] = rawSets.map((s) => ({
    id: s.id,
    title: s.title,
    gradeName: s.grade_name,
    lessonName: s.lesson_name,
    questionCount: Array.isArray(s.question_ids) ? s.question_ids.length : 0,
    updatedAt: s.updated_at,
  }));

  const setQuestionCount = questionSets.reduce((sum, s) => sum + s.questionCount, 0);

  const upcomingExams: TeacherUpcomingExam[] = exams
    .filter((e): e is typeof e & { examDate: string } => Boolean(e.examDate))
    .map((e) => ({
      id: e.id,
      gradeName: e.gradeName,
      lessonName: e.lessonName,
      label: e.label,
      examDate: e.examDate,
    }));

  type DownloadRow = {
    id: number;
    exam_id: number;
    format: string | null;
    question_ids: number[] | null;
    created_at: string;
  };
  const activities: TeacherActivityItem[] = [];

  for (const ev of (downloadsRes.data as DownloadRow[] | null) ?? []) {
    const exam = examById.get(ev.exam_id);
    const examTitle = exam ? `${exam.gradeName} ${exam.lessonName} · ${exam.label}` : `Yazılı #${ev.exam_id}`;
    const fmt = FORMAT_LABELS[ev.format ?? ''] ?? 'Yazılı Dosyası';
    const qCount = Array.isArray(ev.question_ids) ? ev.question_ids.length : 0;
    activities.push({
      id: `dl-${ev.id}`,
      kind: 'download',
      title: `${examTitle} indirildi`,
      subtitle: qCount > 0 ? `${fmt} · ${qCount} soru` : fmt,
      href: `/ogretmen/yazili?yazili=${ev.exam_id}`,
      at: ev.created_at,
    });
  }

  for (const d of drafts.slice(0, 4)) {
    activities.push({
      id: `draft-${d.examId}`,
      kind: 'draft',
      title: `${d.title} taslağı güncellendi`,
      subtitle: `${d.itemCount} soru seçili`,
      href: `/ogretmen/yazili?yazili=${d.examId}`,
      at: d.updatedAt,
    });
  }

  for (const s of questionSets.slice(0, 4)) {
    const scope = [s.gradeName, s.lessonName].filter(Boolean).join(' · ');
    activities.push({
      id: `set-${s.id}`,
      kind: 'set',
      title: `${s.title} soru paketi düzenlendi`,
      subtitle: scope ? `${scope} · ${s.questionCount} soru` : `${s.questionCount} soru`,
      href: '/ogretmen/paketler',
      at: s.updatedAt,
    });
  }

  activities.sort((a, b) => Date.parse(b.at) - Date.parse(a.at));

  const profileRow = profileRes.data as unknown as {
    school_name: string | null;
    schools: { name: string } | null;
  } | null;
  const schoolName = (profileRow?.school_name || profileRow?.schools?.name || '').trim() || null;

  const payload: TeacherDashboardSummary = {
    schoolName,
    stats: {
      lessonCount: lessonsCountRes.count ?? 0,
      setCount: questionSets.length,
      setQuestionCount,
      draftCount: drafts.length,
      downloadCount: downloadCountRes.count ?? 0,
    },
    drafts,
    questionSets,
    upcomingExams,
    activities: activities.slice(0, 6),
  };

  return NextResponse.json(payload, { headers: { 'Cache-Control': 'private, no-store' } });
}
