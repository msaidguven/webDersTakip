'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { iklimSistemininBilesenVeDegiskenleriProject } from '@/app/src/video-preview/data/iklimSistemininBilesenVeDegiskenleriProject';
import { IKLIM_SISTEMININ_BILESEN_VE_DEGISKENLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/iklim-sisteminin-bilesen-ve-degiskenleri';

export default function IklimSistemininBilesenVeDegiskenleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={iklimSistemininBilesenVeDegiskenleriProject}
      sceneComponents={IKLIM_SISTEMININ_BILESEN_VE_DEGISKENLERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
