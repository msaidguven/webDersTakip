import type { SupabaseClient } from '@supabase/supabase-js';

export interface QuestionPublicStat {
  attemptCount: number;
  correctCount: number;
  likeCount: number;
}

export const MIN_ATTEMPTS_FOR_PUBLIC_BADGE = 10;

export interface QuestionDifficultyInfo {
  attemptCount: number;
  accuracy: number;
  label: 'Zor' | 'Orta' | 'Kolay';
  tone: 'hard' | 'medium' | 'easy';
}

/**
 * En az 10 çözüme ulaşmış sorular için doğruluk oranı ve zorluk etiketi üretir.
 * Eşiğin altındaki sorular soğuk başlangıç yanlılığını önlemek için null döner.
 */
export function getQuestionDifficultyInfo(stat?: QuestionPublicStat | null): QuestionDifficultyInfo | null {
  if (!stat || stat.attemptCount < MIN_ATTEMPTS_FOR_PUBLIC_BADGE) return null;
  const accuracy = Math.round((stat.correctCount / stat.attemptCount) * 100);
  if (accuracy < 45) return { attemptCount: stat.attemptCount, accuracy, label: 'Zor', tone: 'hard' };
  if (accuracy < 75) return { attemptCount: stat.attemptCount, accuracy, label: 'Orta', tone: 'medium' };
  return { attemptCount: stat.attemptCount, accuracy, label: 'Kolay', tone: 'easy' };
}

export async function fetchQuestionPublicStats(
  supabase: SupabaseClient,
  questionIds: number[],
): Promise<Map<number, QuestionPublicStat>> {
  const map = new Map<number, QuestionPublicStat>();
  if (questionIds.length === 0) return map;

  const { data, error } = await supabase
    .from('question_public_stats')
    .select('question_id, attempt_count, correct_count, like_count')
    .in('question_id', questionIds);

  if (error || !data) return map;
  for (const row of data as { question_id: number; attempt_count: number; correct_count: number; like_count: number }[]) {
    map.set(row.question_id, {
      attemptCount: row.attempt_count ?? 0,
      correctCount: row.correct_count ?? 0,
      likeCount: row.like_count ?? 0,
    });
  }
  return map;
}

export async function fetchMyLikedQuestionIds(
  supabase: SupabaseClient,
  userId: string,
  questionIds: number[],
): Promise<Set<number>> {
  const set = new Set<number>();
  if (!userId || questionIds.length === 0) return set;

  const { data, error } = await supabase
    .from('question_likes')
    .select('question_id')
    .eq('user_id', userId)
    .in('question_id', questionIds);

  if (error || !data) return set;
  for (const row of data as { question_id: number }[]) {
    set.add(row.question_id);
  }
  return set;
}

export async function toggleQuestionLike(
  supabase: SupabaseClient,
  questionId: number,
  userId: string,
  currentlyLiked: boolean,
): Promise<boolean> {
  if (currentlyLiked) {
    const { error } = await supabase
      .from('question_likes')
      .delete()
      .eq('question_id', questionId)
      .eq('user_id', userId);
    if (error) throw error;
    return false;
  }

  const { error } = await supabase
    .from('question_likes')
    .insert({ question_id: questionId, user_id: userId });
  // Mükerrer tıklamada (23505) beğeni zaten var kabul edilir
  if (error && error.code !== '23505') throw error;
  return true;
}

const GUEST_COUNTED_KEY = 'dt_guest_counted_q_v1';
const GUEST_COUNTED_MAX = 500;

function markGuestQuestionCounted(questionId: number): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const raw = window.localStorage.getItem(GUEST_COUNTED_KEY);
    const list: number[] = raw ? (JSON.parse(raw) as number[]) : [];
    if (list.includes(questionId)) return false;
    const next = [...list, questionId].slice(-GUEST_COUNTED_MAX);
    window.localStorage.setItem(GUEST_COUNTED_KEY, JSON.stringify(next));
    return true;
  } catch {
    return false;
  }
}

/**
 * Misafir (giriş yapmamış) kullanıcı bir soruyu gerçekten çözdüğünde (correct/incorrect,
 * "Cevabı Göster" hariç) cihaz başına bir kez global soru istatistiğine +1 yazar.
 */
export async function recordGuestQuestionAttempt(
  supabase: SupabaseClient,
  questionId: number,
  isCorrect: boolean,
): Promise<boolean> {
  if (!markGuestQuestionCounted(questionId)) return false;
  try {
    const { error } = await supabase.rpc('record_guest_question_attempt', {
      p_question_id: questionId,
      p_is_correct: isCorrect,
    });
    return !error;
  } catch {
    return false;
  }
}
