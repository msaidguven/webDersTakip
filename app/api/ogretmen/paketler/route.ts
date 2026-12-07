import { NextRequest, NextResponse } from 'next/server';
import { getTeacherAccess } from '@/app/src/lib/teacherAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { resolveTeacherQuestionsByIds } from '@/app/src/lib/teacherQuestionSets';

const MAX_QUESTIONS = 80;

type SetRow = {
  id: string;
  teacher_id: string;
  title: string;
  grade_name: string | null;
  lesson_name: string | null;
  question_ids: number[];
  created_at: string;
  updated_at: string;
};

function sanitizeIds(raw: unknown): number[] | null {
  if (!Array.isArray(raw) || raw.length > MAX_QUESTIONS) return null;
  const seen = new Set<number>();
  const out: number[] = [];
  for (const v of raw) {
    const n = Number(v);
    if (!Number.isInteger(n) || n <= 0) return null;
    if (!seen.has(n)) {
      seen.add(n);
      out.push(n);
    }
  }
  return out;
}

export async function GET(request: NextRequest) {
  const access = await getTeacherAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.reason === 'login' ? 'Oturum gerekli' : 'Bu alan sadece öğretmenler içindir' },
      { status: access.reason === 'login' ? 401 : 403 }
    );
  }

  const sb = createServiceClient();
  const id = request.nextUrl.searchParams.get('id');

  if (id) {
    const { data, error } = await sb
      .from('teacher_question_sets')
      .select('id, teacher_id, title, grade_name, lesson_name, question_ids, created_at, updated_at')
      .eq('id', id)
      .eq('teacher_id', access.user.id)
      .maybeSingle();

    if (error) return NextResponse.json({ error: 'Paket okunamadı' }, { status: 500 });
    if (!data) return NextResponse.json({ error: 'Paket bulunamadı' }, { status: 404 });

    const row = data as SetRow;
    const questions = await resolveTeacherQuestionsByIds(row.question_ids ?? []);
    return NextResponse.json({ set: row, questions }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const { data, error } = await sb
    .from('teacher_question_sets')
    .select('id, title, grade_name, lesson_name, question_ids, updated_at')
    .eq('teacher_id', access.user.id)
    .order('updated_at', { ascending: false })
    .limit(40);

  if (error) return NextResponse.json({ error: 'Paketler yüklenemedi' }, { status: 500 });
  return NextResponse.json({ sets: data ?? [] }, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(request: NextRequest) {
  const access = await getTeacherAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.reason === 'login' ? 'Oturum gerekli' : 'Bu alan sadece öğretmenler içindir' },
      { status: access.reason === 'login' ? 401 : 403 }
    );
  }

  const body = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const title = typeof body.title === 'string' && body.title.trim() ? body.title.trim().slice(0, 120) : 'Yeni Soru Paketi';
  const gradeName = typeof body.gradeName === 'string' && body.gradeName.trim() ? body.gradeName.trim().slice(0, 40) : null;
  const lessonName = typeof body.lessonName === 'string' && body.lessonName.trim() ? body.lessonName.trim().slice(0, 60) : null;
  const questionIds = body.questionIds === undefined ? [] : sanitizeIds(body.questionIds);
  if (questionIds === null) {
    return NextResponse.json({ error: 'Geçersiz soru listesi' }, { status: 400 });
  }

  const { data, error } = await createServiceClient()
    .from('teacher_question_sets')
    .insert({
      teacher_id: access.user.id,
      title,
      grade_name: gradeName,
      lesson_name: lessonName,
      question_ids: questionIds,
    })
    .select('id, title, grade_name, lesson_name, question_ids, updated_at')
    .single();

  if (error) return NextResponse.json({ error: 'Paket oluşturulamadı' }, { status: 500 });
  return NextResponse.json({ set: data }, { status: 201 });
}

export async function PATCH(request: NextRequest) {
  const access = await getTeacherAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.reason === 'login' ? 'Oturum gerekli' : 'Bu alan sadece öğretmenler içindir' },
      { status: access.reason === 'login' ? 401 : 403 }
    );
  }

  const body = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const id = typeof body.id === 'string' ? body.id.trim() : '';
  if (!id) return NextResponse.json({ error: 'Paket kimliği gerekli' }, { status: 400 });

  const patch: Record<string, unknown> = { updated_at: new Date().toISOString() };
  if (typeof body.title === 'string') {
    patch.title = body.title.trim().slice(0, 120) || 'Yeni Soru Paketi';
  }
  if (body.gradeName !== undefined) {
    patch.grade_name = typeof body.gradeName === 'string' && body.gradeName.trim() ? body.gradeName.trim().slice(0, 40) : null;
  }
  if (body.lessonName !== undefined) {
    patch.lesson_name = typeof body.lessonName === 'string' && body.lessonName.trim() ? body.lessonName.trim().slice(0, 60) : null;
  }
  if (body.questionIds !== undefined) {
    const ids = sanitizeIds(body.questionIds);
    if (ids === null) return NextResponse.json({ error: 'Geçersiz soru listesi' }, { status: 400 });
    patch.question_ids = ids;
  }

  const { data, error } = await createServiceClient()
    .from('teacher_question_sets')
    .update(patch)
    .eq('id', id)
    .eq('teacher_id', access.user.id)
    .select('id, title, grade_name, lesson_name, question_ids, updated_at')
    .maybeSingle();

  if (error) return NextResponse.json({ error: 'Güncellenemedi' }, { status: 500 });
  if (!data) return NextResponse.json({ error: 'Paket bulunamadı' }, { status: 404 });
  return NextResponse.json({ set: data });
}

export async function DELETE(request: NextRequest) {
  const access = await getTeacherAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: access.reason === 'login' ? 'Oturum gerekli' : 'Bu alan sadece öğretmenler içindir' },
      { status: access.reason === 'login' ? 401 : 403 }
    );
  }

  const id = request.nextUrl.searchParams.get('id');
  if (!id) return NextResponse.json({ error: 'Paket kimliği gerekli' }, { status: 400 });

  const { error } = await createServiceClient()
    .from('teacher_question_sets')
    .delete()
    .eq('id', id)
    .eq('teacher_id', access.user.id);

  if (error) return NextResponse.json({ error: 'Silinemedi' }, { status: 500 });
  return new NextResponse(null, { status: 204 });
}
