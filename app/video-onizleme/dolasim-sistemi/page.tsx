'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { dolasimSistemiProject } from '@/app/src/video-preview/data/dolasimSistemiProject';
import { DOLASIM_SISTEMI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/dolasim-sistemi';

export default function DolasimSistemiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={dolasimSistemiProject}
      sceneComponents={DOLASIM_SISTEMI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
