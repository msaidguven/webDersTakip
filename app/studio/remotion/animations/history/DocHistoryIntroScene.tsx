'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const ROADMAP = [
  { num: '01', title: 'Türkistan Coğrafyası', desc: 'Hazar Denizi’nden Kingan Dağları’na ana yurt', color: '#B45309' },
  { num: '02', title: 'İlk Türk Devletleri', desc: 'Asya Hun, I. & II. Göktürk ve Uygurlar', color: '#0369A1' },
  { num: '03', title: 'Yönetim, Ordu & Kültür', desc: 'Kut, Töre, Kurultay, Onluk Sistem, Orhun & Bezeklik', color: '#047857' },
  { num: '04', title: 'İslam Medeniyeti Mirası', desc: 'Suffe, Medine Vesikası, Beytülhikme, İbn-i Sina', color: '#6D28D9' },
];

export const DocHistoryIntroScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 90 } });
  const dividerW = interpolate(frame, [20, 65], [0, 320], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={1}
      totalChapters={6}
      chapterLabel="DERS GİRİŞİ · ORTAK MİRASIMIZ"
      accentColor="#B45309"
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#B45309"
        theme="light"
      >
        {/* Warm Editorial Cream Academic Background */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(155deg, #FAF9F6 0%, #F2EFE8 58%, #EAE4D7 100%)',
          }}
        />

        {/* Subtle Top-Right Decorative Academic Compass Lines */}
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: 0.14 }}>
          <circle cx="1640" cy="240" r="280" fill="none" stroke="#B45309" strokeWidth="1.2" strokeDasharray="6 8" />
          <circle cx="1640" cy="240" r="380" fill="none" stroke="#0369A1" strokeWidth="1" strokeDasharray="4 10" />
          <line x1="0" y1="980" x2="1920" y2="980" stroke="#CBD5E1" strokeWidth="1" />
        </svg>

        {/* Balanced Full-Height Editorial Layout (Zero Dead Space) */}
        <div
          style={{
            position: 'absolute',
            inset: '92px 84px 52px 84px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            gap: 34,
          }}
        >
          {/* Top Hero Academic Title Card */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 24,
              border: '1px solid #E2E8F0',
              borderLeft: '8px solid #B45309',
              padding: '44px 52px',
              boxShadow: '0 16px 42px rgba(15, 23, 42, 0.06)',
              opacity: headerSpring,
              transform: `translateY(${interpolate(headerSpring, [0, 1], [20, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 14 }}>
              <span
                style={{
                  background: '#FEF3C7',
                  color: '#92400E',
                  border: '1px solid #FCD34D',
                  padding: '6px 16px',
                  borderRadius: 999,
                  fontSize: 15,
                  fontWeight: 800,
                  letterSpacing: '0.08em',
                }}
              >
                6. SINIF SOSYAL BİLGİLER · ÜNİTE 3: ORTAK MİRASIMIZ
              </span>
              <span style={{ fontSize: 15, fontWeight: 700, color: '#0369A1' }}>
                Kazanımlar: SB.6.3.1 &amp; SB.6.3.2
              </span>
            </div>

            <h1
              style={{
                margin: 0,
                fontSize: 56,
                fontWeight: 900,
                lineHeight: 1.18,
                color: '#0F172A',
                letterSpacing: '-0.02em',
              }}
            >
              {scene.overlays.titleText}
            </h1>

            <div
              style={{
                width: dividerW,
                height: 4,
                borderRadius: 99,
                background: 'linear-gradient(90deg, #B45309, #0369A1)',
                margin: '22px 0 18px',
              }}
            />

            <p style={{ margin: 0, fontSize: 24, lineHeight: 1.48, color: '#475569', maxWidth: 1420 }}>
              {scene.overlays.subtitleText ||
                'Türkistan’da kurulan ilk Türk devletlerinin medeniyet birikimi ile VII–XIII. yüzyıllar arasında İslam medeniyetinin insanlığın ortak mirasına sunduğu katkıları adım adım öğrenelim.'}
            </p>
          </div>

          {/* Bottom 4-Step Lesson Roadmap Grid (Fills Lower Half Cleanly) */}
          <div>
            <div
              style={{
                fontSize: 14,
                fontWeight: 800,
                letterSpacing: '0.18em',
                color: '#64748B',
                marginBottom: 16,
                textTransform: 'uppercase',
              }}
            >
              BU DERSTE NELER ÖĞRENECEĞİZ?
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 24 }}>
              {ROADMAP.map((item, idx) => {
                const p = spring({
                  frame: Math.max(0, frame - (28 + idx * 14)),
                  fps,
                  config: { damping: 16, stiffness: 100 },
                });
                return (
                  <div
                    key={item.num}
                    style={{
                      background: '#FFFFFF',
                      borderRadius: 20,
                      border: '1px solid #E2E8F0',
                      borderTop: `5px solid ${item.color}`,
                      padding: '28px 26px',
                      boxShadow: '0 10px 28px rgba(15, 23, 42, 0.05)',
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [24, 0])}px)`,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: 10,
                    }}
                  >
                    <span
                      style={{
                        fontSize: 14,
                        fontWeight: 900,
                        color: item.color,
                        letterSpacing: '0.12em',
                      }}
                    >
                      BÖLÜM {item.num}
                    </span>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#0F172A' }}>{item.title}</div>
                    <div style={{ fontSize: 18, lineHeight: 1.45, color: '#475569' }}>{item.desc}</div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
