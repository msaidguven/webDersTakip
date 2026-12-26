'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { fizikselVeKimyasalDegisimlerProject } from '@/app/src/video-preview/data/fizikselVeKimyasalDegisimlerProject';
import { FIZIKSEL_VE_KIMYASAL_DEGISIMLER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/fiziksel-ve-kimyasal-degisimler';

export default function FizikselVeKimyasalDegisimlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={fizikselVeKimyasalDegisimlerProject}
      sceneComponents={FIZIKSEL_VE_KIMYASAL_DEGISIMLER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
