'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { doguVeGuneyCepheleriProject } from '@/app/src/video-preview/data/doguVeGuneyCepheleriProject';
import { DOGU_VE_GUNEY_CEPHELERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/dogu-ve-guney-cepheleri';

export default function DoguVeGuneyCepheleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={doguVeGuneyCepheleriProject}
      sceneComponents={DOGU_VE_GUNEY_CEPHELERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
