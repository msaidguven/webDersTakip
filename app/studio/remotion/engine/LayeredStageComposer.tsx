'use client';
import React from 'react';
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition, SceneLayer, SceneLayerKind } from '../../types/scenePlan';
import { SyncTrigger } from '../../types/sceneLibraryModels';
import { computeTriggerProgressAtSec } from './syncTimelineEngine';

export interface StageCompositionLayer {
  id: string;
  kind?: SceneLayerKind;
  zIndex?: number;
  /** 0 = sabit HUD, 1 = kamera ile birebir hareket, <1 = derin arka plan paralaksı, >1 = ön plan derinliği */
  parallaxFactor?: number;
  enterAnim?: 'fade' | 'slide-up' | 'zoom' | 'none';
  enterDelaySec?: number;
  enterTrigger?: SyncTrigger;
  opacity?: number;
  pointerEvents?: 'none' | 'auto';
  render: React.ReactNode;
}

export interface LayeredStageComposerProps {
  scene: SceneDefinition;
  /** Sahneye özel arka plan (karanlık optik laboratuvar, harita denizi, kareli matematik zemini vb. — şablon zorlamaz!) */
  backgroundStyle?: React.CSSProperties;
  /** Kamera kaydırma ofsetleri verilerek derinlik katmanlarında hafif 2.5D paralaks üretilebilir */
  cameraPanOffset?: { x: number; y: number };
  layers: StageCompositionLayer[];
  /** Kameradan bağımsız en üst sabit bilgi/altyazı/etiket katmanı */
  hudOverlay?: React.ReactNode;
}

/**
 * Şablonsuz Katmanlı Sahne Kompozitörü.
 *
 * İki sütunlu kart düzeni DAYATMAZ: tüm 1920×1080 tuvali tam ekran harita, deney düzeneği,
 * geometrik çizim tahtası, ağ topolojisi veya cümle çözümleme sahnesi olarak serbestçe katmanlar.
 * Ayrıca Studio sağ panelindeki `scene.layers` görünürlük/opaklık/konum kontrolleriyle tam uyumludur.
 */
export const LayeredStageComposer: React.FC<LayeredStageComposerProps> = ({
  scene,
  backgroundStyle,
  cameraPanOffset,
  layers,
  hudOverlay,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const safeFps = Math.max(1, fps);
  const currentSec = frame / safeFps;

  const findInspectorOverride = (layer: StageCompositionLayer): SceneLayer | undefined => {
    if (!Array.isArray(scene.layers) || scene.layers.length === 0) return undefined;
    return (
      scene.layers.find((l) => l.id === layer.id) ||
      (layer.kind ? scene.layers.find((l) => l.kind === layer.kind) : undefined)
    );
  };

  const sortedLayers = [...layers].sort((a, b) => (a.zIndex ?? 1) - (b.zIndex ?? 1));

  return (
    <div
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        ...backgroundStyle,
      }}
    >
      {sortedLayers.map((layer, idx) => {
        const override = findInspectorOverride(layer);
        if (override && !override.visible) return null;

        const baseOpacity = (layer.opacity ?? 1) * (override?.opacity ?? 1);
        const enterMode = override?.enterAnim || layer.enterAnim || 'none';

        let enterProgress = 1;
        if (layer.enterTrigger) {
          enterProgress = computeTriggerProgressAtSec({
            currentSec,
            trigger: layer.enterTrigger,
            audio: scene.sceneAudio,
            scene,
            easing: 'ease-out',
          }).progress;
        } else if (enterMode !== 'none') {
          const delayFrames = Math.round((layer.enterDelaySec ?? idx * 0.06) * safeFps);
          enterProgress = interpolate(frame, [delayFrames, delayFrames + 14], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.out(Easing.cubic),
          });
        }

        const parallax = layer.parallaxFactor ?? 1;
        const parallaxDx = cameraPanOffset ? cameraPanOffset.x * (parallax - 1) * 0.18 : 0;
        const parallaxDy = cameraPanOffset ? cameraPanOffset.y * (parallax - 1) * 0.18 : 0;

        const slideY = enterMode === 'slide-up' ? (1 - enterProgress) * 24 : 0;
        const zoomScale =
          (override?.scale ?? 1) * (enterMode === 'zoom' ? 0.94 + enterProgress * 0.06 : 1);
        const totalX = (override?.x ?? 0) + parallaxDx;
        const totalY = (override?.y ?? 0) + parallaxDy + slideY;
        const finalOpacity =
          enterMode === 'none' && !layer.enterTrigger ? baseOpacity : baseOpacity * enterProgress;

        return (
          <div
            key={layer.id}
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: override?.zIndex ?? layer.zIndex ?? idx + 1,
              opacity: finalOpacity,
              transform:
                totalX !== 0 || totalY !== 0 || zoomScale !== 1
                  ? `translate3d(${totalX.toFixed(1)}px, ${totalY.toFixed(1)}px, 0) scale(${zoomScale.toFixed(4)})`
                  : undefined,
              transformOrigin: '50% 50%',
              pointerEvents: layer.pointerEvents ?? 'none',
            }}
          >
            {layer.render}
          </div>
        );
      })}

      {hudOverlay && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 50,
            pointerEvents: 'none',
          }}
        >
          {hudOverlay}
        </div>
      )}
    </div>
  );
};
