'use client';
import React from 'react';
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const RISKS = [
  { title: 'Zararlı Yazılım', desc: 'Virüs, truva atı ve fidye yazılımı tehlikesi', delay: 80 },
  { title: 'Veri Güvenliği Kaybı', desc: 'Kişisel hesap ve şifrelerin ele geçirilmesi', delay: 118 },
  { title: 'Lisans İhlali', desc: 'Telif hakkı ihlali ve yasal yaptırım riski', delay: 156 },
];

export const DocSecurityScene: React.FC<{
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}> = ({ scene, chapterIndex = 5, totalChapters = 6 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const shieldAsset =
    scene.assets?.find((a) => a.role === 'backdrop')?.src ||
    '/studio/assets/lisans-turleri/scene5-cyber-shield.jpg';

  // Phase 1: Threat & Unknown File (0 -> 62% of scene), Phase 2: Official Trusted Source (62% -> 100%)
  const switchFrame = Math.round(durationInFrames * 0.62);
  const safePhase = interpolate(frame, [switchFrame - 12, switchFrame + 18], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const fileEnter = spring({ frame: Math.max(0, frame - 12), fps, config: { damping: 16, stiffness: 110 } });
  const safeEnter = spring({ frame: Math.max(0, frame - switchFrame), fps, config: { damping: 16, stiffness: 95 } });
  const alertPulse = 0.55 + 0.45 * Math.sin(frame * 0.22);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="GÜVENLİK VE ETİK"
      accentColor={safePhase > 0.5 ? '#22D3EE' : '#F43F5E'}
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'iris-glow'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor={safePhase > 0.5 ? '#22D3EE' : '#F43F5E'}
      >
        {/* Layer 1: Photorealistic 3D Cyber Shield Backdrop */}
        <Img
          src={shieldAsset}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: `brightness(${interpolate(safePhase, [0, 1], [0.58, 0.85])}) contrast(1.08)`,
          }}
        />

        {/* Atmospheric tint shifting from subtle crimson threat -> clean turquoise safety */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: `linear-gradient(120deg, rgba(${Math.round(interpolate(safePhase, [0, 1], [42, 4]))}, ${Math.round(
              interpolate(safePhase, [0, 1], [8, 22])
            )}, ${Math.round(interpolate(safePhase, [0, 1], [22, 44]))}, 0.84) 0%, rgba(4,10,24,0.58) 55%, rgba(4,10,24,0.88) 100%)`,
          }}
        />

        {/* PHASE 1: Unknown File & Security Warning */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: 1 - safePhase,
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'absolute', top: 122, left: 88 }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.24em', color: '#FB7185', marginBottom: 8 }}>
              LİSANSSIZ VE KIRILMIŞ (CRACK&apos;Lİ) YAZILIMLAR
            </div>
            <h2 style={{ margin: 0, fontSize: 54, fontWeight: 800, color: '#FFFFFF' }}>
              Güvenlik Uyarısı
            </h2>
          </div>

          {/* Unknown File Alert Card */}
          <div
            style={{
              position: 'absolute',
              left: 88,
              top: 265,
              width: 780,
              padding: '34px 38px',
              borderRadius: 24,
              background: 'rgba(18, 10, 22, 0.88)',
              border: `1.5px solid rgba(244, 63, 94, ${0.45 + 0.4 * alertPulse})`,
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.65), 0 0 42px rgba(244, 63, 94, 0.18)',
              backdropFilter: 'blur(14px)',
              opacity: fileEnter,
              transform: `translateY(${interpolate(fileEnter, [0, 1], [28, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 22 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    width: 58,
                    height: 58,
                    borderRadius: 14,
                    background: 'rgba(244, 63, 94, 0.18)',
                    border: '1px solid rgba(244, 63, 94, 0.6)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FB7185" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                    <line x1="12" y1="9" x2="12" y2="13" />
                    <line x1="12" y1="17" x2="12.01" y2="17" />
                  </svg>
                </div>
                <div>
                  <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.16em', color: '#FB7185' }}>
                    BİLİNMEYEN KAYNAK TESPİT EDİLDİ
                  </div>
                  <div
                    style={{
                      fontFamily: 'ui-monospace, Menlo, Consolas, monospace',
                      fontSize: 26,
                      fontWeight: 800,
                      color: '#FFFFFF',
                      marginTop: 4,
                    }}
                  >
                    setup_crack_free.exe
                  </div>
                </div>
              </div>
              <span
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  padding: '6px 14px',
                  borderRadius: 999,
                  background: 'rgba(244, 63, 94, 0.22)',
                  border: '1px solid #F43F5E',
                  color: '#FECDD3',
                }}
              >
                RİSKLİ DOSYA
              </span>
            </div>

            <div style={{ fontSize: 20, color: '#E2E8F0', lineHeight: 1.5 }}>
              Kırılmış yazılımlar <strong style={{ color: '#FB7185' }}>freeware değildir</strong>. Lisans korumasının yasa dışı kaldırılması ciddi siber riskler oluşturur.
            </div>
          </div>

          {/* 3 Threat Cards on the Right */}
          <div
            style={{
              position: 'absolute',
              right: 88,
              top: 265,
              width: 740,
              display: 'flex',
              flexDirection: 'column',
              gap: 20,
            }}
          >
            {RISKS.map((r, idx) => {
              const p = spring({ frame: Math.max(0, frame - r.delay), fps, config: { damping: 16, stiffness: 105 } });
              return (
                <div
                  key={r.title}
                  style={{
                    padding: '24px 28px',
                    borderRadius: 18,
                    background: 'rgba(14, 16, 30, 0.88)',
                    border: '1px solid rgba(244, 63, 94, 0.42)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 20,
                    opacity: p,
                    transform: `translateX(${interpolate(p, [0, 1], [44, 0])}px)`,
                  }}
                >
                  <div
                    style={{
                      width: 48,
                      height: 48,
                      borderRadius: 12,
                      background: 'rgba(244, 63, 94, 0.16)',
                      border: '1px solid rgba(244, 63, 94, 0.55)',
                      color: '#FB7185',
                      fontSize: 20,
                      fontWeight: 900,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    0{idx + 1}
                  </div>
                  <div>
                    <div style={{ fontSize: 24, fontWeight: 800, color: '#FFFFFF' }}>{r.title}</div>
                    <div style={{ fontSize: 18, color: '#CBD5E1', marginTop: 4 }}>{r.desc}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PHASE 2: Trusted Official Sources & License Compliance */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            opacity: safePhase,
            pointerEvents: 'none',
          }}
        >
          <div style={{ position: 'absolute', top: 122, left: 88 }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.24em', color: '#22D3EE', marginBottom: 8 }}>
              GÜVENLİ DİJİTAL ALIŞKANLIK
            </div>
            <h2 style={{ margin: 0, fontSize: 54, fontWeight: 800, color: '#FFFFFF' }}>
              Güvenilir Kaynak ve Lisans Uyumu
            </h2>
          </div>

          <div
            style={{
              position: 'absolute',
              left: 88,
              bottom: 130,
              width: 820,
              padding: '36px 40px',
              borderRadius: 24,
              background: 'rgba(8, 20, 42, 0.86)',
              border: '1.5px solid rgba(34, 211, 238, 0.5)',
              boxShadow: '0 30px 80px rgba(0, 0, 0, 0.65), 0 0 36px rgba(34, 211, 238, 0.16)',
              backdropFilter: 'blur(16px)',
              transform: `translateY(${interpolate(safeEnter, [0, 1], [32, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginBottom: 20 }}>
              <div
                style={{
                  width: 54,
                  height: 54,
                  borderRadius: 14,
                  background: 'rgba(34, 211, 238, 0.18)',
                  border: '1px solid #22D3EE',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  <polyline points="9 12 11 14 15 10" />
                </svg>
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, letterSpacing: '0.16em', color: '#22D3EE' }}>
                  DOĞRULANMIŞ GÜVENLİ İNDİRME
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#FFFFFF' }}>
                  Resmî Mağaza ve Üretici Siteleri
                </div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              <div style={{ padding: '16px 20px', borderRadius: 14, background: 'rgba(16, 185, 129, 0.12)', border: '1px solid rgba(16, 185, 129, 0.35)' }}>
                <div style={{ fontSize: 19, fontWeight: 800, color: '#34D399' }}>✓ Güvenli &amp; Güncel</div>
                <div style={{ fontSize: 16, color: '#CBD5E1', marginTop: 4 }}>Zararlı kod taramasından geçer</div>
              </div>
              <div style={{ padding: '16px 20px', borderRadius: 14, background: 'rgba(34, 211, 238, 0.12)', border: '1px solid rgba(34, 211, 238, 0.35)' }}>
                <div style={{ fontSize: 19, fontWeight: 800, color: '#22D3EE' }}>✓ Yasal ve Etik</div>
                <div style={{ fontSize: 16, color: '#CBD5E1', marginTop: 4 }}>Emeğe ve lisans şartlarına saygılı</div>
              </div>
            </div>
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
