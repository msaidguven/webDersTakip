import type { VideoChapterMeta, VideoFrameContext, VideoSentence } from './types';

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

  const timedChapters: TimedChapter[] = chapters.map((meta) => {
    const items = timedSentences.filter((s) => s.sentence.chapterId === meta.id);
    if (items.length === 0) {
      return { meta, startSec: 0, endSec: 0, durationSec: 0 };
    }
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
): VideoFrameContext {
  const currentTimeSec = Math.min(Math.max(0, rawTimeSec), timeline.totalDurationSec);

  const activeSentence =
    timeline.sentences.find((s) => currentTimeSec >= s.startSec && currentTimeSec < s.endSec) ??
    timeline.sentences[timeline.sentences.length - 1] ??
    null;

  const chapterId = activeSentence?.sentence.chapterId ?? timeline.chapters[0]?.meta.id ?? 1;
  const activeChapter = timeline.chapters.find((c) => c.meta.id === chapterId) ?? null;

  const sentenceProgress = activeSentence
    ? Math.min(1, Math.max(0, (currentTimeSec - activeSentence.startSec) / activeSentence.durationSec))
    : 0;

  const chapterProgress =
    activeChapter && activeChapter.durationSec > 0
      ? Math.min(1, Math.max(0, (currentTimeSec - activeChapter.startSec) / activeChapter.durationSec))
      : 0;

  return {
    currentTimeSec,
    durationSec: timeline.totalDurationSec,
    chapterId,
    sentence: activeSentence?.sentence ?? null,
    sentenceProgress,
    sentenceDurationSec: activeSentence?.durationSec ?? 1,
    chapterProgress,
    isPlaying,
  };
}
