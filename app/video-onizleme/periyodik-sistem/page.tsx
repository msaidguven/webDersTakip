'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { periyodikSistemProject } from '@/app/src/video-preview/data/periyodikSistemProject';
import { PERIYODIK_SISTEM_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/periyodik-sistem';

export default function PeriyodikSistemVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={periyodikSistemProject}
      sceneComponents={PERIYODIK_SISTEM_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
