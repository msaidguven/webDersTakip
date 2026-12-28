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
  totalPoints: number;
  updatedAt: string;
};

export type TeacherUpcomingExam = {
  id: number;
  gradeName: string;
  lessonName: string;
  label: string;
  examDate: string;
  href: string;
};

export type TeacherActivityItem = {
  id: string;
  kind: 'download' | 'draft';
  title: string;
  subtitle: string;
  href: string;
  at: string;
};

export type TeacherDashboardSummary = {
  schoolName: string | null;
  stats: {
    lessonCount: number;
    draftCount: number;
    downloadCount: number;
  };
  drafts: TeacherDraftSummary[];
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

  type DownloadRow = {
    id: number;
    exam_id: number;
    format: string | null;
    question_ids: number[] | null;
    created_at: string;
  };
  const downloadRows = (downloadsRes.data as DownloadRow[] | null) ?? [];

  type DraftRow = { exam_id: number; items: unknown; title: string | null; updated_at: string };
  const drafts: TeacherDraftSummary[] = ((draftRes.data as DraftRow[] | null) ?? []).flatMap((row) => {
    const exam = examById.get(row.exam_id);
    const items = Array.isArray(row.items) ? row.items : [];
    const itemCount = items.length;
    if (!exam || itemCount === 0) return [];
    const totalPoints = items.reduce((sum: number, item: unknown) => {
      if (item && typeof item === 'object' && 'points' in item) {
        const pts = Number((item as { points?: unknown }).points);
        return Number.isFinite(pts) && pts > 0 ? sum + pts : sum;
      }
      return sum;
    }, 0);
    return [{
      examId: exam.id,
      gradeName: exam.gradeName,
      lessonName: exam.lessonName,
      label: exam.label,
      title: row.title?.trim() || `${exam.gradeName} ${exam.lessonName} · ${exam.label}`,
      href: exam.path,
      itemCount,
      totalPoints: Math.round(totalPoints),
      updatedAt: row.updated_at,
    }];
  });

  const upcomingExams: TeacherUpcomingExam[] = exams
    .filter((e): e is typeof e & { examDate: string } => Boolean(e.examDate))
    .map((e) => ({
      id: e.id,
      gradeName: e.gradeName,
      lessonName: e.lessonName,
      label: e.label,
      examDate: e.examDate,
      href: e.path,
    }));

  const activities: TeacherActivityItem[] = [];

  for (const ev of downloadRows.slice(0, 8)) {
    const exam = examById.get(ev.exam_id);
    const examTitle = exam ? `${exam.gradeName} ${exam.lessonName} · ${exam.label}` : `Yazılı #${ev.exam_id}`;
    const fmt = FORMAT_LABELS[ev.format ?? ''] ?? 'Yazılı Dosyası';
    const qCount = Array.isArray(ev.question_ids) ? ev.question_ids.length : 0;
    activities.push({
      id: `dl-${ev.id}`,
      kind: 'download',
      title: `${examTitle} indirildi`,
      subtitle: qCount > 0 ? `${fmt} · ${qCount} soru` : fmt,
      href: exam ? exam.path : '/yazili-sorulari',
      at: ev.created_at,
    });
  }

  for (const d of drafts.slice(0, 4)) {
    activities.push({
      id: `draft-${d.examId}`,
      kind: 'draft',
      title: `${d.title} taslağı güncellendi`,
      subtitle: `${d.itemCount} soru seçili`,
      href: d.href,
      at: d.updatedAt,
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
      draftCount: drafts.length,
      downloadCount: downloadCountRes.count ?? 0,
    },
    drafts,
    upcomingExams,
    activities: activities.slice(0, 6),
  };

  return NextResponse.json(payload, { headers: { 'Cache-Control': 'private, no-store' } });
}
