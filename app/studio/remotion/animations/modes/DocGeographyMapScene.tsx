'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

export const DocGeographyMapScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const flowProgress = interpolate(frame, [15, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.inOut(Easing.cubic),
  });
  const cardPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={1}
      totalChapters={4}
      chapterLabel="COĞRAFYA VE ÇEVRE"
      accentColor="#10B981"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#10B981"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 45%, #0D2936 0%, #061422 60%, #030712 100%)',
          }}
        />
        <svg width="1920" height="1080" viewBox="0 0 1920 1080" style={{ position: 'absolute', inset: 0 }}>
          {/* Elevation contour bands */}
          <ellipse cx="960" cy="540" rx="680" ry="280" fill="rgba(16,185,129,0.12)" stroke="#10B981" strokeWidth="2" />
          <ellipse cx="960" cy="540" rx="460" ry="185" fill="rgba(245,158,11,0.12)" stroke="#F59E0B" strokeWidth="1.8" />
          <ellipse cx="960" cy="540" rx="220" ry="95" fill="rgba(239,68,68,0.12)" stroke="#FB7185" strokeWidth="1.6" />
          {/* Climate / migration flow vectors */}
          <path
            d="M 280 420 Q 640 310 960 460 T 1640 420"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="4"
            strokeDasharray="1600"
            strokeDashoffset={1600 * flowProgress}
          />
          <path
            d="M 320 680 Q 720 750 1020 610 T 1600 660"
            fill="none"
            stroke="#34D399"
            strokeWidth="3.5"
            strokeDasharray="1600"
            strokeDashoffset={1600 * flowProgress}
          />
        </svg>

        <div
          style={{
            position: 'absolute',
            left: 84,
            bottom: 84,
            right: 84,
            padding: '28px 36px',
            borderRadius: 20,
            background: 'rgba(6, 16, 30, 0.88)',
            border: '1px solid rgba(16, 185, 129, 0.4)',
            opacity: cardPop,
            transform: `translateY(${interpolate(cardPop, [0, 1], [24, 0])}px)`,
          }}
        >
          <div style={{ fontSize: 14, fontWeight: 800, letterSpacing: '0.2em', color: '#10B981' }}>
            FİZİKİ VE BEŞERÎ COĞRAFYA KATMANI
          </div>
          <h2 style={{ margin: '8px 0 8px', fontSize: 42, fontWeight: 900, color: '#FFFFFF' }}>
            {scene.overlays.titleText}
          </h2>
          <div style={{ fontSize: 21, color: '#CBD5E1', lineHeight: 1.45 }}>
            {scene.overlays.explanationText}
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
