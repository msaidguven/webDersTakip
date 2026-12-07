import { NextRequest, NextResponse } from 'next/server';
import { getTeacherAccess } from '@/app/src/lib/teacherAuth';
import { buildMixedPaperDocx, resolveTeacherQuestionsByIds } from '@/app/src/lib/teacherQuestionSets';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function POST(request: NextRequest) {
  const access = await getTeacherAccess();
  if (!access.ok) {
    return NextResponse.json(
      { error: 'Bu alan sadece öğretmenler içindir' },
      { status: access.reason === 'login' ? 401 : 403 }
    );
  }

  const body = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const questionIds = Array.isArray(body.questionIds)
    ? body.questionIds.map((n) => Number(n)).filter((n) => Number.isInteger(n) && n > 0).slice(0, 80)
    : [];

  if (questionIds.length === 0) {
    return NextResponse.json({ error: 'Önce en az 1 soru seçmelisiniz' }, { status: 400 });
  }

  const questions = await resolveTeacherQuestionsByIds(questionIds);
  if (questions.length === 0) {
    return NextResponse.json({ error: 'Seçili sorular bulunamadı' }, { status: 404 });
  }

  const title = typeof body.title === 'string' && body.title.trim() ? body.title.trim().slice(0, 120) : 'Çalışma Kağıdı';
  const subtitle = typeof body.subtitle === 'string' && body.subtitle.trim() ? body.subtitle.trim().slice(0, 120) : undefined;
  const school = typeof body.school === 'string' && body.school.trim() ? body.school.trim().slice(0, 100) : undefined;
  const teacherName = typeof body.teacherName === 'string' && body.teacherName.trim() ? body.teacherName.trim().slice(0, 80) : undefined;

  const buffer = await buildMixedPaperDocx({ title, subtitle, questions, school, teacherName });
  return new NextResponse(new Uint8Array(buffer), {
    headers: {
      'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
      'Content-Disposition': 'attachment; filename="calisma-kagidi.docx"',
      'Cache-Control': 'private, no-store',
    },
  });
}
