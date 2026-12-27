'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { mekanikEnerjiProject } from '@/app/src/video-preview/data/mekanikEnerjiProject';
import { MEKANIK_ENERJI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/mekanik-enerji';

export default function MekanikEnerjiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={mekanikEnerjiProject}
      sceneComponents={MEKANIK_ENERJI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
