import { NextResponse } from 'next/server';
import { requireAdmin } from '@/app/src/lib/adminAuth';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';
import { isValidUuid } from '@/app/src/lib/teacherClasses';

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ classId: string }> }
) {
  const auth = await requireAdmin();
  if (!auth.ok) return auth.response;

  const { classId } = await params;
  const studentId = new URL(req.url).searchParams.get('studentId') ?? '';
  if (!isValidUuid(classId) || !isValidUuid(studentId)) {
    return NextResponse.json({ error: 'Geçersiz kimlik' }, { status: 400 });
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

  const { error } = await sb
    .from('teacher_class_members')
    .delete()
    .eq('class_id', classId)
    .eq('student_id', studentId);

  if (error) {
    return NextResponse.json({ error: 'Öğrenci çıkarılamadı' }, { status: 500 });
  }

  return NextResponse.json({ ok: true });
}
