'use client';
import React from 'react';
import { Easing, interpolate } from 'remotion';
import { SocialCivicSceneConfig } from '../../../types/sceneLibraryModels';
import { SceneDefinition } from '../../../types/scenePlan';
import { computeTriggerProgressAtSec, useSceneSyncClock } from '../../engine';
import { LibrarySceneFrame } from '../shared/LibrarySceneFrame';

export interface CivicScenarioSceneProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}

/**
 * Toplumsal Yaşam, Hak, Sorumluluk ve Kültürel Etkileşim Örnek Olay Sahnesi:
 * Karakter/aktör rolleri ve hak-sorumluluk rozetleriyle örnek olay akışını canlandırır.
 */
export const CivicScenarioScene: React.FC<CivicScenarioSceneProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const { currentSec, sceneProgress } = useSceneSyncClock(scene);

  const config: SocialCivicSceneConfig =
    scene.componentConfig?.kind === 'CivicScenarioScene'
      ? scene.componentConfig
      : {
          kind: 'CivicScenarioScene',
          settingTitle: 'Okul Meclisi ve Ortak Karar Alma Süreci',
          actors: [
            { id: 'a1', name: 'Elif', role: '5. Sınıf Öğrencisi (Hak Sahibi)' },
            { id: 'a2', name: 'Okul Meclisi', role: 'Demokratik Temsil Kurulu' },
          ],
          events: [
            {
              id: 'ev1',
              title: 'Görüş ve İhtiyaç Bildirimi',
              rightOrConceptBadge: 'Katılım Hakkı',
              detail: 'Öğrenciler kütüphanedeki kitap çeşitliliğinin artırılması için dilekçe sunar.',
            },
            {
              id: 'ev2',
              title: 'Ortak Kurallar ve Sorumluluk',
              rightOrConceptBadge: 'Sorumluluk Bilinci',
              detail: 'Yeni alınan kitapların korunması ve zamanında iade edilmesi kararlaştırılır.',
            },
            {
              id: 'ev3',
              title: 'Demokratik Uygulama',
              rightOrConceptBadge: 'Etkin Vatandaşlık',
              detail: 'Haklarımızı kullanırken başkalarının haklarına saygı göstermek toplumsal uyumu güçlendirir.',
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
      chapterLabel="SOSYAL BİLGİLER · ETKİN VATANDAŞLIK"
      accentColor="#0D9488"
      theme="light"
      eyebrow={`ÖRNEK OLAY ANALİZİ · ${config.settingTitle}`}
      bottomBanner={`${activeEvent.rightOrConceptBadge}: ${activeEvent.detail}`}
    >
      <div
        style={{
          position: 'absolute',
          top: 235,
          left: 76,
          right: 76,
          bottom: 138,
          display: 'grid',
          gridTemplateColumns: '0.85fr 1.35fr',
          gap: 24,
        }}
      >
        {/* Sol: Ortam ve Aktörler */}
        <div
          style={{
            background: '#0F172A',
            color: '#F8FAFC',
            borderRadius: 24,
            padding: '26px 28px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
          }}
        >
          <div>
            <div style={{ fontSize: 12, fontWeight: 800, color: '#2DD4BF', letterSpacing: '0.14em' }}>
              TOPLUMSAL ORTAM VE ROLLER
            </div>
            <div style={{ fontSize: 28, fontWeight: 900, color: '#FFFFFF', marginTop: 10, lineHeight: 1.3 }}>
              {config.settingTitle}
            </div>
            <div style={{ marginTop: 22, display: 'flex', flexDirection: 'column', gap: 12 }}>
              {config.actors.map((actor) => (
                <div
                  key={actor.id}
                  style={{
                    padding: '14px 18px',
                    borderRadius: 14,
                    background: '#1E293B',
                    borderLeft: '5px solid #14B8A6',
                  }}
                >
                  <div style={{ fontSize: 20, fontWeight: 800, color: '#FDE047' }}>{actor.name}</div>
                  <div style={{ fontSize: 15, color: '#CBD5E1', marginTop: 4 }}>{actor.role}</div>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              padding: '14px 18px',
              borderRadius: 14,
              background: 'rgba(20, 184, 166, 0.16)',
              border: '1.5px solid #14B8A6',
              fontSize: 16,
              fontWeight: 700,
              color: '#99F6E4',
            }}
          >
            Aktif Kavram: {activeEvent.rightOrConceptBadge}
          </div>
        </div>

        {/* Sağ: Örnek Olay Adımları */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, justifyContent: 'center' }}>
          {events.map((ev, idx) => {
            const p = progresses[idx];
            const isActive = idx === activeIdx;
            return (
              <div
                key={ev.id}
                style={{
                  opacity: 0.35 + p * 0.65,
                  transform: `translateY(${(1 - p) * 10}px)`,
                  background: '#FFFFFF',
                  borderRadius: 20,
                  padding: '20px 24px',
                  border: `2.5px solid ${isActive ? '#0D9488' : '#E2E8F0'}`,
                  boxShadow: isActive ? '0 14px 28px rgba(13, 148, 136, 0.15)' : 'none',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                  <span style={{ fontSize: 22, fontWeight: 900, color: '#0F172A' }}>
                    {idx + 1}. {ev.title}
                  </span>
                  <span
                    style={{
                      padding: '5px 14px',
                      borderRadius: 999,
                      background: isActive ? '#0D9488' : '#CCFBF1',
                      color: isActive ? '#FFFFFF' : '#0F766E',
                      fontSize: 13,
                      fontWeight: 900,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {ev.rightOrConceptBadge}
                  </span>
                </div>
                <div style={{ fontSize: 18, color: '#334155', marginTop: 10, lineHeight: 1.48 }}>
                  {ev.detail}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </LibrarySceneFrame>
  );
};
