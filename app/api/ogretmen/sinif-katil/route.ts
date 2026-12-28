import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { isValidUuid, normalizeJoinCode, type StudentClassItem } from '@/app/src/lib/teacherClasses';

// Faz 1: Öğrencinin sınıfa katılım ucu da tamamlanana kadar yalnızca gerçek admin testine açıktır.
export async function GET() {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const sb = createServiceClient();
  const { data: memberships } = await sb
    .from('teacher_class_members')
    .select('class_id, joined_at')
    .eq('student_id', auth.user.id)
    .order('joined_at', { ascending: false });

  const raw = (memberships as { class_id: string; joined_at: string }[] | null) ?? [];
  if (raw.length === 0) {
    return NextResponse.json({ classes: [] as StudentClassItem[] }, { headers: { 'Cache-Control': 'private, no-store' } });
  }

  const { data: classRows } = await sb
    .from('teacher_classes')
    .select('id, teacher_id, name, grade_name, lesson_name')
    .in('id', raw.map((r) => r.class_id));

  const classes = (classRows as { id: string; teacher_id: string; name: string; grade_name: string | null; lesson_name: string | null }[] | null) ?? [];
  const teacherIds = [...new Set(classes.map((c) => c.teacher_id))];
  const { data: teachers } = teacherIds.length > 0
    ? await sb.from('profiles').select('id, full_name').in('id', teacherIds)
    : { data: [] };

  const teacherNameById = new Map<string, string>();
  for (const t of (teachers as { id: string; full_name: string | null }[] | null) ?? []) {
    teacherNameById.set(t.id, t.full_name?.trim() || 'Öğretmen');
  }
  const classById = new Map(classes.map((c) => [c.id, c]));

  const payload: StudentClassItem[] = raw.flatMap((m) => {
    const c = classById.get(m.class_id);
    if (!c) return [];
    return [{
      classId: c.id,
      name: c.name,
      gradeName: c.grade_name,
      lessonName: c.lesson_name,
      teacherName: teacherNameById.get(c.teacher_id) ?? 'Öğretmen',
      joinedAt: m.joined_at,
    }];
  });

  return NextResponse.json({ classes: payload }, { headers: { 'Cache-Control': 'private, no-store' } });
}

export async function POST(req: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  let body: { joinCode?: unknown };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  const code = normalizeJoinCode(body.joinCode);
  if (code.length < 4) {
    return NextResponse.json({ error: 'Geçerli bir katılım kodu girin' }, { status: 400 });
  }

  const sb = createServiceClient();
  const { data: cls } = await sb
    .from('teacher_classes')
    .select('id, name, is_active')
    .eq('join_code', code)
    .maybeSingle();

  const row = cls as { id: string; name: string; is_active: boolean } | null;
  if (!row || !row.is_active) {
    return NextResponse.json({ error: 'Katılım kodu bulunamadı veya sınıf pasif' }, { status: 404 });
  }

  const { error } = await sb
    .from('teacher_class_members')
    .upsert({ class_id: row.id, student_id: auth.user.id }, { onConflict: 'class_id,student_id' });

  if (error) {
    return NextResponse.json({ error: 'Sınıfa katılınamadı' }, { status: 500 });
  }

  return NextResponse.json({ ok: true, classId: row.id, className: row.name });
}

export async function DELETE(req: Request) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const classId = new URL(req.url).searchParams.get('classId') ?? '';
  if (!isValidUuid(classId)) {
    return NextResponse.json({ error: 'Geçersiz sınıf kimliği' }, { status: 400 });
  }

  const sb = createServiceClient();
  const { error } = await sb
    .from('teacher_class_members')
    .delete()
    .eq('class_id', classId)
    .eq('student_id', auth.user.id);

  if (error) {
    return NextResponse.json({ error: 'Sınıftan ayrılınamadı' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
