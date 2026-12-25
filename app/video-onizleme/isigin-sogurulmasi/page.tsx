'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { isiginSogurulmasiProject } from '@/app/src/video-preview/data/isiginSogurulmasiProject';
import { ISIGIN_SOGURULMASI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/isigin-sogurulmasi';

export default function IsiginSogurulmasiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={isiginSogurulmasiProject}
      sceneComponents={ISIGIN_SOGURULMASI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
