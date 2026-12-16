import { Easing } from 'remotion';
import {
  CameraEasing,
  CameraKeyframeConfig,
  MultiCameraKeyframe,
  SceneAudioAsset,
  SceneDefinition,
} from '../../types/scenePlan';
import { Point2D } from '../../utils/physicsMath';
import { resolveTriggerWindow } from './syncTimelineEngine';

export interface EvaluatedCameraTransform {
  x: number;
  y: number;
  zoom: number;
  tiltX: number;
  tiltY: number;
  activeKeyframeId?: string;
}

export function getCameraEasingFunction(easing?: CameraEasing): (t: number) => number {
  switch (easing) {
    case 'ease-out':
      return Easing.out(Easing.cubic);
    case 'cinematic-drift':
      return Easing.bezier(0.25, 0.1, 0.25, 1);
    case 'spring':
      return Easing.bezier(0.22, 1, 0.36, 1);
    case 'ease-in-out':
    default:
      return Easing.inOut(Easing.cubic);
  }
}

/**
 * 1920×1080 sahnede (transformOrigin = 50% 50% = 960, 540) belirli bir hedef noktayı `(targetX, targetY)`
 * ekranın tam merkezine getiren kamera kaydırma (`x`, `y`) değerini hesaplar.
 */
export function computeCameraPanForFocusPoint(
  target: Point2D,
  zoom: number,
  stageWidth = 1920,
  stageHeight = 1080
): Point2D {
  const centerX = stageWidth / 2;
  const centerY = stageHeight / 2;
  return {
    x: Number(((centerX - target.x) * zoom).toFixed(2)),
    y: Number(((centerY - target.y) * zoom).toFixed(2)),
  };
}

/**
 * Harita veya tam ekran sahnelerde yakınlaşma (`zoom >= 1`) sırasında kameranın tuval dışındaki
 * boşluğu göstermemesi için `x` ve `y` kaydırmasını güvenli sınırlar içine kırpar.
 */
export function clampCameraPanToStage(
  x: number,
  y: number,
  zoom: number,
  stageWidth = 1920,
  stageHeight = 1080
): Point2D {
  if (zoom <= 1) {
    return { x, y };
  }
  const maxX = (stageWidth / 2) * (zoom - 1);
  const maxY = (stageHeight / 2) * (zoom - 1);
  return {
    x: Number(Math.max(-maxX, Math.min(maxX, x)).toFixed(2)),
    y: Number(Math.max(-maxY, Math.min(maxY, y)).toFixed(2)),
  };
}

interface ResolvedCameraStop {
  id: string;
  startSec: number;
  endSec: number;
  x: number;
  y: number;
  zoom: number;
  tiltX: number;
  tiltY: number;
  easing: CameraEasing;
}

/**
 * Hem klasik 2 noktalı `CameraKeyframeConfig` hem de çoklu `MultiCameraKeyframe[]` (kelime, bookmark
 * veya saniye tetiklemeli, coğrafi `focusLonLat` destekli) zaman çizelgesini verilen `currentSec` anında hesaplar.
 */
export function evaluateCameraAtSec(params: {
  currentSec: number;
  sceneDurationSec: number;
  legacyCamera?: CameraKeyframeConfig;
  keyframes?: MultiCameraKeyframe[];
  audio?: SceneAudioAsset;
  scene?: Pick<SceneDefinition, 'duration' | 'syncCues'>;
  lonLatProjector?: (lon: number, lat: number) => [number, number];
  objectPositionResolver?: (objectId: string) => Point2D | undefined;
  clampToStageBounds?: boolean;
  stageWidth?: number;
  stageHeight?: number;
}): EvaluatedCameraTransform {
  const {
    currentSec,
    sceneDurationSec,
    legacyCamera,
    keyframes,
    audio,
    scene,
    lonLatProjector,
    objectPositionResolver,
    clampToStageBounds = false,
    stageWidth = 1920,
    stageHeight = 1080,
  } = params;

  // 1. Çoklu keyframe tanımlıysa (v2 kamera hareketleri)
  if (Array.isArray(keyframes) && keyframes.length > 0) {
    const resolvedStops: ResolvedCameraStop[] = keyframes
      .map((kf) => {
        const win = resolveTriggerWindow(kf.trigger, audio, scene);
        let targetX = kf.x;
        let targetY = kf.y;

        if (kf.focusLonLat && lonLatProjector) {
          const [px, py] = lonLatProjector(kf.focusLonLat[0], kf.focusLonLat[1]);
          const pan = computeCameraPanForFocusPoint(
            { x: px, y: py },
            kf.zoom,
            stageWidth,
            stageHeight
          );
          targetX = pan.x;
          targetY = pan.y;
        } else if (kf.focusObjectId && objectPositionResolver) {
          const objPt = objectPositionResolver(kf.focusObjectId);
          if (objPt) {
            const pan = computeCameraPanForFocusPoint(objPt, kf.zoom, stageWidth, stageHeight);
            targetX = pan.x;
            targetY = pan.y;
          }
        }

        if (clampToStageBounds) {
          const clamped = clampCameraPanToStage(targetX, targetY, kf.zoom, stageWidth, stageHeight);
          targetX = clamped.x;
          targetY = clamped.y;
        }

        return {
          id: kf.id,
          startSec: win.startSec,
          endSec: Math.max(win.startSec + 0.2, win.endSec),
          x: targetX,
          y: targetY,
          zoom: kf.zoom,
          tiltX: kf.tiltX ?? 0,
          tiltY: kf.tiltY ?? 0,
          easing: kf.easing || 'ease-in-out',
        };
      })
      .sort((a, b) => a.startSec - b.startSec);

    const first = resolvedStops[0];
    if (currentSec <= first.startSec) {
      return {
        x: first.x,
        y: first.y,
        zoom: first.zoom,
        tiltX: first.tiltX,
        tiltY: first.tiltY,
        activeKeyframeId: first.id,
      };
    }

    // Aktif segmenti bul: her keyframe kendi [startSec .. endSec] geçiş süresi boyunca bir önceki duraktan kendisine akar
    let prev = first;
    for (let i = 1; i < resolvedStops.length; i++) {
      const next = resolvedStops[i];
      if (currentSec < next.startSec) {
        return {
          x: prev.x,
          y: prev.y,
          zoom: prev.zoom,
          tiltX: prev.tiltX,
          tiltY: prev.tiltY,
          activeKeyframeId: prev.id,
        };
      }
      if (currentSec <= next.endSec) {
        const rawT = (currentSec - next.startSec) / Math.max(0.001, next.endSec - next.startSec);
        const eased = getCameraEasingFunction(next.easing)(Math.max(0, Math.min(1, rawT)));
        const rawX = prev.x + (next.x - prev.x) * eased;
        const rawY = prev.y + (next.y - prev.y) * eased;
        const zoom = Number((prev.zoom + (next.zoom - prev.zoom) * eased).toFixed(4));
        const finalPan = clampToStageBounds
          ? clampCameraPanToStage(rawX, rawY, zoom, stageWidth, stageHeight)
          : { x: Number(rawX.toFixed(2)), y: Number(rawY.toFixed(2)) };

        return {
          x: finalPan.x,
          y: finalPan.y,
          zoom,
          tiltX: Number((prev.tiltX + (next.tiltX - prev.tiltX) * eased).toFixed(3)),
          tiltY: Number((prev.tiltY + (next.tiltY - prev.tiltY) * eased).toFixed(3)),
          activeKeyframeId: next.id,
        };
      }
      prev = next;
    }

    const last = resolvedStops[resolvedStops.length - 1];
    return {
      x: last.x,
      y: last.y,
      zoom: last.zoom,
      tiltX: last.tiltX,
      tiltY: last.tiltY,
      activeKeyframeId: last.id,
    };
  }

  // 2. Klasik tek geçişli `CameraKeyframeConfig` (Mevcut v1/Pro sahnelerle %100 birebir aynı davranış)
  const cam: CameraKeyframeConfig = legacyCamera ?? {
    startX: 0,
    startY: 0,
    startZoom: 1.0,
    endX: 0,
    endY: 0,
    endZoom: 1.05,
    tiltX: 0,
    tiltY: 0,
    easing: 'ease-in-out',
  };

  const safeDur = Math.max(0.033, sceneDurationSec);
  const rawProgress = Math.max(0, Math.min(1, currentSec / safeDur));
  const eased = getCameraEasingFunction(cam.easing)(rawProgress);

  const zoom = Number((cam.startZoom + (cam.endZoom - cam.startZoom) * eased).toFixed(4));
  const rawX = cam.startX + (cam.endX - cam.startX) * eased;
  const rawY = cam.startY + (cam.endY - cam.startY) * eased;
  const finalPan = clampToStageBounds
    ? clampCameraPanToStage(rawX, rawY, zoom, stageWidth, stageHeight)
    : { x: Number(rawX.toFixed(2)), y: Number(rawY.toFixed(2)) };

  const targetTiltX = cam.tiltX ?? 0;
  const targetTiltY = cam.tiltY ?? 0;

  return {
    x: finalPan.x,
    y: finalPan.y,
    zoom,
    tiltX: Number(((targetTiltX * 0.4) + (targetTiltX - targetTiltX * 0.4) * eased).toFixed(3)),
    tiltY: Number(((targetTiltY * 0.4) + (targetTiltY - targetTiltY * 0.4) * eased).toFixed(3)),
  };
}
