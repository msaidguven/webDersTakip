import type { SupabaseClient } from '@supabase/supabase-js';
import { currentWeekStartDateString, previousMonthStartDateString } from './dashboardDate';
import { getSeedLeaderboardEntries, getSeedMonthlyLeaderboardEntries } from './leaderboardSeed';

export interface LeaderboardEntry {
  rank: number;
  displayName: string;
  totalQuestions: number;
  isMe: boolean;
  // Gerçek öğrenci mi, geçici sahte kayıt mı (leaderboardSeed.ts). SADECE admin arayüzünde
  // "(G)" işareti için (2026-10-02, kullanıcı isteği); öğrenciye gösterilmez.
  isReal: boolean;
  /** Profilini açmış üyenin genel kimliği (/uye/<slug>); kapalı profil ve sahte kayıtlarda yok.
   *  Asıl hesap kimliği (uuid) BİLEREK dönmez (bkz. public_profile_slug.sql). */
  publicSlug?: string | null;
  /** Profilini açmış üyenin (veya çağıranın kendisinin) profil fotoğrafı; yoksa baş harfler gösterilir. */
  avatarUrl?: string | null;
  /** Geçen haftayı ilk 3'te bitirdiyse bu haftaki listede gösterilecek onur unvanı. */
  prevRank?: 1 | 2 | 3;
}

type LeaderboardRow = {
  rank: number;
  display_name: string;
  total_questions: number;
  is_me: boolean;
  public_slug?: string | null;
  avatar_url?: string | null;
};

// get_weekly_leaderboard (bkz. supabase/migrations/add_weekly_leaderboard_rpc.sql) SECURITY
// DEFINER bir RPC — çağıranın kendi grade_id'sini kendisi bulur, başka kullanıcıların
// user_id/email'ini asla döndürmez, sadece sıra + görünen ad (2026-10-02'den beri tam ad ya da
// öğrencinin seçtiği takma ad, bkz. leaderboard_display_name) + soru sayısı. Sonuç boşsa ya çağıranın grade_id'si yok ya da bu hafta o
// sınıfta kimse (kendisi dahil) hiç soru çözmemiş demektir.
function buildLeaderboardEntries(
  rows: LeaderboardRow[] | null,
  seededEntries: { displayName: string; totalQuestions: number }[]
): LeaderboardEntry[] {
  const real = (rows || []).map((r) => ({
    displayName: r.display_name,
    totalQuestions: r.total_questions,
    isMe: r.is_me,
    isReal: true,
    publicSlug: r.public_slug ?? null,
    avatarUrl: r.avatar_url ?? null,
  }));

  // GEÇİCİ SEED — bkz. leaderboardSeed.ts üstündeki not. Yeterli gerçek öğrenciye
  // ulaşılınca bu iki satır ve leaderboardSeed.ts dosyası kaldırılacak.
  const seeded = seededEntries.map((s) => ({ ...s, isMe: false, isReal: false }));
  const merged = [...real, ...seeded].sort((a, b) => b.totalQuestions - a.totalQuestions);

  return merged.map((entry, i) => ({ rank: i + 1, ...entry }));
}

export async function getWeeklyLeaderboard(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  weekStart: string = currentWeekStartDateString()
): Promise<LeaderboardEntry[]> {
  const { data, error } = await supabase.rpc('get_weekly_leaderboard', {
    p_week_start: weekStart,
  });

  if (error) {
    console.error('get_weekly_leaderboard error:', error.message);
    return [];
  }

  return buildLeaderboardEntries(data as LeaderboardRow[] | null, getSeedLeaderboardEntries(weekStart));
}

export async function getMonthlyLeaderboard(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  monthStart: string = previousMonthStartDateString()
): Promise<LeaderboardEntry[]> {
  const { data, error } = await supabase.rpc('get_monthly_leaderboard', {
    p_month_start: monthStart,
  });

  if (error) {
    console.error('get_monthly_leaderboard error:', error.message);
    return [];
  }

  return buildLeaderboardEntries(data as LeaderboardRow[] | null, getSeedMonthlyLeaderboardEntries(monthStart));
}

function sameLeaderboardPerson(a: LeaderboardEntry, b: LeaderboardEntry): boolean {
  if (a.isMe && b.isMe) return true;
  if (a.publicSlug && b.publicSlug) return a.publicSlug === b.publicSlug;
  return a.isReal === b.isReal && a.displayName === b.displayName;
}

/**
 * Geçen haftanın ilk 3'ünü bu haftanın listesine `prevRank` olarak işler.
 * TODO (Faz 2): Kalıcı "Haftalık Podyum" rozeti / profil sayacı (/ilerlemem ve /uye/<slug>) için
 * haftalık kapanış anlık görüntüsü eklenecek.
 */
export function annotatePreviousWinners(
  current: LeaderboardEntry[],
  previous: LeaderboardEntry[]
): LeaderboardEntry[] {
  const prevTop3 = previous.filter((e): e is LeaderboardEntry & { rank: 1 | 2 | 3 } => e.rank >= 1 && e.rank <= 3);
  if (prevTop3.length === 0) return current;

  return current.map((entry) => {
    const match = prevTop3.find((p) => sameLeaderboardPerson(entry, p));
    return match ? { ...entry, prevRank: match.rank } : entry;
  });
}

export interface TopStudentEntry {
  rank: number;
  displayName: string;
  totalQuestions: number;
}

// Admin görünümü için gerçek/sahte bilgisi. Herkese açık sayfa HTML'ine KONMAZ (page.tsx
// stripIsReal ile atar); admin tarayıcıda aynı fonksiyonu kendisi çağırıp bu alanı alır.
export type TopStudentEntryWithSource = TopStudentEntry & { isReal: boolean };

export function stripIsReal(entries: TopStudentEntryWithSource[]): TopStudentEntry[] {
  return entries.map(({ rank, displayName, totalQuestions }) => ({ rank, displayName, totalQuestions }));
}

// Anasayfa (herkese açık, ISR) için tüm sınıflardan bu haftanın en çok soru çözen
// öğrencileri — bkz. get_public_weekly_top_students. Anon client ile çağrılır; kişiye
// özel hiçbir şey (isMe vb.) içermez ki sayfa önbelleğe alınabilsin.
export async function getPublicWeeklyTopStudents(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  supabase: SupabaseClient<any, any, any>,
  limit = 5
): Promise<TopStudentEntryWithSource[]> {
  const { data, error } = await supabase.rpc('get_public_weekly_top_students', { p_limit: limit });

  if (error) {
    console.error('get_public_weekly_top_students error:', error.message);
    return [];
  }

  const real = ((data as Omit<LeaderboardRow, 'is_me'>[] | null) || []).map((r) => ({
    displayName: r.display_name,
    totalQuestions: r.total_questions,
    isReal: true,
  }));

  // GEÇİCİ SEED — getWeeklyLeaderboard'daki blokla birlikte kaldırılacak.
  const seeded = getSeedLeaderboardEntries(currentWeekStartDateString()).map((s) => ({ ...s, isReal: false }));
  const merged = [...real, ...seeded].sort((a, b) => b.totalQuestions - a.totalQuestions).slice(0, limit);

  return merged.map((entry, i) => ({ rank: i + 1, ...entry }));
}
