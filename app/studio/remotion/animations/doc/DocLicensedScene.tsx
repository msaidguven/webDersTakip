'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const LICENSE_KEY = 'DT9X-4K2M-8Q7P-2026';

export const DocLicensedScene: React.FC<{
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}> = ({ scene, chapterIndex = 2, totalChapters = 6 }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const panelEnter = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 18, stiffness: 95 } });
  const vaultEnter = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 18, stiffness: 90 } });

  // Purchase button click pulse around frame 65
  const purchased = frame >= 70;
  const clickPulse = interpolate(frame, [62, 70, 82], [1, 0.94, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // License key typing animation (frames 76 -> 150)
  const revealedChars = Math.floor(
    interpolate(frame, [76, 150], [0, LICENSE_KEY.length], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
      easing: Easing.out(Easing.cubic),
    })
  );
  const keyVerified = frame >= 160;
  const verifyPop = spring({ frame: Math.max(0, frame - 160), fps, config: { damping: 14, stiffness: 120 } });

  // Right vault lock glow
  const lockPulse = 0.65 + 0.35 * Math.sin(frame * 0.08);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="LİSANSLI YAZILIMLAR"
      accentColor="#F59E0B"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'iris-glow'}
        transitionOut={scene.transitionOut || 'cinema-wipe'}
        accentColor="#F59E0B"
      >
        {/* Deep dark architectural studio backdrop */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 72% 46%, rgba(245,158,11,0.13) 0%, rgba(10,22,46,0.94) 44%, #040A18 100%)',
          }}
        />

        {/* Subtle architectural grid */}
        <svg width="1920" height="1080" style={{ position: 'absolute', inset: 0, opacity: 0.12 }}>
          <defs>
            <pattern id="docGrid2" width="72" height="72" patternUnits="userSpaceOnUse">
              <path d="M 72 0 L 0 0 0 72" fill="none" stroke="#38BDF8" strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill="url(#docGrid2)" />
        </svg>

        {/* Left Header Block */}
        <div
          style={{
            position: 'absolute',
            top: 122,
            left: 88,
            opacity: panelEnter,
            transform: `translateY(${interpolate(panelEnter, [0, 1], [18, 0])}px)`,
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.24em',
              color: '#F59E0B',
              marginBottom: 8,
            }}
          >
            ÖZEL MÜLK YAZILIM MODELİ
          </div>
          <h2 style={{ margin: 0, fontSize: 54, fontWeight: 800, color: '#FFFFFF', letterSpacing: '-0.02em' }}>
            {scene.overlays.titleText}
          </h2>
        </div>

        {/* Left 2.5D Software Purchase & Activation Window */}
        <div
          style={{
            position: 'absolute',
            left: 88,
            top: 256,
            width: 920,
            height: 670,
            borderRadius: 24,
            background: 'linear-gradient(145deg, rgba(17, 28, 51, 0.92), rgba(8, 16, 34, 0.96))',
            border: '1px solid rgba(148, 163, 184, 0.22)',
            boxShadow: '0 36px 90px rgba(0, 0, 0, 0.65), inset 0 1px 0 rgba(255,255,255,0.08)',
            overflow: 'hidden',
            opacity: panelEnter,
            transform: `perspective(1200px) rotateY(4deg) translateY(${interpolate(panelEnter, [0, 1], [36, 0])}px)`,
          }}
        >
          {/* Window chrome bar */}
          <div
            style={{
              height: 54,
              padding: '0 24px',
              background: 'rgba(6, 12, 26, 0.85)',
              borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', gap: 10 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#475569' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#475569' }} />
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: '#22D3EE' }} />
            </div>
            <span style={{ fontSize: 14, color: '#94A3B8', fontWeight: 600, letterSpacing: '0.06em' }}>
              PRO STUDIO SUITE · LİSANS AKTİVASYONU
            </span>
            <span style={{ fontSize: 13, color: '#F59E0B', fontWeight: 700 }}>v2026</span>
          </div>

          <div style={{ padding: '36px 40px', display: 'flex', flexDirection: 'column', gap: 28 }}>
            {/* Product & Purchase Row */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                padding: '24px 28px',
                borderRadius: 18,
                background: 'rgba(15, 23, 42, 0.72)',
                border: '1px solid rgba(245, 158, 11, 0.28)',
              }}
            >
              <div>
                <div style={{ fontSize: 13, color: '#94A3B8', letterSpacing: '0.12em', fontWeight: 700 }}>
                  BİREYSEL KULLANIM LİSANSI
                </div>
                <div style={{ fontSize: 28, fontWeight: 800, color: '#F8FAFC', marginTop: 4 }}>
                  Yasal Yazılım Paketi
                </div>
                <div style={{ fontSize: 16, color: '#CBD5E1', marginTop: 6 }}>
                  1 Cihaz · Güncelleme &amp; Teknik Destek Dahil
                </div>
              </div>

              <div
                style={{
                  transform: `scale(${clickPulse})`,
                  padding: '16px 28px',
                  borderRadius: 14,
                  background: purchased
                    ? 'linear-gradient(135deg, #10B981, #059669)'
                    : 'linear-gradient(135deg, #F59E0B, #D97706)',
                  color: '#040A18',
                  fontSize: 19,
                  fontWeight: 800,
                  boxShadow: purchased
                    ? '0 10px 30px rgba(16, 185, 129, 0.35)'
                    : '0 10px 30px rgba(245, 158, 11, 0.35)',
                }}
              >
                {purchased ? '✓ Lisans Satın Alındı' : 'Lisans Satın Al'}
              </div>
            </div>

            {/* License Key Input & Verification */}
            <div
              style={{
                padding: '26px 28px',
                borderRadius: 18,
                background: 'rgba(4, 10, 24, 0.8)',
                border: keyVerified
                  ? '1.5px solid rgba(34, 211, 238, 0.65)'
                  : '1px solid rgba(148, 163, 184, 0.18)',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  marginBottom: 14,
                }}
              >
                <span style={{ fontSize: 14, color: '#94A3B8', fontWeight: 700, letterSpacing: '0.12em' }}>
                  LİSANS ANAHTARI (LICENSE KEY)
                </span>
                {keyVerified && (
                  <span
                    style={{
                      fontSize: 14,
                      fontWeight: 800,
                      color: '#22D3EE',
                      padding: '4px 12px',
                      borderRadius: 999,
                      background: 'rgba(34, 211, 238, 0.14)',
                      border: '1px solid rgba(34, 211, 238, 0.45)',
                      transform: `scale(${verifyPop})`,
                    }}
                  >
                    DOĞRULANDI
                  </span>
                )}
              </div>

              <div
                style={{
                  fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace',
                  fontSize: 34,
                  fontWeight: 800,
                  letterSpacing: '0.16em',
                  color: keyVerified ? '#22D3EE' : '#F8FAFC',
                  padding: '16px 22px',
                  borderRadius: 12,
                  background: 'rgba(15, 23, 42, 0.9)',
                  border: '1px solid rgba(56, 189, 248, 0.2)',
                  minHeight: 74,
                  display: 'flex',
                  alignItems: 'center',
                }}
              >
                {LICENSE_KEY.slice(0, revealedChars)}
                {!keyVerified && frame >= 76 && (
                  <span style={{ opacity: frame % 20 < 10 ? 1 : 0, color: '#F59E0B' }}>|</span>
                )}
              </div>
            </div>

            {/* Key Pedagogical Principle Callout */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: 18,
                opacity: verifyPop,
                transform: `translateY(${interpolate(verifyPop, [0, 1], [16, 0])}px)`,
              }}
            >
              <div
                style={{
                  padding: '20px 22px',
                  borderRadius: 16,
                  background: 'rgba(34, 211, 238, 0.1)',
                  border: '1px solid rgba(34, 211, 238, 0.35)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#22D3EE', letterSpacing: '0.1em' }}>
                  KAZANILAN HAK
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 6 }}>
                  Yasal Kullanım Hakkı
                </div>
              </div>
              <div
                style={{
                  padding: '20px 22px',
                  borderRadius: 16,
                  background: 'rgba(244, 63, 94, 0.1)',
                  border: '1px solid rgba(244, 63, 94, 0.35)',
                }}
              >
                <div style={{ fontSize: 13, fontWeight: 700, color: '#FB7185', letterSpacing: '0.1em' }}>
                  YASAL SINIR
                </div>
                <div style={{ fontSize: 22, fontWeight: 800, color: '#FFFFFF', marginTop: 6 }}>
                  İzinsiz Kopyalanamaz
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right 2.5D Closed-Source Encrypted Vault Panel */}
        <div
          style={{
            position: 'absolute',
            right: 88,
            top: 210,
            width: 740,
            height: 716,
            borderRadius: 28,
            background: 'linear-gradient(160deg, rgba(16, 26, 48, 0.92), rgba(5, 11, 24, 0.96))',
            border: '1px solid rgba(245, 158, 11, 0.32)',
            boxShadow: '0 40px 100px rgba(0,0,0,0.7), inset 0 1px 0 rgba(255,255,255,0.06)',
            padding: '44px 42px',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            opacity: vaultEnter,
            transform: `perspective(1200px) rotateY(-5deg) translateX(${interpolate(vaultEnter, [0, 1], [60, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 14, fontWeight: 700, letterSpacing: '0.2em', color: '#F59E0B' }}>
              KAYNAK KODU ERİŞİMİ
            </div>
            <div style={{ fontSize: 36, fontWeight: 800, color: '#FFFFFF', marginTop: 8 }}>
              Kapalı Kaynak Kodu
            </div>
          </div>

          {/* Blurred Encrypted Code Behind Glass Shield */}
          <div
            style={{
              position: 'relative',
              height: 360,
              borderRadius: 20,
              background: '#050B18',
              border: '1px solid rgba(245, 158, 11, 0.25)',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {/* Obfuscated background code lines */}
            <div
              style={{
                position: 'absolute',
                inset: 24,
                fontFamily: 'monospace',
                fontSize: 17,
                lineHeight: 1.9,
                color: '#475569',
                filter: 'blur(4.5px)',
                userSelect: 'none',
              }}
            >
              <div>0x4F9A · ENCRYPTED_CORE_MODULE_INIT()</div>
              <div>0x8B2C · VERIFY_PROPRIETARY_SIGNATURE()</div>
              <div>0x1D7E · RESTRICT_SOURCE_INSPECTION(TRUE)</div>
              <div>0x9C44 · BIND_LICENSE_TOKEN(USER_ID)</div>
              <div>0x3A11 · BLOCK_UNAUTHORIZED_REDISTRIBUTION()</div>
              <div>0x7E02 · SEAL_BINARY_PAYLOAD(AES_256)</div>
            </div>

            {/* Precision Geometric Padlock SVG */}
            <div
              style={{
                position: 'relative',
                width: 164,
                height: 164,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(245,158,11,0.22) 0%, rgba(10,22,46,0.92) 72%)',
                border: '2px solid rgba(245, 158, 11, 0.7)',
                boxShadow: `0 0 ${32 * lockPulse}px rgba(245, 158, 11, 0.35)`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                <circle cx="12" cy="16" r="1.4" fill="#F59E0B" />
              </svg>
            </div>
          </div>

          <div
            style={{
              fontSize: 20,
              lineHeight: 1.5,
              color: '#CBD5E1',
              borderLeft: '4px solid #F59E0B',
              paddingLeft: 18,
            }}
          >
            Kaynak kodları üretici tarafından gizli tutulur. Kullanıcı yazılımı satın aldığında mülkiyetini değil, yalnızca <strong style={{ color: '#FFFFFF' }}>kullanma hakkını</strong> edinir.
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
