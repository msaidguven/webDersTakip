'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { PedagogicalFrameSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface SummaryRecapSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const NODE_COLORS = ['#38BDF8', '#10B981', '#F59E0B', '#A855F7'];

/**
 * Animasyonlu Kavram Haritası Özeti Sahnesi:
 * Ders boyunca öğrenilen temel kavramları merkezdeki ana konuyla görsel olarak
 * birleştiren kavram haritası düzeni sunar.
 */
export const SummaryRecapScene: React.FC<SummaryRecapSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: PedagogicalFrameSceneConfig =
    scene.componentConfig?.kind === 'SummaryRecapScene'
      ? scene.componentConfig
      : {
          kind: 'SummaryRecapScene',
          curiosityQuestion: scene.overlays.titleText || 'Ders Özeti',
          keyTakeaways: [
            { id: 's1', title: 'Ana Kavram ve Tanım' },
            { id: 's2', title: 'Neden-Sonuç İlişkisi' },
            { id: 's3', title: 'Uygulama ve Örnekler' },
          ],
        };

  const items = config.keyTakeaways || [];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="GENEL ÖZET · KAVRAM HARİTASI"
      accentColor="#10B981"
      theme="dark"
      eyebrow="NELER ÖĞRENDİK? · KAVRAM BAĞLANTILARI"
      bottomBanner="Özet kavram haritası, konunun ana parçalarını tek bakışta birleştirir."
    >
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 84,
          right: 84,
          bottom: 140,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        {/* Merkez Konu Düğümü */}
        <div
          style={{
            padding: '22px 44px',
            borderRadius: 999,
            background: '#059669',
            border: '3px solid #34D399',
            fontSize: 30,
            fontWeight: 900,
            color: '#FFFFFF',
            boxShadow: '0 14px 36px rgba(16, 185, 129, 0.35)',
          }}
        >
          {config.curiosityQuestion || scene.overlays.titleText}
        </div>

        {/* Bağlantı Dalları */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, items.length))}, 1fr)`,
            gap: 20,
            width: '100%',
          }}
        >
          {items.map((item, idx) => {
            const p = item.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: item.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : interpolate(sceneProgress, [0.12 + idx * 0.16, 0.34 + idx * 0.16], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                  easing: Easing.out(Easing.cubic),
                });
            const color = NODE_COLORS[idx % NODE_COLORS.length];
            return (
              <div
                key={item.id}
                style={{
                  opacity: 0.3 + p * 0.7,
                  transform: `translateY(${(1 - p) * 16}px)`,
                  background: '#0F172A',
                  border: `2.5px solid ${color}`,
                  borderTop: `8px solid ${color}`,
                  borderRadius: 20,
                  padding: '24px 22px',
                  textAlign: 'center',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, color, letterSpacing: '0.12em' }}>
                  KAVRAM {idx + 1}
                </div>
                <div style={{ fontSize: 21, fontWeight: 800, color: '#F8FAFC', marginTop: 10, lineHeight: 1.4 }}>
                  {item.title}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
