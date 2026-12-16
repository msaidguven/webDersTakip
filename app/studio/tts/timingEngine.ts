import { splitTurkishSentences } from '../engine/sceneGenerator';
import { normalizeTurkishToken } from '../remotion/engine/syncTimelineEngine';
import type {
  NormalizedBookmarkTiming,
  NormalizedSentenceTiming,
  NormalizedWordTiming,
  RawAzureBookmarkEvent,
  RawAzureVisemeEvent,
  RawAzureWordEvent,
  TimingIntegrityReport,
  VisemeTiming,
} from './types';

/** Azure Speech SDK zamanlaması 100 nanosaniyelik tick kullanır: 1 ms = 10.000 tick */
export const TICKS_PER_MILLISECOND = 10_000;
export const TICKS_PER_SECOND = 10_000_000;
export const DEFAULT_VIDEO_FPS = 30;

export function ticksToMs(ticks: number): number {
  if (!Number.isFinite(ticks) || ticks < 0) return 0;
  return Math.round((ticks / TICKS_PER_MILLISECOND) * 1000) / 1000;
}

export function ticksToSec(ticks: number): number {
  if (!Number.isFinite(ticks) || ticks < 0) return 0;
  return Math.round((ticks / TICKS_PER_SECOND) * 10000) / 10000;
}

export function msToSec(ms: number): number {
  if (!Number.isFinite(ms) || ms < 0) return 0;
  return Math.round((ms / 1000) * 10000) / 10000;
}

export function msToFrames(ms: number, fps = DEFAULT_VIDEO_FPS): number {
  const safeFps = Math.max(1, fps);
  if (!Number.isFinite(ms) || ms <= 0) return 0;
  return Math.round((ms / 1000) * safeFps);
}

export function secToFrames(sec: number, fps = DEFAULT_VIDEO_FPS): number {
  const safeFps = Math.max(1, fps);
  if (!Number.isFinite(sec) || sec <= 0) return 0;
  return Math.round(sec * safeFps);
}

export function framesToMs(frames: number, fps = DEFAULT_VIDEO_FPS): number {
  const safeFps = Math.max(1, fps);
  if (!Number.isFinite(frames) || frames <= 0) return 0;
  return Math.round(((frames / safeFps) * 1000) * 1000) / 1000;
}

function buildHighlightMatcher(highlights: string[]): Set<string> {
  const set = new Set<string>();
  for (const h of highlights) {
    const norm = normalizeTurkishToken(h);
    if (!norm) continue;
    set.add(norm);
    for (const part of norm.split(' ')) {
      if (part.length >= 3) set.add(part);
    }
  }
  return set;
}

function matchHighlightTerm(word: string, highlightTokens: Set<string>): string | undefined {
  const norm = normalizeTurkishToken(word);
  if (!norm) return undefined;
  if (highlightTokens.has(norm)) return norm;
  for (const token of highlightTokens) {
    if (token.length >= 4 && norm.startsWith(token)) {
      return token;
    }
  }
  return undefined;
}

/**
 * Azure Speech SDK ham olaylarını (WordBoundary, SentenceBoundary, BookmarkReached, VisemeReceived)
 * tek bir standart, deterministik ve FPS-duyarlı zamanlama modeline dönüştürür.
 */
export function normalizeAzureTimings(params: {
  rawWords: RawAzureWordEvent[];
  rawBookmarks: RawAzureBookmarkEvent[];
  rawVisemes: RawAzureVisemeEvent[];
  plainText: string;
  sceneId?: string;
  fps?: number;
  highlights?: string[];
  bookmarkObjectMap?: Record<string, string>;
}): {
  wordTimings: NormalizedWordTiming[];
  sentenceTimings: NormalizedSentenceTiming[];
  bookmarkTimings: NormalizedBookmarkTiming[];
  visemeTimings: VisemeTiming[];
} {
  const fps = Math.max(1, params.fps ?? DEFAULT_VIDEO_FPS);
  const highlightTokens = buildHighlightMatcher(params.highlights ?? []);

  // 1. Yalnızca gerçek WordBoundary olaylarını ayır ve kronolojik sırala
  const sortedWordEvents = params.rawWords
    .filter((w) => w.boundaryType === 'WordBoundary' && w.text.trim().length > 0)
    .slice()
    .sort((a, b) => a.audioOffsetTicks - b.audioOffsetTicks);

  // 2. Azure SentenceBoundary olaylarını ayır ve kronolojik sırala
  const sortedSentenceEvents = params.rawWords
    .filter((w) => w.boundaryType === 'SentenceBoundary' && w.text.trim().length > 0)
    .slice()
    .sort((a, b) => a.audioOffsetTicks - b.audioOffsetTicks);

  // 3. Kelime zamanlamalarını oluştur
  const wordTimings: NormalizedWordTiming[] = sortedWordEvents.map((ev, idx) => {
    const startMs = ticksToMs(ev.audioOffsetTicks);
    const rawDurationMs = ticksToMs(ev.durationTicks);
    const safeDurationMs = rawDurationMs > 0 ? rawDurationMs : 80;
    const endMs = Math.round((startMs + safeDurationMs) * 1000) / 1000;
    const startSec = msToSec(startMs);
    const endSec = msToSec(endMs);
    const matchedHighlight = matchHighlightTerm(ev.text, highlightTokens);

    return {
      index: idx,
      word: ev.text,
      startSec,
      endSec,
      startMs,
      endMs,
      durationMs: safeDurationMs,
      startFrame: msToFrames(startMs, fps),
      endFrame: Math.max(msToFrames(startMs, fps) + 1, msToFrames(endMs, fps)),
      charOffset: ev.textOffset >= 0 ? ev.textOffset : undefined,
      charLength: ev.wordLength > 0 ? ev.wordLength : undefined,
      source: 'azure-word-boundary',
      sentenceId: 's_0',
      sceneId: params.sceneId,
      isHighlightedConcept: Boolean(matchedHighlight),
      visualHighlight: matchedHighlight,
    };
  });

  // 4. Cümle segmentasyonu (Azure SentenceBoundary varsa onu kullan, yoksa güvenilir Türkçe cümle segmentasyonu)
  const sentenceTimings: NormalizedSentenceTiming[] = [];

  if (sortedSentenceEvents.length > 0 && wordTimings.length > 0) {
    sortedSentenceEvents.forEach((sev, sIdx) => {
      const sStartMs = ticksToMs(sev.audioOffsetTicks);
      const sEndMs = Math.round((sStartMs + Math.max(100, ticksToMs(sev.durationTicks))) * 1000) / 1000;
      const sentenceId = `s_${sIdx}`;

      const wordIndices: number[] = [];
      for (const wt of wordTimings) {
        const midMs = (wt.startMs + wt.endMs) / 2;
        if (midMs >= sStartMs - 15 && midMs <= sEndMs + 30) {
          wt.sentenceId = sentenceId;
          wordIndices.push(wt.index);
        }
      }

      const actualStartMs =
        wordIndices.length > 0 ? wordTimings[wordIndices[0]].startMs : sStartMs;
      const actualEndMs =
        wordIndices.length > 0
          ? Math.max(sEndMs, wordTimings[wordIndices[wordIndices.length - 1]].endMs)
          : sEndMs;

      sentenceTimings.push({
        id: sentenceId,
        index: sIdx,
        text: sev.text.trim(),
        startSec: msToSec(actualStartMs),
        endSec: msToSec(actualEndMs),
        startMs: actualStartMs,
        endMs: actualEndMs,
        startFrame: msToFrames(actualStartMs, fps),
        endFrame: Math.max(msToFrames(actualStartMs, fps) + 1, msToFrames(actualEndMs, fps)),
        wordIndices,
        timingMode: 'measured',
      });
    });
  } else {
    const rawSentences = splitTurkishSentences(params.plainText);
    const sentences = rawSentences.length > 0 ? rawSentences : [params.plainText.trim()].filter(Boolean);
    let wordCursor = 0;

    sentences.forEach((sentenceText, sIdx) => {
      const sentenceId = `s_${sIdx}`;
      const tokens = normalizeTurkishToken(sentenceText).split(' ').filter(Boolean);
      const count = Math.max(1, tokens.length);
      const sliceEnd =
        sIdx === sentences.length - 1
          ? wordTimings.length
          : Math.min(wordTimings.length, wordCursor + count);

      const slice = wordTimings.slice(wordCursor, sliceEnd);
      const wordIndices = slice.map((w) => {
        w.sentenceId = sentenceId;
        return w.index;
      });
      wordCursor = sliceEnd;

      const startMs = slice.length > 0 ? slice[0].startMs : 0;
      const endMs = slice.length > 0 ? slice[slice.length - 1].endMs : 0;

      sentenceTimings.push({
        id: sentenceId,
        index: sIdx,
        text: sentenceText.trim(),
        startSec: msToSec(startMs),
        endSec: msToSec(endMs),
        startMs,
        endMs,
        startFrame: msToFrames(startMs, fps),
        endFrame: Math.max(msToFrames(startMs, fps) + 1, msToFrames(endMs, fps)),
        wordIndices,
        timingMode: slice.length > 0 ? 'measured' : 'estimated',
      });
    });
  }

  // 5. Bookmark zamanlamaları
  const bookmarkTimings: NormalizedBookmarkTiming[] = params.rawBookmarks
    .slice()
    .sort((a, b) => a.audioOffsetTicks - b.audioOffsetTicks)
    .map((bm) => {
      const timeMs = ticksToMs(bm.audioOffsetTicks);
      return {
        mark: bm.mark,
        timeMs,
        timeSec: msToSec(timeMs),
        frame: msToFrames(timeMs, fps),
        targetObjectId: params.bookmarkObjectMap?.[bm.mark],
      };
    });

  // 6. Viseme zamanlamaları (gelecekteki dudak senkronizasyonu için hazır)
  const visemeTimings: VisemeTiming[] = params.rawVisemes
    .slice()
    .sort((a, b) => a.audioOffsetTicks - b.audioOffsetTicks)
    .map((v) => {
      const timeMs = ticksToMs(v.audioOffsetTicks);
      return {
        visemeId: v.visemeId,
        timeMs,
        timeSec: msToSec(timeMs),
        frame: msToFrames(timeMs, fps),
      };
    });

  return {
    wordTimings,
    sentenceTimings,
    bookmarkTimings,
    visemeTimings,
  };
}

/**
 * Ses dosyasının gerçek süresi ile zamanlama verilerinin tutarlılığını denetler;
 * eksik, çakışan veya hatalı zamanlama verilerini raporlar.
 */
export function validateTimingIntegrity(params: {
  audioDurationMs: number;
  wordTimings: NormalizedWordTiming[];
  sentenceTimings: NormalizedSentenceTiming[];
  bookmarkTimings: NormalizedBookmarkTiming[];
  expectedBookmarks?: string[];
}): TimingIntegrityReport {
  const errors: string[] = [];
  const warnings: string[] = [];

  if (params.audioDurationMs <= 0) {
    errors.push('Ses dosyası süresi 0 ms veya geçersiz.');
  }

  if (params.wordTimings.length === 0) {
    errors.push('Hiçbir WordBoundary kelime zamanlaması üretilmedi.');
  }

  let overlaps = 0;
  let gaps = 0;

  for (let i = 0; i < params.wordTimings.length; i++) {
    const curr = params.wordTimings[i];
    if (curr.endMs < curr.startMs) {
      errors.push(`Kelime "${curr.word}" bitiş zamanı başlangıçtan küçük.`);
    }
    if (i > 0) {
      const prev = params.wordTimings[i - 1];
      if (curr.startMs < prev.startMs) {
        errors.push(`Kelime sırası bozuk: "${prev.word}" -> "${curr.word}".`);
      } else if (curr.startMs < prev.endMs - 5) {
        overlaps++;
      } else if (curr.startMs - prev.endMs > 2500) {
        gaps++;
      }
    }
  }

  if (overlaps > 0) {
    warnings.push(`${overlaps} adet küçük kelime zamanlama çakışması (>5ms) tespit edildi.`);
  }
  if (gaps > 0) {
    warnings.push(`${gaps} adet 2.5 sn üzeri konuşma boşluğu tespit edildi.`);
  }

  const lastWordEndMs =
    params.wordTimings.length > 0
      ? params.wordTimings[params.wordTimings.length - 1].endMs
      : 0;
  const lastSentenceEndMs =
    params.sentenceTimings.length > 0
      ? params.sentenceTimings[params.sentenceTimings.length - 1].endMs
      : 0;
  const timelineEndMs = Math.max(lastWordEndMs, lastSentenceEndMs);
  const driftMs = Math.round((params.audioDurationMs - timelineEndMs) * 100) / 100;

  if (params.audioDurationMs > 0 && Math.abs(driftMs) > 2000) {
    warnings.push(
      `Ses süresi (${params.audioDurationMs}ms) ile son zamanlama (${timelineEndMs}ms) arasında ${driftMs}ms fark var.`
    );
  }

  const actualMarks = new Set(params.bookmarkTimings.map((b) => b.mark));
  const missingBookmarks = (params.expectedBookmarks ?? []).filter((m) => !actualMarks.has(m));
  if (missingBookmarks.length > 0) {
    errors.push(`Eksik SSML Bookmark olayları: ${missingBookmarks.join(', ')}`);
  }

  return {
    valid: errors.length === 0,
    audioDurationMs: params.audioDurationMs,
    timelineEndMs,
    driftMs,
    wordCount: params.wordTimings.length,
    sentenceCount: params.sentenceTimings.length,
    bookmarkCount: params.bookmarkTimings.length,
    overlaps,
    gaps,
    missingBookmarks,
    warnings,
    errors,
  };
}
