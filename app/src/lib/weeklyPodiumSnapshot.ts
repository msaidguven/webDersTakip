import type { SupabaseClient } from '@supabase/supabase-js';
import { addDays, istanbulToday } from './progressActivity';
import { getSeedLeaderboardEntries } from './leaderboardSeed';

/** Türkiye saatine göre mevcut haftanın Pazartesi tarihini (YYYY-MM-DD) döndürür. */
export function istanbulCurrentWeekStart(now: Date = new Date()): string {
  const today = istanbulToday(now);
  const [y, m, d] = today.split('-').map(Number);
  const dayOfWeek = new Date(Date.UTC(y, m - 1, d)).getUTCDay(); // 0=Pazar, 1=Pazartesi ...
  const diffToMonday = dayOfWeek === 0 ? -6 : 1 - dayOfWeek;
  return addDays(today, diffToMonday);
}

type RealWeeklyRow = {
  user_id: string;
  total_questions: number;
};

/**
 * Kapanmış tek bir haftanın (weekStart < bu hafta) kesinleşmiş sıralamasını
 * ekranda görünen seed'li listeyle birebir aynı kurala göre hesaplar ve
 * `weekly_podium_snapshots` tablosuna yazar (zaten kayıtlıysa dokunmaz).
 */
export async function snapshotClosedWeek(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  serviceClient: SupabaseClient<any, any, any>,
  weekStart: string
): Promise<{ weekStart: string; inserted: number }> {
  const currentWeek = istanbulCurrentWeekStart();
  if (weekStart >= currentWeek) {
    return { weekStart, inserted: 0 };
  }

  const { data, error } = await serviceClient.rpc('get_weekly_real_counts', {
    p_week_start: weekStart,
  });

  if (error) {
    throw new Error(`get_weekly_real_counts(${weekStart}): ${error.message}`);
  }

  const realRows = (data as RealWeeklyRow[] | null) ?? [];
  if (realRows.length === 0) {
    return { weekStart, inserted: 0 };
  }

  const merged = [
    ...realRows.map((r) => ({ userId: r.user_id as string | null, totalQuestions: r.total_questions })),
    ...getSeedLeaderboardEntries(weekStart).map((s) => ({ userId: null as string | null, totalQuestions: s.totalQuestions })),
  ].sort((a, b) => b.totalQuestions - a.totalQuestions);

  const snapshotRows = merged
    .map((entry, idx) => ({
      week_start: weekStart,
      user_id: entry.userId,
      rank: idx + 1,
      total_questions: entry.totalQuestions,
    }))
    .filter((row): row is { week_start: string; user_id: string; rank: number; total_questions: number } => row.user_id !== null);

  if (snapshotRows.length === 0) {
    return { weekStart, inserted: 0 };
  }

  const { error: upsertError } = await serviceClient
    .from('weekly_podium_snapshots')
    .upsert(snapshotRows, { onConflict: 'week_start,user_id', ignoreDuplicates: true });

  if (upsertError) {
    throw new Error(`weekly_podium_snapshots upsert(${weekStart}): ${upsertError.message}`);
  }

  return { weekStart, inserted: snapshotRows.length };
}

/**
 * Son `weeksBack` kapanmış haftayı kontrol eder; henüz anlık görüntüsü alınmamış
 * haftaları `weekly_podium_snapshots` tablosuna kaydeder.
 */
export async function snapshotMissingClosedWeeks(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  serviceClient: SupabaseClient<any, any, any>,
  weeksBack = 4
): Promise<{ weeksProcessed: number; totalRows: number }> {
  const currentWeek = istanbulCurrentWeekStart();
  const candidates: string[] = [];
  for (let i = 1; i <= weeksBack; i++) {
    candidates.push(addDays(currentWeek, -7 * i));
  }

  const { data: existingRows, error: checkError } = await serviceClient
    .from('weekly_podium_snapshots')
    .select('week_start')
    .in('week_start', candidates);

  if (checkError) {
    throw new Error(`weekly_podium_snapshots check: ${checkError.message}`);
  }

  const alreadySnapshotted = new Set((existingRows ?? []).map((r: { week_start: string }) => r.week_start));
  let weeksProcessed = 0;
  let totalRows = 0;

  for (const weekStart of candidates) {
    if (alreadySnapshotted.has(weekStart)) continue;
    const res = await snapshotClosedWeek(serviceClient, weekStart);
    if (res.inserted > 0) {
      weeksProcessed++;
      totalRows += res.inserted;
    }
  }

  return { weeksProcessed, totalRows };
}
