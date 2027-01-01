'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getTransitionStyle } from './sceneUtils';
import { ChapterBumper, IntroScene, OutroScene } from './components/BrandFrames';
import { Chapter1Scenes } from './components/Chapter1Scenes';
import { Chapter2Scenes } from './components/Chapter2Scenes';
import { Chapter3Scenes } from './components/Chapter3Scenes';
import { ChapterQuizScene, ChapterSummaryScene } from './components/SummaryAndQuiz';

function MeridianAmbient() {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ opacity: 0.08, mixBlendMode: 'multiply' }}
    >
      <g fill="none" stroke="#1C1917" strokeWidth="1.4">
        <path d="M -20 560 Q 160 480 280 590 T 520 740" />
        <path d="M -20 615 Q 140 535 245 630 T 460 740" />
        <circle cx="1175" cy="115" r="130" strokeDasharray="6 8" />
        <circle cx="1175" cy="115" r="90" />
      </g>
      <g fill="none" stroke="#0F766E" strokeWidth="1.2">
        <line x1="1125" y1="620" x2="1235" y2="620" />
        <line x1="1180" y1="565" x2="1180" y2="675" />
        <circle cx="1180" cy="620" r="32" />
      </g>
    </svg>
  );
}

export function UlkemizinTurkDunyasiScene(frame: VideoFrameContext) {
  const cue = frame.sentence?.cue ?? 'intro';
  const progress = frame.sentenceProgress;
  const chapterId = frame.chapterId;
  const transitionStyle = getTransitionStyle(frame.sentence?.transition, frame.cueElapsedSec);

  let content: React.ReactNode;

  if (cue === 'intro' || chapterId === 0) {
    content = <IntroScene progress={progress} frame={frame} />;
  } else if (cue === 'outro' || chapterId === 4) {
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
      default:
        content = <IntroScene progress={progress} frame={frame} />;
    }
  }

  const showAmbient =
    cue !== 'intro' &&
    cue !== 'outro' &&
    cue !== 'bumper' &&
    chapterId !== 0 &&
    chapterId !== 4;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      <div className="w-full h-full" style={transitionStyle}>
        {content}
      </div>
      {showAmbient && <MeridianAmbient />}
    </div>
  );
}
