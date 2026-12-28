'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { uzunlukOlcmeProject } from '@/app/src/video-preview/data/uzunlukOlcmeProject';
import { UZUNLUK_OLCME_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/uzunluk-olcme';

export default function UzunlukOlcmeVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={uzunlukOlcmeProject}
      sceneComponents={UZUNLUK_OLCME_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
