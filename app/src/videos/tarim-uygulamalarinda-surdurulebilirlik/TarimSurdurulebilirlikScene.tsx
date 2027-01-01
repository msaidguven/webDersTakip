'use client';

import React from 'react';
import { CinematicCameraLayer, type CinematicCameraPreset } from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getTransitionStyle } from './sceneUtils';
import { ChapterBumper, IntroScene, OutroScene } from './components/BrandFrames';
import { Chapter1Scenes } from './components/Chapter1Scenes';
import { Chapter2Scenes } from './components/Chapter2Scenes';
import { Chapter3Scenes } from './components/Chapter3Scenes';
import { Chapter4Scenes } from './components/Chapter4Scenes';
import { ChapterQuizScene, ChapterSummaryScene } from './components/SummaryAndQuiz';

function TopographicAmbient() {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ opacity: 0.085, mixBlendMode: 'multiply' }}
    >
      {/* Sol alt topoğrafik izohips eğrileri */}
      <g fill="none" stroke="#183D2E" strokeWidth="1.8">
        <path d="M -30 560 Q 120 510 220 595 T 440 740" />
        <path d="M -30 600 Q 110 552 195 628 T 370 740" />
        <path d="M -30 640 Q 95 598 168 660 T 290 740" />
      </g>

      {/* Sağ üst izohips + meridyen yayları */}
      <g fill="none" stroke="#183D2E" strokeWidth="1.6">
        <path d="M 960 -20 Q 1040 120 1160 155 T 1310 230" />
        <path d="M 1010 -20 Q 1085 100 1190 130 T 1310 185" />
        <circle cx="1180" cy="110" r="140" strokeDasharray="6 8" />
      </g>

      {/* Sağ alt hafif pusula / koordinat çizgileri */}
      <g fill="none" stroke="#183D2E" strokeWidth="1.4" opacity="0.8">
        <line x1="1120" y1="620" x2="1240" y2="620" />
        <line x1="1180" y1="560" x2="1180" y2="680" />
        <circle cx="1180" cy="620" r="38" />
      </g>
    </svg>
  );
}

export function TarimSurdurulebilirlikScene(frame: VideoFrameContext) {
  const cue = frame.sentence?.cue ?? 'intro';
  const progress = frame.sentenceProgress;
  const chapterId = frame.chapterId;
  const transitionStyle = getTransitionStyle(frame.sentence?.transition, frame.cueElapsedSec);

  let content: React.ReactNode;

  if (cue === 'intro' || chapterId === 0) {
    content = <IntroScene progress={progress} frame={frame} />;
  } else if (cue === 'outro' || chapterId === 5) {
    content = <OutroScene progress={progress} frame={frame} />;
  } else if (cue === 'bumper') {
    content = <ChapterBumper chapterId={chapterId} progress={progress} />;
  } else if (cue === 'summary') {
    content = <ChapterSummaryScene chapterId={chapterId} progress={progress} />;
  } else if (cue === 'quiz-question' || cue === 'quiz-think' || cue === 'quiz-answer') {
    content = (
      <ChapterQuizScene
        chapterId={chapterId}
        cue={cue}
        progress={progress}
        thinkElapsedSec={cue === 'quiz-think' ? frame.sentenceTimeSec : 0}
        thinkDurationSec={cue === 'quiz-think' ? frame.sentenceDurationSec : 4}
      />
    );
  } else {
    switch (chapterId) {
      case 1:
        content = <Chapter1Scenes cue={cue} progress={progress} frame={frame} />;
        break;
      case 2:
        content = <Chapter2Scenes cue={cue} progress={progress} frame={frame} />;
        break;
      case 3:
        content = <Chapter3Scenes cue={cue} progress={progress} frame={frame} />;
        break;
      case 4:
        content = <Chapter4Scenes cue={cue} progress={progress} frame={frame} />;
        break;
      default:
        content = <IntroScene progress={progress} frame={frame} />;
    }
  }

  const showAmbient =
    cue !== 'intro' &&
    cue !== 'outro' &&
    cue !== 'bumper' &&
    cue !== 'ch3-agri40' &&
    chapterId !== 0 &&
    chapterId !== 5;

  const isInteractiveContent =
    cue !== 'intro' &&
    cue !== 'outro' &&
    cue !== 'bumper' &&
    cue !== 'summary' &&
    cue !== 'quiz-question' &&
    cue !== 'quiz-think' &&
    cue !== 'quiz-answer' &&
    chapterId >= 1 &&
    chapterId <= 4;

  const cameraPresets: CinematicCameraPreset[] = ['zoom-in', 'pan-right', 'tracking', 'zoom-out'];
  const cameraPreset = cameraPresets[(chapterId - 1) % cameraPresets.length] ?? 'zoom-in';

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      <div className="w-full h-full" style={transitionStyle}>
        {isInteractiveContent ? (
          <CinematicCameraLayer progress={progress} preset={cameraPreset} zoomFrom={1.0} zoomTo={1.035}>
            {content}
          </CinematicCameraLayer>
        ) : (
          content
        )}
      </div>
      {showAmbient && <TopographicAmbient />}
    </div>
  );
}
