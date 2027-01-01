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
  EquationFlowScene,
  MetabolismAtpScene,
  PriestleyJarScene,
  SunToBondScene,
} from './components/Chapter1Scenes';
import {
  ChloroplastMapScene,
  PhotolysisNadphScene,
  ThylakoidEtsScene,
} from './components/Chapter2Scenes';
import {
  CalvinCycleScene,
  CalvinIntroScene,
  PgalSynthesisScene,
} from './components/Chapter3Scenes';
import {
  MeasurementFactorsScene,
  MinimumRuleBarrelScene,
  SaturationCurvesScene,
} from './components/Chapter4Scenes';

export function FotosentezScene(frame: VideoFrameContext) {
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
      case 'c1-sun-to-bond':
        return <SunToBondScene frame={frame} />;
      case 'c1-metabolism-atp':
        return <MetabolismAtpScene frame={frame} />;
      case 'c1-priestley':
        return <PriestleyJarScene frame={frame} />;
      case 'c1-equation':
        return <EquationFlowScene frame={frame} />;

      // Bölüm 2
      case 'c2-chloroplast-zoom':
        return <ChloroplastMapScene frame={frame} />;
      case 'c2-thylakoid-ets':
        return <ThylakoidEtsScene frame={frame} />;
      case 'c2-photolysis-nadph':
        return <PhotolysisNadphScene frame={frame} />;

      // Bölüm 3
      case 'c3-calvin-intro':
        return <CalvinIntroScene frame={frame} />;
      case 'c3-calvin-cycle':
        return <CalvinCycleScene frame={frame} />;
      case 'c3-pgal-synthesis':
        return <PgalSynthesisScene frame={frame} />;

      // Bölüm 4
      case 'c4-measurement-factors':
        return <MeasurementFactorsScene frame={frame} />;
      case 'c4-saturation-curves':
        return <SaturationCurvesScene frame={frame} />;
      case 'c4-minimum-rule':
        return <MinimumRuleBarrelScene frame={frame} />;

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
    ? Math.max(frame.sentenceProgress, phraseProgress(frame, 'fotosentez', 0.15, 0.85))
    : frame.sentenceProgress;

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#D7E3DB] select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* Subtle chapter indicator pill ONLY on non-brand scenes */}
      {!isFullscreenBrand && chapterMeta && (
        <div
          className="pointer-events-none absolute z-20 inline-flex items-center rounded-full border border-[#0E241E]/18 bg-[#F5F8F6]/92 shadow-sm backdrop-blur-md"
          style={{
            top: '2.2cqw',
            right: '2.8cqw',
            gap: '0.6cqw',
            padding: '0.45cqw 1.1cqw',
          }}
        >
          <span className="rounded-full bg-[#059669]" style={{ width: '0.5cqw', height: '0.5cqw' }} />
          <span className="font-bold text-[#0E241E] tracking-wide" style={{ fontSize: 'clamp(7px, 1.05cqw, 13px)' }}>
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
