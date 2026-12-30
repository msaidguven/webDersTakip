'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { solunumSistemiProject } from '@/app/src/video-preview/data/solunumSistemiProject';
import { SOLUNUM_SISTEMI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/solunum-sistemi';

export default function SolunumSistemiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={solunumSistemiProject}
      sceneComponents={SOLUNUM_SISTEMI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
