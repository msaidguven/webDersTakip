'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const MILESTONES = [
  { year: 'MÖ 220', title: 'Asya Hun Devleti', sub: 'Teoman · Mete Han · Onluk Sistem', color: '#B45309', delay: 8 },
  { year: '552–744', title: 'I. & II. Göktürk', sub: 'İlk “Türk” Adı · Orhun Kitabeleri', color: '#0369A1', delay: 22 },
  { year: '744', title: 'Uygur Devleti', sub: 'Yerleşik Hayat · Bezeklik Mağarası', color: '#047857', delay: 36 },
  { year: '622+', title: 'İlk İslam Kurumları', sub: 'Suffe · Medine Vesikası · Beytülmal', color: '#0F766E', delay: 50 },
  { year: 'VIII–XIII. yy', title: 'Emevî & Abbâsî Mirası', sub: 'Kurtuba · Beytülhikme · İbn-i Sina', color: '#6D28D9', delay: 64 },
];

export const DocHistoryTimelineScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const lineProgress = interpolate(frame, [10, 110], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const summarySpring = spring({ frame: Math.max(0, frame - 70), fps, config: { damping: 16, stiffness: 90 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={6}
      totalChapters={6}
      chapterLabel="KRONOLOJİK ÖZET VE ORTAK MİRAS"
      accentColor="#0369A1"
      theme="light"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#0369A1"
        theme="light"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, #FAF9F6 0%, #F1EDE4 100%)',
          }}
        />

        {/* Balanced Full-Height Summary Layout (Zero Dead Space) */}
        <div
          style={{
            position: 'absolute',
            inset: '88px 72px 42px 72px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            gap: 24,
          }}
        >
          {/* Header */}
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.22em', color: '#B45309' }}>
              ÜNİTE ÖZETİ · KRONOLOJİK AKIŞ
            </div>
            <h2 style={{ margin: '6px 0 0', fontSize: 48, fontWeight: 900, color: '#0F172A' }}>
              {scene.overlays.titleText}
            </h2>
          </div>

          {/* Horizontal Timeline Card */}
          <div
            style={{
              background: '#FFFFFF',
              borderRadius: 22,
              border: '1px solid #CBD5E1',
              padding: '34px 36px',
              boxShadow: '0 12px 30px rgba(15, 23, 42, 0.05)',
              position: 'relative',
            }}
          >
            <div
              style={{
                position: 'absolute',
                left: 90,
                right: 90,
                top: 102,
                height: 5,
                background: '#E2E8F0',
                borderRadius: 99,
              }}
            >
              <div
                style={{
                  width: `${lineProgress * 100}%`,
                  height: '100%',
                  background: 'linear-gradient(90deg, #B45309, #0369A1, #047857, #6D28D9)',
                  borderRadius: 99,
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 18 }}>
              {MILESTONES.map((m) => {
                const p = spring({ frame: Math.max(0, frame - m.delay), fps, config: { damping: 15, stiffness: 105 } });
                return (
                  <div
                    key={m.year}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      textAlign: 'center',
                      opacity: p,
                      transform: `translateY(${interpolate(p, [0, 1], [18, 0])}px)`,
                    }}
                  >
                    <div style={{ fontSize: 22, fontWeight: 900, color: m.color, marginBottom: 24 }}>{m.year}</div>
                    <div
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: m.color,
                        border: '4px solid #FFFFFF',
                        boxShadow: '0 0 0 2px #CBD5E1',
                        marginBottom: 20,
                        position: 'relative',
                        zIndex: 2,
                      }}
                    />
                    <div
                      style={{
                        padding: '16px 14px',
                        borderRadius: 14,
                        background: '#F8FAFC',
                        border: `1.5px solid ${m.color}44`,
                        width: '100%',
                      }}
                    >
                      <div style={{ fontSize: 19, fontWeight: 800, color: '#0F172A' }}>{m.title}</div>
                      <div style={{ fontSize: 15, color: '#475569', marginTop: 6, lineHeight: 1.4 }}>{m.sub}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Bottom Key Takeaways + Ders Takip Academic Brand Footer */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr 420px',
              gap: 20,
              opacity: summarySpring,
              transform: `translateY(${interpolate(summarySpring, [0, 1], [18, 0])}px)`,
            }}
          >
            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 18,
                border: '1px solid #CBD5E1',
                borderLeft: '6px solid #B45309',
                padding: '22px 24px',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: '#B45309', letterSpacing: '0.12em' }}>
                SB.6.3.1 · TÜRKİSTAN MİRASI
              </div>
              <div style={{ fontSize: 18, color: '#1E293B', marginTop: 8, lineHeight: 1.5 }}>
                Kut, töre, kurultay ve onluk sistemle güçlü devlet geleneği; Orhun Kitabeleri, balbal ve Bezeklik minyatürleriyle kalıcı kültür mirası oluşmuştur.
              </div>
            </div>

            <div
              style={{
                background: '#FFFFFF',
                borderRadius: 18,
                border: '1px solid #CBD5E1',
                borderLeft: '6px solid #6D28D9',
                padding: '22px 24px',
              }}
            >
              <div style={{ fontSize: 13, fontWeight: 800, color: '#6D28D9', letterSpacing: '0.12em' }}>
                SB.6.3.2 · İSLAM MEDENİYETİ MİRASI
              </div>
              <div style={{ fontSize: 18, color: '#1E293B', marginTop: 8, lineHeight: 1.5 }}>
                Suffe, Medine Vesikası, Beytülhikme, İbn-i Sina ve mimari-sanat eserleri insanlığın ortak bilim ve kültür birikimine yön vermiştir.
              </div>
            </div>

            <div
              style={{
                background: '#0F172A',
                borderRadius: 18,
                padding: '22px 28px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                color: '#FFFFFF',
              }}
            >
              <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '0.06em' }}>DERS TAKİP</div>
              <div style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.16em', color: '#38BDF8', marginTop: 4 }}>
                6. SINIF SOSYAL BİLGİLER
              </div>
              <div style={{ fontSize: 14, color: '#CBD5E1', marginTop: 10 }}>
                www.derstakip.net · Ortak Mirasımız
              </div>
            </div>
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
