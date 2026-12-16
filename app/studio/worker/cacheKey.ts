import crypto from 'node:crypto';
import type { RenderQualityPreset, StudioProject } from '../types/scenePlan';
import { COMPOSITION_VERSION, getRenderQualitySpec } from './renderJobTypes';

/**
 * Nesne anahtarlarını özyinelemeli olarak alfabetik sıraya sokar.
 * Böylece aynı içeriğe sahip farklı anahtar sıralı JSON nesneleri aynı hash'i üretir.
 */
function canonicalizeValue(value: unknown): unknown {
  if (value === null || value === undefined) return null;
  if (Array.isArray(value)) {
    return value.map((item) => canonicalizeValue(item));
  }
  if (typeof value === 'object') {
    const record = value as Record<string, unknown>;
    const sorted: Record<string, unknown> = {};
    for (const key of Object.keys(record).sort()) {
      const val = record[key];
      if (val !== undefined) {
        sorted[key] = canonicalizeValue(val);
      }
    }
    return sorted;
  }
  return value;
}

/**
 * Video çıktısını etkileyen tüm içerik, ses, altyazı, görsel varlık,
 * Remotion composition sürümü ve render ayarlarından deterministik bir cache_key üretir.
 *
 * Yalnızca `project_id` kullanılmaz; içerikte veya ayarlarda yapılan herhangi bir değişiklik
 * farklı bir `cache_key` üretir ve önbelleği otomatik geçersiz kılar.
 */
export function computeRenderCacheKey(
  studioProject: StudioProject,
  overrideQuality?: RenderQualityPreset
): string {
  const qualitySpec = getRenderQualitySpec(
    overrideQuality || studioProject.project.renderQuality || 'hd-1080p'
  );

  const fingerprintPayload = {
    compositionVersion: COMPOSITION_VERSION,
    renderSettings: {
      quality: qualitySpec.preset,
      width: studioProject.project.width || 1920,
      height: studioProject.project.height || 1080,
      fps: studioProject.project.fps || 30,
      scale: qualitySpec.scale,
      crf: qualitySpec.crf,
      codec: qualitySpec.codec,
    },
    projectVisualMeta: {
      schemaVersion: studioProject.project.schemaVersion ?? 1,
      subjectDomain: studioProject.project.subjectDomain ?? null,
      aspectRatio: studioProject.project.aspectRatio ?? '16:9',
      grade: studioProject.project.grade,
      subject: studioProject.project.subject,
    },
    audio: {
      mode: studioProject.audio.mode,
      url: studioProject.audio.url ?? null,
      durationInSeconds: studioProject.audio.durationInSeconds ?? null,
      volume: studioProject.audio.volume ?? null,
      musicTrack: studioProject.audio.musicTrack ?? null,
      ssmlText: studioProject.audio.ssmlText ?? null,
      bookmarks: studioProject.audio.bookmarks ?? [],
    },
    scenes: (studioProject.scenes || []).map((scene) => {
      const extra = scene as unknown as Record<string, unknown>;
      return {
        id: scene.id,
        title: scene.title,
        section: scene.section ?? null,
        animationType: scene.animationType,
        componentId: scene.componentId ?? null,
        subjectDomain: scene.subjectDomain ?? null,
        visualType: scene.visualType ?? null,
        startTime: scene.startTime,
        duration: scene.duration,
        narrationText: scene.narrationText,
        highlights: scene.highlights ?? [],
        onScreenTexts: scene.onScreenTexts ?? [],
        overlays: scene.overlays ?? null,
        assets: scene.assets ?? [],
        audioCue: scene.audioCue ?? null,
        sceneAudio: scene.sceneAudio ?? null,
        camera: scene.camera ?? null,
        componentConfig: scene.componentConfig ?? null,
        wordTimings: extra.wordTimings ?? null,
        sentenceTimings: extra.sentenceTimings ?? null,
      };
    }),
  };

  const canonicalJson = JSON.stringify(canonicalizeValue(fingerprintPayload));
  const digest = crypto.createHash('sha256').update(canonicalJson).digest('hex');
  return `render_${digest.slice(0, 32)}`;
}
