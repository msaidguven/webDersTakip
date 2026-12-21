'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { PedagogicalFrameSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';
import { getLessonTheme } from '../../theme/lessonTheme';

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
  const { currentSec, sceneProgress, frame } = useSceneSyncClock(scene);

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
  const theme = getLessonTheme(scene.lessonTheme || 'legacy-dark');
  const activeIdx = options.reduce((latest, item, idx) => {
    const progress = item.trigger
      ? computeTriggerProgressAtSec({ currentSec, trigger: item.trigger, audio: scene.sceneAudio, scene }).progress
      : interpolate(sceneProgress, [0.1 + idx * 0.12, 0.25 + idx * 0.12], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
    return progress > 0.1 ? idx : latest;
  }, -1);
  if (frame === 0) console.info('[trigger-starts]', scene.id, options.map((item) => ({ item: item.title, startSec: item.trigger ? computeTriggerProgressAtSec({ currentSec: 0, trigger: item.trigger, audio: scene.sceneAudio, scene }).window.startSec : null })));

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel=""
      accentColor="#F59E0B"
      theme={scene.lessonTheme || 'legacy-dark'}
      eyebrow=""
      bottomBanner={undefined}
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
            background: theme.surface,
            border: `2.5px solid ${theme.accent}`,
            borderRadius: 24,
            padding: '28px 36px',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontSize: 13, fontWeight: 900, color: theme.accent, letterSpacing: '0.14em' }}>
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
          <div style={{ fontSize: 32, fontWeight: 900, color: theme.text, marginTop: 12, lineHeight: 1.35 }}>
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
                  opacity: idx < activeIdx ? 0.68 : idx === activeIdx ? 1 : Math.max(0.18, p * 0.35),
                  background: highlightCorrect ? '#E8F5EC' : theme.surface,
                  border: `2.5px solid ${highlightCorrect ? '#2F855A' : theme.border}`,
                  borderRadius: 18,
                  padding: '22px 26px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                }}
              >
                <span
                  style={{
                    fontSize: 21,
                    fontWeight: 800,
                    color: highlightCorrect ? '#064E3B' : theme.text,
                    lineHeight: 1.4,
                  }}
                >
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
