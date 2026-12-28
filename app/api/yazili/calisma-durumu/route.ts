import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type StudyQuestionStatus = 'learned' | 'review';
const MAX_IDS = 500;

function isValidStatus(v: unknown): v is StudyQuestionStatus {
  return v === 'learned' || v === 'review';
}

function parseQuestionIds(raw: string | null): number[] | null {
  if (!raw) return [];
  const parts = raw.split(',').map((s) => s.trim()).filter(Boolean);
  if (parts.length > MAX_IDS) return null;
  const ids: number[] = [];
  for (const part of parts) {
    if (!/^\d+$/.test(part)) return null;
    const n = Number(part);
    if (!Number.isSafeInteger(n) || n <= 0) return null;
    ids.push(n);
  }
  return [...new Set(ids)];
}

export async function GET(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });

  const ids = parseQuestionIds(request.nextUrl.searchParams.get('ids'));
  if (!ids) return NextResponse.json({ error: 'Geçersiz soru listesi' }, { status: 400 });
  if (ids.length === 0) return NextResponse.json({ statuses: {} });

  const { data, error } = await supabase
    .from('yazili_question_status')
    .select('question_id, status')
    .eq('user_id', user.id)
    .in('question_id', ids);

  if (error) {
    return NextResponse.json({ error: 'Durumlar yüklenemedi' }, { status: 500 });
  }

  const statuses: Record<string, StudyQuestionStatus> = {};
  for (const row of (data ?? []) as { question_id: number; status: string }[]) {
    if (isValidStatus(row.status)) {
      statuses[String(row.question_id)] = row.status;
    }
  }
  return NextResponse.json({ statuses });
}

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: 'Oturum gerekli' }, { status: 401 });

  const body = (await request.json().catch(() => null)) as { questionId?: unknown; status?: unknown } | null;
  const questionId = typeof body?.questionId === 'number' && Number.isSafeInteger(body.questionId) && body.questionId > 0
    ? body.questionId
    : null;
  const rawStatus = body?.status;

  if (!questionId || (rawStatus !== null && !isValidStatus(rawStatus))) {
    return NextResponse.json({ error: 'Geçersiz istek' }, { status: 400 });
  }

  if (rawStatus === null) {
    const { error } = await supabase
      .from('yazili_question_status')
      .delete()
      .eq('user_id', user.id)
      .eq('question_id', questionId);
    if (error) {
      return NextResponse.json({ error: 'Durum silinemedi' }, { status: 500 });
    }
    return NextResponse.json({ questionId, status: null });
  }

  const { error } = await supabase
    .from('yazili_question_status')
    .upsert(
      {
        user_id: user.id,
        question_id: questionId,
        status: rawStatus,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'user_id,question_id' }
    );

  if (error) {
    return NextResponse.json({ error: 'Durum kaydedilemedi' }, { status: 500 });
  }

  return NextResponse.json({ questionId, status: rawStatus });
}
