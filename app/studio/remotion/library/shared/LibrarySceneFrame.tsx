'use client';
import React from 'react';
import { SceneDefinition } from '../../../types/scenePlan';
import { CinematicCameraRig } from '../../components/CinematicCameraRig';
import { DocumentaryShell } from '../../components/DocumentaryShell';

export interface LibrarySceneFrameProps {
  scene: SceneDefinition;
  chapterIndex?: number;
  totalChapters?: number;
  chapterLabel: string;
  accentColor: string;
  theme?: 'dark' | 'light' | 'balanced';
  eyebrow: string;
  title?: string;
  subtitle?: string;
  bottomBanner?: string;
  backgroundGradient?: string;
  children: React.ReactNode;
}

/**
 * Fen Bilimleri ve Matematik v2 sahneleri için ortak DocumentaryShell + CinematicCameraRig
 * çerçevesi. 1920×1080 güvenli alan sınırlarını (top >= 100px, bottom >= 90px, sides >= 72px) korur.
 */
export const LibrarySceneFrame: React.FC<LibrarySceneFrameProps> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
  chapterLabel,
  accentColor,
  theme = 'dark',
  eyebrow,
  title,
  subtitle,
  bottomBanner,
  backgroundGradient,
  children,
}) => {
  const isLight = theme === 'light' || theme === 'balanced';
  const resolvedTitle = title || scene.overlays.titleText;
  const resolvedSubtitle = subtitle ?? scene.overlays.explanationText;

  return (
    <DocumentaryShell
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel={chapterLabel}
      accentColor={accentColor}
      theme={theme}
    >
      <CinematicCameraRig
        camera={scene.camera}
        keyframes={scene.cameraTimeline}
        audio={scene.sceneAudio}
        scene={scene}
        clampToStageBounds={true}
        transitionIn={scene.transitionIn || 'crossfade'}
        transitionOut={scene.transitionOut || 'crossfade'}
        accentColor={accentColor}
        theme={theme}
      >
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background:
              backgroundGradient ||
              (isLight
                ? 'radial-gradient(circle at 50% 35%, #FFFFFF 0%, #F1F5F9 68%, #E2E8F0 100%)'
                : 'radial-gradient(circle at 50% 32%, #0F2342 0%, #060E20 65%, #030712 100%)'),
          }}
        />

        {/* Subtle scientific grid */}
        <svg
          width="1920"
          height="1080"
          viewBox="0 0 1920 1080"
          style={{ position: 'absolute', inset: 0, pointerEvents: 'none', opacity: isLight ? 0.35 : 0.16 }}
        >
          <defs>
            <pattern id={`grid-${scene.id}`} width="60" height="60" patternUnits="userSpaceOnUse">
              <path
                d="M 60 0 L 0 0 0 60"
                fill="none"
                stroke={isLight ? '#CBD5E1' : '#334155'}
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="1920" height="1080" fill={`url(#grid-${scene.id})`} />
        </svg>

        {/* Header */}
        <div
          style={{
            position: 'absolute',
            top: 86,
            left: 76,
            right: 76,
            zIndex: 15,
            pointerEvents: 'none',
          }}
        >
          <div
            style={{
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: accentColor,
            }}
          >
            {eyebrow}
          </div>
          <h2
            style={{
              margin: '6px 0 0',
              fontSize: resolvedTitle.length > 52 ? 36 : 42,
              fontWeight: 900,
              lineHeight: 1.15,
              color: isLight ? '#0F172A' : '#F8FAFC',
              maxWidth: 1520,
            }}
          >
            {resolvedTitle}
          </h2>
          {resolvedSubtitle && (
            <p
              style={{
                margin: '8px 0 0',
                fontSize: 19,
                fontWeight: 500,
                lineHeight: 1.4,
                color: isLight ? '#475569' : '#CBD5E1',
                maxWidth: 1340,
              }}
            >
              {resolvedSubtitle}
            </p>
          )}
        </div>

        {/* Main stage */}
        <div style={{ position: 'absolute', inset: 0, zIndex: 10 }}>{children}</div>

        {/* Optional bottom pedagogical banner */}
        {bottomBanner && (
          <div
            style={{
              position: 'absolute',
              left: 76,
              right: 76,
              bottom: 84,
              padding: '12px 24px',
              borderRadius: 14,
              background: isLight ? 'rgba(255,255,255,0.92)' : 'rgba(15, 23, 42, 0.86)',
              border: `1px solid ${accentColor}55`,
              color: isLight ? '#0F172A' : '#F1F5F9',
              fontSize: 19,
              fontWeight: 600,
              zIndex: 20,
              boxShadow: '0 8px 24px rgba(2, 6, 23, 0.18)',
            }}
          >
            {bottomBanner}
          </div>
        )}
      </CinematicCameraRig>
    </DocumentaryShell>
  );
};
