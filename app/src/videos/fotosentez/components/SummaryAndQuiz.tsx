'use client';

import React from 'react';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTER_QUIZZES, CHAPTER_SUMMARIES } from '../data';
import { pop } from '../sceneUtils';

export function SummaryScene({ frame }: { frame: VideoFrameContext }) {
  const summary = CHAPTER_SUMMARIES[frame.chapterId];
  if (!summary) return null;
  const p = frame.sentenceProgress;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center"
      style={{
        padding: '3cqw 5cqw',
        background: 'radial-gradient(ellipse at 80% 20%, #EAF2EC 0%, #D9E5DD 58%, #C9D9CF 100%)',
      }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: '88cqw' }}>
        <div
          className="inline-flex items-center rounded-full border border-[#059669]/35 bg-[#D1FAE5] font-extrabold uppercase tracking-widest text-[#065F46]"
          style={{ gap: '0.5cqw', padding: '0.35cqw 1.1cqw', marginBottom: '1cqw', fontSize: 'clamp(6px, 0.95cqw, 12px)' }}
        >
          <Sparkles style={{ width: '1cqw', height: '1cqw' }} />
          Bölüm {frame.chapterId} Özeti
        </div>

        <h3
          className="font-extrabold text-[#0E241E] tracking-tight"
          style={{ fontSize: 'clamp(13px, 3cqw, 38px)', marginBottom: '2.2cqw' }}
        >
          {summary.title}
        </h3>

        <div className="grid grid-cols-3" style={{ gap: '1.4cqw' }}>
          {summary.items.map((item, idx) => {
            const activeIdx = p < 0.36 ? 0 : p < 0.68 ? 1 : 2;
            const isCurrent = idx === activeIdx;
            const isReached = idx <= activeIdx;
            return (
              <div
                key={item.label}
                className="rounded-xl border bg-[#F5F8F6] flex flex-col transition-all duration-300"
                style={{
                  opacity: isReached ? 1 : 0.68,
                  transform: isCurrent ? 'translate3d(0, -4px, 0)' : 'translate3d(0, 0, 0)',
                  borderColor: isCurrent ? item.color : 'rgba(14, 36, 30, 0.14)',
                  borderTopColor: item.color,
                  borderTopWidth: 4,
                  boxShadow: isCurrent
                    ? '0 12px 24px -10px rgba(14, 36, 30, 0.22)'
                    : '0 2px 6px rgba(14, 36, 30, 0.06)',
                  padding: '1.6cqw',
                  gap: '0.6cqw',
                }}
              >
                <div
                  className="font-extrabold uppercase tracking-wider text-[#0E241E]"
                  style={{ fontSize: 'clamp(6px, 0.95cqw, 12px)' }}
                >
                  0{idx + 1} · {item.label}
                </div>
                <p
                  className="text-[#1F3A32] font-medium leading-snug"
                  style={{ fontSize: 'clamp(7px, 1.3cqw, 16px)' }}
                >
                  {item.detail}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export function QuizScene({ frame }: { frame: VideoFrameContext }) {
  const quiz = CHAPTER_QUIZZES[frame.chapterId];
  if (!quiz) return null;

  const cue = frame.sentence?.cue;
  const isThinking = cue === 'quiz-think';
  const showAnswer = cue === 'quiz-answer';

  const thinkDuration = Math.max(4, frame.sentenceDurationSec);
  const remainingSec = isThinking ? Math.max(1, Math.ceil(thinkDuration - frame.sentenceTimeSec)) : 0;
  const ringProgress = isThinking ? Math.min(1, frame.sentenceTimeSec / thinkDuration) : showAnswer ? 1 : 0;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center"
      style={{
        padding: '2.6cqw 5cqw',
        background: showAnswer
          ? 'radial-gradient(ellipse at 25% 25%, #E4F2EA 0%, #D5E4DB 58%, #C6D8CE 100%)'
          : 'radial-gradient(ellipse at 75% 20%, #ECECE2 0%, #DCE4DD 58%, #CDD9D1 100%)',
      }}
    >
      <div className="w-full mx-auto" style={{ maxWidth: '86cqw' }}>
        <div className="flex items-center justify-between gap-2" style={{ marginBottom: '1.2cqw' }}>
          <div
            className="inline-flex items-center rounded-full border border-[#B45309]/35 bg-[#FEF3C7] font-extrabold uppercase tracking-widest text-[#92400E]"
            style={{ padding: '0.35cqw 1.1cqw', fontSize: 'clamp(6px, 0.95cqw, 12px)' }}
          >
            Bölüm {frame.chapterId} Sorusu
          </div>

          {isThinking && (
            <div
              className="inline-flex items-center rounded-full border border-[#0369A1]/35 bg-[#E0F2FE] font-extrabold text-[#0C4A6E]"
              style={{ gap: '0.6cqw', padding: '0.35cqw 1.1cqw', fontSize: 'clamp(7px, 1.05cqw, 13px)' }}
            >
              <Clock className="text-[#0284C7]" style={{ width: '1.15cqw', height: '1.15cqw' }} />
              <span>Düşünme: {remainingSec} sn</span>
              <div className="rounded-full bg-[#0369A1]/20 overflow-hidden" style={{ width: '5cqw', height: '0.45cqw' }}>
                <div
                  className="h-full bg-[#0284C7] rounded-full"
                  style={{ width: `${(1 - ringProgress) * 100}%` }}
                />
              </div>
            </div>
          )}

          {showAnswer && (
            <div
              className="inline-flex items-center rounded-full border border-[#059669]/45 bg-[#D1FAE5] font-extrabold text-[#065F46]"
              style={{ gap: '0.45cqw', padding: '0.35cqw 1.1cqw', fontSize: 'clamp(7px, 1.05cqw, 13px)' }}
            >
              <CheckCircle2 style={{ width: '1.15cqw', height: '1.15cqw' }} />
              Doğru Cevap: {quiz.correctKey}
            </div>
          )}
        </div>

        <h3
          className="font-extrabold text-[#0E241E] leading-snug"
          style={{ fontSize: 'clamp(9px, 2.05cqw, 26px)', marginBottom: '1.6cqw' }}
        >
          {quiz.question}
        </h3>

        <div className="grid grid-cols-2" style={{ gap: '1cqw' }}>
          {quiz.options.map((opt) => {
            const isCorrect = opt.key === quiz.correctKey;
            const highlighted = showAnswer && isCorrect;
            const dimmed = showAnswer && !isCorrect;

            return (
              <div
                key={opt.key}
                className="flex items-start rounded-xl border transition-all duration-300 shadow-sm"
                style={{
                  gap: '0.85cqw',
                  padding: '0.95cqw 1.2cqw',
                  borderColor: highlighted
                    ? '#059669'
                    : 'rgba(14,36,30,0.18)',
                  borderWidth: highlighted ? 2 : 1,
                  backgroundColor: highlighted
                    ? '#D1FAE5'
                    : '#F5F8F6',
                  opacity: dimmed ? 0.72 : 1,
                }}
              >
                <span
                  className="shrink-0 rounded-md flex items-center justify-center font-extrabold"
                  style={{
                    width: '2.1cqw',
                    height: '2.1cqw',
                    minWidth: 16,
                    minHeight: 16,
                    fontSize: 'clamp(7px, 1.05cqw, 14px)',
                    backgroundColor: highlighted ? '#059669' : '#DCE6E0',
                    color: highlighted ? '#FFFFFF' : '#0E241E',
                  }}
                >
                  {opt.key}
                </span>
                <span
                  className="leading-snug font-semibold"
                  style={{
                    fontSize: 'clamp(7px, 1.25cqw, 16px)',
                    color: highlighted ? '#064E3B' : '#163029',
                  }}
                >
                  {opt.text}
                </span>
              </div>
            );
          })}
        </div>

        {showAnswer && (
          <div
            className="rounded-xl border border-[#059669]/40 bg-[#ECFDF5] text-[#064E3B] leading-snug shadow-sm"
            style={{ marginTop: '1.3cqw', padding: '0.9cqw 1.3cqw', fontSize: 'clamp(7px, 1.15cqw, 14.5px)' }}
          >
            <span className="font-extrabold text-[#047857] mr-1.5">Açıklama:</span>
            {quiz.explanation}
          </div>
        )}
      </div>
    </div>
  );
}
