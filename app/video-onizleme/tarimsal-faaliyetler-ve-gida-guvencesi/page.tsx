'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { tarimsalFaaliyetlerProject } from '@/app/src/video-preview/data/tarimsalFaaliyetlerProject';
import { TARIMSAL_FAALIYETLER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/tarimsal-faaliyetler-ve-gida-guvencesi';

export default function TarimsalFaaliyetlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={tarimsalFaaliyetlerProject}
      sceneComponents={TARIMSAL_FAALIYETLER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
