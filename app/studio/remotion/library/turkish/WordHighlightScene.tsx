'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { WordHighlightSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface WordHighlightSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const TARGET_COLORS = ['#2563EB', '#7C3AED', '#059669', '#D97706', '#DC2626', '#0891B2'];

/**
 * Sözcük Türleri, Kök-Ek Yapısı ve Anlam İlişkileri Sahnesi:
 * Metin içindeki hedef sözcükleri sırasıyla yakalar, kategorisini (isim, fiil, sıfat,
 * fiilimsi, mecaz/gerçek anlam vb.) ve açıklamasını katmanlı olarak vurgular.
 */
export const WordHighlightScene: React.FC<WordHighlightSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: WordHighlightSceneConfig =
    scene.componentConfig?.kind === 'WordHighlightScene'
      ? scene.componentConfig
      : {
          kind: 'WordHighlightScene',
          sourceText: 'Parlak güneş altında koşan çocuklar neşeli seslerle bahçeyi doldurdu.',
          targets: [
            {
              id: 'w-1',
              surfaceForm: 'Parlak',
              categoryLabel: 'Niteleme Sıfatı',
              explanation: '"Güneş" ismini renk/durum bakımından nitelediği için sıfattır.',
            },
            {
              id: 'w-2',
              surfaceForm: 'koşan',
              categoryLabel: 'Sıfat-Fiil (Ortaç)',
              explanation: 'Fiil köküne "-an" eki gelerek ismi niteleyen fiilimsi oluşturmuştur.',
            },
            {
              id: 'w-3',
              surfaceForm: 'çocuklar',
              categoryLabel: 'Çoğul İsim',
              explanation: '"çocuk" köküne "-lar" çokluk eki eklenerek çoğul ad yapılmıştır.',
            },
            {
              id: 'w-4',
              surfaceForm: 'doldurdu',
              categoryLabel: 'Çekimli Fiil',
              explanation: 'Cümlede yargı bildiren, görülen geçmiş zaman eki almış eylemdir.',
            },
          ],
        };

  const targets = config.targets;
  const count = targets.length;

  const targetProgresses = targets.map((t, idx) => {
    if (t.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: t.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    const start = 0.08 + (idx / Math.max(1, count)) * 0.72;
    const end = Math.min(0.95, start + 0.16);
    return interpolate(sceneProgress, [start, end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  });

  let activeIdx = 0;
  for (let i = count - 1; i >= 0; i--) {
    if (targetProgresses[i] > 0.05) {
      activeIdx = i;
      break;
    }
  }
  const activeTarget = targets[activeIdx] || targets[0];
  const activeColor = TARGET_COLORS[activeIdx % TARGET_COLORS.length];

  // Metni hedef kelimelere göre parçala
  const textTokens = React.useMemo(() => {
    const words = config.sourceText.split(/\s+/);
    return words.map((raw, i) => {
      const clean = raw.replace(/[.,!?;:()"'«»]/g, '').toLocaleLowerCase('tr-TR');
      const matchIdx = targets.findIndex(
        (t) => t.surfaceForm.toLocaleLowerCase('tr-TR') === clean
      );
      return { id: `tok-${i}`, raw, matchIdx };
    });
  }, [config.sourceText, targets]);

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TÜRKÇE · SÖZCÜK VE ANLAM ANALİZİ"
      accentColor="#2563EB"
      theme="light"
      eyebrow="SÖZCÜK TÜRLERİ VE ANLAM İLİŞKİLERİ"
      bottomBanner={
        activeTarget
          ? `"${activeTarget.surfaceForm}" → ${activeTarget.categoryLabel}: ${activeTarget.explanation}`
          : 'Sözcüklerin anlamı ve türü cümle içindeki görevine göre belirlenir.'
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
        {/* 1. Kaynak Metin Vurgu Kutusu */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '30px 38px',
            border: '2px solid #E2E8F0',
            boxShadow: '0 12px 32px rgba(15, 23, 42, 0.06)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '12px 10px',
            alignItems: 'center',
          }}
        >
          {textTokens.map((tok) => {
            if (tok.matchIdx < 0) {
              return (
                <span key={tok.id} style={{ fontSize: 34, fontWeight: 600, color: '#334155', lineHeight: 1.45 }}>
                  {tok.raw}
                </span>
              );
            }
            const p = targetProgresses[tok.matchIdx];
            const color = TARGET_COLORS[tok.matchIdx % TARGET_COLORS.length];
            const isActive = tok.matchIdx === activeIdx;
            return (
              <span
                key={tok.id}
                style={{
                  fontSize: 34,
                  fontWeight: 800,
                  padding: '4px 14px',
                  borderRadius: 12,
                  color: p > 0.15 ? '#FFFFFF' : '#0F172A',
                  background: p > 0.15 ? color : '#F1F5F9',
                  border: `2px solid ${color}`,
                  transform: isActive ? 'scale(1.06)' : 'scale(1)',
                  boxShadow: isActive ? `0 8px 20px ${color}40` : 'none',
                }}
              >
                {tok.raw}
              </span>
            );
          })}
        </div>

        {/* 2. Alt Alan: Aktif Sözcük Kartı + İncelenen Sözcükler Şeridi */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 20,
            flex: 1,
            minHeight: 0,
          }}
        >
          <div
            style={{
              background: '#0F172A',
              color: '#F8FAFC',
              borderRadius: 22,
              padding: '28px 32px',
              borderTop: `6px solid ${activeColor}`,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 14,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#94A3B8' }}>
                ODAK SÖZCÜK ({activeIdx + 1}/{count})
              </span>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: activeColor,
                  fontSize: 14,
                  fontWeight: 800,
                  color: '#FFFFFF',
                }}
              >
                {activeTarget.categoryLabel}
              </span>
            </div>
            <div style={{ fontSize: 44, fontWeight: 900, color: '#FDE047' }}>
              {activeTarget.surfaceForm}
            </div>
            <div style={{ fontSize: 22, lineHeight: 1.5, color: '#E2E8F0' }}>
              {activeTarget.explanation}
            </div>
          </div>

          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 22,
              padding: '22px 26px',
              border: '2px solid #E2E8F0',
              display: 'flex',
              flexDirection: 'column',
              gap: 10,
              justifyContent: 'center',
            }}
          >
            {targets.map((t, idx) => {
              const p = targetProgresses[idx];
              const color = TARGET_COLORS[idx % TARGET_COLORS.length];
              const isActive = idx === activeIdx;
              return (
                <div
                  key={t.id}
                  style={{
                    opacity: 0.35 + p * 0.65,
                    padding: '10px 16px',
                    borderRadius: 12,
                    border: `2px solid ${isActive ? color : '#E2E8F0'}`,
                    background: isActive ? `${color}12` : '#F8FAFC',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 12,
                  }}
                >
                  <span style={{ fontSize: 20, fontWeight: 800, color: '#0F172A' }}>{t.surfaceForm}</span>
                  <span
                    style={{
                      padding: '4px 10px',
                      borderRadius: 8,
                      background: color,
                      color: '#FFFFFF',
                      fontSize: 13,
                      fontWeight: 800,
                    }}
                  >
                    {t.categoryLabel}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
