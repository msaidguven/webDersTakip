'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { unluSesOlaylariProject } from '@/app/src/video-preview/data/unluSesOlaylariProject';
import { UNLU_SES_OLAYLARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/unlu-ses-olaylari-unlu-dusmesi-daralmasi-ve-turemesi';

export default function UnluSesOlaylariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={unluSesOlaylariProject}
      sceneComponents={UNLU_SES_OLAYLARI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
