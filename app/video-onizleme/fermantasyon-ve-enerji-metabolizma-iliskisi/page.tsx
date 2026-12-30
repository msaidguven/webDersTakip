'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { fermantasyonVeEnerjiMetabolizmaProject } from '@/app/src/video-preview/data/fermantasyonVeEnerjiMetabolizmaProject';
import { FERMANTASYON_VE_ENERJI_METABOLIZMA_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/fermantasyon-ve-enerji-metabolizma-iliskisi';

export default function FermantasyonVeEnerjiMetabolizmaVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={fermantasyonVeEnerjiMetabolizmaProject}
      sceneComponents={FERMANTASYON_VE_ENERJI_METABOLIZMA_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
