'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { SentenceAnalysisSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface SentenceAnalysisSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const ROLE_LABELS: Record<
  SentenceAnalysisSceneConfig['segments'][number]['grammaticalRole'],
  string
> = {
  yüklem: 'YÜKLEM',
  özne: 'ÖZNE',
  'belirtili-nesne': 'BELİRTİLİ NESNE',
  'belirtisiz-nesne': 'BELİRTİSİZ NESNE',
  'dolaylı-tümleç': 'DOLAYLI TÜMLEÇ',
  'zarf-tümleci': 'ZARF TÜMLECİ',
  'edat-tümleci': 'EDAT TÜMLECİ',
};

/**
 * Cümle Ögeleri Renkli Katman Ayrıştırma Sahnesi:
 * Cümleyi önce bütün hâlinde sunar, ardından yüklemden başlayarak her ögeyi
 * yönlendirici soru ("Kim?", "Neyi?", "Nerede?", "Nasıl?") ve renkli katmanlarla ayrıştırır.
 */
export const SentenceAnalysisScene: React.FC<SentenceAnalysisSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: SentenceAnalysisSceneConfig =
    scene.componentConfig?.kind === 'SentenceAnalysisScene'
      ? scene.componentConfig
      : {
          kind: 'SentenceAnalysisScene',
          fullSentence: 'Öğrenciler sabahleyin kütüphanede yeni kitapları dikkatle inceledi.',
          segments: [
            {
              id: 'seg-yuklem',
              text: 'inceledi',
              grammaticalRole: 'yüklem',
              guidingQuestion: 'İş / Oluş bildiren çekimli eylem hangisi?',
              color: '#EF4444',
            },
            {
              id: 'seg-ozne',
              text: 'Öğrenciler',
              grammaticalRole: 'özne',
              guidingQuestion: 'İnceleyen kim?',
              color: '#3B82F6',
            },
            {
              id: 'seg-zarf1',
              text: 'sabahleyin',
              grammaticalRole: 'zarf-tümleci',
              guidingQuestion: 'Ne zaman inceledi?',
              color: '#F59E0B',
            },
            {
              id: 'seg-dolayli',
              text: 'kütüphanede',
              grammaticalRole: 'dolaylı-tümleç',
              guidingQuestion: 'Nerede inceledi?',
              color: '#10B981',
            },
            {
              id: 'seg-nesne',
              text: 'yeni kitapları',
              grammaticalRole: 'belirtili-nesne',
              guidingQuestion: 'Neyi inceledi?',
              color: '#A855F7',
            },
            {
              id: 'seg-zarf2',
              text: 'dikkatle',
              grammaticalRole: 'zarf-tümleci',
              guidingQuestion: 'Nasıl inceledi?',
              color: '#EC4899',
            },
          ],
        };

  const segments = config.segments;
  const count = segments.length;

  // Her segmentin aktifleşme sırası: önce ögeler tek tek çözülür
  const segmentProgresses = segments.map((seg, idx) => {
    if (seg.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: seg.trigger,
        audio: scene.sceneAudio,
        scene,
      }).progress;
    }
    const start = 0.08 + (idx / Math.max(1, count)) * 0.72;
    const end = Math.min(0.95, start + 0.14);
    return interpolate(sceneProgress, [start, end], [0, 1], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    });
  });

  // En son aktifleşen segment (odak kartı için)
  let activeIdx = 0;
  for (let i = count - 1; i >= 0; i--) {
    if (segmentProgresses[i] > 0.05) {
      activeIdx = i;
      break;
    }
  }
  const activeSegment = segments[activeIdx] || segments[0];

  // Cümle içindeki segmentleri konumlandırmak için tam cümleyi parçalara ayır
  const orderedTokens = React.useMemo(() => {
    const remaining = config.fullSentence;
    const positions: { idx: number; start: number; end: number }[] = [];
    segments.forEach((seg, idx) => {
      const foundAt = remaining.toLocaleLowerCase('tr-TR').indexOf(seg.text.toLocaleLowerCase('tr-TR'));
      if (foundAt >= 0) {
        positions.push({ idx, start: foundAt, end: foundAt + seg.text.length });
      }
    });
    positions.sort((a, b) => a.start - b.start);
    return positions.length > 0 ? positions : segments.map((_, idx) => ({ idx, start: idx, end: idx + 1 }));
  }, [config.fullSentence, segments]);

  const yuklemSegment = segments.find((s) => s.grammaticalRole === 'yüklem') || segments[0];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="TÜRKÇE · CÜMLE ÇÖZÜMLEME"
      accentColor="#F43F5E"
      theme="light"
      eyebrow="DİL BİLGİSİ · CÜMLENİN ÖGELERİ"
      bottomBanner={
        activeSegment
          ? `Soru: "${activeSegment.guidingQuestion}" → ${ROLE_LABELS[activeSegment.grammaticalRole]}: "${activeSegment.text}"`
          : 'Cümle ögeleri bulunurken önce yüklem belirlenir, ardından tüm sorular yükleme sorulur.'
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
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        {/* 1. Üst Ana Cümle Sahnesi — Canlı Renkli Öge Blokları */}
        <div
          style={{
            background: '#FFFFFF',
            borderRadius: 24,
            padding: '28px 36px',
            border: '2px solid #E2E8F0',
            boxShadow: '0 14px 36px rgba(15, 23, 42, 0.08)',
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.14em',
              color: '#64748B',
              marginBottom: 14,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
            }}
          >
            <span>CÜMLE BÜTÜNÜ VE ÖGE KATMANLARI</span>
            <span style={{ color: '#EF4444' }}>
              KURAL: ÖNCE YÜKLEM ({yuklemSegment.text.toLocaleUpperCase('tr-TR')}) BULUNUR
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: '14px 12px',
              alignItems: 'flex-start',
            }}
          >
            {orderedTokens.map(({ idx }) => {
              const seg = segments[idx];
              const p = segmentProgresses[idx];
              const isActive = idx === activeIdx;
              const revealed = p > 0.1;

              return (
                <div
                  key={seg.id}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: 8,
                    transform: isActive ? 'translateY(-4px) scale(1.03)' : 'translateY(0)',
                  }}
                >
                  <div
                    style={{
                      padding: '12px 20px',
                      borderRadius: 14,
                      fontSize: 32,
                      fontWeight: 800,
                      color: revealed ? '#0F172A' : '#334155',
                      background: revealed ? `${seg.color}18` : '#F8FAFC',
                      border: `3px solid ${revealed ? seg.color : '#CBD5E1'}`,
                      boxShadow: isActive ? `0 8px 24px ${seg.color}35` : 'none',
                    }}
                  >
                    {seg.text}
                  </div>
                  <div
                    style={{
                      opacity: p,
                      transform: `translateY(${(1 - p) * 8}px)`,
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: seg.color,
                      color: '#FFFFFF',
                      fontSize: 13,
                      fontWeight: 800,
                      letterSpacing: '0.06em',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {ROLE_LABELS[seg.grammaticalRole]}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2. Orta Odak Paneli: Yönlendirici Soru → Yüklem İlişkisi */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1.15fr 1fr',
            gap: 20,
            flex: 1,
            minHeight: 0,
          }}
        >
          {/* Sol: Aktif Öge Bulma Adımı */}
          <div
            style={{
              background: '#0F172A',
              color: '#F8FAFC',
              borderRadius: 22,
              padding: '24px 30px',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 14,
              borderLeft: `8px solid ${activeSegment.color}`,
            }}
          >
            <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.14em', color: '#94A3B8' }}>
              ADIM {activeIdx + 1} / {count} · YÖNLENDİRİCİ SORU ANALİZİ
            </div>
            <div style={{ fontSize: 28, fontWeight: 800, color: '#FDE047', lineHeight: 1.3 }}>
              “{activeSegment.guidingQuestion}”
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginTop: 4 }}>
              <span
                style={{
                  padding: '6px 14px',
                  borderRadius: 10,
                  background: 'rgba(255,255,255,0.1)',
                  fontSize: 18,
                  fontWeight: 700,
                  color: '#CBD5E1',
                }}
              >
                Yüklem: {yuklemSegment.text}
              </span>
              <span style={{ fontSize: 24, color: activeSegment.color, fontWeight: 900 }}>→</span>
              <span
                style={{
                  padding: '8px 18px',
                  borderRadius: 12,
                  background: activeSegment.color,
                  fontSize: 22,
                  fontWeight: 900,
                  color: '#FFFFFF',
                }}
              >
                {activeSegment.text} ({ROLE_LABELS[activeSegment.grammaticalRole]})
              </span>
            </div>
          </div>

          {/* Sağ: Öge Katman Listesi */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 22,
              padding: '20px 24px',
              border: '2px solid #E2E8F0',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              alignContent: 'center',
            }}
          >
            {segments.map((seg, idx) => {
              const p = segmentProgresses[idx];
              const isActive = idx === activeIdx;
              return (
                <div
                  key={seg.id}
                  style={{
                    opacity: 0.35 + p * 0.65,
                    padding: '10px 14px',
                    borderRadius: 12,
                    border: `2px solid ${isActive ? seg.color : '#E2E8F0'}`,
                    background: isActive ? `${seg.color}12` : '#F8FAFC',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 4,
                  }}
                >
                  <div style={{ fontSize: 11, fontWeight: 900, color: seg.color, letterSpacing: '0.08em' }}>
                    {ROLE_LABELS[seg.grammaticalRole]}
                  </div>
                  <div style={{ fontSize: 18, fontWeight: 800, color: '#0F172A' }}>{seg.text}</div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
