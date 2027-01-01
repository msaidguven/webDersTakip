import { clamp01, easeOutCubic } from '@/app/src/video-core/motion';

export function smoothStep(t: number): number {
  const c = clamp01(t);
  return c * c * (3 - 2 * c);
}

export function range(value: number, start: number, end: number): number {
  if (end <= start) return value >= end ? 1 : 0;
  return clamp01((value - start) / (end - start));
}

export function pop(value: number, start: number, end: number): number {
  return easeOutCubic(range(value, start, end));
}

export function wave(timeSec: number, speed = 1.6, phase = 0): number {
  return Math.sin(timeSec * speed + phase);
}

/** Deterministic pseudo-random helper for ambient particles (no Math.random SSR drift). */
export function seeded(index: number): number {
  const x = Math.sin(index * 127.1 + 311.7) * 43758.5453123;
  return x - Math.floor(x);
}

export function getCueProgress(sentenceId: string | undefined, sentenceProgress: number, firstId: string, secondId?: string): number {
  if (!sentenceId) return 0;
  if (secondId) {
    if (sentenceId === firstId) return sentenceProgress * 0.5;
    if (sentenceId === secondId) return 0.5 + sentenceProgress * 0.5;
  }
  return sentenceProgress;
}

export function getSentenceIndexInCue(sentenceId: string | undefined, ids: string[]): number {
  if (!sentenceId) return 0;
  const idx = ids.indexOf(sentenceId);
  return idx >= 0 ? idx : 0;
}
