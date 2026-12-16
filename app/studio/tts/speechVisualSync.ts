import { toSpeech } from '@/app/src/lib/narration/speech';
import { normalizeTurkishToken } from '../remotion/engine/syncTimelineEngine';
import type {
  SceneAudioAsset,
  SceneDefinition,
  SceneMotionEvent,
  SceneSyncCue,
} from '../types/scenePlan';
import { synthesizeWithAzureTts } from './azureSpeechService';
import { sanitizeBookmarkMark } from './ssmlBuilder';
import type {
  AzureTurkishVoiceId,
  SceneSyncAssembly,
  SsmlBookmarkCue,
  SyncEventCategory,
  TtsAudioFormat,
  TtsSynthesisResult,
  UnifiedSyncEvent,
} from './types';

function inferDomainEventCategory(scene: SceneDefinition): SyncEventCategory {
  const domain = scene.subjectDomain;
  const comp = String(scene.componentId || scene.animationType);
  if (domain === 'geography' || /Map|Elevation|Climate|Population|Disaster/i.test(comp)) {
    return 'map_focus';
  }
  if (domain === 'mathematics' || /Equation|Fraction|Geometry|Graph|StepByStep/i.test(comp)) {
    return 'diagram_update';
  }
  if (domain === 'turkish' || /Sentence|Word|Paragraph|Grammar/i.test(comp)) {
    return 'word_highlight';
  }
  if (domain === 'informatics' || /Network|DataFlow|Algorithm|Hardware|Interface/i.test(comp)) {
    return 'animation_start';
  }
  return 'visual_emphasis';
}

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Sahnenin anlatım metni, vurgulanan kavramları ve görsel yapılandırmasından
 * benzersiz SSML <bookmark> hedefleri çıkarır.
 */
export function extractSceneBookmarkCues(
  scene: SceneDefinition,
  explicitBookmarks?: SsmlBookmarkCue[]
): SsmlBookmarkCue[] {
  const cues: SsmlBookmarkCue[] = [];
  const seenMarks = new Set<string>();
  const seenPhrases = new Set<string>();
  const narration = scene.narrationText || '';

  const addCue = (cue: SsmlBookmarkCue) => {
    const mark = sanitizeBookmarkMark(cue.mark);
    if (seenMarks.has(mark)) return;
    if (cue.beforePhrase) {
      const norm = normalizeTurkishToken(cue.beforePhrase);
      if (!norm || seenPhrases.has(norm)) return;
      const rx = new RegExp(`(^|\\s)${escapeRegExp(cue.beforePhrase)}`, 'iu');
      if (!rx.test(narration)) return;
      seenPhrases.add(norm);
    }
    seenMarks.add(mark);
    cues.push({ ...cue, mark });
  };

  for (const bm of explicitBookmarks ?? []) {
    addCue(bm);
  }

  const candidatePhrases = [
    ...(scene.highlights ?? []),
    ...(scene.onScreenTexts ?? []),
  ];

  let idx = 1;
  for (const phrase of candidatePhrases) {
    const trimmed = (phrase || '').trim();
    if (trimmed.length < 3 || trimmed.length > 40) continue;
    addCue({
      mark: `${scene.id}_cue_${idx}`,
      beforePhrase: trimmed,
      description: trimmed,
    });
    idx++;
    if (cues.length >= 6) break;
  }

  return cues;
}

/**
 * Sentezlenmiş Azure TTS çıktısını sahnenin görsel senkronizasyon olaylarına,
 * `SceneSyncCue` listesine ve `UnifiedSyncEvent` zaman çizelgesine dönüştürür.
 */
export function assembleSceneSyncFromTts(
  scene: SceneDefinition,
  tts: TtsSynthesisResult
): SceneSyncAssembly {
  const category = inferDomainEventCategory(scene);
  const syncCues: SceneSyncCue[] = [];
  const motionEvents: SceneMotionEvent[] = [...(scene.motionTimeline ?? [])];
  const unifiedEvents: UnifiedSyncEvent[] = [];

  // 1. Sahne girişi
  unifiedEvents.push({
    id: `${scene.id}_enter`,
    category: 'scene_enter',
    sceneId: scene.id,
    timeMs: 0,
    timeSec: 0,
    frame: 0,
    durationMs: 400,
    label: scene.overlays.titleText || scene.title,
    source: 'scene-boundary',
  });

  // 2. SSML Bookmark olayları -> SyncCue + UnifiedSyncEvent
  for (const bm of tts.bookmarkTimings) {
    const nextWord = tts.wordTimings.find((w) => w.startMs >= bm.timeMs - 20);
    const endSec = nextWord
      ? Math.max(bm.timeSec + 0.85, nextWord.endSec + 0.6)
      : bm.timeSec + 1.2;

    if (bm.mark !== `${scene.id}_enter`) {
      const label = bm.description || nextWord?.word || bm.mark;
      syncCues.push({
        id: bm.mark,
        text: label,
        triggerPhrase: nextWord?.word,
        startSec: bm.timeSec,
        endSec: Number(endSec.toFixed(3)),
        action: 'focus',
        timingMode: 'measured',
      });

      unifiedEvents.push({
        id: `ev_${bm.mark}`,
        category,
        sceneId: scene.id,
        timeMs: bm.timeMs,
        timeSec: bm.timeSec,
        frame: bm.frame,
        durationMs: Math.round((endSec - bm.timeSec) * 1000),
        label,
        targetObjectId: bm.targetObjectId,
        bookmarkMark: bm.mark,
        source: 'bookmark',
      });
    }
  }

  // 3. Öne çıkan kavram kelimeleri -> word_highlight / concept_reveal
  for (const wt of tts.wordTimings) {
    if (!wt.isHighlightedConcept) continue;
    unifiedEvents.push({
      id: `wh_${scene.id}_${wt.index}`,
      category: 'concept_reveal',
      sceneId: scene.id,
      timeMs: wt.startMs,
      timeSec: wt.startSec,
      frame: wt.startFrame,
      durationMs: Math.max(450, wt.durationMs),
      label: wt.word,
      wordPhrase: wt.word,
      source: 'word-boundary',
    });

    const normWord = normalizeTurkishToken(wt.word);
    const alreadyCued = syncCues.some(
      (c) =>
        Math.abs(c.startSec - wt.startSec) < 1.5 &&
        (normalizeTurkishToken(c.text) === normWord ||
          normalizeTurkishToken(c.triggerPhrase || '') === normWord)
    );
    if (!alreadyCued) {
      syncCues.push({
        id: `kw_${scene.id}_${wt.index}`,
        text: wt.word,
        triggerPhrase: wt.word,
        startSec: wt.startSec,
        endSec: Number(Math.max(wt.endSec + 0.55, wt.startSec + 0.9).toFixed(3)),
        action: 'highlight',
        timingMode: 'measured',
      });
    }
  }

  // 4. Cümle altyazı güncellemeleri
  for (const st of tts.sentenceTimings) {
    unifiedEvents.push({
      id: `sub_${scene.id}_${st.index}`,
      category: 'subtitle_update',
      sceneId: scene.id,
      timeMs: st.startMs,
      timeSec: st.startSec,
      frame: st.startFrame,
      durationMs: Math.max(200, Math.round(st.endMs - st.startMs)),
      label: st.text,
      source: 'sentence',
    });
  }

  // 5. Sahne çıkışı
  unifiedEvents.push({
    id: `${scene.id}_exit`,
    category: 'scene_exit',
    sceneId: scene.id,
    timeMs: tts.durationMs,
    timeSec: tts.durationSec,
    frame: tts.durationFrames,
    durationMs: 250,
    label: scene.title,
    source: 'scene-boundary',
  });

  unifiedEvents.sort((a, b) => a.timeMs - b.timeMs);

  return {
    tts,
    syncCues,
    motionEvents,
    unifiedEvents,
  };
}

/**
 * Bir sahne için Azure Neural TTS ile ses üretir, gerçek kelime/cümle/bookmark
 * zamanlamalarını çıkarır ve sahneyi bu zamanlamaya göre günceller.
 */
export async function synchronizeSceneWithAzureTts(params: {
  scene: SceneDefinition;
  voice?: AzureTurkishVoiceId;
  rate?: string;
  pitch?: string;
  format?: TtsAudioFormat;
  fps?: number;
  explicitBookmarks?: SsmlBookmarkCue[];
  useCache?: boolean;
  forceRefresh?: boolean;
}): Promise<{
  scene: SceneDefinition;
  assembly: SceneSyncAssembly;
}> {
  const { scene } = params;
  const rawNarration = (scene.narrationText || scene.overlays.explanationText || '').trim();
  if (!rawNarration) {
    throw new Error(`Sahne "${scene.id}" için seslendirilecek anlatım metni bulunamadı.`);
  }

  // Sembol ve matematiksel ifadeleri Türkçe okunuşa çevirirken kelime sınırlarını koru
  const spokenText = toSpeech(rawNarration);
  const bookmarkCues = extractSceneBookmarkCues(
    { ...scene, narrationText: spokenText },
    params.explicitBookmarks
  );

  const tts = await synthesizeWithAzureTts({
    text: spokenText,
    sceneId: scene.id,
    voice: params.voice ?? 'tr-TR-AhmetNeural',
    rate: params.rate,
    pitch: params.pitch,
    format: params.format ?? 'mp3',
    fps: params.fps ?? 30,
    emphasisWords: scene.highlights ?? [],
    highlights: scene.highlights ?? [],
    bookmarks: bookmarkCues,
    sceneStartBookmark: `${scene.id}_enter`,
    autoPedagogicalPauses: true,
    useCache: params.useCache,
    forceRefresh: params.forceRefresh,
  });

  const assembly = assembleSceneSyncFromTts(scene, tts);

  const sceneAudio: SceneAudioAsset = {
    url: tts.publicAudioUrl,
    durationSec: tts.durationSec,
    voice: tts.voice,
    provider: 'azure',
    textHash: tts.cacheKey,
    timingSource: 'measured',
    sentenceTimings: tts.sentenceTimings.map((s) => ({
      index: s.index,
      text: s.text,
      startSec: s.startSec,
      endSec: s.endSec,
      timingMode: s.timingMode,
    })),
    wordTimings: tts.wordTimings.map((w) => ({
      word: w.word,
      startSec: w.startSec,
      endSec: w.endSec,
      charOffset: w.charOffset,
      charLength: w.charLength,
      source: w.source,
    })),
    bookmarkTimings: tts.bookmarkTimings.map((b) => ({
      mark: b.mark,
      timeSec: b.timeSec,
      targetObjectId: b.targetObjectId,
      description: b.description,
    })),
    ssmlWithBookmarks: tts.ssml,
    storageMode: tts.publicAudioUrl ? 'public-static' : 'inline-data',
    generatedAt: new Date().toISOString(),
  };

  const updatedScene: SceneDefinition = {
    ...scene,
    duration: Number(Math.max(1.5, tts.durationSec).toFixed(2)),
    sceneAudio,
    syncCues: assembly.syncCues.length > 0 ? assembly.syncCues : scene.syncCues,
    motionTimeline:
      assembly.motionEvents.length > 0 ? assembly.motionEvents : scene.motionTimeline,
  };

  return { scene: updatedScene, assembly };
}

export { recalculateProjectTimelineFromAudio } from './timelineSync';
