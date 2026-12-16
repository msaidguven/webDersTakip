'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { SocialCivicSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface EconomicActivitySceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

const STAGE_COLORS = ['#059669', '#0284C7', '#D97706', '#7C3AED'];

/**
 * Üretim, Dağıtım, Tüketim ve Ekonomik Faaliyetler Döngü Sahnesi:
 * Kaynaklardan üretime, dağıtımdan tüketime kadar ekonomik zinciri ve
 * aktör rollerini hareketli aşama kartlarıyla görselleştirir.
 */
export const EconomicActivityScene: React.FC<EconomicActivitySceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: SocialCivicSceneConfig =
    scene.componentConfig?.kind === 'EconomicActivityScene'
      ? scene.componentConfig
      : {
          kind: 'EconomicActivityScene',
          settingTitle: 'Buğdaydan Ekmeğe: Üretim, Dağıtım ve Tüketim Zinciri',
          actors: [
            { id: 'e1', name: 'Çiftçi & Fırın', role: 'Üretim Sektörü' },
            { id: 'e2', name: 'Lojistik & Market', role: 'Dağıtım Ağı' },
            { id: 'e3', name: 'Aile / Tüketici', role: 'Bilinçli Tüketim' },
          ],
          events: [
            {
              id: 'ec1',
              title: 'Üretim Aşaması',
              rightOrConceptBadge: 'Tarım & Sanayi',
              detail: 'Doğal kaynaklar ve emek kullanılarak ham madde işlenir ve ürün elde edilir.',
            },
            {
              id: 'ec2',
              title: 'Dağıtım Aşaması',
              rightOrConceptBadge: 'Ulaşım & Ticaret',
              detail: 'Üretilen mallar ulaşım ağlarıyla ihtiyaç duyulan şehirlere ve satış noktalarına ulaştırılır.',
            },
            {
              id: 'ec3',
              title: 'Tüketim Aşaması',
              rightOrConceptBadge: 'Bilinçli Tüketici',
              detail: 'İnsanlar ihtiyaçlarına göre ürünleri satın alır, israftan kaçınır ve bütçe planlar.',
            },
          ],
        };

  const events = config.events;
  const count = events.length;

  const progresses = events.map((ev, idx) => {
    if (ev.trigger) {
      return computeTriggerProgressAtSec({
        currentSec,
        trigger: ev.trigger,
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
  const activeEvent = events[activeIdx] || events[0];

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="SOSYAL BİLGİLER · EKONOMİK FAALİYETLER"
      accentColor="#059669"
      theme="light"
      eyebrow={`ÜRETİM · DAĞITIM · TÜKETİM DÖNGÜSÜ`}
      title={config.settingTitle}
      bottomBanner={`${activeEvent.title} (${activeEvent.rightOrConceptBadge}): ${activeEvent.detail}`}
    >
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 76,
          right: 76,
          bottom: 138,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          gap: 20,
        }}
      >
        {/* Üst Yatay Ekonomik Akış Zinciri */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(${Math.min(4, Math.max(1, count))}, 1fr)`,
            gap: 18,
            flex: 1,
            alignItems: 'stretch',
          }}
        >
          {events.map((ev, idx) => {
            const p = progresses[idx];
            const color = STAGE_COLORS[idx % STAGE_COLORS.length];
            const isActive = idx === activeIdx;
            return (
              <div
                key={ev.id}
                style={{
                  opacity: 0.35 + p * 0.65,
                  transform: `translateY(${isActive ? -6 : 0}px)`,
                  background: '#FFFFFF',
                  borderRadius: 22,
                  padding: '24px 24px',
                  border: `3px solid ${isActive ? color : '#E2E8F0'}`,
                  borderTop: `10px solid ${color}`,
                  boxShadow: isActive ? `0 16px 34px ${color}24` : 'none',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'inline-block',
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: `${color}1A`,
                      color,
                      fontSize: 12,
                      fontWeight: 900,
                      letterSpacing: '0.08em',
                    }}
                  >
                    {ev.rightOrConceptBadge.toLocaleUpperCase('tr-TR')}
                  </div>
                  <div style={{ fontSize: 25, fontWeight: 900, color: '#0F172A', marginTop: 12 }}>
                    {idx + 1}. {ev.title}
                  </div>
                </div>
                <div style={{ fontSize: 18, color: '#334155', lineHeight: 1.5 }}>{ev.detail}</div>
              </div>
            );
          })}
        </div>

        {/* Alt Aktör Şeridi */}
        <div
          style={{
            background: '#0F172A',
            borderRadius: 20,
            padding: '18px 26px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 20,
          }}
        >
          <span style={{ fontSize: 13, fontWeight: 800, color: '#34D399', letterSpacing: '0.12em', whiteSpace: 'nowrap' }}>
            EKONOMİK AKTÖRLER
          </span>
          <div style={{ display: 'flex', gap: 14, flexWrap: 'wrap', flex: 1, justifyContent: 'flex-end' }}>
            {config.actors.map((actor) => (
              <div
                key={actor.id}
                style={{
                  padding: '8px 16px',
                  borderRadius: 12,
                  background: '#1E293B',
                  border: '1.5px solid #334155',
                  color: '#F8FAFC',
                  fontSize: 16,
                  fontWeight: 700,
                }}
              >
                {actor.name} · <span style={{ color: '#34D399' }}>{actor.role}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
