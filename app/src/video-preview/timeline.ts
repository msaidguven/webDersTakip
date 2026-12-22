import type { PreviewSceneDefinition, PreviewWordTiming, TimelineSceneSpan } from './types';

export function buildTimelineSpans(scenes: PreviewSceneDefinition[]): {
  spans: TimelineSceneSpan[];
  totalDurationSec: number;
} {
  let cursor = 0;
  const spans: TimelineSceneSpan[] = scenes.map((scene, index) => {
    const startSec = cursor;
    const endSec = cursor + scene.durationSec;
    cursor = endSec;
    return { scene, index, startSec, endSec };
  });
  return { spans, totalDurationSec: cursor };
}

export function findActiveSpan(
  spans: TimelineSceneSpan[],
  currentTimeSec: number
): { span: TimelineSceneSpan; sceneTime: number; progress: number } {
  if (spans.length === 0) {
    throw new Error('Timeline has no scenes.');
  }
  const total = spans[spans.length - 1].endSec;
  const clamped = Math.max(0, Math.min(total, currentTimeSec));

  for (let i = 0; i < spans.length; i++) {
    const span = spans[i];
    const isLast = i === spans.length - 1;
    if (clamped >= span.startSec && (clamped < span.endSec || isLast)) {
      const sceneTime = Math.max(0, Math.min(span.scene.durationSec, clamped - span.startSec));
      const progress = span.scene.durationSec > 0 ? sceneTime / span.scene.durationSec : 0;
      return { span, sceneTime, progress };
    }
  }

  const last = spans[spans.length - 1];
  return { span: last, sceneTime: last.scene.durationSec, progress: 1 };
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** Deterministic clamp helper for 0..1 */
export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

/** Maps global scene progress to a local 0..1 segment */
export function segment(progress: number, start: number, end: number): number {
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

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

/**
 * Computes a 0..1 animation progress anchored to the exact spoken keyword in Azure Speech
 * wordTimings when available, falling back to deterministic normalized scene progress.
 */
export function cueProgress(
  props: {
    progress: number;
    sceneTime: number;
    durationSec: number;
    wordTimings?: PreviewWordTiming[];
  },
  keyword: string,
  fallbackStart: number,
  fallbackEnd: number,
  windowSec = 0.65
): number {
  const timings = props.wordTimings;
  if (timings && timings.length > 0 && keyword.trim().length > 0) {
    const tokens = keyword
      .toLocaleLowerCase('tr-TR')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    let match: PreviewWordTiming | undefined;
    if (tokens.length <= 1) {
      const needle = tokens[0] ?? '';
      match = timings.find((w) => w.word.toLocaleLowerCase('tr-TR').includes(needle));
    } else {
      for (let i = 0; i <= timings.length - tokens.length; i++) {
        const allMatch = tokens.every((tok, offset) =>
          timings[i + offset].word.toLocaleLowerCase('tr-TR').includes(tok)
        );
        if (allMatch) {
          match = timings[i];
          break;
        }
      }
      if (!match) {
        const lastToken = tokens[tokens.length - 1];
        match = timings.find((w) => w.word.toLocaleLowerCase('tr-TR').includes(lastToken));
      }
    }
    if (match) {
      const start = Math.max(0, match.startSec - 0.12);
      const end = start + Math.max(0.25, windowSec);
      return clamp01((props.sceneTime - start) / (end - start));
    }
  }
  return segment(props.progress, fallbackStart, fallbackEnd);
}

const TURKISH_ABBREV_ENDINGS = /(?:^|\s)(?:T\.C|Dr|Prof|Yrd|Av|vb|vs|örn|bkz|sf|yy|st|dk|sn)\.$/i;

/** Splits Turkish narration text into readable sentences without breaking ordinals or common abbreviations. */
export function splitIntoSentences(text: string): string[] {
  const cleaned = text.replace(/\s+/g, ' ').trim();
  if (!cleaned) return [];

  const rawParts = cleaned.split(/(?<=[.!?…])\s+(?=[A-ZÇĞİÖŞÜ“"'])/);
  const merged: string[] = [];

  for (const part of rawParts) {
    const trimmed = part.trim();
    if (!trimmed) continue;

    if (merged.length > 0) {
      const prev = merged[merged.length - 1];
      const endsWithOrdinal = /\b\d+\.$/.test(prev);
      const endsWithAbbrev = TURKISH_ABBREV_ENDINGS.test(prev);
      if (endsWithOrdinal || endsWithAbbrev) {
        merged[merged.length - 1] = `${prev} ${trimmed}`;
        continue;
      }
    }
    merged.push(trimmed);
  }

  return merged;
}

/** Picks the active subtitle sentence proportionally to normalized scene progress (0..1). */
export function pickSubtitleSentence(text: string, progress: number): string {
  const sentences = splitIntoSentences(text);
  if (sentences.length === 0) return '';
  if (sentences.length === 1) return sentences[0];

  const weights = sentences.map((s) => Math.max(12, s.length));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);
  const target = clamp01(progress) * totalWeight;

  let acc = 0;
  for (let i = 0; i < sentences.length; i++) {
    acc += weights[i];
    if (target <= acc || i === sentences.length - 1) {
      return sentences[i];
    }
  }
  return sentences[sentences.length - 1];
}
