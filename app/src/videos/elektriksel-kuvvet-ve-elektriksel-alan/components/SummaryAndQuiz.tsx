'use client';

import React from 'react';
import { CheckCircle2, Clock, Sparkles } from 'lucide-react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTER_QUIZZES, CHAPTER_SUMMARIES } from '../data';
import { pop } from '../sceneUtils';
import { LabBackdrop } from './BrandFrames';

export function SummaryScene({ frame }: { frame: VideoFrameContext }) {
  const summary = CHAPTER_SUMMARIES[frame.chapterId];
  if (!summary) return null;
  const p = frame.sentenceProgress;

  return (
    <div
      className="relative w-full h-full flex flex-col justify-center overflow-hidden"
      style={{ padding: '3cqw 5cqw' }}
    >
      <LabBackdrop variant={frame.chapterId === 1 ? 'warm' : 'default'} />
      <div className="relative z-10 w-full mx-auto" style={{ maxWidth: '88cqw' }}>
        <div
          className="inline-flex items-center rounded-full border border-[#0F766E]/35 bg-[#CCFBF1] font-extrabold uppercase tracking-widest text-[#115E59]"
          style={{ gap: '0.5cqw', padding: '0.35cqw 1.1cqw', marginBottom: '1cqw', fontSize: 'clamp(6px, 0.95cqw, 12px)' }}
        >
          <Sparkles style={{ width: '1cqw', height: '1cqw' }} />
          Bölüm {frame.chapterId} Özeti
        </div>

        <h3
          className="font-extrabold text-[#0F172A] tracking-tight"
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
                className="rounded-xl border bg-[#F8FAFC] flex flex-col transition-all duration-300"
                style={{
                  opacity: isReached ? 1 : 0.68,
                  transform: isCurrent ? 'translate3d(0, -4px, 0)' : 'translate3d(0, 0, 0)',
                  borderColor: isCurrent ? item.color : 'rgba(15, 23, 42, 0.14)',
                  borderTopColor: item.color,
                  borderTopWidth: 4,
                  boxShadow: isCurrent
                    ? '0 12px 24px -10px rgba(15, 23, 42, 0.22)'
                    : '0 2px 6px rgba(15, 23, 42, 0.06)',
                  padding: '1.6cqw',
                  gap: '0.6cqw',
                }}
              >
                <div
                  className="font-extrabold uppercase tracking-wider"
                  style={{ color: item.color, fontSize: 'clamp(6px, 0.95cqw, 12px)' }}
                >
                  0{idx + 1} · {item.label}
                </div>
                <p
                  className="text-[#1E293B] font-semibold leading-snug"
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
      className="relative w-full h-full flex flex-col justify-center overflow-hidden"
      style={{ padding: '2.6cqw 5cqw' }}
    >
      <LabBackdrop variant={showAnswer ? 'field' : 'default'} />
      <div className="relative z-10 w-full mx-auto" style={{ maxWidth: '88cqw' }}>
        <div className="flex items-center justify-between gap-2" style={{ marginBottom: '1.2cqw' }}>
          <div
            className="inline-flex items-center rounded-full border border-[#B45309]/35 bg-[#FEF3C7] font-extrabold uppercase tracking-widest text-[#92400E]"
            style={{ padding: '0.35cqw 1.1cqw', fontSize: 'clamp(6px, 0.95cqw, 12px)' }}
          >
            Bölüm {frame.chapterId} Sorusu
          </div>

          {isThinking && (
            <div
              className="inline-flex items-center rounded-full border border-[#1D4ED8]/35 bg-[#DBEAFE] font-extrabold text-[#1E3A8A]"
              style={{ gap: '0.6cqw', padding: '0.35cqw 1.1cqw', fontSize: 'clamp(7px, 1.05cqw, 13px)' }}
            >
              <Clock className="text-[#1D4ED8]" style={{ width: '1.15cqw', height: '1.15cqw' }} />
              <span>Düşünme: {remainingSec} sn</span>
              <div className="rounded-full bg-[#1D4ED8]/20 overflow-hidden" style={{ width: '5cqw', height: '0.45cqw' }}>
                <div
                  className="h-full bg-[#1D4ED8] rounded-full"
                  style={{ width: `${(1 - ringProgress) * 100}%` }}
                />
              </div>
            </div>
          )}

          {showAnswer && (
            <div
              className="inline-flex items-center rounded-full border border-[#0F766E]/40 bg-[#CCFBF1] font-extrabold text-[#115E59]"
              style={{ gap: '0.5cqw', padding: '0.35cqw 1.1cqw', fontSize: 'clamp(7px, 1.05cqw, 13px)' }}
            >
              <CheckCircle2 style={{ width: '1.15cqw', height: '1.15cqw' }} />
              Doğru Cevap: {quiz.correctKey}
            </div>
          )}
        </div>

        <h3
          className="font-extrabold text-[#0F172A] leading-snug"
          style={{ fontSize: 'clamp(10px, 2.05cqw, 26px)', marginBottom: '1.6cqw' }}
        >
          {quiz.question}
        </h3>

        <div className="grid grid-cols-2" style={{ gap: '1cqw' }}>
          {quiz.options.map((opt) => {
            const isCorrect = opt.key === quiz.correctKey;
            const highlightCorrect = showAnswer && isCorrect;
            const dimWrong = showAnswer && !isCorrect;
            return (
              <div
                key={opt.key}
                className="rounded-xl border-2 flex items-center transition-colors duration-300"
                style={{
                  gap: '1cqw',
                  padding: '1.15cqw 1.3cqw',
                  backgroundColor: highlightCorrect ? '#CCFBF1' : '#F8FAFC',
                  borderColor: highlightCorrect ? '#0F766E' : 'rgba(15, 23, 42, 0.16)',
                  opacity: dimWrong ? 0.72 : 1,
                }}
              >
                <span
                  className="shrink-0 rounded-lg flex items-center justify-center font-black"
                  style={{
                    width: '2.3cqw',
                    height: '2.3cqw',
                    fontSize: 'clamp(7px, 1.2cqw, 15px)',
                    backgroundColor: highlightCorrect ? '#0F766E' : '#E2E8F0',
                    color: highlightCorrect ? '#FFFFFF' : '#0F172A',
                  }}
                >
                  {opt.key}
                </span>
                <span
                  className="font-bold text-[#0F172A] leading-snug"
                  style={{ fontSize: 'clamp(6.5px, 1.25cqw, 15.5px)' }}
                >
                  {opt.text}
                </span>
              </div>
            );
          })}
        </div>

        {showAnswer && (
          <div
            className="rounded-xl border border-[#0F766E]/35 bg-[#F8FAFC] text-[#0F172A] font-semibold leading-snug"
            style={{
              marginTop: '1.2cqw',
              padding: '0.9cqw 1.3cqw',
              fontSize: 'clamp(6.5px, 1.18cqw, 15px)',
            }}
          >
            <strong className="text-[#0F766E] mr-1">Açıklama:</strong>
            {quiz.explanation}
          </div>
        )}
      </div>
    </div>
  );
}
