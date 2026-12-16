'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { PedagogicalFrameSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface LearningCheckSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Öğrenme Kontrolü ve Açıklamalı Pekiştirme Sahnesi:
 * Öğrenciye düşünme süresi tanır, ardından doğru cevabı ve kanıtını vurgular.
 */
export const LearningCheckScene: React.FC<LearningCheckSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: PedagogicalFrameSceneConfig =
    scene.componentConfig?.kind === 'LearningCheckScene'
      ? scene.componentConfig
      : {
          kind: 'LearningCheckScene',
          curiosityQuestion: 'Öğrendiklerimizi kontrol edelim: Hangisi doğru açıklamadır?',
          keyTakeaways: [
            { id: 'opt-1', title: 'Öncül bilgiye dayalı doğru çıkarım', visualIcon: 'correct' },
            { id: 'opt-2', title: 'Kavram yanılgısı içeren seçenek', visualIcon: 'distractor' },
          ],
        };

  const revealProgress = interpolate(sceneProgress, [0.55, 0.72], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const revealed = revealProgress > 0.4;
  const options = config.keyTakeaways || [];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="ÖĞRENME KONTROLÜ · PEKİŞTİRME"
      accentColor="#F59E0B"
      theme="dark"
      eyebrow="DÜŞÜN VE KONTROL ET · FORMATİF DEĞERLENDİRME"
      bottomBanner={
        revealed
          ? 'Doğru yanıt ve gerekçesi ekranda vurgulandı.'
          : 'Kısa bir süre düşün; birazdan doğru cevabı birlikte inceleyeceğiz.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 240,
          left: 88,
          right: 88,
          bottom: 140,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          gap: 24,
        }}
      >
        <div
          style={{
            background: '#0F172A',
            border: '2.5px solid #F59E0B',
            borderRadius: 24,
            padding: '28px 36px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 900, color: '#FBBF24', letterSpacing: '0.14em' }}>
              KONTROL SORUSU
            </span>
            <span
              style={{
                padding: '4px 12px',
                borderRadius: 999,
                background: revealed ? '#10B981' : '#334155',
                color: '#FFFFFF',
                fontSize: 12,
                fontWeight: 900,
              }}
            >
              {revealed ? 'ÇÖZÜM AÇIKLANDI' : 'DÜŞÜNME SÜRESİ'}
            </span>
          </div>
          <div style={{ fontSize: 32, fontWeight: 900, color: '#F8FAFC', marginTop: 12, lineHeight: 1.35 }}>
            {config.curiosityQuestion || scene.overlays.titleText}
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(2, Math.max(1, options.length))}, 1fr)`,
            gap: 18,
          }}
        >
          {options.map((opt, idx) => {
            const p = opt.trigger
              ? computeTriggerProgressAtSec({
                  currentSec,
                  trigger: opt.trigger,
                  audio: scene.sceneAudio,
                  scene,
                }).progress
              : interpolate(sceneProgress, [0.1 + idx * 0.12, 0.25 + idx * 0.12], [0, 1], {
                  extrapolateLeft: 'clamp',
                  extrapolateRight: 'clamp',
                });
            const isCorrect = opt.visualIcon === 'correct' || idx === 0;
            const highlightCorrect = revealed && isCorrect;
            return (
              <div
                key={opt.id}
                style={{
                  opacity: 0.35 + p * 0.65,
                  background: highlightCorrect ? 'rgba(16, 185, 129, 0.2)' : '#0F172A',
                  border: `2.5px solid ${highlightCorrect ? '#10B981' : '#334155'}`,
                  borderRadius: 18,
                  padding: '22px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <span style={{ fontSize: 21, fontWeight: 800, color: '#F8FAFC', lineHeight: 1.4 }}>
                  {opt.title}
                </span>
                {highlightCorrect && (
                  <span
                    style={{
                      padding: '6px 14px',
                      borderRadius: 999,
                      background: '#10B981',
                      color: '#FFFFFF',
                      fontSize: 13,
                      fontWeight: 900,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    DOĞRU
                  </span>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
