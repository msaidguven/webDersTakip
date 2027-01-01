'use client';

import React from 'react';
import { CHAPTER_DETAILS } from '../data';
import { easeOutCubic, segProgress } from '../sceneUtils';

const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export function ChapterSummaryScene({
  chapterId,
  progress,
}: {
  chapterId: number;
  progress: number;
}) {
  const meta = CHAPTER_DETAILS[chapterId] ?? CHAPTER_DETAILS[1];
  const enter = easeOutCubic(segProgress(progress, 0.0, 0.35));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #DFE7E1 0%, #D2DFD6 100%)',
        padding: '3.8cqw 4.8cqw',
      }}
    >
      <div>
        <div
          className="inline-flex items-center rounded-full font-extrabold uppercase text-[#F8FAFC]"
          style={{
            backgroundColor: meta.accent,
            padding: '0.35cqw 1.1cqw',
            fontSize: '0.98cqw',
            letterSpacing: '0.14em',
          }}
        >
          {meta.label} · Bölüm Özeti
        </div>
        <h3
          className="font-black text-[#0F2620]"
          style={{ fontSize: '2.8cqw', marginTop: '0.8cqw', lineHeight: 1.15 }}
        >
          {meta.title}
        </h3>
      </div>

      <div
        className="grid grid-cols-3 my-auto"
        style={{
          gap: '1.8cqw',
          opacity: 0.78 + enter * 0.22,
          transform: `translateY(${(1 - enter) * 10}px)`,
        }}
      >
        {meta.summaryPoints.map((item, idx) => {
          const activeIdx = progress < 0.36 ? 0 : progress < 0.68 ? 1 : 2;
          const isCurrent = idx === activeIdx;
          const isReached = idx <= activeIdx;
          return (
          <div
            key={item.title}
            className="rounded-2xl border bg-[#EDF2EE]/95 flex flex-col justify-between transition-all duration-300"
            style={{
              padding: '2.0cqw 1.8cqw',
              borderColor: isCurrent ? meta.accent : 'rgba(15, 38, 32, 0.15)',
              opacity: isReached ? 1 : 0.68,
              transform: isCurrent ? 'translateY(-4px)' : 'translateY(0)',
              boxShadow: isCurrent ? '0 12px 24px -10px rgba(15, 38, 32, 0.2)' : '0 2px 6px rgba(15, 38, 32, 0.06)',
            }}
          >
            <div>
              <div className="flex items-center justify-between" style={{ marginBottom: '1.1cqw' }}>
                <span
                  className="inline-flex items-center justify-center rounded-lg font-black text-[#F8FAFC]"
                  style={{
                    backgroundColor: meta.accent,
                    width: '2.5cqw',
                    height: '2.5cqw',
                    fontSize: '1.2cqw',
                  }}
                >
                  {idx + 1}
                </span>
                <span
                  className="rounded-full border font-extrabold uppercase"
                  style={{
                    borderColor: `${meta.accent}55`,
                    backgroundColor: '#F4EFE4',
                    color: meta.accent,
                    padding: '0.28cqw 0.8cqw',
                    fontSize: '0.88cqw',
                    letterSpacing: '0.08em',
                  }}
                >
                  {item.tag}
                </span>
              </div>
              <div
                className="font-black text-[#0F2620]"
                style={{ fontSize: '1.7cqw', lineHeight: 1.25 }}
              >
                {item.title}
              </div>
              <p
                className="font-semibold text-[#1E352E]"
                style={{ fontSize: '1.28cqw', lineHeight: 1.48, marginTop: '0.8cqw' }}
              >
                {item.text}
              </p>
            </div>
          </div>
          );
        })}
      </div>

      <div
        className="flex items-center justify-between border-t border-[#0F2620]/15"
        style={{ paddingTop: '1.1cqw' }}
      >
        <div className="font-bold text-[#1E352E]" style={{ fontSize: '1.08cqw' }}>
          Sırada bu bölümü pekiştiren kısa bir kontrol sorusu var.
        </div>
        <div
          className="font-extrabold uppercase"
          style={{ color: meta.accent, fontSize: '1.0cqw', letterSpacing: '0.12em' }}
        >
          10. Sınıf · Coğrafya
        </div>
      </div>
    </div>
  );
}

export function ChapterQuizScene({
  chapterId,
  cue,
  progress,
  thinkElapsedSec,
  thinkDurationSec = 4,
}: {
  chapterId: number;
  cue: 'quiz-question' | 'quiz-think' | 'quiz-answer';
  progress: number;
  thinkElapsedSec: number;
  thinkDurationSec?: number;
}) {
  const meta = CHAPTER_DETAILS[chapterId] ?? CHAPTER_DETAILS[1];
  const quiz = meta.quiz;
  const isThink = cue === 'quiz-think';
  const isAnswer = cue === 'quiz-answer';
  const totalSec = Math.max(4, thinkDurationSec);
  const remainingExact = Math.max(0, totalSec - thinkElapsedSec);
  const remainSec = Math.max(1, Math.ceil(remainingExact));
  const timerRatio = Math.max(0, Math.min(1, remainingExact / totalSec));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #DFE7E1 0%, #D3E0D7 100%)',
        padding: '3.5cqw 4.8cqw',
      }}
    >
      {/* Header row */}
      <div className="flex items-center justify-between" style={{ gap: '1.5cqw' }}>
        <div
          className="inline-flex items-center rounded-full font-extrabold uppercase text-[#F8FAFC]"
          style={{
            backgroundColor: meta.accent,
            padding: '0.35cqw 1.15cqw',
            fontSize: '0.98cqw',
            letterSpacing: '0.14em',
          }}
        >
          {meta.label} · {isAnswer ? 'Doğru Cevap' : isThink ? 'Düşünme Süresi' : 'Kontrol Sorusu'}
        </div>

        {isThink && (
          <div className="flex items-center" style={{ gap: '0.8cqw' }}>
            <div
              className="rounded-full bg-[#0F2620]/15 overflow-hidden"
              style={{ width: '14cqw', height: '0.85cqw' }}
            >
              <div
                className="h-full rounded-full"
                style={{
                  width: `${(timerRatio * 100).toFixed(1)}%`,
                  backgroundColor: '#B45309',
                }}
              />
            </div>
            <span
              className="rounded-full bg-[#B45309] text-[#F8FAFC] font-black"
              style={{ padding: '0.28cqw 0.9cqw', fontSize: '1.05cqw' }}
            >
              {remainSec} sn
            </span>
          </div>
        )}
      </div>

      {/* Question box */}
      <div
        className="rounded-2xl border border-[#0F2620]/18 bg-[#EDF2EE]/96 shadow-sm"
        style={{ padding: '1.8cqw 2.2cqw', marginTop: '1.2cqw' }}
      >
        <p
          className="font-black text-[#0F2620]"
          style={{ fontSize: '2.05cqw', lineHeight: 1.3 }}
        >
          {quiz.question}
        </p>
      </div>

      {/* Fixed 2x2 grid for options (never collapses on mobile 16:9) */}
      <div className="grid grid-cols-2" style={{ gap: '1.35cqw', marginTop: '1.4cqw' }}>
        {quiz.options.map((opt, idx) => {
          const isCorrect = idx === quiz.correctIndex;
          let bg = '#EDF2EE';
          let border = 'rgba(15, 38, 32, 0.22)';
          let badgeBg = '#0F2620';
          let opacity = 1;

          if (isAnswer) {
            if (isCorrect) {
              bg = '#D1FAE5';
              border = '#047857';
              badgeBg = '#047857';
            } else {
              bg = '#E5EAE6';
              border = 'rgba(15, 38, 32, 0.16)';
              badgeBg = '#475569';
              opacity = 0.72; // Rule: never below 0.65
            }
          } else if (isThink) {
            border = 'rgba(180, 83, 9, 0.32)';
          }

          return (
            <div
              key={OPTION_LETTERS[idx]}
              className="rounded-xl border-2 flex items-center"
              style={{
                backgroundColor: bg,
                borderColor: border,
                opacity,
                padding: '1.25cqw 1.4cqw',
                gap: '1.1cqw',
              }}
            >
              <span
                className="shrink-0 rounded-lg flex items-center justify-center font-black text-[#F8FAFC]"
                style={{
                  backgroundColor: badgeBg,
                  width: '2.7cqw',
                  height: '2.7cqw',
                  fontSize: '1.25cqw',
                }}
              >
                {OPTION_LETTERS[idx]}
              </span>
              <span
                className="font-bold text-[#0F2620]"
                style={{ fontSize: '1.38cqw', lineHeight: 1.28 }}
              >
                {opt}
              </span>
            </div>
          );
        })}
      </div>

      {/* Bottom explanation / prompt bar */}
      <div
        className="rounded-xl border"
        style={{
          marginTop: '1.35cqw',
          padding: '1.05cqw 1.6cqw',
          borderColor: isAnswer ? '#047857' : 'rgba(15, 38, 32, 0.18)',
          backgroundColor: isAnswer ? '#ECFDF5' : '#F4EFE4',
          opacity: isAnswer ? 0.75 + 0.25 * easeOutCubic(segProgress(progress, 0, 0.3)) : 1,
        }}
      >
        <p
          className="font-bold"
          style={{
            fontSize: '1.2cqw',
            lineHeight: 1.38,
            color: isAnswer ? '#065F46' : '#78350F',
          }}
        >
          {isAnswer
            ? `Açıklama: ${quiz.explanation}`
            : isThink
              ? 'Seçenekleri dikkatle karşılaştır; doğru cevap süre bitince açılacak.'
              : 'Soruyu dikkatle oku ve kendi cevabını belirle.'}
        </p>
      </div>
    </div>
  );
}
