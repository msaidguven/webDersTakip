'use client';

import React, { useEffect, useRef } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import {
  clamp01,
  cueRemainingSec,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { VideoStageFrame } from '../../kit';

export const DBT_COLORS = {
  bgStart: '#F8F5EE',
  bgEnd: '#EAE6DC',
  surface: '#FFFFFF',
  surfaceSoft: '#F5F2EA',
  border: '#D6CCB8',
  borderSoft: '#E2E8F0',
  text: '#0F172A',
  muted: '#475569',
  navy: '#1E3A5F',
  navySoft: '#E0E7FF',
  sky: '#0284C7',
  skySoft: '#E0F2FE',
  teal: '#0F766E',
  tealSoft: '#CCFBF1',
  green: '#059669',
  greenSoft: '#ECFDF5',
  amber: '#B45309',
  amberBright: '#D97706',
  amberSoft: '#FEF3C7',
  red: '#DC2626',
  redSoft: '#FEE2E2',
} as const;

export function r2(n: number): string {
  return n.toFixed(2);
}

export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
  volume = 0.16,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (isPlaying && !firedRef.current) {
      firedRef.current = true;
      if (kind === 'whoosh') {
        playSceneTransitionSfx('slide-left', volume);
      } else {
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/** Deterministic monotonic reveal driven strictly by cue progress (no CSS transitions). */
export function CueReveal({
  visible,
  progress,
  children,
  className = '',
  yOffset = 14,
  scaleFrom = 0.97,
}: {
  visible: boolean;
  progress: number;
  children: React.ReactNode;
  className?: string;
  yOffset?: number;
  scaleFrom?: number;
}) {
  const t = visible ? easeOutCubic(clamp01(progress)) : 0;
  const ty = lerp(yOffset, 0, t);
  const sc = lerp(scaleFrom, 1, t);
  return (
    <div
      className={className}
      style={{
        opacity: t,
        transform: `translate3d(0, ${r2(ty)}px, 0) scale(${sc.toFixed(3)})`,
      }}
    >
      {children}
    </div>
  );
}

/** Light-themed thinking countdown timer (48px tall) safely placed above y>=635 subtitle zone. */
export function ThinkTimerPill({
  label = 'Düşün',
  secondsLeft,
  progress,
}: {
  label?: string;
  secondsLeft: number;
  progress: number;
}) {
  const p = clamp01(progress);
  return (
    <div className="inline-flex items-center gap-3 px-4 py-1.5 h-[48px] rounded-full bg-white text-slate-900 shadow-md border-2 border-amber-500">
      <div className="w-8 h-8 rounded-full bg-amber-500 text-white font-black text-[18px] flex items-center justify-center shrink-0">
        {Math.max(1, secondsLeft)}
      </div>
      <span className="text-[18px] font-bold tracking-tight whitespace-nowrap text-slate-900">
        {label}
      </span>
      <div className="w-[84px] h-2.5 rounded-full bg-amber-100 overflow-hidden shrink-0">
        <div
          className="h-full rounded-full bg-amber-600"
          style={{ width: `${Math.max(6, Math.round(100 * (1 - p)))}%` }}
        />
      </div>
    </div>
  );
}

/** Consistent, respectful, faceless geometric human figure SVG (no childish cartoons). */
export function HumanFigureSvg({
  color = '#0F766E',
  accent = '#1E3A5F',
  x = 0,
  y = 0,
  scale = 1,
  holdingItem,
}: {
  color?: string;
  accent?: string;
  x?: number;
  y?: number;
  scale?: number;
  holdingItem?: 'book' | 'pencil' | 'bag';
}) {
  return (
    <g transform={`translate(${r2(x)}, ${r2(y)}) scale(${scale.toFixed(3)})`}>
      {/* Head */}
      <circle cx="0" cy="-34" r="11" fill={accent} />
      {/* Shoulders & Torso */}
      <path
        d="M -17 -16 C -17 -20 -9 -22 0 -22 C 9 -22 17 -20 17 -16 L 14 14 L -14 14 Z"
        fill={color}
      />
      {/* Legs */}
      <rect x="-11" y="14" width="8" height="22" rx="4" fill={accent} />
      <rect x="3" y="14" width="8" height="22" rx="4" fill={accent} />
      {holdingItem === 'book' && (
        <rect x="10" y="-8" width="14" height="18" rx="2" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
      )}
      {holdingItem === 'pencil' && (
        <line x1="14" y1="0" x2="32" y2="-10" stroke="#D97706" strokeWidth="4" strokeLinecap="round" />
      )}
      {holdingItem === 'bag' && (
        <rect x="11" y="-2" width="14" height="16" rx="3" fill="#D97706" stroke="#92400E" strokeWidth="2" />
      )}
    </g>
  );
}

/** Shared reusable multiple-choice quiz scene layout with guaranteed late answer reveal. */
export interface QuizOption {
  letter: 'A' | 'B' | 'C' | 'D';
  text: string;
  phrase: string;
  fallbackProgress: number;
}

export function MultipleChoiceStage({
  props,
  eyebrow,
  title,
  rightTag,
  question,
  options,
  correctLetter,
  answerPhrase,
  answerFallback,
  thinkPhrase = 'Bir düşün',
  thinkFallback,
  visualSlot,
}: {
  props: PreviewSceneProps;
  eyebrow: string;
  title: string;
  rightTag: string;
  question: string;
  options: QuizOption[];
  correctLetter: 'A' | 'B' | 'C' | 'D';
  answerPhrase: string;
  answerFallback: number;
  thinkPhrase?: string;
  thinkFallback: number;
  visualSlot?: React.ReactNode;
}) {
  const showAnswer = hasReachedCue(props, answerPhrase, answerFallback, 1, 0.08);
  const thinkStarted = hasReachedCue(props, thinkPhrase, thinkFallback, 1, 0.1);
  const remaining = cueRemainingSec(props, answerPhrase, answerFallback, 1, 0.08);
  const showTimer = thinkStarted && !showAnswer && remaining > 0.1;

  useSceneSfx(showAnswer, props.isPlaying, 'victory', 0.18);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel={title}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="rounded-2xl bg-white border-2 border-[#D6CCB8] px-6 py-4 shadow-sm flex items-center justify-between gap-4 shrink-0">
          <p className="text-[22px] font-extrabold text-slate-900 leading-snug">{question}</p>
          {visualSlot && <div className="shrink-0">{visualSlot}</div>}
        </div>

        <div className="grid grid-cols-2 gap-4 flex-1 min-h-0">
          {options.map((opt) => {
            const shown = hasReachedCue(props, opt.phrase, opt.fallbackProgress, 1, 0.1);
            const isCorrect = opt.letter === correctLetter;
            const highlightCorrect = showAnswer && isCorrect;
            const dimWrong = showAnswer && !isCorrect;
            return (
              <div
                key={opt.letter}
                className={`rounded-2xl border-2 px-5 py-4 flex items-center gap-4 min-h-0 overflow-hidden shadow-sm ${
                  highlightCorrect
                    ? 'bg-emerald-50 border-emerald-600'
                    : 'bg-white border-slate-200'
                }`}
                style={{
                  opacity: !shown ? 0.18 : dimWrong ? 0.58 : 1,
                  transform: `translate3d(0, ${shown ? 0 : 10}px, 0)`,
                }}
              >
                <div
                  className={`w-11 h-11 rounded-xl font-black text-[22px] flex items-center justify-center shrink-0 ${
                    highlightCorrect
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-800 border border-slate-300'
                  }`}
                >
                  {opt.letter}
                </div>
                <div className="text-[20px] font-bold text-slate-900 leading-snug flex-1 min-w-0">
                  {opt.text}
                </div>
                {highlightCorrect && (
                  <CheckCircle2 className="w-8 h-8 text-emerald-600 shrink-0" />
                )}
              </div>
            );
          })}
        </div>

        <div className="h-[52px] flex items-center justify-center shrink-0">
          {showTimer && (
            <ThinkTimerPill
              label="Bir düşün..."
              secondsLeft={Math.ceil(remaining)}
              progress={clamp01(1 - remaining / 3.5)}
            />
          )}
          {showAnswer && (
            <div className="inline-flex items-center gap-2.5 px-6 h-[48px] rounded-full bg-emerald-600 text-white text-[20px] font-extrabold shadow-md">
              <CheckCircle2 className="w-6 h-6" />
              Doğru cevap: {correctLetter} seçeneği
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
