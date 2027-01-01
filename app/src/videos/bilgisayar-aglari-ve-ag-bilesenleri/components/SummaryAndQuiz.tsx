'use client';

import React from 'react';
import { CHAPTER_QUIZZES, CHAPTER_SUMMARIES, PALETTE } from '../data';
import { clamp01 } from '../sceneUtils';

interface SummaryProps {
  chapterId: number;
  progress: number;
}

export function ChapterSummaryScene({ chapterId, progress }: SummaryProps) {
  const summary = CHAPTER_SUMMARIES[chapterId] ?? CHAPTER_SUMMARIES[1];
  const isSlate = chapterId === 5;
  const bg = isSlate
    ? `linear-gradient(150deg, ${PALETTE.slateTop} 0%, ${PALETTE.slateBottom} 100%)`
    : `linear-gradient(150deg, ${PALETTE.bgTop} 0%, ${PALETTE.bgBottom} 100%)`;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center overflow-hidden"
      style={{ background: bg, padding: '2.8cqw 4.5cqw' }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: '90cqw' }}>
        <div className="flex items-center" style={{ gap: '1cqw', marginBottom: '2cqw' }}>
          <span
            className="inline-flex items-center rounded-full font-extrabold uppercase tracking-wider shrink-0"
            style={{
              background: PALETTE.ink,
              color: PALETTE.inkLight,
              padding: '0.35cqw 1.1cqw',
              fontSize: 'clamp(6px, 0.95cqw, 12px)',
            }}
          >
            Bölüm Özeti
          </span>
          <h2
            className="font-extrabold leading-tight"
            style={{
              color: isSlate ? PALETTE.inkLight : PALETTE.ink,
              fontSize: 'clamp(11px, 2.5cqw, 34px)',
            }}
          >
            {summary.title}
          </h2>
        </div>

        <div className="grid grid-cols-3" style={{ gap: '1.3cqw' }}>
          {summary.points.map((pt, idx) => {
            const activeIdx = progress < 0.36 ? 0 : progress < 0.68 ? 1 : 2;
            const isCurrent = idx === activeIdx;
            const isReached = idx <= activeIdx;
            return (
              <div
                key={pt.label}
                className="rounded-xl border-2 flex flex-col transition-all duration-300"
                style={{
                  background: isSlate ? '#0F172A' : PALETTE.surface,
                  borderColor: isCurrent ? pt.accent : PALETTE.border,
                  opacity: isReached ? 1 : 0.68,
                  transform: isCurrent ? 'translateY(-4px)' : 'translateY(0)',
                  boxShadow: isCurrent ? '0 12px 24px -10px rgba(15, 23, 42, 0.22)' : 'none',
                  padding: '1.4cqw',
                  gap: '0.6cqw',
                }}
              >
                <div
                  className="rounded-md flex items-center justify-center font-extrabold shrink-0"
                  style={{
                    background: pt.accent,
                    color: PALETTE.inkLight,
                    width: '2.4cqw',
                    height: '2.4cqw',
                    minWidth: 16,
                    minHeight: 16,
                    fontSize: 'clamp(7px, 1.05cqw, 14px)',
                  }}
                >
                  {idx + 1}
                </div>
                <h3
                  className="font-extrabold leading-snug"
                  style={{
                    color: isSlate ? PALETTE.inkLight : PALETTE.ink,
                    fontSize: 'clamp(7.5px, 1.45cqw, 20px)',
                  }}
                >
                  {pt.label}
                </h3>
                <p
                  className="font-medium leading-snug"
                  style={{
                    color: isSlate ? PALETTE.inkLightSoft : PALETTE.inkSoft,
                    fontSize: 'clamp(6.5px, 1.15cqw, 15px)',
                  }}
                >
                  {pt.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

interface QuizProps {
  chapterId: number;
  cue: 'quiz-question' | 'quiz-think' | 'quiz-answer';
  progress: number;
  thinkElapsedSec: number;
}

export function ChapterQuizScene({
  chapterId,
  cue,
  thinkElapsedSec,
  thinkDurationSec = 4,
}: QuizProps & { thinkDurationSec?: number }) {
  const quiz = CHAPTER_QUIZZES[chapterId] ?? CHAPTER_QUIZZES[1];
  const isSlate = chapterId === 5;
  const isThinking = cue === 'quiz-think';
  const isAnswered = cue === 'quiz-answer';
  const totalSec = Math.max(4, thinkDurationSec);
  const remainingExact = Math.max(0, totalSec - thinkElapsedSec);
  const countdownRatio = isThinking ? clamp01(remainingExact / totalSec) : 0;

  const bg = isSlate
    ? `linear-gradient(150deg, ${PALETTE.slateTop} 0%, ${PALETTE.slateBottom} 100%)`
    : `linear-gradient(150deg, ${PALETTE.bgTop} 0%, ${PALETTE.bgBottom} 100%)`;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center overflow-hidden"
      style={{ background: bg, padding: '2.2cqw 4.5cqw' }}
    >
      <div className="w-full mx-auto flex flex-col" style={{ maxWidth: '88cqw', gap: '1.1cqw' }}>
        {/* Üst durum çubuğu */}
        <div className="flex items-center justify-between" style={{ gap: '1cqw' }}>
          <div
            className="inline-flex items-center rounded-full font-extrabold uppercase tracking-wider"
            style={{
              background: isAnswered ? PALETTE.green : PALETTE.indigo,
              color: PALETTE.inkLight,
              padding: '0.32cqw 1.1cqw',
              fontSize: 'clamp(6px, 0.95cqw, 12px)',
            }}
          >
            {isAnswered
              ? `Doğru Cevap: ${quiz.correctKey}`
              : isThinking
                ? 'Düşünme Süresi'
                : `Bölüm ${chapterId} Sorusu`}
          </div>

          {isThinking && (
            <div className="flex items-center flex-1" style={{ gap: '0.8cqw', maxWidth: '24cqw' }}>
              <div
                className="flex-1 rounded-full overflow-hidden border"
                style={{
                  height: '0.7cqw',
                  minHeight: 5,
                  background: isSlate ? '#0F172A' : PALETTE.surface,
                  borderColor: PALETTE.border,
                }}
              >
                <div
                  className="h-full rounded-full transition-all duration-150"
                  style={{
                    width: `${Math.round(countdownRatio * 100)}%`,
                    background: PALETTE.amberBright,
                  }}
                />
              </div>
              <span
                className="font-extrabold tabular-nums text-right"
                style={{
                  color: isSlate ? PALETTE.inkLight : PALETTE.ink,
                  fontSize: 'clamp(7px, 1.1cqw, 14px)',
                  minWidth: '2.2cqw',
                }}
              >
                {Math.max(1, Math.ceil(remainingExact))} sn
              </span>
            </div>
          )}
        </div>

        {/* Soru metni */}
        <div
          className="rounded-xl border-2"
          style={{
            background: isSlate ? '#0F172A' : PALETTE.surface,
            borderColor: PALETTE.border,
            padding: '1.15cqw 1.6cqw',
          }}
        >
          <p
            className="font-extrabold leading-snug"
            style={{
              color: isSlate ? PALETTE.inkLight : PALETTE.ink,
              fontSize: 'clamp(8px, 1.85cqw, 24px)',
            }}
          >
            {quiz.question}
          </p>
        </div>

        {/* Şıklar — 16:9 sahnede masaüstü ve mobilde her zaman 2x2 orantılı ızgara */}
        <div className="grid grid-cols-2" style={{ gap: '0.9cqw' }}>
          {quiz.options.map((opt) => {
            const isCorrect = opt.key === quiz.correctKey;
            const highlightCorrect = isAnswered && isCorrect;
            const dimWrong = isAnswered && !isCorrect;

            return (
              <div
                key={opt.key}
                className="rounded-xl border-2 flex items-center transition-all duration-300"
                style={{
                  gap: '0.85cqw',
                  padding: '0.85cqw 1.15cqw',
                  background: highlightCorrect
                    ? '#DCFCE7'
                    : isSlate
                      ? '#1E293B'
                      : PALETTE.surface,
                  borderColor: highlightCorrect
                    ? PALETTE.green
                    : isSlate
                      ? '#475569'
                      : PALETTE.border,
                  opacity: dimWrong ? 0.78 : 1,
                }}
              >
                <span
                  className="shrink-0 rounded-md flex items-center justify-center font-extrabold"
                  style={{
                    width: '2.1cqw',
                    height: '2.1cqw',
                    minWidth: 16,
                    minHeight: 16,
                    fontSize: 'clamp(6.5px, 1.05cqw, 14px)',
                    background: highlightCorrect
                      ? PALETTE.green
                      : isSlate
                        ? '#334155'
                        : PALETTE.ink,
                    color: PALETTE.inkLight,
                  }}
                >
                  {opt.key}
                </span>
                <span
                  className="font-bold leading-snug"
                  style={{
                    fontSize: 'clamp(6.5px, 1.25cqw, 16px)',
                    color: highlightCorrect
                      ? '#14532D'
                      : isSlate
                        ? PALETTE.inkLight
                        : PALETTE.ink,
                  }}
                >
                  {opt.text}
                </span>
              </div>
            );
          })}
        </div>

        {/* Açıklama — sadece cevap açıldığında görünür */}
        {isAnswered && (
          <div
            className="rounded-xl border-2"
            style={{
              background: '#DCFCE7',
              borderColor: PALETTE.green,
              color: '#14532D',
              padding: '0.8cqw 1.2cqw',
            }}
          >
            <p
              className="font-bold leading-snug"
              style={{ fontSize: 'clamp(6.5px, 1.15cqw, 15px)' }}
            >
              {quiz.explanation}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
