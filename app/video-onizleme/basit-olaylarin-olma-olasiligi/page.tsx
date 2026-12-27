'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { basitOlaylarinOlmaOlasiligiProject } from '@/app/src/video-preview/data/basitOlaylarinOlmaOlasiligiProject';
import { BASIT_OLAYLARIN_OLMA_OLASILIGI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/basit-olaylarin-olma-olasiligi';

export default function BasitOlaylarinOlmaOlasiligiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={basitOlaylarinOlmaOlasiligiProject}
      sceneComponents={BASIT_OLAYLARIN_OLMA_OLASILIGI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
