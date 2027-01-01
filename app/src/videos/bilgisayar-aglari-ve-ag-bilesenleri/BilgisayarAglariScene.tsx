'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getTransitionStyle } from './sceneUtils';
import { ChapterBumper, IntroScene, OutroScene } from './components/BrandFrames';
import { Chapter1Scenes } from './components/Chapter1Scenes';
import { Chapter2Scenes } from './components/Chapter2Scenes';
import { Chapter3Scenes } from './components/Chapter3Scenes';
import { Chapter4Scenes } from './components/Chapter4Scenes';
import { Chapter5Scenes } from './components/Chapter5Scenes';
import { Chapter6Scenes } from './components/Chapter6Scenes';
import { ChapterQuizScene, ChapterSummaryScene } from './components/SummaryAndQuiz';

function DigitalCircuitAmbient() {
  return (
    <svg
      viewBox="0 0 1280 720"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      style={{ opacity: 0.1, mixBlendMode: 'multiply' }}
    >
      <defs>
        <pattern id="ba-pcb-dots" width="40" height="40" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.2" fill="#0F2942" />
        </pattern>
      </defs>

      {/* İnce teknik nokta ızgarası */}
      <rect width="1280" height="720" fill="url(#ba-pcb-dots)" opacity="0.55" />

      {/* Sol alt PCB devre izleri (merkezi boş bırakır) */}
      <g fill="none" stroke="#0F2942" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 0 560 H 110 L 155 605 H 285" />
        <path d="M 0 605 H 78 L 122 648 H 345 L 385 688 H 490" />
        <path d="M 48 720 V 645 L 88 605" />
        <circle cx="285" cy="605" r="5" fill="#0F2942" />
        <circle cx="490" cy="688" r="5" fill="#0F2942" />
        <circle cx="155" cy="605" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Sağ üst PCB devre izleri */}
      <g fill="none" stroke="#0F2942" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 1280 145 H 1140 L 1095 190 H 985" />
        <path d="M 1280 188 H 1190 L 1145 232 H 1060" />
        <path d="M 1195 0 V 96 L 1150 145" />
        <circle cx="985" cy="190" r="5" fill="#0F2942" />
        <circle cx="1060" cy="232" r="5" fill="#0F2942" />
        <circle cx="1140" cy="145" r="3.5" fill="#FFFFFF" />
      </g>

      {/* Sağ alt ince veri yolu ve düğümler */}
      <g fill="none" stroke="#0F2942" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 1280 545 H 1125 L 1075 595 H 920" />
        <path d="M 1280 590 H 1175 L 1125 640 H 995" />
        <circle cx="920" cy="595" r="4.5" fill="#0F2942" />
        <circle cx="995" cy="640" r="4.5" fill="#0F2942" />
      </g>

      {/* Sol üst köşe mikro devre izi */}
      <g fill="none" stroke="#0F2942" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" opacity="0.75">
        <path d="M 0 185 H 52 L 88 220 V 285" />
        <circle cx="88" cy="285" r="4" fill="#0F2942" />
      </g>
    </svg>
  );
}

export function BilgisayarAglariScene(frame: VideoFrameContext) {
  const cue = frame.sentence?.cue ?? 'intro';
  const progress = frame.sentenceProgress;
  const chapterId = frame.chapterId;
  const transitionStyle = getTransitionStyle(
    frame.sentence?.transition,
    frame.cueElapsedSec,
  );

  let content: React.ReactNode;

  if (cue === 'intro' || chapterId === 0) {
    content = <IntroScene progress={progress} frame={frame} />;
  } else if (cue === 'outro' || chapterId === 7) {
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
      case 5:
        content = <Chapter5Scenes cue={cue} progress={progress} frame={frame} />;
        break;
      case 6:
        content = <Chapter6Scenes cue={cue} progress={progress} frame={frame} />;
        break;
      default:
        content = <IntroScene progress={progress} frame={frame} />;
    }
  }

  const showAmbientCircuit =
    cue !== 'intro' && cue !== 'outro' && cue !== 'bumper' && chapterId !== 0 && chapterId !== 7;

  return (
    <div
      className="relative w-full h-full overflow-hidden"
      style={{ containerType: 'inline-size' }}
    >
      <div className="w-full h-full" style={transitionStyle}>
        {content}
      </div>
      {showAmbientCircuit && <DigitalCircuitAmbient />}
    </div>
  );
}
