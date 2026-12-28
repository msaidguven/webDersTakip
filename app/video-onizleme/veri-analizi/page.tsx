'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { veriAnaliziProject } from '@/app/src/video-preview/data/veriAnaliziProject';
import { VERI_ANALIZI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/veri-analizi';

export default function VeriAnaliziVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={veriAnaliziProject}
      sceneComponents={VERI_ANALIZI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
