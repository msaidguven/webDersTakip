'use client';
import React from 'react';
import { Composition } from 'remotion';
import { DEFAULT_REFLECTION_PROJECT } from '../data/defaultReflectionProject';
import { StudioProject } from '../types/scenePlan';
import { ReflectionVideo, ReflectionVideoProps } from './ReflectionVideo';

export function computeTotalDurationSec(project: StudioProject): number {
  const scenesEnd = project.scenes.reduce(
    (max, s) => Math.max(max, s.startTime + s.duration),
    1
  );
  const audioDur = project.audio.durationInSeconds || 0;
  return Math.max(scenesEnd, audioDur, 1);
}

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="DersTakipReflectionVideo"
      component={ReflectionVideo}
      durationInFrames={Math.round(computeTotalDurationSec(DEFAULT_REFLECTION_PROJECT) * 30)}
      fps={30}
      width={1920}
      height={1080}
      defaultProps={{
        studioProject: DEFAULT_REFLECTION_PROJECT,
      }}
      calculateMetadata={({ props }) => {
        const p = props as unknown as ReflectionVideoProps;
        const sp = p.studioProject ?? DEFAULT_REFLECTION_PROJECT;
        const fps = sp.project.fps || 30;
        const totalSec = computeTotalDurationSec(sp);
        return {
          durationInFrames: Math.max(1, Math.round(totalSec * fps)),
          fps,
          width: sp.project.width || 1920,
          height: sp.project.height || 1080,
        };
      }}
    />
  );
};
