'use client';

// Anasayfadan "Karışık 5 Soru" (tüm dersler veya tek ders) hızlı turunu açar:
// Cloud Run / Next.js API route'a hiç uğramadan doğrudan tarayıcıdan Supabase RPC çağırır
// (get_random_unsolved_questions). Mevcut hafta 1 ise <= 1, > 1 ise önceki haftalardan
// (<= hafta - 1) çözülmemiş soruları getirir; cevaplar start_random_mix_session ile
// test_sessions / test_session_answers / user_question_stats'a otomatik işlenir.
import { useCallback, useRef, useState } from 'react';
import { useAuth } from '@/app/src/context/AuthContext';
import QuizClient from '@/app/src/components/QuizClient';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import type { Option, Pair, QuizQuestion, SvgPosition } from '@/app/src/lib/quizQuestionTypes';

// Tur başına soru sayısı — ileride 10 yapmak için sadece bu sabiti değiştirmek yeterli.
export const RANDOM_MIX_LIMIT = 5;

export interface RandomMixLesson {
  id: number;
  name: string;
}

interface RawQuestion {
  id: number;
  question_text: string;
  solution_text: string | null;
  svg_content: string | null;
  svg_position: SvgPosition;
  passage: string | null;
  choices: Option[];
  options: Option[];
  pairs: Pair[];
}

interface RandomMixPayload {
  grade_id: number | null;
  lesson_id: number | null;
  current_week: number;
  max_week: number;
  all_caught_up: boolean;
  used_fallback: boolean;
  questions: RawQuestion[];
}

function normalizeQuestions(raw: RawQuestion[]): QuizQuestion[] {
  const result: QuizQuestion[] = [];
  for (const q of raw) {
    if (Array.isArray(q.choices) && q.choices.length >= 2) {
      result.push({
        id: q.id,
        type: 'multiple_choice',
        question_text: q.question_text,
        passage: q.passage ?? null,
        solution_text: q.solution_text,
        svg_content: q.svg_content,
        svg_position: q.svg_position,
        choices: q.choices,
      });
      continue;
    }
    if (Array.isArray(q.options) && q.options.length >= 2 && q.question_text.includes('_____')) {
      result.push({
        id: q.id,
        type: 'blank',
        question_text: q.question_text,
        passage: q.passage ?? null,
        solution_text: q.solution_text,
        svg_content: q.svg_content,
        svg_position: q.svg_position,
        options: q.options,
      });
      continue;
    }
    if (Array.isArray(q.pairs) && q.pairs.length >= 2) {
      result.push({
        id: q.id,
        type: 'matching',
        question_text: q.question_text,
        pairs: q.pairs,
      });
    }
  }
  return result;
}

export function useRandomMixLauncher(onClosed?: () => void) {
  const { supabase } = useAuth();
  const [state, setState] = useState<{
    runKey: number;
    gradeId: number | null;
    lesson: RandomMixLesson | null;
    maxWeek: number;
    usedFallback: boolean;
    questions: QuizQuestion[];
  } | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [caughtUpLesson, setCaughtUpLesson] = useState<string | null | false>(false);
  const busy = useRef(false);

  const open = useCallback(async (lesson: RandomMixLesson | null = null) => {
    if (busy.current) return;
    busy.current = true;
    setLoading(true);
    setError(null);
    setCaughtUpLesson(false);
    try {
      const { data, error: rpcError } = await supabase.rpc('get_random_unsolved_questions', {
        p_limit: RANDOM_MIX_LIMIT,
        p_lesson_id: lesson?.id ?? null,
      });
      if (rpcError) throw rpcError;
      const payload = data as RandomMixPayload | null;
      const questions = normalizeQuestions(payload?.questions ?? []);
      if (!payload || payload.all_caught_up || questions.length === 0) {
        setCaughtUpLesson(lesson?.name ?? null);
        return;
      }
      setState((prev) => ({
        runKey: (prev?.runKey ?? 0) + 1,
        gradeId: payload.grade_id,
        lesson,
        maxWeek: payload.max_week,
        usedFallback: payload.used_fallback,
        questions,
      }));
    } catch {
      setError('Karışık sorular yüklenemedi, tekrar dener misin?');
    } finally {
      busy.current = false;
      setLoading(false);
    }
  }, [supabase]);

  const close = useCallback(() => {
    setState(null);
    onClosed?.();
  }, [onClosed]);

  useDismissOnBack(Boolean(state), close);

  const titlePrefix = state?.lesson ? `${state.lesson.name} · ${state.questions.length} Soru` : `Karışık ${state?.questions.length ?? RANDOM_MIX_LIMIT} Soru`;
  const scopeLabel = !state
    ? ''
    : state.usedFallback
      ? `${titlePrefix} (Bu Hafta Dahil)`
      : state.maxWeek > 1
        ? `${titlePrefix} · 1–${state.maxWeek}. Hafta`
        : `${titlePrefix} · 1. Hafta`;

  const player = state && (
    <QuizClient
      key={`random-mix-${state.runKey}`}
      presentation="player"
      scopeLabel={scopeLabel}
      exitHref="/"
      exitLabel="Kapat"
      onExit={close}
      onRetry={() => void open(state.lesson)}
      reloadEndpoint=""
      gradeId={state.gradeId}
      lessonId={state.lesson?.id ?? null}
      initialQuestions={state.questions}
      startSessionRpc="start_random_mix_session"
    />
  );

  return { open, loading, error, caughtUpLesson, player };
}
