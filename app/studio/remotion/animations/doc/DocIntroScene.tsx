'use client';
import React from 'react';
import { Easing, Img, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

const FLOATING_APPS = [
  { id: 'code', tag: 'ÜRETİM', label: 'Kod geliştirme', x: 220, y: 280, delay: 26, color: '#22D3EE', icon: '</>' },
  { id: 'store', tag: 'GÜVENLİ DAĞITIM', label: 'Resmî mağaza', x: 1460, y: 280, delay: 42, color: '#F59E0B', icon: '✓' },
];

export const DocIntroScene: React.FC<{
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
}> = ({ scene, chapterIndex = 1, totalChapters = 6 }) => {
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

  const lineWidth = interpolate(frame, [76, 120], [0, 240], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });

  const subtitleOpacity = interpolate(frame, [105, 135], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });


  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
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
            filter: 'brightness(0.88) contrast(1.04)',
          }}
        />

        {/* Layer 2: Atmospheric navy-turquoise lighting gradient */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              'linear-gradient(180deg, rgba(4,10,24,0.46) 0%, rgba(4,10,24,0.08) 45%, rgba(4,10,24,0.72) 100%)',
          }}
        />

        {/* Two restrained context cards keep the hero tied to the lesson topic. */}
        {FLOATING_APPS.map((app, index) => {
          const enter = spring({
            frame: Math.max(0, frame - app.delay),
            fps,
            config: { damping: 20, stiffness: 100 },
          });
          return (
            <div
              key={app.id}
              style={{
                position: 'absolute',
                left: app.x,
                top: app.y + Math.sin((frame + index * 24) * 0.025) * 3,
                width: 250,
                padding: '12px 14px',
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                borderRadius: 14,
                background: 'rgba(7, 16, 34, 0.86)',
                border: `1px solid ${app.color}66`,
                boxShadow: '0 12px 32px rgba(0, 0, 0, 0.32)',
                opacity: enter,
                transform: `translateY(${interpolate(enter, [0, 1], [12, 0])}px)`,
              }}
            >
              <div
                style={{
                  width: 38,
                  height: 38,
                  flexShrink: 0,
                  display: 'grid',
                  placeItems: 'center',
                  borderRadius: 10,
                  background: `${app.color}20`,
                  color: app.color,
                  fontFamily: 'ui-monospace, monospace',
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                {app.icon}
              </div>
              <div>
                <div style={{ color: app.color, fontSize: 9, fontWeight: 800, letterSpacing: '0.12em' }}>
                  {app.tag}
                </div>
                <div style={{ color: '#F8FAFC', fontSize: 15, fontWeight: 700, marginTop: 2 }}>
                  {app.label}
                </div>
              </div>
            </div>
          );
        })}
        {/* Documentary Hero Title Card */}
        <div
          style={{
            position: 'absolute',
            left: 150,
            right: 150,
            bottom: 118,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            textAlign: 'left',
            padding: '0 24px',
          }}
        >
          <div
            style={{
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: '0.32em',
              color: '#22D3EE',
              textTransform: 'uppercase',
              marginBottom: 10,
              opacity: titleProgress,
              transform: `translateY(${interpolate(titleProgress, [0, 1], [16, 0])}px)`,
            }}
          >
            BİLİŞİM ETİĞİ VE SİBER GÜVENLİK
          </div>

          <h1
            style={{
              margin: 0,
              fontSize: 68,
              fontWeight: 900,
              letterSpacing: '0.025em',
              lineHeight: 1.08,
              maxWidth: 1500,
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
              marginTop: 14,
              marginBottom: 12,
              borderRadius: 99,
              background: 'linear-gradient(90deg, transparent, #22D3EE, transparent)',
            }}
          />

          <div
            style={{
              fontSize: 22,
              fontWeight: 500,
              color: '#CBD5E1',
              letterSpacing: '0.02em',
              maxWidth: 1120,
              lineHeight: 1.4,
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
