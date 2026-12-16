'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { HistoricalEventSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface HistoricalEventSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Tarihî Olay ve Belgesel Sahneleme:
 * Bir antlaşma, kongre, muharebe veya dönüm noktasını tarih-mekân plakası,
 * aşamalı neden-gelişme-sonuç akışı ve birincil kaynak notuyla canlandırır.
 */
export const HistoricalEventScene: React.FC<HistoricalEventSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: HistoricalEventSceneConfig =
    scene.componentConfig?.kind === 'HistoricalEventScene'
      ? scene.componentConfig
      : {
          kind: 'HistoricalEventScene',
          eventTitle: 'Amasya Genelgesi ve Millî Mücadele Çağrısı',
          dateLabel: '22 Haziran 1919',
          locationLabel: 'Amasya · Anadolu',
          stages: [
            {
              id: 'he-1',
              heading: 'Tarihsel Bağlam (Neden)',
              detail: 'Vatanın bütünlüğü ve milletin bağımsızlığı tehlike altındadır.',
            },
            {
              id: 'he-2',
              heading: 'Dönüm Noktası (Karar)',
              detail: 'Milletin bağımsızlığını yine milletin azim ve kararı kurtaracaktır.',
            },
            {
              id: 'he-3',
              heading: 'Tarihsel Sonuç',
              detail: 'Millî egemenliğe dayalı örgütlenme süreci resmen başlamıştır.',
            },
          ],
          primarySourceNote: 'Kaynak: Amasya Genelgesi 1. ve 3. maddeleri (1919)',
        };

  const stages = config.stages;
  const count = stages.length;

  const progresses = stages.map((st, idx) => {
    if (st.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: st.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    const start = 0.08 + (idx / Math.max(1, count)) * 0.68;
    return interpolate(sceneProgress, [start, Math.min(0.95, start + 0.18)], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  });

  let activeIdx = 0;
  for (let i = count - 1; i >= 0; i--) {
    if (progresses[i] > 0.05) {
      activeIdx = i;
      break;
    }
  }
  const activeStage = stages[activeIdx] || stages[0];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TARİH BELGESELİ · OLAY SAHNELEME"
      accentColor="#D97706"
      theme="balanced"
      eyebrow={`${config.dateLabel} · ${config.locationLabel}`}
      title={config.eventTitle}
      bottomBanner={
        activeStage
          ? `${activeStage.heading}: ${activeStage.detail}`
          : config.primarySourceNote || 'Tarihî olaylar neden-sonuç ilişkisi içinde değerlendirilir.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 76,
          right: 76,
          bottom: 138,
          display: 'grid',
          gridTemplateColumns: '1.3fr 0.9fr',
          gap: 24,
        }}
      >
        {/* Sol: Aşamalı Olay Akışı */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
          {stages.map((st, idx) => {
            const p = progresses[idx];
            const isActive = idx === activeIdx;
            return (
              <div
                key={st.id}
                style={{
                  opacity: 0.35 + p * 0.65,
                  transform: `translateX(${(1 - p) * -14}px)`,
                  background: isActive ? '#FFFBEB' : '#FFFFFF',
                  border: `2.5px solid ${isActive ? '#D97706' : '#E2E8F0'}`,
                  borderLeft: `10px solid ${isActive ? '#B45309' : '#94A3B8'}`,
                  borderRadius: 18,
                  padding: '20px 24px',
                  boxShadow: isActive ? '0 14px 30px rgba(217, 119, 6, 0.16)' : 'none',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 900, color: '#B45309', letterSpacing: '0.1em' }}>
                  AŞAMA {idx + 1} · {st.heading.toLocaleUpperCase('tr-TR')}
                </div>
                <div style={{ fontSize: 21, fontWeight: 700, color: '#1E293B', marginTop: 8, lineHeight: 1.45 }}>
                  {st.detail}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sağ: Tarihsel Belge & Birincil Kaynak Plakası */}
        <div
          style={{
            background: '#1C1917',
            color: '#F5F5F4',
            borderRadius: 24,
            padding: '28px 30px',
            border: '2px solid #78350F',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: 13, fontWeight: 800, color: '#FBBF24', letterSpacing: '0.14em' }}>
                TARİH & MEKÂN KÜNYE
              </span>
              <span
                style={{
                  padding: '5px 12px',
                  borderRadius: 999,
                  background: '#78350F',
                  color: '#FDE68A',
                  fontSize: 13,
                  fontWeight: 800,
                }}
              >
                {config.dateLabel}
              </span>
            </div>
            <div style={{ fontSize: 30, fontWeight: 900, color: '#FEF3C7', marginTop: 14, lineHeight: 1.25 }}>
              {config.eventTitle}
            </div>
            <div style={{ fontSize: 18, color: '#D6D3D1', marginTop: 8 }}>
              Mekân: {config.locationLabel}
            </div>
            <div
              style={{
                marginTop: 22,
                padding: '18px 20px',
                borderRadius: 14,
                background: 'rgba(255,255,255,0.06)',
                borderLeft: '4px solid #F59E0B',
                fontSize: 20,
                lineHeight: 1.5,
                color: '#FDE047',
              }}
            >
              {activeStage.detail}
            </div>
          </div>

          {config.primarySourceNote && (
            <div
              style={{
                padding: '12px 16px',
                borderRadius: 12,
                background: 'rgba(245, 158, 11, 0.14)',
                fontSize: 15,
                color: '#FDE68A',
                fontWeight: 600,
              }}
            >
              {config.primarySourceNote}
            </div>
          )}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
