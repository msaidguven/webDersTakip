import { DEFAULT_SCENE_TRANSITION_PAUSE_SEC } from '@/app/src/video-core/timeline';
import { CHAPTERS, NARRATION_SENTENCES } from '../data/narration';
import type {
  ChapterId,
  PlaybackSnapshot,
  SceneId,
  TimedChapter,
  TimedScene,
  TimedSentence,
} from '../types';

export const clamp = (v: number, min = 0, max = 1) =>
  v < min ? min : v > max ? max : v;

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - clamp(t), 3);

export const easeInOutCubic = (t: number) => {
  const x = clamp(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
};

export const easeOutBack = (t: number) => {
  const x = clamp(t);
  const c1 = 1.70158;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};

export const segProgress = (time: number, start: number, end: number) =>
  end <= start ? (time >= start ? 1 : 0) : clamp((time - start) / (end - start));

// Compile timed sentences, scenes, and chapters dynamically from NARRATION_SENTENCES
export interface CompiledTimeline {
  sentences: TimedSentence[];
  scenes: TimedScene[];
  chapters: TimedChapter[];
  totalDuration: number;
  chapterStartMap: Record<ChapterId, number>;
  sceneMap: Record<SceneId, TimedScene>;
}

export function compileTimeline(
  durationOverrides?: Record<string, number>
): CompiledTimeline {
  // Count sentences per scene first
  const sceneCounts = new Map<SceneId, number>();
  for (const s of NARRATION_SENTENCES) {
    sceneCounts.set(s.sceneId, (sceneCounts.get(s.sceneId) ?? 0) + 1);
  }

  const sceneSeen = new Map<SceneId, number>();
  const sentences: TimedSentence[] = [];
  let cursor = 0;

  for (let i = 0; i < NARRATION_SENTENCES.length; i++) {
    const raw = NARRATION_SENTENCES[i];
    const nextRaw = NARRATION_SENTENCES[i + 1];
    const idxInScene = sceneSeen.get(raw.sceneId) ?? 0;
    sceneSeen.set(raw.sceneId, idxInScene + 1);
    const effectiveDuration =
      durationOverrides && durationOverrides[raw.id]
        ? Math.max(0.8, durationOverrides[raw.id])
        : raw.durationSec;
    // Doğal nefes payı: açık düşünme süresi varsa onu koru; yoksa
    // aynı sahnede 0.40 sn, sahne geçişinde ortak varsayılan (1.1 sn) bırak (sonda 0).
    const breathPause = !nextRaw
      ? 0
      : nextRaw.sceneId !== raw.sceneId
      ? DEFAULT_SCENE_TRANSITION_PAUSE_SEC
      : 0.4;
    const effectivePause = raw.pauseAfterSec ?? breathPause;
    const start = cursor;
    const speakEnd = start + effectiveDuration;
    const end = speakEnd + effectivePause;
    sentences.push({
      ...raw,
      durationSec: effectiveDuration,
      start,
      speakEnd,
      end,
      indexInScene: idxInScene,
      sceneSentenceCount: sceneCounts.get(raw.sceneId) ?? 1,
    });
    cursor = end;
  }

  const scenes: TimedScene[] = [];
  for (const s of sentences) {
    const last = scenes[scenes.length - 1];
    if (!last || last.sceneId !== s.sceneId) {
      scenes.push({
        sceneId: s.sceneId,
        chapter: s.chapter,
        start: s.start,
        end: s.end,
        duration: s.end - s.start,
        sentences: [s],
      });
    } else {
      last.end = s.end;
      last.duration = last.end - last.start;
      last.sentences.push(s);
    }
  }

  const sceneMap = {} as Record<SceneId, TimedScene>;
  for (const sc of scenes) {
    sceneMap[sc.sceneId] = sc;
  }

  const chapters: TimedChapter[] = CHAPTERS.map((meta) => {
    const chScenes = scenes.filter((sc) => sc.chapter === meta.id);
    const start = chScenes[0]?.start ?? 0;
    const end = chScenes[chScenes.length - 1]?.end ?? start;
    return { meta, start, end, duration: end - start };
  });

  const chapterStartMap = {} as Record<ChapterId, number>;
  for (const ch of chapters) {
    chapterStartMap[ch.meta.id] = ch.start;
  }

  return {
    sentences,
    scenes,
    chapters,
    totalDuration: cursor,
    chapterStartMap,
    sceneMap,
  };
}

export const TIMELINE = compileTimeline();

export function getSnapshot(
  rawTime: number,
  timeline: CompiledTimeline = TIMELINE
): PlaybackSnapshot {
  const time = clamp(rawTime, 0, Math.max(0.001, timeline.totalDuration - 0.001));
  let sentence = timeline.sentences[0];
  for (let i = 0; i < timeline.sentences.length; i++) {
    const candidate = timeline.sentences[i];
    if (time >= candidate.start && time < candidate.end) {
      sentence = candidate;
      break;
    }
    if (i === timeline.sentences.length - 1) {
      sentence = candidate;
    }
  }
  const scene = timeline.sceneMap[sentence.sceneId];
  const chapter =
    timeline.chapters.find((c) => c.meta.id === sentence.chapter) ??
    timeline.chapters[0];

  const isPausedAfterSentence = time >= sentence.speakEnd && sentence.end > sentence.speakEnd;
  const isThinkPause = Boolean(sentence.pauseAfterSec && sentence.pauseAfterSec >= 2 && isPausedAfterSentence);
  const pauseTotalSec = sentence.pauseAfterSec ?? 0;
  const pauseRemainingSec = isThinkPause
    ? Math.max(0, sentence.end - time)
    : 0;

  return {
    time,
    totalDuration: timeline.totalDuration,
    chapter,
    scene,
    sceneTime: time - scene.start,
    sceneProgress: clamp((time - scene.start) / Math.max(0.001, scene.duration)),
    sentence,
    sentenceTime: time - sentence.start,
    sentenceProgress: clamp(
      (time - sentence.start) / Math.max(0.001, sentence.durationSec)
    ),
    isPausedAfterSentence,
    isThinkPause,
    pauseRemainingSec,
    pauseTotalSec,
  };
}

export function formatTime(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

/**
 * Cümle kimliğine göre 0..1 arası yumuşak açılış ilerlemesi döndürür.
 * Ses süresi değiştiğinde sahne otomatik uyum sağlar.
 */
export function sentenceCue(
  scene: TimedScene,
  sentenceId: string,
  time: number,
  rampSec = 0.85,
  offsetSec = 0
): number {
  const target = scene.sentences.find((s) => s.id === sentenceId);
  if (!target) return 0;
  return easeOutCubic(segProgress(time, target.start + offsetSec, target.start + offsetSec + rampSec));
}

export function hasSentenceStarted(
  scene: TimedScene,
  sentenceId: string,
  time: number,
  offsetSec = 0
): boolean {
  const target = scene.sentences.find((s) => s.id === sentenceId);
  return !!target && time >= target.start + offsetSec;
}
