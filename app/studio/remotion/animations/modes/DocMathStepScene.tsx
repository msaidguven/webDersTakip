'use client';
import React from 'react';
import { Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

export const DocMathStepScene: React.FC<{ scene: SceneDefinition }> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const axisProgress = interpolate(frame, [10, 75], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
    easing: Easing.out(Easing.cubic),
  });
  const step1 = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 16 } });
  const step2 = spring({ frame: Math.max(0, frame - 64), fps, config: { damping: 16 } });

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={1}
      totalChapters={4}
      chapterLabel="MATEMATİK · ADIM ADIM ÇÖZÜM"
      accentColor="#38BDF8"
    >
      <CinematicCameraRig
        camera={scene.camera}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor="#38BDF8"
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'radial-gradient(circle at 50% 40%, #0D1E3A 0%, #050C1C 62%, #030712 100%)',
          }}
        />
        <div style={{ position: 'absolute', top: 120, left: 88, right: 88 }}>
          <div style={{ fontSize: 15, fontWeight: 700, letterSpacing: '0.24em', color: '#38BDF8' }}>
            GÖRSEL MATEMATİK VE İŞLEM BASAMAKLARI
          </div>
          <h2 style={{ margin: '10px 0 0', fontSize: 50, fontWeight: 900, color: '#FFFFFF' }}>
            {scene.overlays.titleText}
          </h2>
        </div>

        {/* Animated Number Line & Geometric Ratio Stage */}
        <svg width="1920" height="520" viewBox="0 0 1920 520" style={{ position: 'absolute', top: 260, left: 0 }}>
          <line
            x1="180"
            y1="220"
            x2={180 + 1560 * axisProgress}
            y2="220"
            stroke="#38BDF8"
            strokeWidth="4"
          />
          {[0, 1, 2, 3, 4, 5, 6].map((n) => {
            const x = 240 + n * 240;
            return (
              <g key={n} opacity={axisProgress}>
                <line x1={x} y1="200" x2={x} y2="240" stroke="#94A3B8" strokeWidth="3" />
                <text x={x} y="280" textAnchor="middle" fill="#E2E8F0" fontSize="26" fontWeight="700">
                  {n}
                </text>
              </g>
            );
          })}
          {/* Animated arc jump */}
          <path
            d="M 240 218 Q 600 70 960 218"
            fill="none"
            stroke="#22D3EE"
            strokeWidth="4"
            strokeDasharray="10 8"
            opacity={step1}
          />
        </svg>

        <div
          style={{
            position: 'absolute',
            left: 88,
            right: 88,
            bottom: 84,
            padding: '28px 36px',
            borderRadius: 20,
            background: 'rgba(8, 16, 34, 0.9)',
            border: '1px solid rgba(56, 189, 248, 0.4)',
            opacity: step2,
          }}
        >
          <div style={{ fontSize: 22, color: '#E2E8F0', lineHeight: 1.5 }}>
            {scene.overlays.explanationText}
          </div>
        </div>
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
