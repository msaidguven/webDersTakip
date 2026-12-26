import type {
  PreviewNarrationSegment,
  PreviewSceneDefinition,
  PreviewWordTiming,
  TimelineSceneSpan,
} from './types';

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

function normalizeWordToken(token: string): string {
  return token
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}]+/gu, '')
    .trim();
}

function segmentSpeechWeight(text: string): number {
  const clean = text.trim();
  if (!clean) return 0;
  const sentenceEnds = (clean.match(/[.!?…]/g) || []).length;
  const midPauses = (clean.match(/[,;:]/g) || []).length;
  return clean.length + sentenceEnds * 4 + midPauses * 2;
}

/**
 * Estimates deterministic word timings from narrationSegments (preserving exact
 * pauseAfterSec thinking pauses) and punctuation weights when Azure Speech returns
 * no wordBoundary events (e.g. MAI-Voice-2.1 HD voices).
 */
export function estimateWordTimingsFromNarration(
  scene: {
    narrationScript?: string;
    narrationSegments?: PreviewNarrationSegment[];
    durationSec: number;
  },
  actualDurationSec?: number
): PreviewWordTiming[] {
  const rawSegments =
    scene.narrationSegments && scene.narrationSegments.length > 0
      ? scene.narrationSegments.filter((s) => typeof s?.text === 'string' && s.text.trim().length > 0)
      : scene.narrationScript?.trim()
        ? [{ text: scene.narrationScript.trim(), pauseAfterSec: 0 }]
        : [];

  if (rawSegments.length === 0) return [];

  const totalPauseSec = rawSegments.reduce((sum, seg) => sum + Math.max(0, Number(seg.pauseAfterSec || 0)), 0);
  const totalWeight = rawSegments.reduce((sum, seg) => sum + segmentSpeechWeight(seg.text), 0);
  if (totalWeight <= 0) return [];

  const baseDuration =
    typeof actualDurationSec === 'number' && actualDurationSec > 0
      ? actualDurationSec
      : scene.durationSec;
  const totalDurationSec = Math.max(baseDuration, totalPauseSec + 1);
  const spokenDurationSec = Math.max(0.5, totalDurationSec - totalPauseSec);

  const timings: PreviewWordTiming[] = [];
  let cursorSec = 0;

  for (const seg of rawSegments) {
    const segDurSec = (segmentSpeechWeight(seg.text) / totalWeight) * spokenDurationSec;
    const rawWords = seg.text.trim().split(/\s+/).filter(Boolean);
    const wordWeights = rawWords.map((w) => {
      const sentenceEnd = /[.!?…]$/.test(w) ? 4 : /[,;:]$/.test(w) ? 2 : 0;
      return Math.max(1, w.length + 1 + sentenceEnd);
    });
    const wordWeightSum = wordWeights.reduce((sum, w) => sum + w, 0) || 1;

    let wordCursor = cursorSec;
    for (let i = 0; i < rawWords.length; i++) {
      const wDur = (wordWeights[i] / wordWeightSum) * segDurSec;
      timings.push({
        word: rawWords[i],
        startSec: Number(wordCursor.toFixed(3)),
        endSec: Number((wordCursor + wDur).toFixed(3)),
      });
      wordCursor += wDur;
    }

    cursorSec += segDurSec + Math.max(0, Number(seg.pauseAfterSec || 0));
  }

  return timings;
}

/**
 * Finds the start time (in seconds) of the Nth (1-indexed) occurrence of a phrase
 * in Azure Speech wordTimings, stripping punctuation for reliable Turkish matching.
 */
export function findCueTimeSec(
  wordTimings: PreviewWordTiming[] | undefined,
  phrase: string,
  occurrence = 1
): number | null {
  if (!wordTimings || wordTimings.length === 0 || !phrase.trim()) return null;

  const tokens = phrase
    .split(/\s+/)
    .map(normalizeWordToken)
    .filter(Boolean);
  if (tokens.length === 0) return null;

  const normalizedTimings = wordTimings.map((w) => normalizeWordToken(w.word));
  let hits = 0;

  for (let i = 0; i <= normalizedTimings.length - tokens.length; i++) {
    let matched = true;
    for (let offset = 0; offset < tokens.length; offset++) {
      const word = normalizedTimings[i + offset];
      const tok = tokens[offset];
      if (!word || (!word.includes(tok) && word !== tok)) {
        matched = false;
        break;
      }
    }
    if (matched) {
      hits += 1;
      if (hits === occurrence) {
        return wordTimings[i].startSec;
      }
    }
  }

  return null;
}

/**
 * Returns whether narration has reached the specified spoken phrase (with optional lead time),
 * falling back to normalized scene progress when wordTimings are unavailable.
 */
export function hasReachedCue(
  props: {
    progress: number;
    sceneTime: number;
    wordTimings?: PreviewWordTiming[];
  },
  phrase: string,
  fallbackProgress: number,
  occurrence = 1,
  leadSec = 0.12
): boolean {
  const cueSec = findCueTimeSec(props.wordTimings, phrase, occurrence);
  if (cueSec !== null) {
    return props.sceneTime >= Math.max(0, cueSec - leadSec);
  }
  return props.progress >= fallbackProgress;
}

/**
 * Returns remaining seconds until the specified spoken phrase is reached
 * (using the exact same wordTimings + leadSec logic as hasReachedCue).
 */
export function cueRemainingSec(
  props: {
    sceneTime: number;
    durationSec: number;
    wordTimings?: PreviewWordTiming[];
  },
  phrase: string,
  fallbackProgress: number,
  occurrence = 1,
  leadSec = 0.12
): number {
  const cueSec = findCueTimeSec(props.wordTimings, phrase, occurrence);
  const targetSec =
    cueSec !== null ? Math.max(0, cueSec - leadSec) : fallbackProgress * props.durationSec;
  return Math.max(0, targetSec - props.sceneTime);
}

export interface CueStageDef {
  phrase: string;
  occurrence?: number;
  fallbackProgress: number;
}

/**
 * Determines the active 0-indexed stage and its local 0..1 progress based on spoken cues.
 * Stage 0 spans from scene start until cues[0]; stage i+1 spans from cues[i] until cues[i+1].
 */
export function cueStage(
  props: {
    progress: number;
    sceneTime: number;
    durationSec: number;
    wordTimings?: PreviewWordTiming[];
  },
  cues: CueStageDef[],
  leadSec = 0.12
): { stage: number; stageProgress: number } {
  const totalDur = Math.max(0.1, props.durationSec);
  const boundaries: number[] = [0];

  for (let i = 0; i < cues.length; i++) {
    const cue = cues[i];
    const prev = boundaries[boundaries.length - 1];
    const cueSec = findCueTimeSec(props.wordTimings, cue.phrase, cue.occurrence ?? 1);
    const rawSec = cueSec !== null ? Math.max(0, cueSec - leadSec) : cue.fallbackProgress * totalDur;
    boundaries.push(Math.max(prev + 0.05, Math.min(totalDur, rawSec)));
  }
  boundaries.push(totalDur);

  const t = Math.max(0, Math.min(totalDur, props.sceneTime));
  for (let i = 0; i < boundaries.length - 1; i++) {
    const start = boundaries[i];
    const end = boundaries[i + 1];
    const isLast = i === boundaries.length - 2;
    if (t < end || isLast) {
      const span = Math.max(0.05, end - start);
      return { stage: i, stageProgress: clamp01((t - start) / span) };
    }
  }

  return { stage: cues.length, stageProgress: 1 };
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
  windowSec = 0.65,
  occurrence = 1
): number {
  const cueSec = findCueTimeSec(props.wordTimings, keyword, occurrence);
  if (cueSec !== null) {
    const start = Math.max(0, cueSec - 0.12);
    const end = start + Math.max(0.25, windowSec);
    return clamp01((props.sceneTime - start) / (end - start));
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
