'use client';
import React, { useMemo } from 'react';
import { interpolate, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { useSceneSyncClock } from '../../engine/syncTimelineEngine';

interface NarrationBandProps {
  scene: SceneDefinition;
  accentColor?: string;
}

interface NarrationSegment {
  text: string;
  startSec: number;
  endSec: number;
}

const UPPERCASE_TR = /[A-ZÇĞİÖŞÜ]/;

export function splitIntoSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const sentences: string[] = [];
  let start = 0;
  let inDoubleQuote = false;

  for (let i = 0; i < cleaned.length; i++) {
    const ch = cleaned[i];
    if (ch === '"' || ch === '“' || ch === '”') {
      inDoubleQuote = !inDoubleQuote;
      continue;
    }

    if (!inDoubleQuote && (ch === '.' || ch === '?' || ch === '!')) {
      const next = cleaned[i + 1];
      const afterSpace = cleaned[i + 2];
      if (next === ' ' && afterSpace && UPPERCASE_TR.test(afterSpace)) {
        const part = cleaned.slice(start, i + 1).trim();
        if (part) sentences.push(part);
        start = i + 2;
      }
    }
  }

  const tail = cleaned.slice(start).trim();
  if (tail) sentences.push(tail);
  return sentences;
}

function splitLongSentence(sentence: string, maxLen = 170): string[] {
  if (sentence.length <= maxLen) return [sentence];

  const parts: string[] = [];
  let remaining = sentence;

  while (remaining.length > maxLen) {
    let splitIdx = -1;
    const searchLimit = Math.min(remaining.length - 1, maxLen);
    for (let i = searchLimit; i >= Math.floor(maxLen * 0.45); i--) {
      if (remaining[i] === ',' || remaining[i] === ';') {
        splitIdx = i + 1;
        break;
      }
    }

    if (splitIdx === -1) {
      const spaceIdx = remaining.lastIndexOf(' ', maxLen);
      splitIdx = spaceIdx > 40 ? spaceIdx : maxLen;
    }

    const head = remaining.slice(0, splitIdx).trim();
    if (head) parts.push(head);
    remaining = remaining.slice(splitIdx).trim();
  }

  if (remaining) parts.push(remaining);
  return parts;
}

export const NarrationBand: React.FC<NarrationBandProps> = ({
  scene,
  accentColor = '#22D3EE',
}) => {
  const { currentSec } = useSceneSyncClock(scene);
  const { durationInFrames, fps } = useVideoConfig();

  const totalDurationSec = useMemo(() => {
    const audioDur = scene.sceneAudio?.durationSec;
    if (typeof audioDur === 'number' && audioDur > 0) return audioDur;
    if (scene.duration > 0) return scene.duration;
    return Math.max(1, durationInFrames / Math.max(1, fps));
  }, [scene.sceneAudio?.durationSec, scene.duration, durationInFrames, fps]);

  const segments = useMemo<NarrationSegment[]>(() => {
    const rawText = scene.narrationText || '';
    const sentences = splitIntoSentences(rawText);
    if (sentences.length === 0) return [];

    const totalChars = sentences.reduce((sum, s) => sum + s.length, 0);
    if (totalChars === 0) return [];

    let accChars = 0;
    return sentences.map((sentence) => {
      const startRatio = accChars / totalChars;
      accChars += sentence.length;
      const endRatio = accChars / totalChars;
      return {
        text: sentence,
        startSec: startRatio * totalDurationSec,
        endSec: endRatio * totalDurationSec,
      };
    });
  }, [scene.narrationText, totalDurationSec]);

  if (segments.length === 0) return null;

  const activeSegment =
    segments.find((seg) => currentSec >= seg.startSec && currentSec < seg.endSec) ??
    (currentSec >= totalDurationSec ? segments[segments.length - 1] : segments[0]);

  if (!activeSegment) return null;

  const segDuration = Math.max(0.4, activeSegment.endSec - activeSegment.startSec);
  const elapsed = Math.max(0, currentSec - activeSegment.startSec);
  const opacity = interpolate(elapsed, [0, Math.min(0.18, segDuration * 0.2)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const textLen = activeSegment.text.length;
  const fontSize = textLen > 190 ? 28 : textLen > 135 ? 31 : 34;

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 60,
        left: 80,
        right: 80,
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 20,
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: 1400,
          backgroundColor: 'rgba(5, 11, 24, 0.78)',
          borderTop: `2px solid ${accentColor}`,
          borderRadius: '0 0 14px 14px',
          padding: '18px 32px',
          boxSizing: 'border-box',
          opacity,
        }}
      >
        <div
          style={{
            fontSize,
            fontWeight: 600,
            lineHeight: 1.35,
            color: '#F8FAFC',
            textAlign: 'center',
          }}
        >
          {activeSegment.text}
        </div>
      </div>
    </div>
  );
};
