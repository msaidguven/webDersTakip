'use client';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BookmarkTiming,
  SceneAudioAsset,
  SceneDefinition,
  SceneMotionEvent,
  WordTiming,
} from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';

export interface ResolvedTriggerWindow {
  found: boolean;
  startSec: number;
  endSec: number;
  source: 'bookmark' | 'word-boundary' | 'sentence-match' | 'sync-cue' | 'time-sec' | 'scene-fallback' | 'fallback' | 'narration-estimate';
}

import { normalizeTurkishToken } from '../../tts/normalizeTurkishToken';

export { normalizeTurkishToken };

/**
 * WordTiming dizisi içinde tek kelime veya çok kelimeli bir ifadeyi ("düzgün yüzeylere" gibi)
 * istenen tekrar sırasına (`occurrence`, 1-tabanlı) göre bulur ve gerçek başlangıç-bitiş saniyesini döndürür.
 */
export function findWordPhraseWindow(
  wordTimings: WordTiming[] | undefined,
  phrase: string,
  occurrence = 1
): { startSec: number; endSec: number } | null {
  if (!Array.isArray(wordTimings) || wordTimings.length === 0) return null;
  const targetTokens = normalizeTurkishToken(phrase).split(' ').filter(Boolean);
  if (targetTokens.length === 0) return null;

  const normalizedWords = wordTimings.map((w) => ({
    norm: normalizeTurkishToken(w.word),
    startSec: w.startSec,
    endSec: w.endSec,
  }));

  let matchCount = 0;
  const targetOcc = Math.max(1, occurrence);

  for (let i = 0; i <= normalizedWords.length - targetTokens.length; i++) {
    let allMatch = true;
    for (let j = 0; j < targetTokens.length; j++) {
      const candidate = normalizedWords[i + j].norm;
      const needle = targetTokens[j];
      // Türkçe çekim ekleriyle eşleşmeyi destekle ("yüzeylere" <-> "yüzey")
      if (candidate !== needle && !candidate.startsWith(needle)) {
        allMatch = false;
        break;
      }
    }
    if (allMatch) {
      matchCount++;
      if (matchCount === targetOcc) {
        return {
          startSec: normalizedWords[i].startSec,
          endSec: normalizedWords[i + targetTokens.length - 1].endSec,
        };
      }
    }
  }

  return null;
}

/**
 * Bir `SyncTrigger` tanımını sahnenin gerçek ses zamanlamaları (`bookmarkTimings`, `wordTimings`,
 * `sentenceTimings`, `syncCues`) üzerinden kesin saniye aralığına (`startSec`, `endSec`) çözümler.
 */
export function resolveTriggerWindow(
  trigger: SyncTrigger,
  audio?: SceneAudioAsset,
  scene?: Pick<SceneDefinition, 'duration' | 'syncCues' | 'narrationText'>
): ResolvedTriggerWindow {
  const defaultSpan = Math.max(0.15, trigger.durationSec ?? 0.65);
  const offset = trigger.offsetSec ?? 0;

  // 1. SSML <bookmark mark="..."/> öncelikli çözümleme
  if (trigger.mode === 'bookmark' && trigger.bookmark) {
    const bm: BookmarkTiming | undefined = audio?.bookmarkTimings?.find(
      (b) => b.mark === trigger.bookmark
    );
    if (bm) {
      const startSec = Math.max(0, bm.timeSec + offset);
      return {
        found: true,
        startSec,
        endSec: startSec + defaultSpan,
        source: 'bookmark',
      };
    }

    // Yedek: aynı isimle syncCues içinde kayıt varsa
    const cue = scene?.syncCues?.find((c) => c.id === trigger.bookmark);
    if (cue) {
      const startSec = Math.max(0, cue.startSec + offset);
      return {
        found: true,
        startSec,
        endSec: trigger.durationSec ? startSec + defaultSpan : Math.max(startSec + 0.2, cue.endSec),
        source: 'sync-cue',
      };
    }
  }

  // 2. Azure WordBoundary kelime / kelime grubu çözümlemesi
  if (trigger.mode === 'word-match' && trigger.wordPhrase) {
    const wordHit = findWordPhraseWindow(
      audio?.wordTimings,
      trigger.wordPhrase,
      trigger.occurrence ?? 1
    );
    if (wordHit) {
      const startSec = Math.max(0, wordHit.startSec + offset);
      const naturalSpan = Math.max(0.18, wordHit.endSec - wordHit.startSec);
      const span = trigger.durationSec ?? naturalSpan;
      return {
        found: true,
        startSec,
        endSec: startSec + span,
        source: 'word-boundary',
      };
    }

    // Without word boundaries, estimate the phrase start from its narration character position.
    // Scale to the real audio duration when available, otherwise to the planned scene duration.
    if (scene?.duration && scene.narrationText) {
      const normalizedText = normalizeTurkishToken(scene.narrationText);
      const normalizedPhrase = normalizeTurkishToken(trigger.wordPhrase);
      const phraseAt = normalizedText.indexOf(normalizedPhrase);
      if (phraseAt >= 0 && normalizedText.length > 0) {
        const totalSec = audio?.durationSec && audio.durationSec > 0 ? audio.durationSec : scene.duration;
        const startSec = Math.min(totalSec, (phraseAt / normalizedText.length) * totalSec + offset);
        return { found: false, startSec, endSec: Math.min(totalSec, startSec + defaultSpan), source: 'narration-estimate' };
      }
    }
    if (scene?.duration) {
      return {
        found: false,
        startSec: 0,
        endSec: scene.duration,
        source: 'scene-fallback',
      };
    }
  }

  // 3. Doğrudan saniye bazlı tetikleme
  if (trigger.mode === 'time-sec' && typeof trigger.atSec === 'number') {
    const startSec = Math.max(0, trigger.atSec + offset);
    return {
      found: true,
      startSec,
      endSec: startSec + defaultSpan,
      source: 'time-sec',
    };
  }

  // 4. Açık atSec verilmişse güvenli geri dönüş
  const fallbackStart = Math.max(0, (trigger.atSec ?? 0) + offset);
  return {
    found: false,
    startSec: fallbackStart,
    endSec: fallbackStart + defaultSpan,
    source: 'fallback',
  };
}

export type TriggerEasingKind = 'linear' | 'ease-out' | 'ease-in-out' | 'cinematic-drift' | 'spring';

function applyEasing(t: number, easing: TriggerEasingKind): number {
  const clamped = Math.max(0, Math.min(1, t));
  switch (easing) {
    case 'linear':
      return clamped;
    case 'ease-out':
      return Easing.out(Easing.cubic)(clamped);
    case 'cinematic-drift':
      return Easing.bezier(0.25, 0.1, 0.25, 1)(clamped);
    case 'spring':
      return Easing.bezier(0.22, 1, 0.36, 1)(clamped);
    case 'ease-in-out':
    default:
      return Easing.inOut(Easing.cubic)(clamped);
  }
}

/**
 * Verilen `currentSec` anında bir tetikleyicinin 0..1 arası ilerleme değerini saf matematikle hesaplar.
 * Hem birim testlerinde (Node) hem Remotion karelerinde birebir aynı deterministik sonucu üretir.
 */
export function computeTriggerProgressAtSec(params: {
  currentSec: number;
  trigger: SyncTrigger;
  audio?: SceneAudioAsset;
  scene?: Pick<SceneDefinition, 'duration' | 'syncCues' | 'narrationText'>;
  easing?: TriggerEasingKind;
}): {
  progress: number;
  active: boolean;
  completed: boolean;
  window: ResolvedTriggerWindow;
} {
  const { currentSec, trigger, audio, scene, easing = 'ease-out' } = params;
  const win = resolveTriggerWindow(trigger, audio, scene);
  const span = Math.max(0.001, win.endSec - win.startSec);

  if (currentSec <= win.startSec) {
    return { progress: 0, active: false, completed: false, window: win };
  }
  if (currentSec >= win.endSec) {
    return { progress: 1, active: false, completed: true, window: win };
  }

  const raw = (currentSec - win.startSec) / span;
  return {
    progress: applyEasing(raw, easing),
    active: true,
    completed: false,
    window: win,
  };
}

export interface EvaluatedObjectMotionState {
  visible: boolean;
  opacity: number;
  drawProgress: number;
  highlightIntensity: number;
  pulseScale: number;
  offsetX: number;
  offsetY: number;
  activeCalloutText?: string;
}

/**
 * Bir sahnedeki belirli bir nesnenin (`targetObjectId`) `motionTimeline` olaylarını verilen saniyede
 * birleştirerek nesnenin görünürlük, çizim ilerlemesi, vurgu ve konum durumunu hesaplar.
 */
export function evaluateObjectMotionTimeline(params: {
  targetObjectId: string;
  events: SceneMotionEvent[] | undefined;
  currentSec: number;
  audio?: SceneAudioAsset;
  scene?: Pick<SceneDefinition, 'duration' | 'syncCues'>;
  initiallyVisible?: boolean;
}): EvaluatedObjectMotionState {
  const {
    targetObjectId,
    events,
    currentSec,
    audio,
    scene,
    initiallyVisible = true,
  } = params;

  const relevant = (events || []).filter((e) => e.targetObjectId === targetObjectId);
  if (relevant.length === 0) {
    return {
      visible: initiallyVisible,
      opacity: initiallyVisible ? 1 : 0,
      drawProgress: initiallyVisible ? 1 : 0,
      highlightIntensity: 0,
      pulseScale: 1,
      offsetX: 0,
      offsetY: 0,
    };
  }

  const hasAppearEvent = relevant.some(
    (e) => e.action === 'appear' || e.action === 'draw-svg' || e.action === 'step-reveal'
  );
  let opacity = hasAppearEvent ? 0 : initiallyVisible ? 1 : 0;
  let drawProgress = relevant.some((e) => e.action === 'draw-svg') ? 0 : 1;
  let highlightIntensity = 0;
  let pulseScale = 1;
  let offsetX = 0;
  let offsetY = 0;
  let activeCalloutText: string | undefined;

  for (const ev of relevant) {
    const easing = (ev.easing as TriggerEasingKind | undefined) || 'ease-out';
    const { progress, active } = computeTriggerProgressAtSec({
      currentSec,
      trigger: ev.trigger,
      audio,
      scene,
      easing,
    });

    switch (ev.action) {
      case 'appear':
      case 'step-reveal':
        opacity = Math.max(opacity, progress);
        break;
      case 'disappear':
        if (progress > 0) opacity = Math.min(opacity, 1 - progress);
        break;
      case 'draw-svg':
        opacity = Math.max(opacity, progress > 0 ? 1 : 0);
        drawProgress = Math.max(drawProgress, progress);
        break;
      case 'highlight-region':
        if (active) {
          highlightIntensity = Math.max(highlightIntensity, Math.sin(progress * Math.PI));
        } else if (progress >= 1 && ev.params?.persist === true) {
          highlightIntensity = Math.max(highlightIntensity, 0.85);
        }
        break;
      case 'pulse':
        if (active) {
          const amp = typeof ev.params?.amplitude === 'number' ? ev.params.amplitude : 0.08;
          pulseScale = 1 + Math.sin(progress * Math.PI) * amp;
        }
        break;
      case 'move': {
        const dx = typeof ev.params?.dx === 'number' ? ev.params.dx : 0;
        const dy = typeof ev.params?.dy === 'number' ? ev.params.dy : 0;
        offsetX += dx * progress;
        offsetY += dy * progress;
        break;
      }
      case 'callout':
        if (progress > 0 && (active || ev.params?.persist === true)) {
          if (typeof ev.params?.text === 'string') {
            activeCalloutText = ev.params.text;
          }
        }
        break;
      default:
        break;
    }
  }

  return {
    visible: opacity > 0.005,
    opacity: Number(opacity.toFixed(4)),
    drawProgress: Number(drawProgress.toFixed(4)),
    highlightIntensity: Number(highlightIntensity.toFixed(4)),
    pulseScale: Number(pulseScale.toFixed(4)),
    offsetX: Number(offsetX.toFixed(2)),
    offsetY: Number(offsetY.toFixed(2)),
    activeCalloutText,
  };
}

/**
 * Remotion bileşenleri içinde aktif kare/saniye, konuşulan aktif kelime ve aktif cümleyi döndüren hook.
 */
export function useSceneSyncClock(scene: SceneDefinition) {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const safeFps = Math.max(1, fps);
  const currentSec = frame / safeFps;

  const words = scene.sceneAudio?.wordTimings || [];
  const sentences = scene.sceneAudio?.sentenceTimings || [];
  const bookmarks = scene.sceneAudio?.bookmarkTimings || [];

  const activeWord =
    words.find((w) => currentSec >= w.startSec && currentSec <= w.endSec + 0.04) || null;
  const activeSentence =
    sentences.find((s) => currentSec >= s.startSec && currentSec <= s.endSec + 0.12) || null;

  const isBookmarkReached = (mark: string): boolean => {
    const bm = bookmarks.find((b) => b.mark === mark);
    return bm ? currentSec >= bm.timeSec : false;
  };

  return {
    frame,
    fps: safeFps,
    durationInFrames,
    currentSec,
    sceneProgress: interpolate(frame, [0, Math.max(1, durationInFrames - 1)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
    activeWord,
    activeSentence,
    isBookmarkReached,
  };
}

/**
 * Bir `SyncTrigger` için Remotion karesine bağlı ilerleme (`0..1`) veya fiziksel `spring` değeri döndüren hook.
 */
export function useSyncedTrigger(
  scene: SceneDefinition,
  trigger: SyncTrigger,
  options?: { easing?: TriggerEasingKind; useSpringPhysics?: boolean }
) {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const safeFps = Math.max(1, fps);
  const currentSec = frame / safeFps;

  const evaluated = computeTriggerProgressAtSec({
    currentSec,
    trigger,
    audio: scene.sceneAudio,
    scene,
    easing: options?.easing ?? 'ease-out',
  });

  if (options?.useSpringPhysics) {
    const startFrame = Math.round(evaluated.window.startSec * safeFps);
    const localFrame = frame - startFrame;
    const sp =
      localFrame < 0
        ? 0
        : spring({
            frame: localFrame,
            fps: safeFps,
            config: { damping: 16, stiffness: 125 },
          });
    return {
      ...evaluated,
      progress: Math.max(0, Math.min(1.08, sp)),
    };
  }

  return evaluated;
}
