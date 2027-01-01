'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { QUIZ_DATA, SUMMARY_DATA } from '../data';
import { PhysicsBackdrop } from './PhysicsBackdrop';

/** Bölüm özeti sahnesi — sese eşzamanlı aşamalı vurgu ve içeriğe orantılı 3 sütunlu kartlar. */
export function SummaryScene({ frame }: { frame: VideoFrameContext }) {
  const data = SUMMARY_DATA[frame.chapterId] ?? SUMMARY_DATA[1];
  const p = frame.sentenceProgress;
  // Anlatıcı 1., 2., 3. maddeyi sırayla söylerken ilgili kartı öne çıkar
  const activeIdx = p < 0.36 ? 0 : p < 0.68 ? 1 : 2;

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-center"
      style={{
        background: 'radial-gradient(ellipse at 50% 45%, #E8EEF5 0%, #D9E2EC 56%, #CBD5E1 100%)',
        padding: '3.2cqw 4.2cqw 3.6cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      <div className="relative z-10 max-w-[70cqw]">
        <div
          className="font-extrabold uppercase tracking-[0.16em]"
          style={{ color: data.accent, fontSize: 'clamp(7px, 1.05cqw, 13px)' }}
        >
          {data.kicker}
        </div>
        <h3
          className="font-black text-[#0F172A] tracking-tight leading-tight"
          style={{ fontSize: 'clamp(13px, 2.8cqw, 36px)', marginTop: '0.4cqw' }}
        >
          {data.heading}
        </h3>
      </div>

      {/* İçeriğe orantılı, gereksiz boşluksuz 3 sütunlu kartlar + sese senkron aktif vurgu */}
      <div
        className="relative z-10 items-stretch"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
          gap: '1.6cqw',
          marginTop: '2.6cqw',
        }}
      >
        {data.points.map((pt, idx) => {
          const isReached = idx <= activeIdx;
          const isCurrent = idx === activeIdx;
          return (
            <div
              key={pt.label}
              className="flex flex-col justify-start rounded-2xl border bg-[#F8FAFC] transition-all duration-300"
              style={{
                padding: '2.2cqw 1.9cqw',
                borderTopWidth: '0.45cqw',
                borderTopColor: data.accent,
                borderColor: isCurrent ? data.accent : 'rgba(15, 23, 42, 0.14)',
                opacity: isReached ? 1 : 0.68,
                transform: isCurrent ? 'translateY(-0.45cqw)' : 'translateY(0)',
                boxShadow: isCurrent
                  ? '0 14px 28px -12px rgba(15, 23, 42, 0.22)'
                  : '0 2px 6px rgba(15, 23, 42, 0.06)',
              }}
            >
              <div
                className="inline-flex items-center justify-center rounded-full font-black"
                style={{
                  backgroundColor: data.accent,
                  color: '#FFFFFF',
                  width: '2.5cqw',
                  height: '2.5cqw',
                  minWidth: '16px',
                  minHeight: '16px',
                  fontSize: 'clamp(8px, 1.2cqw, 15px)',
                }}
              >
                {idx + 1}
              </div>
              <div
                className="font-black text-[#0F172A] leading-snug"
                style={{ fontSize: 'clamp(9px, 1.75cqw, 22px)', marginTop: '1.2cqw' }}
              >
                {pt.label}
              </div>
              <p
                className="font-semibold text-[#334155] leading-snug"
                style={{ fontSize: 'clamp(7px, 1.3cqw, 17px)', marginTop: '0.75cqw' }}
              >
                {pt.detail}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/**
 * Bölüm sonu soru sahnesi:
 * - `quiz-question`: Soru ve seçenekler okunur
 * - `quiz-think`: 4 saniyelik düşünme sayacı çalışır (cevap kapalı)
 * - `quiz-answer`: Doğru cevap vurgulanır, kısa açıklama açılır (pasif şıklar ≥ 0.72 opaklıkta!)
 */
export function QuizScene({ frame }: { frame: VideoFrameContext }) {
  const cue = frame.sentence?.cue ?? 'quiz-question';
  const isThink = cue === 'quiz-think';
  const isAnswer = cue === 'quiz-answer';
  const q = QUIZ_DATA[frame.chapterId] ?? QUIZ_DATA[1];
  const thinkTotal = Math.max(4, frame.sentenceDurationSec);
  const thinkRemainingExact = Math.max(0, thinkTotal - frame.sentenceTimeSec);
  const thinkRemaining = Math.max(1, Math.ceil(thinkRemainingExact));
  const thinkRatio = Math.max(0, Math.min(1, thinkRemainingExact / thinkTotal));

  return (
    <div
      className="relative w-full h-full overflow-hidden flex flex-col justify-between"
      style={{
        background: 'radial-gradient(ellipse at 50% 42%, #E8EEF5 0%, #D9E2EC 56%, #CBD5E1 100%)',
        padding: '3cqw 4.2cqw',
      }}
    >
      <PhysicsBackdrop tone="slate" />

      {/* Üst başlık ve düşünme sayacı */}
      <div className="relative z-10 flex items-center justify-between" style={{ gap: '1.5cqw', paddingRight: '21cqw' }}>
        <div
          className="inline-flex items-center rounded-full border border-[#1D4ED8]/25 bg-[#DBEAFE] font-extrabold uppercase tracking-[0.14em] text-[#1E3A8A]"
          style={{
            fontSize: 'clamp(7px, 1.0cqw, 13px)',
            padding: '0.4cqw 1.1cqw',
          }}
        >
          Bölüm {frame.chapterId} · Kontrol Sorusu
        </div>

        {isThink && (
          <div
            className="inline-flex items-center rounded-full border border-[#D97706]/45 bg-[#FEF3C7] font-extrabold text-[#92400E]"
            style={{
              fontSize: 'clamp(7px, 1.05cqw, 14px)',
              padding: '0.35cqw 1cqw',
              gap: '0.5cqw',
            }}
          >
            <span
              className="rounded-full bg-[#D97706]"
              style={{ width: '0.55cqw', height: '0.55cqw' }}
            />
            Düşünme Süresi: {thinkRemaining} sn
          </div>
        )}
      </div>

      {/* Soru metni */}
      <div
        className="relative z-10 rounded-2xl border border-[#0F172A]/12 bg-[#F8FAFC]/96 shadow-sm"
        style={{ padding: '1.5cqw 2cqw', marginTop: '1cqw' }}
      >
        <p
          className="font-black text-[#0F172A] leading-snug"
          style={{ fontSize: 'clamp(9px, 1.95cqw, 25px)' }}
        >
          {q.question}
        </p>
      </div>

      {/* Düşünme ilerleme çubuğu */}
      {isThink && (
        <div
          className="relative z-10 w-full overflow-hidden rounded-full bg-[#0F172A]/12"
          style={{ height: '0.55cqw', marginTop: '0.8cqw' }}
        >
          <div
            className="h-full rounded-full bg-[#D97706]"
            style={{ width: `${(thinkRatio * 100).toFixed(1)}%` }}
          />
        </div>
      )}

      {/* Seçenekler — sabit 2×2 ızgara */}
      <div
        className="relative z-10 flex-1 content-center"
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
          gap: '1.15cqw',
          marginTop: '1cqw',
        }}
      >
        {q.options.map((opt) => {
          const isCorrect = opt.letter === q.correctLetter;
          const borderColor = isAnswer && isCorrect ? '#059669' : '#0F172A24';
          const bgColor = isAnswer && isCorrect ? '#ECFDF5' : '#F8FAFC';
          const badgeBg = isAnswer && isCorrect ? '#059669' : '#1E293B';
          const textOpacity = isAnswer && !isCorrect ? 0.74 : 1;

          return (
            <div
              key={opt.letter}
              className="flex items-center rounded-xl border-2 shadow-sm transition-colors"
              style={{
                borderColor,
                backgroundColor: bgColor,
                padding: '1.1cqw 1.4cqw',
                gap: '1cqw',
                opacity: textOpacity,
              }}
            >
              <span
                className="flex shrink-0 items-center justify-center rounded-lg font-black"
                style={{
                  backgroundColor: badgeBg,
                  color: '#FFFFFF',
                  width: '2.6cqw',
                  height: '2.6cqw',
                  minWidth: '16px',
                  minHeight: '16px',
                  fontSize: 'clamp(8px, 1.35cqw, 17px)',
                }}
              >
                {opt.letter}
              </span>
              <span
                className="font-bold text-[#0F172A] leading-snug"
                style={{ fontSize: 'clamp(8px, 1.45cqw, 19px)' }}
              >
                {opt.text}
              </span>
            </div>
          );
        })}
      </div>

      {/* Alt açıklama bandı */}
      <div
        className="relative z-10 rounded-xl border"
        style={{
          marginTop: '0.9cqw',
          padding: '0.9cqw 1.5cqw',
          backgroundColor: isAnswer ? '#D1FAE5' : '#E2E8F0',
          borderColor: isAnswer ? '#059669' : '#94A3B8',
          minHeight: '3.6cqw',
          display: 'flex',
          alignItems: 'center',
        }}
      >
        <p
          className="font-bold leading-snug"
          style={{
            color: isAnswer ? '#065F46' : '#334155',
            fontSize: 'clamp(7px, 1.25cqw, 16px)',
          }}
        >
          {isAnswer
            ? `Cevap ${q.correctLetter}: ${q.explanation}`
            : 'Doğru cevabı düşündükten sonra açıklama burada açılacaktır.'}
        </p>
      </div>
    </div>
  );
}
