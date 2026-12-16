'use client';
import React from 'react';
import { isConceptTokenMatch } from './timelineAdapter';
import type { ActiveSubtitleState } from './types';

interface SubtitleRendererProps {
  subtitleState: ActiveSubtitleState | null;
}

/**
 * MP4 ve canlı sahne modlarında `currentSec` değerine göre senkron çalışan
 * akıllı altyazı ve kelime/kavram vurgulama katmanı.
 */
export const SubtitleRenderer: React.FC<SubtitleRendererProps> = ({
  subtitleState,
}) => {
  if (!subtitleState) return null;

  const { mode, sceneLocalSec, activeChunk, activeSentence, highlights } = subtitleState;

  if (!activeChunk && !activeSentence) return null;

  return (
    <div
      className="pointer-events-none absolute inset-x-3 bottom-4 z-20 flex justify-center sm:inset-x-10 sm:bottom-6"
    >
      <div className="max-w-3xl rounded-xl border border-white/15 bg-slate-950/88 px-3.5 py-2 text-center text-sm font-semibold leading-relaxed text-slate-50 shadow-2xl backdrop-blur-md sm:px-5 sm:py-2.5 sm:text-base md:text-lg">
        {mode !== 'sentence' && activeChunk ? (
          <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5">
            {activeChunk.words.map((w, idx) => {
              const isSpokenNow =
                sceneLocalSec >= w.startSec - 0.02 && sceneLocalSec <= w.endSec + 0.04;
              const isAlreadySpoken = sceneLocalSec > w.endSec + 0.04;
              const isConcept =
                mode === 'concept-highlight' && isConceptTokenMatch(w.word, highlights);

              let colorClass = 'text-slate-300';
              if (isSpokenNow) {
                colorClass = 'text-white';
              } else if (isConcept) {
                colorClass = 'text-sky-300';
              } else if (isAlreadySpoken) {
                colorClass = 'text-slate-100';
              }

              return (
                <span
                  key={`${w.word}_${idx}_${w.startSec}`}
                  className={`rounded px-1 transition-none ${colorClass} ${
                    isSpokenNow || isConcept ? 'font-extrabold' : 'font-semibold'
                  } ${
                    isSpokenNow
                      ? isConcept
                        ? 'border-b-2 border-sky-400 bg-sky-500/40'
                        : 'border-b-2 border-amber-400 bg-amber-400/25'
                      : isConcept
                        ? 'border-b border-sky-400/60'
                        : ''
                  }`}
                >
                  {w.word}
                </span>
              );
            })}
          </div>
        ) : (
          <span>{activeSentence?.text}</span>
        )}
      </div>
    </div>
  );
};
