'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { maunSuresiProject } from '@/app/src/video-preview/data/maunSuresiProject';
import { MAUN_SURESI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bir-sure-taniyorum-maun-suresi-ve-anlami';

export default function MaunSuresiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={maunSuresiProject}
      sceneComponents={MAUN_SURESI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
