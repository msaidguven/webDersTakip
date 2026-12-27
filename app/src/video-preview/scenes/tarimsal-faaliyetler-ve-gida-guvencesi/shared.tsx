'use client';

import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';

export const TARIM_SLUG = 'tarimsal-faaliyetler-ve-gida-guvencesi';

export function asset(file: string): string {
  return videoAssetUrl(`${TARIM_SLUG}/${file}`);
}

export function r2(value: number): string {
  return (Math.round(value * 100) / 100).toFixed(2);
}

export function TarimFrame({
  eyebrow,
  title,
  rightTag,
  caption,
  thumbnail,
  ariaLabel,
  children,
}: {
  eyebrow?: string;
  title?: string;
  rightTag?: string;
  caption?: string;
  thumbnail?: boolean;
  ariaLabel: string;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel={ariaLabel}
      eyebrow={eyebrow}
      title={title}
      rightTag={rightTag}
      caption={caption}
      thumbnail={thumbnail}
    >
      {children}
    </VideoStageFrame>
  );
}

/**
 * Monotonic cue-gated reveal wrapper for secondary cards and steps.
 * Primary focal elements stay visible={true} at t=0.
 */
export function CueReveal({
  visible,
  fromY = 14,
  className = '',
  children,
}: {
  visible: boolean;
  fromY?: number;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: `translate3d(0, ${visible ? 0 : fromY}px, 0)`,
        transition: 'opacity 380ms ease-out, transform 380ms ease-out',
        pointerEvents: visible ? 'auto' : 'none',
      }}
    >
      {children}
    </div>
  );
}

/**
 * Clean photo container: never overlays badges on top of the photo.
 * Label sits cleanly in a bottom footer bar outside the image frame.
 */
export function PhotoCard({
  src,
  alt,
  label,
  sublabel,
  fit = 'cover',
  heightClass = 'h-[240px]',
  accent = 'border-[#D6CCB8]',
  className = '',
}: {
  src: string;
  alt: string;
  label?: string;
  sublabel?: string;
  fit?: 'cover' | 'contain';
  heightClass?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <div
      className={`min-h-0 overflow-hidden rounded-2xl border bg-white shadow-sm flex flex-col ${accent} ${className}`}
    >
      <div className={`relative w-full ${heightClass} shrink-0 overflow-hidden bg-slate-100`}>
        <img
          src={src}
          alt={alt}
          loading="eager"
          className={`w-full h-full ${fit === 'contain' ? 'object-contain' : 'object-cover'}`}
        />
      </div>
      {(label || sublabel) && (
        <div className="px-4 py-2.5 bg-white border-t border-slate-100">
          {label && <div className="text-[16px] font-extrabold text-slate-900 leading-snug">{label}</div>}
          {sublabel && <div className="text-[14px] font-medium text-slate-600 mt-0.5 leading-snug">{sublabel}</div>}
        </div>
      )}
    </div>
  );
}

export function ThinkTimerPill({
  props,
  answerPhrase,
  fallbackAnswerProgress,
  occurrence = 1,
}: {
  props: PreviewSceneProps;
  answerPhrase: string;
  fallbackAnswerProgress: number;
  occurrence?: number;
}) {
  const remaining = cueRemainingSec(props, answerPhrase, fallbackAnswerProgress, occurrence);
  const answered = hasReachedCue(props, answerPhrase, fallbackAnswerProgress, occurrence);
  if (answered) return null;

  const secs = Math.max(1, Math.ceil(remaining));
  return (
    <div
      data-think-timer="true"
      className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-300 text-amber-950 text-[15px] font-bold shadow-sm"
    >
      <Clock className="w-4 h-4 text-amber-700" />
      <span>Düşünme Süresi · {secs} sn</span>
    </div>
  );
}

export interface QuizOptionItem {
  key: 'A' | 'B' | 'C' | 'D';
  text: string;
}

export function QuizSceneView({
  props,
  eyebrow,
  title,
  question,
  options,
  correctKey,
  answerPhrase,
  fallbackAnswerProgress,
  steps,
  stepCues,
  visualSlot,
}: {
  props: PreviewSceneProps;
  eyebrow: string;
  title: string;
  question: string;
  options: QuizOptionItem[];
  correctKey: 'A' | 'B' | 'C' | 'D';
  answerPhrase: string;
  fallbackAnswerProgress: number;
  steps: string[];
  stepCues: Array<{ phrase: string; fallback: number }>;
  visualSlot?: React.ReactNode;
}) {
  const answered = hasReachedCue(props, answerPhrase, fallbackAnswerProgress);

  return (
    <TarimFrame
      eyebrow={eyebrow}
      title={title}
      rightTag="Kontrol Sorusu"
      thumbnail={props.thumbnail}
      ariaLabel={title}
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Left: Question + Options */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
            <p className="text-[20px] font-extrabold text-slate-900 leading-snug">{question}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {options.map((opt) => {
              const isCorrect = opt.key === correctKey;
              const highlight = answered && isCorrect;
              const dimmed = answered && !isCorrect;
              return (
                <div
                  key={opt.key}
                  className={`rounded-xl border px-4 py-3 flex items-center gap-3 transition-all duration-300 ${
                    highlight
                      ? 'bg-emerald-50 border-emerald-500 shadow-sm'
                      : dimmed
                        ? 'bg-slate-50 border-slate-200 opacity-55'
                        : 'bg-white border-slate-200'
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-[15px] font-black shrink-0 ${
                      highlight
                        ? 'bg-emerald-600 text-white'
                        : 'bg-teal-50 text-teal-900 border border-teal-200'
                    }`}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[15px] font-bold text-slate-900 leading-tight">{opt.text}</span>
                </div>
              );
            })}
          </div>

          <div className="min-h-[48px] flex items-center">
            <ThinkTimerPill
              props={props}
              answerPhrase={answerPhrase}
              fallbackAnswerProgress={fallbackAnswerProgress}
            />
            {answered && (
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-950 text-[15px] font-extrabold">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>Doğru Cevap: {correctKey}</span>
              </div>
            )}
          </div>
        </div>

        {/* Right: Visual + Step-by-step solution */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3">
          {visualSlot}
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm flex flex-col gap-2.5">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">
              {answered ? 'Çözüm Adımları' : 'Nasıl Düşünmelisin?'}
            </div>
            {!answered && (
              <div className="rounded-xl bg-slate-50 border border-slate-200/80 px-3.5 py-3 text-[15px] font-semibold text-slate-700 leading-snug">
                Seçenekleri dikkatle karşılaştır. Düşünme süresi tamamlandığında adım adım çözüm burada açılacak.
              </div>
            )}
            {answered &&
              steps.map((step, idx) => {
                const cue = stepCues[idx];
                const vis = cue ? hasReachedCue(props, cue.phrase, cue.fallback) : answered;
                return (
                  <CueReveal key={idx} visible={vis} fromY={8}>
                    <div className="flex items-start gap-2.5 rounded-xl bg-slate-50 border border-slate-200/80 px-3 py-2">
                      <span className="w-6 h-6 rounded-full bg-teal-700 text-white text-[12px] font-black flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="text-[15px] font-semibold text-slate-800 leading-snug">{step}</span>
                    </div>
                  </CueReveal>
                );
              })}
          </div>
        </div>
      </div>
    </TarimFrame>
  );
}

export function wave(progress: number, cycles = 2): number {
  return Number((0.5 + 0.5 * Math.sin(clamp01(progress) * Math.PI * 2 * cycles)).toFixed(2));
}
