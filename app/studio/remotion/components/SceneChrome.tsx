'use client';
import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../types/scenePlan';

interface SceneChromeProps {
  scene: SceneDefinition;
  subjectLabel?: string;
  accentColor?: string;
  children: React.ReactNode;
}

export const SceneChrome: React.FC<SceneChromeProps> = ({
  scene,
  subjectLabel = 'Ders Takip · 6. Sınıf',
  accentColor = '#22D3EE',
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  const enter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 120 },
  });

  const fadeOut = interpolate(
    frame,
    [Math.max(0, durationInFrames - 12), durationInFrames],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }
  );

  const titleTranslateY = interpolate(enter, [0, 1], [-18, 0]);
  const cardTranslateY = interpolate(enter, [0, 1], [22, 0]);

  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        position: 'relative',
        background: 'radial-gradient(circle at 50% 35%, #0F2147 0%, #071024 68%, #040814 100%)',
        color: '#F8FAFC',
        fontFamily: 'Inter, Segoe UI, sans-serif',
        overflow: 'hidden',
        opacity: fadeOut,
      }}
    >
      {/* Subtle technical grid */}
      <svg
        width="1920"
        height="1080"
        style={{ position: 'absolute', inset: 0, opacity: 0.14, pointerEvents: 'none' }}
      >
        <defs>
          <pattern id="studioGrid" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#38BDF8" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="1920" height="1080" fill="url(#studioGrid)" />
      </svg>

      {/* Top Header Bar */}
      <div
        style={{
          position: 'absolute',
          top: 38,
          left: 64,
          right: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          transform: `translateY(${titleTranslateY}px)`,
          opacity: enter,
          zIndex: 10,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <span
              style={{
                background: 'rgba(34, 211, 238, 0.14)',
                border: '1px solid rgba(34, 211, 238, 0.45)',
                color: '#22D3EE',
                padding: '5px 14px',
                borderRadius: 999,
                fontSize: 18,
                fontWeight: 700,
                letterSpacing: '0.03em',
              }}
            >
              {scene.overlays.badgeText || scene.section}
            </span>
            <span style={{ color: '#94A3B8', fontSize: 18, fontWeight: 500 }}>
              {subjectLabel}
            </span>
          </div>
          <h1
            style={{
              margin: 0,
              fontSize: 42,
              fontWeight: 800,
              letterSpacing: '-0.02em',
              color: '#FFFFFF',
              textShadow: '0 4px 20px rgba(0,0,0,0.45)',
            }}
          >
            {scene.overlays.titleText}
          </h1>
        </div>

        {scene.overlays.highlightFormula && (
          <div
            style={{
              background: 'rgba(15, 23, 42, 0.85)',
              border: '1px solid rgba(56, 189, 248, 0.35)',
              borderRadius: 14,
              padding: '12px 22px',
              fontSize: 22,
              fontWeight: 700,
              color: '#38BDF8',
              boxShadow: '0 8px 30px rgba(0, 0, 0, 0.35)',
            }}
          >
            {scene.overlays.highlightFormula}
          </div>
        )}
      </div>

      {/* Main Physics SVG Stage */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 5 }}>{children}</div>

      {/* Bottom Explanation Card */}
      <div
        style={{
          position: 'absolute',
          bottom: 36,
          left: 64,
          right: 64,
          background: 'rgba(9, 17, 36, 0.88)',
          border: '1px solid rgba(56, 189, 248, 0.28)',
          borderLeft: `6px solid ${accentColor}`,
          borderRadius: 16,
          padding: '20px 28px',
          backdropFilter: 'blur(8px)',
          transform: `translateY(${cardTranslateY}px)`,
          opacity: enter,
          zIndex: 10,
          boxShadow: '0 12px 32px rgba(0, 0, 0, 0.45)',
        }}
      >
        <p
          style={{
            margin: 0,
            fontSize: scene.params.fontSize || 26,
            lineHeight: 1.45,
            color: '#E2E8F0',
            fontWeight: 500,
          }}
        >
          {scene.overlays.explanationText}
        </p>
      </div>
    </div>
  );
};
