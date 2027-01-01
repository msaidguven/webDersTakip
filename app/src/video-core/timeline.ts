import type {
  VideoChapterMeta,
  VideoFrameContext,
  VideoSentence,
  VideoWordTiming,
} from './types';

/**
 * Azure MAI-Voice-2.1 HD sesleri wordBoundary dönmediğinde metin ve noktalama
 * ağırlığından deterministik kelime zamanlaması üretir.
 */
export function estimateSentenceWordTimings(
  text: string,
  speechDurationSec: number,
): VideoWordTiming[] {
  const rawWords = text.trim().split(/\s+/).filter(Boolean);
  if (rawWords.length === 0) return [];
  const safeDur = Math.max(0.4, speechDurationSec);
  const weights = rawWords.map((w) => {
    const sentenceEnd = /[.!?…]$/.test(w) ? 4 : /[,;:]$/.test(w) ? 2 : 0;
    return Math.max(1, w.length + 1 + sentenceEnd);
  });
  const totalWeight = weights.reduce((sum, w) => sum + w, 0) || 1;

  const timings: VideoWordTiming[] = [];
  let cursor = 0;
  for (let i = 0; i < rawWords.length; i++) {
    const dur = (weights[i] / totalWeight) * safeDur;
    timings.push({
      word: rawWords[i],
      startSec: Number(cursor.toFixed(3)),
      endSec: Number((cursor + dur).toFixed(3)),
    });
    cursor += dur;
  }
  return timings;
}

/** VIDEO_KURALLARI.md: Dakikada yaklaşık 120 kelime (saniyede 2 kelime). */
const WORDS_PER_SECOND = 120 / 60;
/** Açıkça pauseAfterSec belirtilmeyen cümle/sahne geçişleri için varsayılan bekleme süresi (sn). */
export const DEFAULT_SCENE_TRANSITION_PAUSE_SEC = 1.1;

function resolvePauseSec(sentence: VideoSentence): number {
  return typeof sentence.pauseAfterSec === 'number'
    ? Math.max(0, sentence.pauseAfterSec)
    : DEFAULT_SCENE_TRANSITION_PAUSE_SEC;
}

export function estimateSentenceDurationSec(sentence: VideoSentence): number {
  const words = sentence.text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  const speechSec = Math.max(1.8, words / WORDS_PER_SECOND);
  const pauseSec = resolvePauseSec(sentence);
  return speechSec + pauseSec;
}

export interface TimedSentence {
  sentence: VideoSentence;
  startSec: number;
  endSec: number;
  speechEndSec: number;
  durationSec: number;
  pauseSec: number;
}

export interface TimedChapter {
  meta: VideoChapterMeta;
  startSec: number;
  endSec: number;
  durationSec: number;
}

export interface CompiledVideoTimeline {
  sentences: TimedSentence[];
  chapters: TimedChapter[];
  totalDurationSec: number;
}

export function compileVideoTimeline(
  chapters: VideoChapterMeta[],
  sentences: VideoSentence[],
  actualDurationsById?: Record<string, number>,
): CompiledVideoTimeline {
  const timedSentences: TimedSentence[] = [];
  let cursor = 0;

  for (const sentence of sentences) {
    const pauseSec = resolvePauseSec(sentence);
    const measured = actualDurationsById?.[sentence.id];
    const durationSec =
      typeof measured === 'number' && Number.isFinite(measured) && measured > 0.2
        ? measured + pauseSec
        : estimateSentenceDurationSec(sentence);
    const speechDurationSec = Math.max(0.2, durationSec - pauseSec);

    timedSentences.push({
      sentence,
      startSec: cursor,
      speechEndSec: cursor + speechDurationSec,
      endSec: cursor + durationSec,
      durationSec,
      pauseSec,
    });
    cursor += durationSec;
  }

  // Tüm cümlelerin chapterId'lerini kapsayan kesintisiz bölüm listesi oluştur:
  // intro (id=0) veya outro (id=N+1) CHAPTERS dizisinde unutulsa bile zaman çizelgesi
  // segmentlerinin toplamı daima totalDurationSec ile %100 örtüşür (mavi çubuk kaymaz).
  const chapterMetaById = new Map<number, VideoChapterMeta>();
  for (const meta of chapters) {
    chapterMetaById.set(meta.id, meta);
  }

  const orderedChapterIds: number[] = [];
  for (const ts of timedSentences) {
    const cid = ts.sentence.chapterId;
    if (!orderedChapterIds.includes(cid)) {
      orderedChapterIds.push(cid);
    }
  }

  const timedChapters: TimedChapter[] = orderedChapterIds.map((cid) => {
    const items = timedSentences.filter((s) => s.sentence.chapterId === cid);
    const existing = chapterMetaById.get(cid);
    const inferredTitle =
      existing?.title ??
      (items.every((i) => i.sentence.cue === 'intro')
        ? 'Giriş'
        : items.every((i) => i.sentence.cue === 'outro')
          ? 'Kapanış'
          : `Bölüm ${cid}`);
    const meta: VideoChapterMeta = existing ?? { id: cid, title: inferredTitle };
    const startSec = items[0].startSec;
    const endSec = items[items.length - 1].endSec;
    return { meta, startSec, endSec, durationSec: Math.max(0.1, endSec - startSec) };
  });

  return {
    sentences: timedSentences,
    chapters: timedChapters,
    totalDurationSec: Math.max(0.1, cursor),
  };
}

export function getVideoFrameContext(
  timeline: CompiledVideoTimeline,
  rawTimeSec: number,
  isPlaying: boolean,
  wordTimingsById?: Record<string, VideoWordTiming[]>,
): VideoFrameContext {
  const currentTimeSec = Math.min(Math.max(0, rawTimeSec), timeline.totalDurationSec);

  let activeIndex = timeline.sentences.findIndex(
    (s) => currentTimeSec >= s.startSec && currentTimeSec < s.endSec,
  );
  if (activeIndex < 0 && timeline.sentences.length > 0) {
    activeIndex = timeline.sentences.length - 1;
  }
  const activeSentence = activeIndex >= 0 ? timeline.sentences[activeIndex] : null;

  const chapterId = activeSentence?.sentence.chapterId ?? timeline.chapters[0]?.meta.id ?? 1;
  const activeChapter = timeline.chapters.find((c) => c.meta.id === chapterId) ?? null;

  const sentenceTimeSec = activeSentence
    ? Math.max(0, currentTimeSec - activeSentence.startSec)
    : 0;

  const sentenceProgress = activeSentence
    ? Math.min(1, Math.max(0, sentenceTimeSec / activeSentence.durationSec))
    : 0;

  const chapterProgress =
    activeChapter && activeChapter.durationSec > 0
      ? Math.min(1, Math.max(0, (currentTimeSec - activeChapter.startSec) / activeChapter.durationSec))
      : 0;

  // Ardışık aynı cue'ya sahip cümlelerde geçişin yeniden tetiklenmemesi için cue bloğunun başlangıcını bul.
  let cueStartSec = activeSentence?.startSec ?? 0;
  let previousCue: string | null = null;
  if (activeSentence && activeIndex >= 0) {
    const currentCue = activeSentence.sentence.cue ?? activeSentence.sentence.id;
    let firstIdx = activeIndex;
    while (firstIdx > 0) {
      const prev = timeline.sentences[firstIdx - 1];
      const prevCueKey = prev.sentence.cue ?? prev.sentence.id;
      if (prevCueKey !== currentCue) {
        previousCue = prev.sentence.cue ?? null;
        break;
      }
      firstIdx--;
    }
    cueStartSec = timeline.sentences[firstIdx]?.startSec ?? activeSentence.startSec;
  }
  const cueElapsedSec = Math.max(0, currentTimeSec - cueStartSec);

  const rawMeasuredTimings = activeSentence
    ? wordTimingsById?.[activeSentence.sentence.id]
    : undefined;
  const wordTimings =
    rawMeasuredTimings && rawMeasuredTimings.length > 0
      ? rawMeasuredTimings
      : activeSentence
        ? estimateSentenceWordTimings(
            activeSentence.sentence.text,
            Math.max(0.2, activeSentence.speechEndSec - activeSentence.startSec),
          )
        : [];

  return {
    currentTimeSec,
    durationSec: timeline.totalDurationSec,
    chapterId,
    sentence: activeSentence?.sentence ?? null,
    sentenceTimeSec,
    sentenceProgress,
    sentenceDurationSec: activeSentence?.durationSec ?? 1,
    chapterProgress,
    previousCue,
    cueElapsedSec,
    wordTimings,
    isPlaying,
  };
}
