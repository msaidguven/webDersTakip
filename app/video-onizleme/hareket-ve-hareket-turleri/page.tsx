'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { hareketVeHareketTurleriProject } from '@/app/src/video-preview/data/hareketVeHareketTurleriProject';
import { HAREKET_VE_HAREKET_TURLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/hareket-ve-hareket-turleri';

export default function HareketVeHareketTurleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={hareketVeHareketTurleriProject}
      sceneComponents={HAREKET_VE_HAREKET_TURLERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
