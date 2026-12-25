'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { osmanliYenilikleriProject } from '@/app/src/video-preview/data/osmanliYenilikleriProject';
import { OSMANLI_YENILIKLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/osmanli-devleti-nin-uygulamaya-koydugu-yenilikler';

export default function OsmanliYenilikleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={osmanliYenilikleriProject}
      sceneComponents={OSMANLI_YENILIKLERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
    />
  );
}
