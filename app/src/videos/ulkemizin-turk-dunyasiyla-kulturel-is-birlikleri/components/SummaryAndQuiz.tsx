'use client';

import React from 'react';
import { CHAPTER_DETAILS } from '../data';
import { clamp01, easeOutCubic, segProgress } from '../sceneUtils';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ChapterSummaryScene({
  chapterId,
  progress,
}: {
  chapterId: number;
  progress: number;
}) {
  const ch = CHAPTER_DETAILS[chapterId];
  if (!ch) return null;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 35%, #F2ECE0 0%, #E7DFD0 60%, #DDD3C1 100%)',
        padding: '3cqw 4cqw',
      }}
    >
      <div style={{ marginBottom: '2cqw' }}>
        <div
          className="font-extrabold uppercase tracking-[0.18em]"
          style={{ color: ch.accent, fontSize: '1.1cqw' }}
        >
          {ch.label} · Bölüm Özeti
        </div>
        <h3
          className="font-black text-[#1C1917] leading-tight"
          style={{ fontSize: '2.65cqw', marginTop: '0.3cqw' }}
        >
          {ch.title}
        </h3>
      </div>

      <div className="grid grid-cols-3 items-stretch" style={{ gap: '1.6cqw' }}>
        {ch.summaryPoints.map((pt, idx) => {
          const reveal = easeOutCubic(segProgress(progress, idx * 0.22, idx * 0.22 + 0.32));
          return (
            <div
              key={pt.title}
              className="relative z-10 flex flex-col rounded-2xl border-2 bg-[#FAF7F2]/95 shadow-sm"
              style={{
                borderColor: `${ch.accent}45`,
                padding: '1.6cqw 1.6cqw',
                opacity: 0.72 + 0.28 * reveal,
                transform: `translateY(${(1 - reveal) * 0.9}cqw)`,
              }}
            >
              <div className="flex items-center justify-between" style={{ marginBottom: '0.9cqw' }}>
                <span
                  className="inline-flex items-center justify-center rounded-lg font-black text-[#FAF7F2]"
                  style={{
                    backgroundColor: ch.accent,
                    width: '2.4cqw',
                    height: '2.4cqw',
                    fontSize: '1.15cqw',
                  }}
                >
                  {idx + 1}
                </span>
                <span
                  className="rounded-full font-extrabold uppercase tracking-wider"
                  style={{
                    backgroundColor: `${ch.accent}1A`,
                    color: ch.accent,
                    fontSize: '0.9cqw',
                    padding: '0.28cqw 0.85cqw',
                  }}
                >
                  {pt.tag}
                </span>
              </div>
              <div
                className="font-black text-[#1C1917] leading-snug"
                style={{ fontSize: '1.45cqw', marginBottom: '0.55cqw' }}
              >
                {pt.title}
              </div>
              <p
                className="font-semibold text-[#44403C] leading-relaxed"
                style={{ fontSize: '1.18cqw' }}
              >
                {pt.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function ChapterQuizScene({
  chapterId,
  cue,
  progress,
  thinkElapsedSec,
  thinkDurationSec,
}: {
  chapterId: number;
  cue: 'quiz-question' | 'quiz-think' | 'quiz-answer';
  progress: number;
  thinkElapsedSec: number;
  thinkDurationSec: number;
}) {
  const ch = CHAPTER_DETAILS[chapterId];
  if (!ch) return null;

  const isThink = cue === 'quiz-think';
  const isAnswer = cue === 'quiz-answer';
  const safeTotal = Math.max(1, thinkDurationSec);
  const remainingSec = Math.max(1, Math.ceil(safeTotal - thinkElapsedSec));
  const remainingRatio = clamp01((safeTotal - thinkElapsedSec) / safeTotal);
  const answerReveal = easeOutCubic(segProgress(progress, 0, 0.35));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'radial-gradient(ellipse at 50% 30%, #F3EDE1 0%, #E7DFD0 60%, #DCD2BF 100%)',
        padding: '2.6cqw 4cqw',
      }}
    >
      {/* Top bar */}
      <div className="relative z-10 flex items-center justify-between" style={{ gap: '1.5cqw' }}>
        <div
          className="inline-flex items-center rounded-full font-extrabold uppercase tracking-[0.16em] text-[#FAF7F2]"
          style={{
            backgroundColor: ch.accent,
            padding: '0.42cqw 1.3cqw',
            fontSize: '1.05cqw',
          }}
        >
          {ch.label} · Kendini Dene
        </div>

        {isThink && (
          <div
            className="flex items-center rounded-full border-2 border-[#B45309] bg-[#FEF3C7] font-black text-[#92400E]"
            style={{ padding: '0.35cqw 1.2cqw', fontSize: '1.15cqw', gap: '0.8cqw' }}
          >
            <span>Düşünme Süresi: {remainingSec} sn</span>
            <div
              className="rounded-full bg-[#B45309]/20 overflow-hidden"
              style={{ width: '8cqw', height: '0.65cqw' }}
            >
              <div
                className="h-full bg-[#B45309] rounded-full"
                style={{ width: `${remainingRatio * 100}%` }}
              />
            </div>
          </div>
        )}

        {isAnswer && (
          <div
            className="rounded-full border-2 border-[#0F766E] bg-[#CCFBF1] font-black text-[#0F766E]"
            style={{ padding: '0.35cqw 1.2cqw', fontSize: '1.15cqw' }}
          >
            Doğru Cevap: {OPTION_LETTERS[ch.quiz.correctIndex]}
          </div>
        )}
      </div>

      {/* Question stem */}
      <div
        className="relative z-10 rounded-2xl border-2 border-[#1C1917]/15 bg-[#FAF7F2]/95 shadow-sm"
        style={{ padding: '1.45cqw 2cqw', margin: '1.1cqw 0' }}
      >
        <p
          className="font-black text-[#1C1917] leading-snug"
          style={{ fontSize: '1.78cqw' }}
        >
          {ch.quiz.question}
        </p>
      </div>

      {/* Fixed 2x2 options grid (never stacks on mobile 16:9) */}
      <div className="relative z-10 grid grid-cols-2" style={{ gap: '1.2cqw' }}>
        {ch.quiz.options.map((opt, idx) => {
          const isCorrect = idx === ch.quiz.correctIndex;
          const borderColor = isAnswer
            ? isCorrect
              ? '#0F766E'
              : '#A8A29E'
            : `${ch.accent}45`;
          const bgColor = isAnswer
            ? isCorrect
              ? '#CCFBF1'
              : '#F5F0E6'
            : '#FAF7F2';
          const textOpacity = isAnswer && !isCorrect ? 0.72 : 1;

          return (
            <div
              key={opt}
              className="flex items-center rounded-2xl border-2 shadow-sm"
              style={{
                borderColor,
                backgroundColor: bgColor,
                padding: '1.05cqw 1.35cqw',
                gap: '1cqw',
                opacity: textOpacity,
              }}
            >
              <span
                className="flex shrink-0 items-center justify-center rounded-xl font-black"
                style={{
                  width: '2.6cqw',
                  height: '2.6cqw',
                  fontSize: '1.2cqw',
                  backgroundColor: isAnswer && isCorrect ? '#0F766E' : '#E7E0D3',
                  color: isAnswer && isCorrect ? '#FAF7F2' : '#1C1917',
                }}
              >
                {OPTION_LETTERS[idx]}
              </span>
              <span
                className="font-bold text-[#1C1917] leading-snug"
                style={{ fontSize: '1.3cqw' }}
              >
                {opt}
              </span>
            </div>
          );
        })}
      </div>

      {/* Explanation bar shown ONLY on quiz-answer */}
      <div style={{ minHeight: '4.4cqw', marginTop: '1cqw' }}>
        {isAnswer && (
          <div
            className="relative z-10 rounded-xl border-2 border-[#0F766E]/45 bg-[#ECFDF5]"
            style={{
              padding: '0.85cqw 1.4cqw',
              opacity: 0.7 + 0.3 * answerReveal,
            }}
          >
            <span
              className="font-black text-[#0F766E]"
              style={{ fontSize: '1.15cqw', marginRight: '0.6cqw' }}
            >
              Açıklama:
            </span>
            <span
              className="font-bold text-[#1C1917]"
              style={{ fontSize: '1.15cqw' }}
            >
              {ch.quiz.explanation}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
