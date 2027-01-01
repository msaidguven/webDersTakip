'use client';

import React from 'react';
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
      style={{ opacity: 0.08, mixBlendMode: 'multiply' }}
    >
      <g fill="none" stroke="#0F2620" strokeWidth="1.6">
        <path d="M -30 560 Q 120 510 220 595 T 440 740" />
        <path d="M -30 605 Q 110 558 195 632 T 370 740" />
        <path d="M -30 650 Q 95 604 168 666 T 290 740" />
      </g>
      <g fill="none" stroke="#0F2620" strokeWidth="1.5">
        <path d="M 970 -20 Q 1050 115 1170 150 T 1310 220" />
        <path d="M 1020 -20 Q 1095 95 1200 125 T 1310 180" />
        <circle cx="1185" cy="110" r="135" strokeDasharray="6 8" />
      </g>
      <g fill="none" stroke="#0F2620" strokeWidth="1.3">
        <line x1="1125" y1="620" x2="1245" y2="620" />
        <line x1="1185" y1="560" x2="1185" y2="680" />
        <circle cx="1185" cy="620" r="36" />
      </g>
    </svg>
  );
}

export function YerlesmelerinKurulusuScene(frame: VideoFrameContext) {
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
    chapterId !== 0 &&
    chapterId !== 5;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      <div className="w-full h-full" style={transitionStyle}>
        {content}
      </div>
      {showAmbient && <TopographicAmbient />}
    </div>
  );
}
