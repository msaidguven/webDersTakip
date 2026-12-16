'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition, WordTiming } from '../../types/scenePlan';
import { normalizeTurkishToken } from '../engine/syncTimelineEngine';
import type { SubtitleDisplayMode } from '../../tts/types';

interface SyncOverlayLayerProps {
  scene: SceneDefinition;
  subtitleMode?: SubtitleDisplayMode;
  showCaptions?: boolean;
}

interface WordChunk {
  words: WordTiming[];
  startSec: number;
  endSec: number;
}

const MAX_WORDS_PER_CHUNK = 9;
const MAX_CHARS_PER_CHUNK = 54;

function chunkWordsForSubtitle(words: WordTiming[]): WordChunk[] {
  if (words.length === 0) return [];
  const chunks: WordChunk[] = [];
  let current: WordTiming[] = [];
  let charCount = 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const wLen = w.word.length + 1;
    const prev = current[current.length - 1];
    const hasLongGap = prev && w.startSec - prev.endSec > 0.45;
    const endsSentence = prev && /[.!?]$/.test(prev.word);

    if (
      current.length > 0 &&
      (current.length >= MAX_WORDS_PER_CHUNK ||
        charCount + wLen > MAX_CHARS_PER_CHUNK ||
        hasLongGap ||
        endsSentence)
    ) {
      chunks.push({
        words: current,
        startSec: current[0].startSec,
        endSec: current[current.length - 1].endSec,
      });
      current = [];
      charCount = 0;
    }

    current.push(w);
    charCount += wLen;
  }

  if (current.length > 0) {
    chunks.push({
      words: current,
      startSec: current[0].startSec,
      endSec: current[current.length - 1].endSec,
    });
  }

  return chunks;
}

function isWordConceptHighlighted(word: string, highlights: string[]): boolean {
  if (highlights.length === 0) return false;
  const normWord = normalizeTurkishToken(word);
  if (!normWord || normWord.length < 3) return false;

  for (const h of highlights) {
    const normHighlight = normalizeTurkishToken(h);
    if (!normHighlight) continue;
    const tokens = normHighlight.split(' ').filter((t) => t.length >= 3);
    for (const tok of tokens) {
      if (normWord === tok || (tok.length >= 4 && normWord.startsWith(tok))) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Audio-synchronized HTML/SVG overlay layer for scenes with syncCues, wordTimings or sentenceTimings.
 * Supports 3 subtitle modes:
 * 1. 'sentence': Full sentence captioning
 * 2. 'word-highlight': Real-time word-by-word active highlighting
 * 3. 'concept-highlight': Key pedagogical concepts colored + active spoken word highlight
 */
export const SyncOverlayLayer: React.FC<SyncOverlayLayerProps> = ({
  scene,
  subtitleMode,
  showCaptions = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / Math.max(1, fps);

  const cues = scene.syncCues || [];
  const sentences = scene.sceneAudio?.sentenceTimings || [];
  const words = scene.sceneAudio?.wordTimings || [];
  const highlights = scene.highlights || [];

  if (cues.length === 0 && sentences.length === 0 && words.length === 0) {
    return null;
  }

  const resolvedMode: SubtitleDisplayMode =
    subtitleMode ??
    (words.length > 0
      ? highlights.length > 0
        ? 'concept-highlight'
        : 'word-highlight'
      : 'sentence');

  const activeCues = cues.filter((c) => currentSec >= c.startSec && currentSec <= c.endSec + 0.35);
  const activeSentence = sentences.find(
    (s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.18
  );

  const wordChunks = words.length > 0 ? chunkWordsForSubtitle(words) : [];
  const activeChunk = wordChunks.find(
    (ch, idx) =>
      currentSec >= ch.startSec - 0.04 &&
      (currentSec <= ch.endSec + 0.25 ||
        (idx + 1 < wordChunks.length && currentSec < wordChunks[idx + 1].startSec))
  );

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 35,
        fontFamily: 'Inter, "Segoe UI", system-ui, -apple-system, sans-serif',
      }}
    >
      {/* Active synchronized highlight badges (top-right safe zone) */}
      {activeCues.length > 0 && (
        <div
          style={{
            position: 'absolute',
            top: 164,
            right: 64,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-end',
            gap: 10,
            maxWidth: 480,
          }}
        >
          {activeCues.slice(0, 2).map((cue) => {
            const localFrame = Math.max(0, (currentSec - cue.startSec) * fps);
            const opacity = interpolate(localFrame, [0, 8], [0, 1], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const translateX = interpolate(localFrame, [0, 10], [20, 0], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
              easing: Easing.out(Easing.cubic),
            });
            const isHighlight = cue.action === 'highlight' || cue.action === 'focus';

            return (
              <div
                key={cue.id}
                style={{
                  opacity,
                  transform: `translateX(${translateX}px)`,
                  padding: '10px 18px',
                  borderRadius: 12,
                  background: isHighlight
                    ? 'rgba(14, 116, 144, 0.92)'
                    : 'rgba(15, 23, 42, 0.86)',
                  border: isHighlight
                    ? '1.5px solid rgba(34, 211, 238, 0.9)'
                    : '1px solid rgba(148, 163, 184, 0.35)',
                  color: '#F8FAFC',
                  fontSize: 20,
                  fontWeight: 700,
                  boxShadow: '0 10px 28px rgba(2, 6, 23, 0.45)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                {isHighlight ? '✦ ' : ''}
                {cue.text}
              </div>
            );
          })}
        </div>
      )}

      {/* Synchronized Subtitle Bar (bottom safe zone, mobile readable) */}
      {showCaptions && (activeChunk || activeSentence) && (
        <div
          style={{
            position: 'absolute',
            left: 96,
            right: 96,
            bottom: 16,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              padding: '9px 22px',
              borderRadius: 12,
              background: 'rgba(4, 10, 24, 0.88)',
              border: '1px solid rgba(148, 163, 184, 0.32)',
              color: '#F8FAFC',
              fontSize: 23,
              fontWeight: 600,
              lineHeight: 1.38,
              textAlign: 'center',
              maxWidth: 1440,
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.55)',
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0 8px',
            }}
          >
            {resolvedMode !== 'sentence' && activeChunk ? (
              activeChunk.words.map((w, idx) => {
                const isSpokenNow =
                  currentSec >= w.startSec - 0.02 && currentSec <= w.endSec + 0.04;
                const isAlreadySpoken = currentSec > w.endSec + 0.04;
                const isConcept =
                  resolvedMode === 'concept-highlight' &&
                  isWordConceptHighlighted(w.word, highlights);

                let color = '#CBD5E1';
                if (isSpokenNow) {
                  color = '#FFFFFF';
                } else if (isConcept) {
                  color = '#38BDF8';
                } else if (isAlreadySpoken) {
                  color = '#F1F5F9';
                }

                return (
                  <span
                    key={`${w.word}_${idx}_${w.startSec}`}
                    style={{
                      color,
                      fontWeight: isSpokenNow || isConcept ? 800 : 600,
                      padding: isSpokenNow ? '0 7px' : '0 2px',
                      borderRadius: 7,
                      background: isSpokenNow
                        ? isConcept
                          ? 'rgba(14, 165, 233, 0.48)'
                          : 'rgba(250, 204, 21, 0.28)'
                        : 'transparent',
                      borderBottom: isSpokenNow
                        ? `2.5px solid ${isConcept ? '#38BDF8' : '#FACC15'}`
                        : isConcept
                          ? '2px solid rgba(56, 189, 248, 0.55)'
                          : '2px solid transparent',
                      transform: isSpokenNow ? 'scale(1.04)' : 'scale(1)',
                      transition: 'none',
                    }}
                  >
                    {w.word}
                  </span>
                );
              })
            ) : (
              <span>{activeSentence?.text}</span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
