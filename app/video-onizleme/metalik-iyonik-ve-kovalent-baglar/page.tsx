'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { metalikIyonikVeKovalentBaglarProject } from '@/app/src/video-preview/data/metalikIyonikVeKovalentBaglarProject';
import { METALIK_IYONIK_VE_KOVALENT_BAGLAR_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/metalik-iyonik-ve-kovalent-baglar';

export default function MetalikIyonikVeKovalentBaglarVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={metalikIyonikVeKovalentBaglarProject}
      sceneComponents={METALIK_IYONIK_VE_KOVALENT_BAGLAR_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
