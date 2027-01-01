import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@/utils/supabase/server';
import { createServerClient as createServiceClient } from '@/utils/supabase/server-public';

const ALLOWED_TYPES = new Set(['topic', 'video', 'interactive_lesson']);
const ALLOWED_REACTIONS = new Set(['helpful', 'confusing']);
const TARGET_ID_RE = /^[a-zA-Z0-9._:-]{1,160}$/;
const VOTER_TOKEN_RE = /^[a-zA-Z0-9-]{16,80}$/;

// Basit IP bazlı bellek içi hız sınırı (dakikada 30 oy yazma)
const RATE_WINDOW_MS = 60_000;
const RATE_MAX_REQUESTS = 30;
const rateBuckets = new Map<string, { count: number; resetAt: number }>();

function checkRateLimit(ipKey: string): boolean {
  const now = Date.now();
  if (rateBuckets.size > 5000) {
    for (const [k, v] of rateBuckets) {
      if (v.resetAt <= now) rateBuckets.delete(k);
    }
  }
  const bucket = rateBuckets.get(ipKey);
  if (!bucket || bucket.resetAt <= now) {
    rateBuckets.set(ipKey, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return true;
  }
  if (bucket.count >= RATE_MAX_REQUESTS) return false;
  bucket.count += 1;
  return true;
}

function getClientIpHash(request: NextRequest): string {
  const rawIp =
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    request.headers.get('x-real-ip')?.trim() ||
    'unknown';
  return crypto.createHash('sha256').update(rawIp).digest('hex').slice(0, 24);
}

function buildVoterKey(userId: string | null, voterToken: string | null): string | null {
  if (userId) return `u:${userId}`;
  if (voterToken && VOTER_TOKEN_RE.test(voterToken)) {
    const hash = crypto.createHash('sha256').update(voterToken).digest('hex').slice(0, 32);
    return `g:${hash}`;
  }
  return null;
}

export async function GET(request: NextRequest) {
  const sp = request.nextUrl.searchParams;
  const targetType = sp.get('targetType') || '';
  const targetId = sp.get('targetId') || '';
  const voterToken = sp.get('voterToken');

  if (!ALLOWED_TYPES.has(targetType) || !TARGET_ID_RE.test(targetId)) {
    return NextResponse.json({ error: 'Geçersiz içerik parametresi.' }, { status: 400 });
  }

  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();

  const voterKey = buildVoterKey(user?.id ?? null, voterToken);
  const service = createServiceClient();

  const [{ data: stats }, myVoteRes] = await Promise.all([
    service
      .from('content_feedback_stats')
      .select('helpful_count, confusing_count')
      .eq('target_type', targetType)
      .eq('target_id', targetId)
      .maybeSingle(),
    voterKey
      ? service
          .from('content_feedback_reactions')
          .select('reaction')
          .eq('target_type', targetType)
          .eq('target_id', targetId)
          .eq('voter_key', voterKey)
          .maybeSingle()
      : Promise.resolve({ data: null }),
  ]);

  return NextResponse.json({
    helpfulCount: (stats?.helpful_count as number | undefined) ?? 0,
    confusingCount: (stats?.confusing_count as number | undefined) ?? 0,
    myReaction: (myVoteRes.data?.reaction as 'helpful' | 'confusing' | undefined) ?? null,
  });
}

export async function POST(request: NextRequest) {
  const ipHash = getClientIpHash(request);
  if (!checkRateLimit(ipHash)) {
    return NextResponse.json(
      { error: 'Çok fazla istek gönderildi, lütfen biraz bekleyin.' },
      { status: 429 }
    );
  }

  const body = (await request.json().catch(() => null)) as {
    targetType?: string;
    targetId?: string;
    reaction?: string;
    voterToken?: string | null;
  } | null;

  const targetType = String(body?.targetType || '');
  const targetId = String(body?.targetId || '');
  const reaction = String(body?.reaction || '');
  const voterToken = body?.voterToken ? String(body.voterToken) : null;

  if (!ALLOWED_TYPES.has(targetType) || !TARGET_ID_RE.test(targetId) || !ALLOWED_REACTIONS.has(reaction)) {
    return NextResponse.json({ error: 'Geçersiz geri bildirim verisi.' }, { status: 400 });
  }

  const authSupabase = await createClient();
  const {
    data: { user },
  } = await authSupabase.auth.getUser();

  const voterKey = buildVoterKey(user?.id ?? null, voterToken);
  if (!voterKey) {
    return NextResponse.json({ error: 'Oy kimliği oluşturulamadı.' }, { status: 400 });
  }

  const service = createServiceClient();

  const { data: existing } = await service
    .from('content_feedback_reactions')
    .select('reaction')
    .eq('target_type', targetType)
    .eq('target_id', targetId)
    .eq('voter_key', voterKey)
    .maybeSingle();

  let myReaction: 'helpful' | 'confusing' | null = reaction as 'helpful' | 'confusing';

  if (existing?.reaction === reaction) {
    const { error: delErr } = await service
      .from('content_feedback_reactions')
      .delete()
      .eq('target_type', targetType)
      .eq('target_id', targetId)
      .eq('voter_key', voterKey);
    if (delErr) return NextResponse.json({ error: delErr.message }, { status: 500 });
    myReaction = null;
  } else {
    const { error: upErr } = await service.from('content_feedback_reactions').upsert(
      {
        target_type: targetType,
        target_id: targetId,
        voter_key: voterKey,
        user_id: user?.id ?? null,
        reaction,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'target_type,target_id,voter_key' }
    );
    if (upErr) return NextResponse.json({ error: upErr.message }, { status: 500 });
  }

  const { data: stats } = await service
    .from('content_feedback_stats')
    .select('helpful_count, confusing_count')
    .eq('target_type', targetType)
    .eq('target_id', targetId)
    .maybeSingle();

  return NextResponse.json({
    ok: true,
    myReaction,
    helpfulCount: (stats?.helpful_count as number | undefined) ?? 0,
    confusingCount: (stats?.confusing_count as number | undefined) ?? 0,
  });
}
