'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { cemberselHareketProject } from '@/app/src/video-preview/data/cemberselHareketProject';
import { CEMBERSEL_HAREKET_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/cembersel-hareket';

export default function CemberselHareketVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={cemberselHareketProject}
      sceneComponents={CEMBERSEL_HAREKET_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
