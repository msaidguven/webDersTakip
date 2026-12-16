import type { AudioBookmark, StudioProject } from '../types/scenePlan';

/**
 * Temel prensip: Animasyon sese uymalı, ses animasyona uydurulmamalıdır.
 * Tüm sahnelerin başlangıç ve bitiş sürelerini gerçek ses sürelerine göre yeniden hizalar.
 * Not: Tarayıcı (Client Component) ve sunucu ortamlarında güvenle kullanılabilmesi için
 * Node.js bağımlılıklarından (fs, speech-sdk) arındırılmış saf modülde tutulur.
 */
export function recalculateProjectTimelineFromAudio(project: StudioProject): StudioProject {
  let cursorSec = 0;
  const bookmarks: AudioBookmark[] = [];

  const alignedScenes = project.scenes.map((scene) => {
    const measuredDuration = scene.sceneAudio?.durationSec;
    const duration =
      typeof measuredDuration === 'number' && measuredDuration > 0
        ? Number(measuredDuration.toFixed(2))
        : scene.duration;

    const startTime = Number(cursorSec.toFixed(2));
    cursorSec += duration;

    bookmarks.push({
      id: scene.bookmarkId || `${scene.id}_enter`,
      timeSec: startTime,
      sceneId: scene.id,
      label: scene.title,
    });

    for (const bm of scene.sceneAudio?.bookmarkTimings ?? []) {
      if (bm.mark === `${scene.id}_enter`) continue;
      bookmarks.push({
        id: bm.mark,
        timeSec: Number((startTime + bm.timeSec).toFixed(2)),
        sceneId: scene.id,
        label: bm.description || bm.mark,
      });
    }

    return {
      ...scene,
      startTime,
      duration,
    };
  });

  const totalDurationSec = Number(cursorSec.toFixed(2));
  const hasAllMeasured = alignedScenes.every((s) => s.sceneAudio?.timingSource === 'measured');

  return {
    ...project,
    audio: {
      ...project.audio,
      durationInSeconds: totalDurationSec,
      timingSource: hasAllMeasured ? 'measured' : project.audio.timingSource,
      bookmarks,
    },
    scenes: alignedScenes,
  };
}
