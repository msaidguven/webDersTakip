'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { iklimTurleriProject } from '@/app/src/video-preview/data/iklimTurleriProject';
import { IKLIM_TURLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/iklim-turleri';

export default function IklimTurleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={iklimTurleriProject}
      sceneComponents={IKLIM_TURLERI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
