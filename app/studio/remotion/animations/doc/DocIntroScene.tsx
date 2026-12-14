'use client';
import React from 'react';
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const FLOATING_APPS = [
  {
    id: 'app-code',
    label: 'Kod Geliştirme',
    tag: 'IDE · v4.2',
    x: 240,
    y: 250,
    delay: 26,
    color: '#22D3EE',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#22D3EE" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polyline points="16 18 22 12 16 6" />
        <polyline points="8 6 2 12 8 18" />
      </svg>
    ),
  },
  {
    id: 'app-design',
    label: 'Tasarım & Medya',
    tag: 'SUITE · PRO',
    x: 1380,
    y: 230,
    delay: 42,
    color: '#38BDF8',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    id: 'app-os',
    label: 'İşletim Sistemi',
    tag: 'KERNEL · OS',
    x: 210,
    y: 660,
    delay: 58,
    color: '#10B981',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="4" y="4" width="16" height="16" rx="2" />
        <rect x="9" y="9" width="6" height="6" />
        <line x1="9" y1="1" x2="9" y2="4" />
        <line x1="15" y1="1" x2="15" y2="4" />
        <line x1="9" y1="20" x2="9" y2="23" />
        <line x1="15" y1="20" x2="15" y2="23" />
      </svg>
    ),
  },
  {
    id: 'app-cloud',
    label: 'Dijital Mağaza',
    tag: 'LICENSE · API',
    x: 1410,
    y: 650,
    delay: 72,
    color: '#F59E0B',
    icon: (
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#F59E0B" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      </svg>
    ),
  },
];

export const DocIntroScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const heroAsset = scene.assets?.find((a) => a.role === 'backdrop' || a.role === 'hero')?.src ||
    '/studio/assets/lisans-turleri/scene1-workstation.jpg';

  // Cinematic title reveal around 2.4s (frame 72)
  const titleProgress = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 20, stiffness: 90 },
  });

  const lineWidth = interpolate(frame, [76, 120], [0, 420], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subtitleOpacity = interpolate(frame, [105, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Subtle ambient scan line across laptop screen
  const scanY = interpolate(frame % 150, [0, 150], [210, 690]);

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={1}
      totalChapters={6}
      chapterLabel="GİRİŞ"
      accentColor="#22D3EE"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'dip-to-black'}
        transitionOut={scene.transitionOut || 'zoom-through'}
        accentColor="#22D3EE"
      >
        {/* Layer 1: High-res photorealistic 3D studio workstation */}
        <Img
          src={heroAsset}
          style={{
            position: 'absolute',
            inset: 0,
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            filter: 'brightness(0.76) contrast(1.08)',
          }}
        />

        {/* Layer 2: Atmospheric navy-turquoise lighting gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(4,10,24,0.72) 0%, rgba(4,10,24,0.22) 45%, rgba(4,10,24,0.86) 100%)',
          }}
        />

        {/* Layer 3: Subtle optical scan beam */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: scanY,
            height: 2,
            background: 'linear-gradient(90deg, transparent 15%, rgba(34,211,238,0.4) 50%, transparent 85%)',
            opacity: 0.45,
          }}
        />

        {/* Layer 4: Holographic floating software interface modules */}
        {FLOATING_APPS.map((app, i) => {
          const pop = spring({
            frame: Math.max(0, frame - app.delay),
            fps,
            config: { damping: 18, stiffness: 110 },
          });
          const driftY = Math.sin((frame + i * 28) * 0.035) * 6;
          return (
            <div
              key={app.id}
              style={{
                position: 'absolute',
                left: app.x,
                top: app.y + driftY,
                width: 280,
                padding: '16px 20px',
                borderRadius: 16,
                background: 'rgba(9, 18, 38, 0.72)',
                border: `1px solid ${app.color}44`,
                boxShadow: `0 20px 50px rgba(0, 0, 0, 0.45), inset 0 1px 0 rgba(255,255,255,0.08)`,
                backdropFilter: 'blur(14px)',
                display: 'flex',
                alignItems: 'center',
                gap: 16,
                opacity: pop,
                transform: `translateY(${interpolate(pop, [0, 1], [24, 0])}px) scale(${interpolate(pop, [0, 1], [0.92, 1])})`,
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 12,
                  background: `${app.color}18`,
                  border: `1px solid ${app.color}55`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {app.icon}
              </div>
              <div>
                <div
                  style={{
                    fontSize: 11,
                    fontWeight: 700,
                    letterSpacing: '0.14em',
                    color: app.color,
                    marginBottom: 3,
                  }}
                >
                  {app.tag}
                </div>
                <div style={{ fontSize: 18, fontWeight: 700, color: '#F8FAFC' }}>{app.label}</div>
              </div>
            </div>
          );
        })}

        {/* Layer 5: Documentary Hero Title Card */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            bottom: 112,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            padding: '0 80px',
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.32em',
              color: '#22D3EE',
              textTransform: 'uppercase',
              marginBottom: 14,
              opacity: titleProgress,
              transform: `translateY(${interpolate(titleProgress, [0, 1], [16, 0])}px)`,
            }}
          >
            BİLİŞİM ETİĞİ VE SİBER GÜVENLİK
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 82,
              fontWeight: 900,
              letterSpacing: '0.12em',
              color: '#FFFFFF',
              textShadow: '0 12px 44px rgba(0, 0, 0, 0.72), 0 0 36px rgba(34, 211, 238, 0.25)',
              opacity: titleProgress,
              transform: `translateY(${interpolate(titleProgress, [0, 1], [28, 0])}px)`,
            }}
          >
            {scene.overlays.titleText}
          </h1>

          <div
            style={{
              width: lineWidth,
              height: 3,
              marginTop: 18,
              marginBottom: 18,
              borderRadius: 99,
              background: 'linear-gradient(90deg, transparent, #22D3EE, transparent)',
            }}
          />

          <div
            style={{
              fontSize: 25,
              fontWeight: 500,
              color: '#CBD5E1',
              letterSpacing: '0.02em',
              opacity: subtitleOpacity,
            }}
          >
            {scene.overlays.subtitleText || 'Her yazılımın arkasında yasal bir kullanım hakkı vardır.'}
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
