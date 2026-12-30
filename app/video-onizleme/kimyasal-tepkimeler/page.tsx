'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { kimyasalTepkimelerProject } from '@/app/src/video-preview/data/kimyasalTepkimelerProject';
import { KIMYASAL_TEPKIMELER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/kimyasal-tepkimeler';

export default function KimyasalTepkimelerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={kimyasalTepkimelerProject}
      sceneComponents={KIMYASAL_TEPKIMELER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
