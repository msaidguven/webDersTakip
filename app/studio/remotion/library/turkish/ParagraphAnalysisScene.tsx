'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { ParagraphAnalysisSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface ParagraphAnalysisSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const ROLE_META: Record<
  ParagraphAnalysisSceneConfig['blocks'][number]['sectionRole'],
  { label: string; color: string; bg: string }
> = {
  giriş: { label: 'GİRİŞ BÖLÜMÜ', color: '#0284C7', bg: '#E0F2FE' },
  gelişme: { label: 'GELİŞME BÖLÜMÜ', color: '#7C3AED', bg: '#F3E8FF' },
  sonuç: { label: 'SONUÇ BÖLÜMÜ', color: '#059669', bg: '#D1FAE5' },
  'ana-düşünce': { label: 'ANA DÜŞÜNCE', color: '#DC2626', bg: '#FEE2E2' },
  'yardımcı-düşünce': { label: 'YARDIMCI DÜŞÜNCE', color: '#D97706', bg: '#FEF3C7' },
};

/**
 * Paragraf Çözümleme ve Metin Yapısı Sahnesi:
 * Paragrafı giriş-gelişme-sonuç ve ana/yardımcı düşünce katmanlarına ayırarak
 * metnin yapısal omurgasını ve düşünce akışını görselleştirir.
 */
export const ParagraphAnalysisScene: React.FC<ParagraphAnalysisSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: ParagraphAnalysisSceneConfig =
    scene.componentConfig?.kind === 'ParagraphAnalysisScene'
      ? scene.componentConfig
      : {
          kind: 'ParagraphAnalysisScene',
          blocks: [
            {
              id: 'b-giris',
              sectionRole: 'giriş',
              text: 'Düzenli kitap okumak, öğrencinin yalnızca kelime dağarcığını değil düşünme hızını da geliştirir.',
              annotation: 'Konu tanıtılır ve temel iddia ortaya konur.',
            },
            {
              id: 'b-gelisme',
              sectionRole: 'gelişme',
              text: 'Farklı türlerde metinlerle karşılaşan okur; olaylar arasında neden-sonuç ilişkisi kurmayı, empati yapmayı ve karmaşık metinleri çözümlemeyi öğrenir.',
              annotation: 'Örnekler ve açıklamalarla ana fikir desteklenir.',
            },
            {
              id: 'b-sonuc',
              sectionRole: 'sonuç',
              text: 'Bu nedenle her gün ayrılan kısa bir okuma süresi, akademik başarının en kalıcı anahtarıdır.',
              annotation: 'Yargı toparlanır ve ana düşünce pekiştirilir.',
            },
          ],
        };

  const blocks = config.blocks;
  const count = blocks.length;

  const progresses = blocks.map((b, idx) => {
    if (b.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: b.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    const start = 0.08 + (idx / Math.max(1, count)) * 0.7;
    const end = Math.min(0.95, start + 0.18);
    return interpolate(sceneProgress, [start, end], [0, 1], {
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
  const activeBlock = blocks[activeIdx] || blocks[0];
  const activeMeta = ROLE_META[activeBlock.sectionRole];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TÜRKÇE · PARAGRAF ANALİZİ"
      accentColor="#7C3AED"
      theme="light"
      eyebrow="METİN YAPISI · ANA DÜŞÜNCE VE BÖLÜMLER"
      bottomBanner={`${activeMeta.label}: ${activeBlock.annotation}`}
    >
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 76,
          right: 76,
          bottom: 135,
          display: 'grid',
          gridTemplateColumns: '1.35fr 0.95fr',
          gap: 24,
        }}
      >
        {/* Sol: Katmanlı Paragraf Akışı */}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            justifyContent: 'center',
          }}
        >
          {blocks.map((block, idx) => {
            const meta = ROLE_META[block.sectionRole];
            const p = progresses[idx];
            const isActive = idx === activeIdx;

            return (
              <div
                key={block.id}
                style={{
                  opacity: 0.35 + p * 0.65,
                  transform: `translateX(${(1 - p) * -16}px)`,
                  background: '#FFFFFF',
                  borderRadius: 18,
                  padding: '18px 24px',
                  border: `2.5px solid ${isActive ? meta.color : '#E2E8F0'}`,
                  borderLeft: `10px solid ${meta.color}`,
                  boxShadow: isActive ? `0 12px 28px ${meta.color}22` : '0 4px 12px rgba(15,23,42,0.04)',
                }}
              >
                <div
                  style={{
                    display: 'inline-block',
                    padding: '4px 12px',
                    borderRadius: 999,
                    background: meta.bg,
                    color: meta.color,
                    fontSize: 12,
                    fontWeight: 900,
                    letterSpacing: '0.08em',
                    marginBottom: 8,
                  }}
                >
                  {meta.label}
                </div>
                <div style={{ fontSize: 21, lineHeight: 1.48, fontWeight: 600, color: '#0F172A' }}>
                  {block.text}
                </div>
              </div>
            );
          })}
        </div>

        {/* Sağ: Yapısal Çözümleme ve Ana Mesaj Paneli */}
        <div
          style={{
            background: '#0F172A',
            color: '#F8FAFC',
            borderRadius: 24,
            padding: '28px 30px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderTop: `8px solid ${activeMeta.color}`,
          }}
        >
          <div>
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#94A3B8' }}>
              BÖLÜM ÇÖZÜMLEMESİ ({activeIdx + 1}/{count})
            </div>
            <div
              style={{
                marginTop: 12,
                display: 'inline-block',
                padding: '6px 14px',
                borderRadius: 10,
                background: activeMeta.color,
                fontSize: 15,
                fontWeight: 900,
                color: '#FFFFFF',
              }}
            >
              {activeMeta.label}
            </div>
            <div style={{ marginTop: 18, fontSize: 25, fontWeight: 700, lineHeight: 1.45, color: '#FDE047' }}>
              {activeBlock.annotation}
            </div>
          </div>

          {/* İlerleme Basamakları */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#94A3B8', letterSpacing: '0.1em' }}>
              METİN OMURGASI AKIŞI
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              {blocks.map((b, idx) => {
                const m = ROLE_META[b.sectionRole];
                const isDone = progresses[idx] > 0.2;
                return (
                  <div
                    key={b.id}
                    style={{
                      flex: 1,
                      padding: '10px 8px',
                      borderRadius: 10,
                      textAlign: 'center',
                      background: isDone ? m.color : 'rgba(255,255,255,0.08)',
                      color: '#FFFFFF',
                      fontSize: 12,
                      fontWeight: 800,
                    }}
                  >
                    {b.sectionRole.toLocaleUpperCase('tr-TR')}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
