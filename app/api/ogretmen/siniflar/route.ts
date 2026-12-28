import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import {
  generateJoinCode,
  MAX_CLASS_NAME_LEN,
  MAX_CLASSES_PER_TEACHER,
  MAX_META_LEN,
  type TeacherClassSummary,
} from '@/app/src/lib/teacherClasses';

type ClassRow = {
  id: string;
  name: string;
  grade_name: string | null;
  lesson_name: string | null;
  join_code: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
};

// Faz 1: tamamlanana kadar yalnızca gerçek admin hesabı erişebilir (ViewAs ile öğretmen görünümünde de çalışır).
export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const sb = createServiceClient();
  const { data: rows, error } = await sb
    .from('teacher_classes')
    .select('id, name, grade_name, lesson_name, join_code, is_active, created_at, updated_at')
    .eq('teacher_id', auth.user.id)
    .order('created_at', { ascending: false })
    .limit(MAX_CLASSES_PER_TEACHER);

  if (error) {
    return NextResponse.json({ error: 'Sınıflar yüklenemedi' }, { status: 500 });
  }

  const classes = (rows as ClassRow[] | null) ?? [];
  if (classes.length === 0) {
    return NextResponse.json({ classes: [] as TeacherClassSummary[] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const { data: memberRows } = await sb
    .from('teacher_class_members')
    .select('class_id')
    .in('class_id', classes.map((c) => c.id));

  const countByClass = new Map<string, number>();
  for (const m of (memberRows as { class_id: string }[] | null) ?? []) {
    countByClass.set(m.class_id, (countByClass.get(m.class_id) ?? 0) + 1);
  }

  const payload: TeacherClassSummary[] = classes.map((c) => ({
    id: c.id,
    name: c.name,
    gradeName: c.grade_name,
    lessonName: c.lesson_name,
    joinCode: c.join_code,
    isActive: c.is_active,
    memberCount: countByClass.get(c.id) ?? 0,
    createdAt: c.created_at,
    updatedAt: c.updated_at,
  }));

  return NextResponse.json({ classes: payload }, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  let body: { name?: unknown; gradeName?: unknown; lessonName?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const gradeName = typeof body.gradeName === 'string' ? body.gradeName.trim().slice(0, MAX_META_LEN) || null : null;
  const lessonName = typeof body.lessonName === 'string' ? body.lessonName.trim().slice(0, MAX_META_LEN) || null : null;

  if (!name || name.length > MAX_CLASS_NAME_LEN) {
    return NextResponse.json({ error: `Sınıf adı 1–${MAX_CLASS_NAME_LEN} karakter olmalıdır` }, { status: 400 });
  }

  const sb = createServiceClient();
  const { count } = await sb
    .from('teacher_classes')
    .select('id', { count: 'exact', head: true })
    .eq('teacher_id', auth.user.id);

  if ((count ?? 0) >= MAX_CLASSES_PER_TEACHER) {
    return NextResponse.json({ error: `En fazla ${MAX_CLASSES_PER_TEACHER} sınıf oluşturabilirsiniz` }, { status: 400 });
  }

  for (let attempt = 0; attempt < 3; attempt++) {
    const joinCode = generateJoinCode();
    const { data, error } = await sb
      .from('teacher_classes')
      .insert({
        teacher_id: auth.user.id,
        name,
        grade_name: gradeName,
        lesson_name: lessonName,
        join_code: joinCode,
      })
      .select('id, name, grade_name, lesson_name, join_code, is_active, created_at, updated_at')
      .single();

    if (!error && data) {
      const c = data as ClassRow;
      const summary: TeacherClassSummary = {
        id: c.id,
        name: c.name,
        gradeName: c.grade_name,
        lessonName: c.lesson_name,
        joinCode: c.join_code,
        isActive: c.is_active,
        memberCount: 0,
        createdAt: c.created_at,
        updatedAt: c.updated_at,
      };
      return NextResponse.json({ class: summary }, { status: 201 });
    }
    if (error && error.code !== '23505') {
      return NextResponse.json({ error: 'Sınıf oluşturulamadı' }, { status: 500 });
    }
  }

  return NextResponse.json({ error: 'Benzersiz katılım kodu üretilemedi, tekrar deneyin' }, { status: 500 });
}
