'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { hucreselSolunumProject } from '@/app/src/video-preview/data/hucreselSolunumProject';
import { HUCRESEL_SOLUNUM_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/hucresel-solunum';

export default function HucreselSolunumVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={hucreselSolunumProject}
      sceneComponents={HUCRESEL_SOLUNUM_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
