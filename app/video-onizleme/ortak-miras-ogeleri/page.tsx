'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { ortakMirasOgeleriProject } from '@/app/src/video-preview/data/ortakMirasOgeleriProject';
import { ORTAK_MIRAS_OGELERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/ortak-miras-ogeleri';

export default function OrtakMirasOgeleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={ortakMirasOgeleriProject}
      sceneComponents={ORTAK_MIRAS_OGELERI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
