import type React from 'react';
import type {
  VideoFrameContext,
  VideoTransitionType,
  VideoWordTiming,
} from '../types';

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function segProgress(progress: number, start: number, end: number): number {
  if (end <= start) return progress >= end ? 1 : 0;
  return clamp01((progress - start) / (end - start));
}

export function easeOutCubic(t: number): number {
  const c = clamp01(t);
  return 1 - Math.pow(1 - c, 3);
}

export function easeInOutCubic(t: number): number {
  const c = clamp01(t);
  return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2;
}

export function easeOutBack(t: number): number {
  const c = clamp01(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(c - 1, 3) + c1 * Math.pow(c - 1, 2);
}

function normalizeWordToken(token: string): string {
  return token
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .trim();
}

/**
 * Verilen ifade (`phrase`) cümle içindeki kelime zamanlamalarında bulunduğunda
 * başlangıç saniyesini döner. Bulunamazsa null döner.
 */
export function findPhraseTimeSec(
  wordTimings: VideoWordTiming[] | undefined,
  phrase: string,
): number | null {
  if (!wordTimings || wordTimings.length === 0) return null;
  const tokens = phrase
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);
  if (tokens.length === 0) return null;

  const normalizedWords = wordTimings.map((w) => normalizeWordToken(w.word));
  for (let i = 0; i <= normalizedWords.length - tokens.length; i++) {
    let matched = true;
    for (let offset = 0; offset < tokens.length; offset++) {
      const w = normalizedWords[i + offset];
      const tok = tokens[offset];
      if (!w || (w !== tok && !w.includes(tok))) {
        matched = false;
        break;
      }
    }
    if (matched) {
      return wordTimings[i].startSec;
    }
  }
  return null;
}

/**
 * Anlatıcı cümle içindeki belirli bir ifadeye ulaştığında true döner.
 * İfade bulunamazsa `fallbackProgress` (0..1) eşiğine düşer.
 */
export function hasReachedPhrase(
  frame: Pick<VideoFrameContext, 'sentenceTimeSec' | 'sentenceProgress' | 'wordTimings'>,
  phrase: string,
  fallbackProgress = 0.35,
): boolean {
  const cueSec = findPhraseTimeSec(frame.wordTimings, phrase);
  if (cueSec !== null) {
    return frame.sentenceTimeSec >= Math.max(0, cueSec - 0.08);
  }
  return frame.sentenceProgress >= fallbackProgress;
}

/**
 * Belirli bir ifadenin söylenmeye başladığı andan itibaren 0..1 arası deterministik ilerleme döner.
 */
export function phraseProgress(
  frame: Pick<
    VideoFrameContext,
    'sentenceTimeSec' | 'sentenceProgress' | 'sentenceDurationSec' | 'wordTimings'
  >,
  phrase: string,
  fallbackStartProgress: number,
  fallbackEndProgress?: number,
  rampDurationSec = 1.0,
): number {
  const cueSec = findPhraseTimeSec(frame.wordTimings, phrase);
  if (cueSec !== null) {
    const start = Math.max(0, cueSec - 0.05);
    const dur = Math.max(0.15, rampDurationSec);
    return clamp01((frame.sentenceTimeSec - start) / dur);
  }
  const end =
    typeof fallbackEndProgress === 'number'
      ? fallbackEndProgress
      : Math.min(1, fallbackStartProgress + rampDurationSec / Math.max(0.5, frame.sentenceDurationSec));
  return segProgress(frame.sentenceProgress, fallbackStartProgress, end);
}

/**
 * `VideoSentence.transition` tanımlı olduğunda sahne/cue başlangıcında
 * yumuşak sinematik giriş stili üretir. `undefined` veya `'none'` ise boş stil döner.
 */
export function getTransitionStyle(
  transition: VideoTransitionType | undefined,
  cueElapsedSec: number,
): React.CSSProperties {
  // t = 0 kapak karesinde (oynatma başlamadan önce) sahne asla maskelenmez veya silikleşmez
  if (!transition || transition === 'none' || cueElapsedSec <= 0.001) return {};
  const durationSec =
    transition === 'masked-reveal' || transition === 'iris-reveal' || transition === 'scale-morph'
      ? 0.48
      : 0.36;
  const t = easeOutCubic(clamp01(cueElapsedSec / durationSec));
  if (t >= 1) return {};

  switch (transition) {
    case 'slide-left':
      return {
        opacity: 0.25 + 0.75 * t,
        transform: `translate3d(${((1 - t) * 40).toFixed(2)}px, 0, 0)`,
      };
    case 'camera-pan':
      return {
        opacity: 0.35 + 0.65 * t,
        transform: `translate3d(${((1 - t) * 60).toFixed(2)}px, 0, 0) scale(${(1.03 - 0.03 * t).toFixed(4)})`,
      };
    case 'zoom-through':
      return {
        opacity: 0.2 + 0.8 * t,
        transform: `scale(${(0.95 + 0.05 * t).toFixed(4)})`,
      };
    case 'scale-morph':
      return {
        opacity: 0.3 + 0.7 * t,
        transform: `scale(${(1.06 - 0.06 * t).toFixed(4)})`,
      };
    case 'wipe-up':
      return {
        opacity: 0.25 + 0.75 * t,
        transform: `translate3d(0, ${((1 - t) * 28).toFixed(2)}px, 0)`,
      };
    case 'layered-slide':
      return {
        opacity: 0.4 + 0.6 * t,
        transform: `translate3d(${((1 - t) * -36).toFixed(2)}px, ${((1 - t) * 14).toFixed(2)}px, 0)`,
      };
    case 'masked-reveal': {
      const rightInset = ((1 - t) * 100).toFixed(2);
      return {
        clipPath: `inset(0 ${rightInset}% 0 0)`,
        opacity: 0.6 + 0.4 * t,
      };
    }
    case 'iris-reveal': {
      const radiusPct = (18 + t * 92).toFixed(2);
      return {
        clipPath: `circle(${radiusPct}% at 50% 50%)`,
        opacity: 0.55 + 0.45 * t,
      };
    }
    case 'fade':
    case 'crossfade':
    default:
      return {
        opacity: 0.2 + 0.8 * t,
      };
  }
}
