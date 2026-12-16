import { recalculateProjectTimelineFromAudio } from '../../tts/timelineSync';
import type { StudioProject, WordTiming } from '../../types/scenePlan';
import type {
  ActiveSubtitleState,
  PlayerBookmarkItem,
  PlayerSceneItem,
  PlayerSubtitleMode,
  SubtitleWordChunk,
} from './types';

const MAX_WORDS_PER_CHUNK = 9;
const MAX_CHARS_PER_CHUNK = 54;

export function normalizeTrToken(text: string): string {
  return (text || '')
    .toLocaleLowerCase('tr-TR')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function isConceptTokenMatch(word: string, highlights: string[]): boolean {
  if (!highlights || highlights.length === 0) return false;
  const normWord = normalizeTrToken(word);
  if (!normWord || normWord.length < 3) return false;

  for (const h of highlights) {
    const normHighlight = normalizeTrToken(h);
    if (!normHighlight) continue;
    const tokens = normHighlight.split(' ').filter((t) => t.length >= 3);
    for (const tok of tokens) {
      if (normWord === tok || (tok.length >= 4 && normWord.startsWith(tok))) {
        return true;
      }
    }
  }
  return false;
}

export function formatPlayerTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const safe = Math.floor(sec);
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/**
 * Mevcut `recalculateProjectTimelineFromAudio` motorunu kullanarak (ikinci bir bağımsız motor
 * oluşturmadan) sahne zaman çizelgesini ve kavram/yer imi listesini üretir.
 */
export function buildPlayerTimelineFromProject(rawProject: StudioProject): {
  alignedProject: StudioProject;
  scenes: PlayerSceneItem[];
  bookmarks: PlayerBookmarkItem[];
  totalDurationSec: number;
} {
  const hasMeasuredSceneAudio = rawProject.scenes.some(
    (s) => typeof s.sceneAudio?.durationSec === 'number' && s.sceneAudio.durationSec > 0
  );

  const alignedProject = hasMeasuredSceneAudio
    ? recalculateProjectTimelineFromAudio(rawProject)
    : rawProject;

  const sortedRawScenes = [...alignedProject.scenes].sort((a, b) => a.startTime - b.startTime);

  const scenes: PlayerSceneItem[] = sortedRawScenes.map((scene, idx) => {
    const durationSec = Math.max(0.5, Number(scene.duration) || 0.5);
    const startSec = Math.max(0, Number(scene.startTime) || 0);
    return {
      id: scene.id,
      index: idx,
      title: scene.title,
      section: scene.section,
      startSec,
      endSec: Number((startSec + durationSec).toFixed(2)),
      durationSec,
      category: scene.pedagogicalRole || scene.visualType || scene.section,
      learningObjective: scene.learningObjective,
      keyInfo: scene.keyInfo,
      highlights: scene.highlights || [],
      onScreenTexts: scene.onScreenTexts || [],
      narrationText: scene.narrationText,
      wordTimings: scene.sceneAudio?.wordTimings || [],
      sentenceTimings: scene.sceneAudio?.sentenceTimings || [],
      bookmarkTimings: scene.sceneAudio?.bookmarkTimings || [],
      syncCues: scene.syncCues || [],
      reinforcementQuestion: scene.reinforcementQuestion,
    };
  });

  const lastSceneEnd = scenes.length > 0 ? scenes[scenes.length - 1].endSec : 0;
  const audioDuration = alignedProject.audio?.durationInSeconds;
  const totalDurationSec =
    typeof audioDuration === 'number' && audioDuration > 0
      ? Math.max(audioDuration, lastSceneEnd)
      : Math.max(1, lastSceneEnd);

  const sceneById = new Map(scenes.map((s) => [s.id, s]));
  const bookmarks: PlayerBookmarkItem[] = [];
  const seenKeys = new Set<string>();

  // 1. Önce sahne içi Azure SSML bookmarkTimings kayıtları (en hassas zamanlama)
  for (const scene of scenes) {
    for (const bm of scene.bookmarkTimings) {
      if (bm.mark === `${scene.id}_enter`) continue;
      const globalTimeSec = Number((scene.startSec + Math.max(0, bm.timeSec)).toFixed(2));
      const label = (bm.description || bm.mark).replace(/^bm_/, '').replace(/_/g, ' ');
      const dedupeKey = `${scene.id}:${Math.round(globalTimeSec * 10)}:${normalizeTrToken(label)}`;
      if (seenKeys.has(dedupeKey)) continue;
      seenKeys.add(dedupeKey);

      bookmarks.push({
        id: `${scene.id}_${bm.mark}`,
        label,
        description: scene.keyInfo || scene.learningObjective,
        timeSec: globalTimeSec,
        sceneId: scene.id,
        sceneTitle: scene.title,
        sceneIndex: scene.index,
        source: 'bookmark-timing',
      });
    }
  }

  // 2. Proje düzeyindeki audio.bookmarks kayıtları (sahne girişi olmayan veya ek kavramlar)
  for (const ab of alignedProject.audio?.bookmarks || []) {
    const scene = sceneById.get(ab.sceneId);
    if (!scene) continue;
    const isSceneEnter = ab.id === `${scene.id}_enter` || ab.id === scene.id;
    if (isSceneEnter) continue;
    const dedupeKey = `${scene.id}:${Math.round(ab.timeSec * 10)}:${normalizeTrToken(ab.label)}`;
    if (seenKeys.has(dedupeKey)) continue;
    seenKeys.add(dedupeKey);

    bookmarks.push({
      id: ab.id,
      label: ab.label,
      description: scene.keyInfo || scene.learningObjective,
      timeSec: Number(Math.max(0, ab.timeSec).toFixed(2)),
      sceneId: scene.id,
      sceneTitle: scene.title,
      sceneIndex: scene.index,
      source: 'audio-bookmark',
    });
  }

  // 3. Eğer hiçbir SSML bookmark yoksa, sahnelerin highlights kavramlarını kelime zamanlamasıyla eşleştir
  if (bookmarks.length === 0) {
    for (const scene of scenes) {
      for (const h of scene.highlights) {
        const normH = normalizeTrToken(h);
        if (!normH) continue;
        const matchedWord = scene.wordTimings.find((w) => isConceptTokenMatch(w.word, [h]));
        const offsetSec = matchedWord ? matchedWord.startSec : 0;
        const globalTimeSec = Number((scene.startSec + offsetSec).toFixed(2));
        const dedupeKey = `${scene.id}:${normH}`;
        if (seenKeys.has(dedupeKey)) continue;
        seenKeys.add(dedupeKey);

        bookmarks.push({
          id: `${scene.id}_hl_${normH}`,
          label: h,
          description: scene.keyInfo || scene.learningObjective,
          timeSec: globalTimeSec,
          sceneId: scene.id,
          sceneTitle: scene.title,
          sceneIndex: scene.index,
          source: 'highlight',
        });
      }
    }
  }

  bookmarks.sort((a, b) => a.timeSec - b.timeSec);

  return { alignedProject, scenes, bookmarks, totalDurationSec };
}

export function chunkWordsForPlayerSubtitle(words: WordTiming[]): SubtitleWordChunk[] {
  if (!words || words.length === 0) return [];
  const chunks: SubtitleWordChunk[] = [];
  let current: WordTiming[] = [];
  let charCount = 0;

  for (let i = 0; i < words.length; i++) {
    const w = words[i];
    const wLen = w.word.length + 1;
    const prev = current[current.length - 1];
    const hasLongGap = prev && w.startSec - prev.endSec > 0.45;
    const endsSentence = prev && /[.!?]$/.test(prev.word);

    if (
      current.length > 0 &&
      (current.length >= MAX_WORDS_PER_CHUNK ||
        charCount + wLen > MAX_CHARS_PER_CHUNK ||
        hasLongGap ||
        endsSentence)
    ) {
      chunks.push({
        words: current,
        startSec: current[0].startSec,
        endSec: current[current.length - 1].endSec,
      });
      current = [];
      charCount = 0;
    }

    current.push(w);
    charCount += wLen;
  }

  if (current.length > 0) {
    chunks.push({
      words: current,
      startSec: current[0].startSec,
      endSec: current[current.length - 1].endSec,
    });
  }

  return chunks;
}

export function findActiveSceneIndexAtTime(
  scenes: PlayerSceneItem[],
  currentSec: number,
  totalDurationSec: number
): number {
  if (scenes.length === 0) return 0;
  const idx = scenes.findIndex((s) => currentSec >= s.startSec && currentSec < s.endSec);
  if (idx >= 0) return idx;
  if (currentSec >= totalDurationSec - 0.15) return scenes.length - 1;
  return 0;
}

/**
 * Verilen global video zamanında (`currentSec`) aktif sahneye ait altyazı ve kelime vurgusu
 * durumunu döndürür. Sahne sınırları dışındaysa eski altyazıyı temizlemek için `null` döner.
 */
export function resolveActiveSubtitleState(
  scene: PlayerSceneItem | undefined,
  chunks: SubtitleWordChunk[],
  currentSec: number,
  subtitleMode: PlayerSubtitleMode
): ActiveSubtitleState | null {
  if (!scene || subtitleMode === 'off') return null;

  // Sahne geçişlerinde eski altyazının ekranda kalmasını engelle
  if (currentSec < scene.startSec - 0.02 || currentSec >= scene.endSec) {
    return null;
  }

  const sceneLocalSec = Math.max(0, currentSec - scene.startSec);

  const activeSentence =
    scene.sentenceTimings.find(
      (s) => sceneLocalSec >= s.startSec && sceneLocalSec <= s.endSec + 0.18
    ) || null;

  const activeChunk =
    chunks.find(
      (ch, idx) =>
        sceneLocalSec >= ch.startSec - 0.04 &&
        (sceneLocalSec <= ch.endSec + 0.22 ||
          (idx + 1 < chunks.length && sceneLocalSec < chunks[idx + 1].startSec))
    ) || null;

  if (!activeChunk && !activeSentence) {
    return null;
  }

  return {
    mode: subtitleMode,
    sceneId: scene.id,
    sceneLocalSec,
    activeChunk,
    activeSentence,
    highlights: scene.highlights,
  };
}
