'use client';

import React from 'react';
import {
  CinematicCameraLayer,
  phraseProgress,
  type CinematicCameraPreset,
} from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { CHAPTERS } from './data';
import { BumperScene, IntroScene, OutroScene } from './components/BrandFrames';
import { QuizScene, SummaryScene } from './components/SummaryAndQuiz';
import {
  AttractRepelScene,
  DailyForcesScene,
  ElectronOriginScene,
} from './components/Chapter1Scenes';
import {
  CoulombModelScene,
  MediumAndActionReactionScene,
  TorsionBalanceScene,
} from './components/Chapter2Scenes';
import {
  DipoleFieldLinesScene,
  PointChargeFieldScene,
  TestChargeFieldScene,
} from './components/Chapter3Scenes';
import {
  FaradayApplicationsScene,
  FaradayShieldPhysicsScene,
  ParallelPlatesScene,
} from './components/Chapter4Scenes';

export function ElektrikselKuvvetScene(frame: VideoFrameContext) {
  const cue = frame.sentence?.cue ?? 'intro';
  const isFullscreenBrand = cue === 'intro' || cue === 'bumper' || cue === 'outro';
  const chapterMeta = CHAPTERS.find((c) => c.id === frame.chapterId);

  const renderContent = () => {
    switch (cue) {
      case 'intro':
        return <IntroScene frame={frame} />;
      case 'bumper':
        return <BumperScene frame={frame} />;
      case 'outro':
        return <OutroScene frame={frame} />;
      case 'summary':
        return <SummaryScene frame={frame} />;
      case 'quiz-question':
      case 'quiz-think':
      case 'quiz-answer':
        return <QuizScene frame={frame} />;

      // Bölüm 1
      case 'c1-origin':
        return <ElectronOriginScene frame={frame} />;
      case 'c1-daily':
        return <DailyForcesScene frame={frame} />;
      case 'c1-interact':
        return <AttractRepelScene frame={frame} />;

      // Bölüm 2
      case 'c2-torsion':
        return <TorsionBalanceScene frame={frame} />;
      case 'c2-model':
        return <CoulombModelScene frame={frame} />;
      case 'c2-medium':
        return <MediumAndActionReactionScene frame={frame} />;

      // Bölüm 3
      case 'c3-test':
        return <TestChargeFieldScene frame={frame} />;
      case 'c3-point':
        return <PointChargeFieldScene frame={frame} />;
      case 'c3-dipole':
        return <DipoleFieldLinesScene frame={frame} />;

      // Bölüm 4
      case 'c4-plates':
        return <ParallelPlatesScene frame={frame} />;
      case 'c4-shield':
        return <FaradayShieldPhysicsScene frame={frame} />;
      case 'c4-apps':
        return <FaradayApplicationsScene frame={frame} />;

      default:
        return <IntroScene frame={frame} />;
    }
  };

  const isContentScene =
    !isFullscreenBrand &&
    cue !== 'summary' &&
    cue !== 'quiz-question' &&
    cue !== 'quiz-think' &&
    cue !== 'quiz-answer';
  const cameraPresets: CinematicCameraPreset[] = ['zoom-in', 'pan-right', 'tracking', 'zoom-out'];
  const cameraPreset = cameraPresets[Math.max(0, frame.chapterId - 1) % cameraPresets.length] ?? 'zoom-in';
  const syncedProgress = isContentScene
    ? Math.max(frame.sentenceProgress, phraseProgress(frame, 'elektriksel', 0.15, 0.85))
    : frame.sentenceProgress;

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#DCE3EC] select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* Subtle chapter indicator pill ONLY on non-brand scenes */}
      {!isFullscreenBrand && chapterMeta && (
        <div
          className="pointer-events-none absolute z-20 inline-flex items-center rounded-full border border-[#0F172A]/16 bg-[#F8FAFC]/92 shadow-sm backdrop-blur-md"
          style={{
            top: '2.2cqw',
            right: '2.8cqw',
            gap: '0.6cqw',
            padding: '0.45cqw 1.1cqw',
          }}
        >
          <span className="rounded-full bg-[#1D4ED8]" style={{ width: '0.5cqw', height: '0.5cqw' }} />
          <span className="font-bold text-[#0F172A] tracking-wide" style={{ fontSize: 'clamp(7px, 1.05cqw, 13px)' }}>
            Bölüm {chapterMeta.id} · {chapterMeta.title}
          </span>
        </div>
      )}

      {isContentScene ? (
        <CinematicCameraLayer progress={syncedProgress} preset={cameraPreset} zoomFrom={1.0} zoomTo={1.035}>
          {renderContent()}
        </CinematicCameraLayer>
      ) : (
        renderContent()
      )}
    </div>
  );
}
