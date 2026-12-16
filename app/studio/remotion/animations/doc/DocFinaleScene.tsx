'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const SUMMARY_CARDS = [
  {
    name: 'Lisanslı',
    price: 'Ücretli',
    source: 'Kapalı Kaynak',
    duration: 'Lisans Süreli',
    color: '#F59E0B',
    delay: 10,
  },
  {
    name: 'Açık Kaynak',
    price: 'Ücretsiz',
    source: 'Herkese Açık',
    duration: 'Sınırsız',
    color: '#10B981',
    delay: 22,
  },
  {
    name: 'Freeware',
    price: 'Ücretsiz',
    source: 'Kapalı Kaynak',
    duration: 'Sınırsız',
    color: '#22D3EE',
    delay: 34,
  },
  {
    name: 'Shareware',
    price: 'Deneme → Ücretli',
    source: 'Kapalı Kaynak',
    duration: 'Süre Kısıtlı',
    color: '#38BDF8',
    delay: 46,
  },
];

export const DocFinaleScene: React.FC<{
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}> = ({ scene, chapterIndex = 6, totalChapters = 6 }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  // First 48% shows comparison synthesis, then smoothly elevates to the closing quote & Ders Takip branding
  const finaleSwitch = Math.round(durationInFrames * 0.46);
  const quotePhase = interpolate(frame, [finaleSwitch - 10, finaleSwitch + 22], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });

  const quoteSpring = spring({
    frame: Math.max(0, frame - finaleSwitch),
    fps,
    config: { damping: 18, stiffness: 80 },
  });

  const brandSpring = spring({
    frame: Math.max(0, frame - (finaleSwitch + 42)),
    fps,
    config: { damping: 18, stiffness: 90 },
  });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel="ÖZET VE FİNAL"
      accentColor="#22D3EE"
      showTopHud={quotePhase < 0.7}
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'dip-to-black'}
        accentColor="#22D3EE"
      >
        {/* Deep cinematic radial navy studio glow */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'radial-gradient(circle at 50% 42%, rgba(14, 42, 82, 0.85) 0%, #071226 52%, #030712 100%)',
          }}
        />

        {/* PHASE 1: Unified Comparative Summary Grid */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 88px',
            opacity: 1 - quotePhase,
            transform: `scale(${interpolate(quotePhase, [0, 1], [1, 0.94])})`,
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 46 }}>
            <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.26em', color: '#22D3EE', marginBottom: 10 }}>
              KARŞILAŞTIRMALI ÖZET
            </div>
            <h2 style={{ margin: 0, fontSize: 56, fontWeight: 900, color: '#FFFFFF' }}>
              Dört Temel Lisans Modeli
            </h2>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 26 }}>
            {SUMMARY_CARDS.map((c) => {
              const p = spring({ frame: Math.max(0, frame - c.delay), fps, config: { damping: 16, stiffness: 100 } });
              return (
                <div
                  key={c.name}
                  style={{
                    borderRadius: 24,
                    padding: '34px 28px',
                    background: 'rgba(10, 20, 42, 0.86)',
                    border: `1.5px solid ${c.color}55`,
                    boxShadow: `0 26px 64px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.08)`,
                    opacity: p,
                    transform: `translateY(${interpolate(p, [0, 1], [38, 0])}px)`,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: 20,
                  }}
                >
                  <div style={{ width: 46, height: 6, borderRadius: 99, background: c.color }} />
                  <div style={{ fontSize: 32, fontWeight: 900, color: '#FFFFFF' }}>{c.name}</div>
                  <div style={{ height: 1, background: 'rgba(148,163,184,0.18)' }} />
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#94A3B8' }}>
                      ÜCRET MODELİ
                    </div>
                    <div style={{ fontSize: 22, fontWeight: 700, color: c.color, marginTop: 4 }}>{c.price}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#94A3B8' }}>
                      KAYNAK KODU
                    </div>
                    <div style={{ fontSize: 21, fontWeight: 600, color: '#F1F5F9', marginTop: 4 }}>{c.source}</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: '0.14em', color: '#94A3B8' }}>
                      KULLANIM SÜRESİ
                    </div>
                    <div style={{ fontSize: 21, fontWeight: 600, color: '#CBD5E1', marginTop: 4 }}>{c.duration}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* PHASE 2: Closing Message & Ders Takip Brand Card */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            padding: '0 140px',
            opacity: quotePhase,
          }}
        >
          <div
            style={{
              width: 96,
              height: 4,
              borderRadius: 99,
              background: 'linear-gradient(90deg, #06B6D4, #22D3EE)',
              marginBottom: 34,
              opacity: quoteSpring,
            }}
          />

          <blockquote
            style={{
              margin: 0,
              fontSize: 56,
              fontWeight: 800,
              lineHeight: 1.32,
              letterSpacing: '-0.015em',
              color: '#FFFFFF',
              maxWidth: 1320,
              textShadow: '0 10px 40px rgba(0, 0, 0, 0.65)',
              opacity: quoteSpring,
              transform: `translateY(${interpolate(quoteSpring, [0, 1], [28, 0])}px)`,
            }}
          >
            &ldquo;Teknolojiyi doğru kullanmak,
            <span style={{ color: '#22D3EE' }}> dijital haklara saygı duymakla </span>
            başlar.&rdquo;
          </blockquote>

          {/* Ders Takip Official Brand Lockup */}
          <div
            style={{
              marginTop: 72,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 16,
              opacity: brandSpring,
              transform: `translateY(${interpolate(brandSpring, [0, 1], [24, 0])}px)`,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 18 }}>
              <div
                style={{
                  width: 58,
                  height: 58,
                  borderRadius: 16,
                  background: 'linear-gradient(135deg, #06B6D4, #2563EB)',
                  boxShadow: '0 10px 30px rgba(6, 182, 212, 0.4)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                  <polygon points="12 2 2 7 12 12 22 7 12 2" />
                  <polyline points="2 17 12 22 22 17" />
                  <polyline points="2 12 12 17 22 12" />
                </svg>
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 34, fontWeight: 900, letterSpacing: '0.06em', color: '#FFFFFF' }}>
                  DERS TAKİP
                </div>
                <div style={{ fontSize: 15, fontWeight: 600, letterSpacing: '0.18em', color: '#22D3EE' }}>
                  AI VIDEO STUDIO · PROFESSIONAL EDITION
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 10,
                padding: '10px 26px',
                borderRadius: 999,
                background: 'rgba(15, 23, 42, 0.85)',
                border: '1px solid rgba(56, 189, 248, 0.35)',
                fontSize: 18,
                fontWeight: 600,
                color: '#CBD5E1',
              }}
            >
              6. Sınıf Bilişim Teknolojileri ve Yazılım · Lisans Türleri
            </div>
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
