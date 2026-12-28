'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { lisansTurleriProject } from '@/app/src/video-preview/data/lisansTurleriProject';
import { LISANS_TURLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/lisans-turleri';

export default function LisansTurleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={lisansTurleriProject}
      sceneComponents={LISANS_TURLERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
