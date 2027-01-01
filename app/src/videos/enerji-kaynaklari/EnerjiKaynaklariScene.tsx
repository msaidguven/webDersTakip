'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { getTransitionStyle } from '@/app/src/video-core/motion';
import { CHAPTERS } from './data';
import { BumperScene, IntroScene, OutroScene } from './components/BrandFrames';
import { QuizScene, SummaryScene } from './components/SummaryAndQuiz';
import {
  GreenhouseScene,
  NonRenewableSourcesScene,
  TimescaleScene,
} from './components/Chapter1Scenes';
import {
  CezeriScene,
  NatureFlowScene,
  RenewableTypesScene,
} from './components/Chapter2Scenes';
import {
  SunOriginScene,
  TurbineChainScene,
} from './components/Chapter3Scenes';
import {
  EfficiencyAndInsulationScene,
  EnergyLabelScene,
  RegenerativeBrakingScene,
} from './components/Chapter4Scenes';

export function EnerjiKaynaklariScene(frame: VideoFrameContext) {
  const cue = frame.sentence?.cue ?? 'intro';
  const isFullscreenBrand = cue === 'intro' || cue === 'bumper' || cue === 'outro';
  const isDarkScene = cue === 'c1-greenhouse';
  const chapterMeta = CHAPTERS.find((c) => c.id === frame.chapterId);
  const transitionStyle = getTransitionStyle(frame.sentence?.transition, frame.cueElapsedSec);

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
      case 'c1-timescale':
        return <TimescaleScene frame={frame} />;
      case 'c1-sources':
        return <NonRenewableSourcesScene frame={frame} />;
      case 'c1-greenhouse':
        return <GreenhouseScene frame={frame} />;

      // Bölüm 2
      case 'c2-nature-flow':
        return <NatureFlowScene frame={frame} />;
      case 'c2-types':
        return <RenewableTypesScene frame={frame} />;
      case 'c2-cezeri':
        return <CezeriScene frame={frame} />;

      // Bölüm 3
      case 'c3-sun-origin':
        return <SunOriginScene frame={frame} />;
      case 'c3-turbine-chain':
        return <TurbineChainScene frame={frame} />;

      // Bölüm 4
      case 'c4-efficiency':
        return <EfficiencyAndInsulationScene frame={frame} />;
      case 'c4-label-a':
        return <EnergyLabelScene frame={frame} />;
      case 'c4-regen':
        return <RegenerativeBrakingScene frame={frame} />;

      default:
        return <IntroScene frame={frame} />;
    }
  };

  return (
    <div
      className="relative w-full h-full overflow-hidden bg-[#DCE3EC] select-none"
      style={{ containerType: 'inline-size' }}
    >
      {/* Bölüm rozeti yalnızca içerik, özet ve soru sahnelerinde gösterilir */}
      {!isFullscreenBrand && chapterMeta && (
        <div
          className="pointer-events-none absolute z-20 inline-flex items-center rounded-full border shadow-sm backdrop-blur-md"
          style={{
            top: '2.1cqw',
            right: '2.8cqw',
            gap: '0.55cqw',
            padding: '0.42cqw 1.1cqw',
            backgroundColor: isDarkScene ? 'rgba(15, 23, 42, 0.85)' : 'rgba(248, 250, 252, 0.92)',
            borderColor: isDarkScene ? 'rgba(148, 163, 184, 0.35)' : 'rgba(15, 23, 42, 0.16)',
          }}
        >
          <span
            className="rounded-full"
            style={{
              width: '0.48cqw',
              height: '0.48cqw',
              backgroundColor: isDarkScene ? '#FBBF24' : '#1D4ED8',
            }}
          />
          <span
            className="font-bold tracking-wide"
            style={{
              fontSize: 'clamp(7px, 1.02cqw, 13px)',
              color: isDarkScene ? '#F8FAFC' : '#0F172A',
            }}
          >
            Bölüm {chapterMeta.id} · {chapterMeta.title}
          </span>
        </div>
      )}

      <div className="w-full h-full" style={transitionStyle}>
        {renderContent()}
      </div>
    </div>
  );
}
