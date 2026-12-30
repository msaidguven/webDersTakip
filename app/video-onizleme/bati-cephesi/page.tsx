'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { batiCephesiProject } from '@/app/src/video-preview/data/batiCephesiProject';
import { BATI_CEPHESI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bati-cephesi';

export default function BatiCephesiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={batiCephesiProject}
      sceneComponents={BATI_CEPHESI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
