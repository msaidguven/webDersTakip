import { NextRequest, NextResponse } from 'next/server';
import { getTeacherAccess } from '@/app/src/lib/teacherAuth';
import { htmlToA4Pdf } from '@/app/src/lib/htmlToPdf';
import { buildMixedPaperHtml, resolveTeacherQuestionsByIds } from '@/app/src/lib/teacherQuestionSets';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';
export const maxDuration = 120;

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
  const answerKey = body.answerKey === true;
  const columns = body.columns === 2 ? 2 : 1;

  try {
    const html = buildMixedPaperHtml({ title, subtitle, questions, answerKey, school, teacherName, columns });
    const pdf = await htmlToA4Pdf(html);
    return new NextResponse(new Uint8Array(pdf), {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="calisma-kagidi${answerKey ? '-cevap-anahtari' : ''}.pdf"`,
        'Cache-Control': 'private, no-store',
      },
    });
  } catch (err) {
    console.error('[ogretmen/paketler/pdf] PDF üretilemedi:', err);
    return NextResponse.json({ error: 'PDF üretilemedi, tekrar deneyin' }, { status: 500 });
  }
}
