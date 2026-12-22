'use client';

// Motor 4 (Yeni): Kavram Eşleştirme (concept_match).
// Sol sütunda 3-4 kavram, sağ sütunda karıştırılmış kısa tanım/örnek kartları.
// Öğrenci bir kavram ve bir açıklama seçerek çiftleri eşleştirir; anında öğretici dönüt alır.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, Link2, Sparkles } from 'lucide-react';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import type { V3ConceptMatchVisual } from '@/app/src/lib/interactiveLesson/typesV3';
import { ACCENT_PALETTES, type AccentKey } from './labTheme';

/**
 * Sağ sütunu (açıklamaları) SSR-uyumlu ve deterministik biçimde karıştırır.
 * Hiçbir öğe kendi orijinal sırasında kalmaz (derangement garantisi).
 */
function buildShuffledRightOrder(visual: V3ConceptMatchVisual): number[] {
  const n = visual.pairs.length;
  if (n <= 1) return visual.pairs.map((_, i) => i);

  // İçerikten deterministik bir başlangıç tohumu üret
  const seedText = visual.pairs.map((p) => `${p.concept}|${p.match}`).join('::');
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const indices = visual.pairs.map((_, i) => i);
  for (let i = n - 1; i > 0; i--) {
    hash = Math.imul(hash ^ (i + 1), 16777619);
    const j = (hash >>> 0) % (i + 1);
    const tmp = indices[i];
    indices[i] = indices[j];
    indices[j] = tmp;
  }

  // Herhangi bir öğe kendi index'inde kaldıysa komşusuyla yer değiştir
  for (let i = 0; i < n; i++) {
    if (indices[i] === i) {
      const swapWith = (i + 1) % n;
      const tmp = indices[i];
      indices[i] = indices[swapWith];
      indices[swapWith] = tmp;
    }
  }
  return indices;
}

type FeedbackState =
  | { type: 'ok'; text: string }
  | { type: 'wrong'; text: string }
  | null;

export function ConceptMatchLab({
  visual,
  accent = 'sky',
  soundOn = true,
  onComplete,
}: {
  visual: V3ConceptMatchVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: () => void;
}) {
  const palette = ACCENT_PALETTES[accent];
  const [selectedLeft, setSelectedLeft] = useState<number | null>(null);
  const [selectedRight, setSelectedRight] = useState<number | null>(null);
  const [matchedIndices, setMatchedIndices] = useState<number[]>([]);
  const [wrongPair, setWrongPair] = useState<{ left: number; right: number } | null>(null);
  const [feedback, setFeedback] = useState<FeedbackState>(null);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completedRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const rightOrder = useMemo(() => buildShuffledRightOrder(visual), [visual]);
  const matchedSet = useMemo(() => new Set(matchedIndices), [matchedIndices]);
  const total = visual.pairs.length;
  const allMatched = total > 0 && matchedIndices.length >= total;

  const tryMatch = useCallback(
    (leftIdx: number, rightPairIdx: number) => {
      const pair = visual.pairs[leftIdx];
      if (!pair) return;

      if (leftIdx === rightPairIdx) {
        clearTimer();
        setWrongPair(null);
        setSelectedLeft(null);
        setSelectedRight(null);

        const nextMatched = matchedSet.has(leftIdx) ? matchedIndices : [...matchedIndices, leftIdx];
        setMatchedIndices(nextMatched);

        const okText = pair.note?.trim() || `Doğru! ${pair.concept}: ${pair.match}`;
        setFeedback({ type: 'ok', text: okText });

        if (nextMatched.length >= total) {
          if (!completedRef.current) {
            completedRef.current = true;
            if (onComplete) onComplete();
            else if (soundOn) lessonSound().sfx('ok');
          } else if (soundOn) {
            lessonSound().sfx('ok');
          }
        } else if (soundOn) {
          lessonSound().sfx('ok');
        }
      } else {
        clearTimer();
        if (soundOn) lessonSound().sfx('retry');
        setWrongPair({ left: leftIdx, right: rightPairIdx });
        setSelectedLeft(null);
        setSelectedRight(null);
        setFeedback({
          type: 'wrong',
          text: `"${pair.concept}" için diğer açıklamaları tekrar incele.`,
        });
        timerRef.current = setTimeout(() => {
          setWrongPair(null);
        }, 550);
      }
    },
    [clearTimer, matchedIndices, matchedSet, onComplete, soundOn, total, visual.pairs],
  );

  const handleLeftTap = (pairIdx: number) => {
    if (allMatched || matchedSet.has(pairIdx)) return;
    lessonSound().unlock();

    if (selectedRight !== null) {
      tryMatch(pairIdx, selectedRight);
      return;
    }

    if (soundOn) lessonSound().sfx('tap');
    setWrongPair(null);
    setSelectedLeft((prev) => (prev === pairIdx ? null : pairIdx));
  };

  const handleRightTap = (pairIdx: number) => {
    if (allMatched || matchedSet.has(pairIdx)) return;
    lessonSound().unlock();

    if (selectedLeft !== null) {
      tryMatch(selectedLeft, pairIdx);
      return;
    }

    if (soundOn) lessonSound().sfx('tap');
    setWrongPair(null);
    setSelectedRight((prev) => (prev === pairIdx ? null : pairIdx));
  };

  return (
    <div className="flex w-full flex-col items-center gap-3 px-1 py-1 sm:gap-4 sm:px-2">
      {/* Tek Satır Net Görev */}
      <p
        className="m-0 text-center font-extrabold leading-snug"
        style={{ fontSize: 'var(--fs-body)', color: palette.titleText }}
      >
        {visual.task}
      </p>

      {/* Çift Eşleştirme Kartı */}
      <div className="w-full overflow-hidden rounded-2xl border-2 border-slate-800 bg-white shadow-[0_4px_0_#1e293b] sm:rounded-3xl">
        <div
          className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-2 font-extrabold sm:px-6 sm:py-2.5"
          style={{ background: palette.headerBg, color: palette.titleText, fontSize: 'var(--fs-sm)' }}
        >
          <span className="inline-flex items-center gap-2">
            <Link2 className="h-[1.05em] w-[1.05em] shrink-0" aria-hidden="true" />
            <span>Kavrama ve açıklamasına dokunarak eşleştir</span>
          </span>
          <span className="rounded-full bg-white/85 px-3 py-0.5 font-black">
            {matchedIndices.length} / {total}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2.5 bg-[#FFFDF8] p-3 sm:gap-4 sm:p-5 lg:gap-5 lg:p-6">
          {/* Sol Sütun: Kavramlar */}
          <div className="flex flex-col gap-2 sm:gap-3 lg:gap-3.5">
            {visual.pairs.map((pair, idx) => {
              const isMatched = matchedSet.has(idx);
              const isSelected = selectedLeft === idx;
              const isWrong = wrongPair?.left === idx;
              return (
                <button
                  key={`left-${idx}-${pair.concept}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleLeftTap(idx)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[clamp(3.25rem,6.5dvh,5.25rem)] w-full items-center justify-between gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left font-extrabold transition-all duration-150 sm:rounded-2xl sm:px-5 sm:py-3.5 ${
                    isMatched
                      ? 'cursor-default border-emerald-400 bg-emerald-50 text-emerald-900'
                      : isWrong
                        ? 'cursor-pointer border-amber-400 bg-amber-50 text-amber-950'
                        : isSelected
                          ? 'cursor-pointer border-sky-500 bg-sky-50 text-sky-950 ring-2 ring-sky-200'
                          : 'cursor-pointer border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-50/40 active:translate-y-0'
                  }`}
                  style={{ fontSize: 'var(--fs-choice)' }}
                >
                  <span className="min-w-0 flex-1 leading-snug">{pair.concept}</span>
                  {isMatched && (
                    <span className="grid h-[1.35em] w-[1.35em] shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                      <Check className="h-[0.8em] w-[0.8em]" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {/* Sağ Sütun: Açıklama / Örnek */}
          <div className="flex flex-col gap-2 sm:gap-3 lg:gap-3.5">
            {rightOrder.map((pairIdx) => {
              const pair = visual.pairs[pairIdx];
              if (!pair) return null;
              const isMatched = matchedSet.has(pairIdx);
              const isSelected = selectedRight === pairIdx;
              const isWrong = wrongPair?.right === pairIdx;
              return (
                <button
                  key={`right-${pairIdx}-${pair.match}`}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleRightTap(pairIdx)}
                  aria-pressed={isSelected}
                  className={`flex min-h-[clamp(3.25rem,6.5dvh,5.25rem)] w-full items-center justify-between gap-2.5 rounded-xl border-2 px-3.5 py-2.5 text-left font-semibold transition-all duration-150 sm:rounded-2xl sm:px-5 sm:py-3.5 ${
                    isMatched
                      ? 'cursor-default border-emerald-400 bg-emerald-50 text-emerald-900'
                      : isWrong
                        ? 'cursor-pointer border-amber-400 bg-amber-50 text-amber-950'
                        : isSelected
                          ? 'cursor-pointer border-sky-500 bg-sky-50 text-sky-950 ring-2 ring-sky-200'
                          : 'cursor-pointer border-slate-200 bg-white text-slate-700 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-50/40 active:translate-y-0'
                  }`}
                  style={{ fontSize: 'var(--fs-choice)' }}
                >
                  <span className="min-w-0 flex-1 leading-snug">{pair.match}</span>
                  {isMatched && (
                    <span className="grid h-[1.35em] w-[1.35em] shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                      <Check className="h-[0.8em] w-[0.8em]" aria-hidden="true" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Anlık Öğretici Dönüt */}
      {feedback && (
        <div className="w-full" aria-live="polite">
          {feedback.type === 'ok' ? (
            <div
              className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-2.5 text-center font-bold text-emerald-900 sm:rounded-2xl sm:px-5 sm:py-3"
              style={{ fontSize: 'var(--fs-label)' }}
            >
              <Sparkles className="h-[1.1em] w-[1.1em] shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{feedback.text}</span>
            </div>
          ) : (
            <div
              className="flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-center font-bold text-amber-900 sm:rounded-2xl sm:px-5 sm:py-3"
              style={{ fontSize: 'var(--fs-label)' }}
            >
              <Lightbulb className="h-[1.1em] w-[1.1em] shrink-0 text-amber-600" aria-hidden="true" />
              <span>{feedback.text}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
