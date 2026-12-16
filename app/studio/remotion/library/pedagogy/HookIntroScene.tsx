'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { PedagogicalFrameSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface HookIntroSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Merak Uyandıran Pedagojik Ders Girişi Sahnesi:
 * Dersin başında öğrencinin dikkatini çeken merak sorusunu ve temel öğrenme
 * hedeflerini odak dağıtmayan yalın bir kompozisyonla sunar.
 */
export const HookIntroScene: React.FC<HookIntroSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: PedagogicalFrameSceneConfig =
    scene.componentConfig?.kind === 'HookIntroScene'
      ? scene.componentConfig
      : {
          kind: 'HookIntroScene',
          curiosityQuestion: scene.learningObjective || 'Bu derste hangi temel kavramı keşfedeceğiz?',
          keyTakeaways: [
            { id: 'h1', title: 'Temel Kavramın Görsel Mantığı' },
            { id: 'h2', title: 'Günlük Yaşamla Bağlantı' },
            { id: 'h3', title: 'Örneklerle Pekiştirme' },
          ],
        };

  const questionScale = interpolate(sceneProgress, [0, 0.25], [0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const takeaways = config.keyTakeaways || [];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="DERS GİRİŞİ · MERAK VE HEDEF"
      accentColor="#6366F1"
      theme="dark"
      eyebrow="KEŞFE BAŞLAYALIM · ÖĞRENME YOLCULUĞU"
      bottomBanner="Bu bölümde konunun temel mantığını görsel adımlarla keşfedeceğiz."
    >
      <div
        style={{
          position: 'absolute',
          top: 245,
          left: 92,
          right: 92,
          bottom: 145,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 28,
        }}
      >
        <div
          style={{
            transform: `scale(${questionScale})`,
            background: 'linear-gradient(135deg, rgba(99, 102, 241, 0.22) 0%, rgba(15, 23, 42, 0.92) 100%)',
            border: '2.5px solid #818CF8',
            borderRadius: 28,
            padding: '38px 46px',
            boxShadow: '0 24px 54px rgba(15, 23, 42, 0.45)',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 900, letterSpacing: '0.16em', color: '#A5B4FC' }}>
            MERAK SORUSU
          </div>
          <div style={{ fontSize: 40, fontWeight: 900, color: '#FDE047', marginTop: 14, lineHeight: 1.3 }}>
            {config.curiosityQuestion || scene.overlays.titleText}
          </div>
        </div>

        {takeaways.length > 0 && (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${Math.min(3, takeaways.length)}, 1fr)`,
              gap: 18,
            }}
          >
            {takeaways.map((item, idx) => {
              const p = item.trigger
                ? computeTriggerProgressAtSec({
                    currentSec,
                    trigger: item.trigger,
                    audio: scene.sceneAudio,
                    scene,
                  }).progress
                : interpolate(sceneProgress, [0.22 + idx * 0.16, 0.42 + idx * 0.16], [0, 1], {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  });
              return (
                <div
                  key={item.id}
                  style={{
                    opacity: 0.3 + p * 0.7,
                    transform: `translateY(${(1 - p) * 14}px)`,
                    background: 'rgba(15, 23, 42, 0.88)',
                    border: '2px solid #334155',
                    borderRadius: 20,
                    padding: '22px 24px',
                  }}
                >
                  <div style={{ fontSize: 12, fontWeight: 900, color: '#38BDF8', letterSpacing: '0.12em' }}>
                    HEDEF {idx + 1}
                  </div>
                  <div style={{ fontSize: 21, fontWeight: 800, color: '#F8FAFC', marginTop: 8, lineHeight: 1.4 }}>
                    {item.title}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </LibrarySceneFrame>
  );
};
