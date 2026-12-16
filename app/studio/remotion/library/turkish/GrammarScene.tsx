'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { WordHighlightSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface GrammarSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Yazım ve Noktalama Canlı Düzeltme Sahnesi:
 * Hatalı yazımları kırmızı çizgiyle işaretler, ardından yeşil doğru biçime dönüştürerek
 * ilgili TDK yazım veya noktalama kuralını somutlaştırır.
 */
export const GrammarScene: React.FC<GrammarSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WordHighlightSceneConfig =
    scene.componentConfig?.kind === 'GrammarScene'
      ? scene.componentConfig
      : {
          kind: 'GrammarScene',
          sourceText: 'Yarınki toplantıya Ahmetde katılacakmı?',
          targets: [
            {
              id: 'g-1',
              surfaceForm: 'Ahmetde',
              correctedForm: 'Ahmet de',
              categoryLabel: 'Bağlaç Olan "de / da" Yazımı',
              explanation: 'Bağlaç olan "de" ayrı yazılır ve sert ünsüz benzeşmesine uymaz.',
            },
            {
              id: 'g-2',
              surfaceForm: 'katılacakmı?',
              correctedForm: 'katılacak mı?',
              categoryLabel: 'Soru Eki "mı / mi" Yazımı',
              explanation: 'Soru eki kendisinden önceki sözcükten her zaman ayrı yazılır.',
            },
          ],
        };

  const targets = config.targets;
  const count = targets.length;

  const fixProgresses = targets.map((t, idx) => {
    if (t.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: t.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    const start = 0.14 + (idx / Math.max(1, count)) * 0.65;
    const end = Math.min(0.95, start + 0.2);
    return interpolate(sceneProgress, [start, end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  });

  let activeIdx = 0;
  for (let i = count - 1; i >= 0; i--) {
    if (fixProgresses[i] > 0.05) {
      activeIdx = i;
      break;
    }
  }
  const activeTarget = targets[activeIdx] || targets[0];

  const tokens = React.useMemo(() => {
    return config.sourceText.split(/\s+/).map((raw, i) => {
      const matchIdx = targets.findIndex(
        (t) => t.surfaceForm.toLocaleLowerCase('tr-TR') === raw.toLocaleLowerCase('tr-TR')
      );
      return { id: `gt-${i}`, raw, matchIdx };
    });
  }, [config.sourceText, targets]);

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TÜRKÇE · YAZIM VE NOKTALAMA"
      accentColor="#059669"
      theme="light"
      eyebrow="TDK YAZIM KURALLARI · CANLI DÜZELTME ATÖLYESİ"
      bottomBanner={
        activeTarget
          ? `${activeTarget.categoryLabel}: "${activeTarget.surfaceForm}" → "${activeTarget.correctedForm || activeTarget.surfaceForm}"`
          : 'Yazım ve noktalama kuralları anlam karışıklığını önler.'
      }
    >
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 76,
          right: 76,
          bottom: 135,
          display: 'flex',
          flexDirection: 'column',
          gap: 22,
        }}
      >
        {/* 1. Canlı Düzenleme Tahtası */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '32px 38px',
            border: '2px solid #E2E8F0',
            boxShadow: '0 14px 34px rgba(15, 23, 42, 0.07)',
          }}
        >
          <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#64748B', marginBottom: 14 }}>
            METİN ÜZERİNDE HATA TESPİTİ VE DÜZELTME
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '16px 12px', alignItems: 'center' }}>
            {tokens.map((tok) => {
              if (tok.matchIdx < 0) {
                return (
                  <span key={tok.id} style={{ fontSize: 34, fontWeight: 600, color: '#1E293B' }}>
                    {tok.raw}
                  </span>
                );
              }
              const target = targets[tok.matchIdx];
              const p = fixProgresses[tok.matchIdx];
              const isCorrected = p >= 0.55;
              const corrected = target.correctedForm || target.surfaceForm;

              return (
                <div
                  key={tok.id}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 10,
                    padding: '6px 16px',
                    borderRadius: 14,
                    background: isCorrected ? '#ECFDF5' : '#FEF2F2',
                    border: `2.5px solid ${isCorrected ? '#10B981' : '#EF4444'}`,
                  }}
                >
                  <span
                    style={{
                      fontSize: 30,
                      fontWeight: 700,
                      color: '#DC2626',
                      textDecoration: isCorrected ? 'line-through' : 'none',
                      opacity: isCorrected ? 0.55 : 1,
                    }}
                  >
                    {tok.raw}
                  </span>
                  {isCorrected && (
                    <>
                      <span style={{ fontSize: 24, fontWeight: 900, color: '#059669' }}>→</span>
                      <span style={{ fontSize: 32, fontWeight: 900, color: '#047857' }}>{corrected}</span>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Kural Kartları */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(3, Math.max(1, count))}, 1fr)`,
            gap: 18,
            flex: 1,
            minHeight: 0,
          }}
        >
          {targets.map((t, idx) => {
            const p = fixProgresses[idx];
            const isActive = idx === activeIdx;
            return (
              <div
                key={t.id}
                style={{
                  opacity: 0.35 + p * 0.65,
                  background: isActive ? '#0F172A' : '#FFFFFF',
                  color: isActive ? '#F8FAFC' : '#0F172A',
                  borderRadius: 20,
                  padding: '22px 24px',
                  border: `2.5px solid ${isActive ? '#10B981' : '#E2E8F0'}`,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      fontSize: 12,
                      fontWeight: 900,
                      letterSpacing: '0.1em',
                      color: isActive ? '#34D399' : '#059669',
                    }}
                  >
                    KURAL {idx + 1} · {t.categoryLabel.toLocaleUpperCase('tr-TR')}
                  </div>
                  <div style={{ marginTop: 12, display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 8,
                        background: '#FEE2E2',
                        color: '#B91C1C',
                        fontSize: 20,
                        fontWeight: 800,
                        textDecoration: 'line-through',
                      }}
                    >
                      {t.surfaceForm}
                    </span>
                    <span style={{ fontSize: 20, fontWeight: 900, color: '#10B981' }}>→</span>
                    <span
                      style={{
                        padding: '4px 10px',
                        borderRadius: 8,
                        background: '#D1FAE5',
                        color: '#065F46',
                        fontSize: 20,
                        fontWeight: 900,
                      }}
                    >
                      {t.correctedForm || t.surfaceForm}
                    </span>
                  </div>
                </div>
                <div
                  style={{
                    fontSize: 18,
                    lineHeight: 1.45,
                    color: isActive ? '#E2E8F0' : '#475569',
                  }}
                >
                  {t.explanation}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
