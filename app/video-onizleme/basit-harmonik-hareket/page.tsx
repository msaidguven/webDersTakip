'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { basitHarmonikHareketProject } from '@/app/src/video-preview/data/basitHarmonikHareketProject';
import { BASIT_HARMONIK_HAREKET_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/basit-harmonik-hareket';

export default function BasitHarmonikHareketVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={basitHarmonikHareketProject}
      sceneComponents={BASIT_HARMONIK_HAREKET_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
