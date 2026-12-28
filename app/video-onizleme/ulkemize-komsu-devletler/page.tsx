'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { ulkemizeKomsuDevletlerProject } from '@/app/src/video-preview/data/ulkemizeKomsuDevletlerProject';
import { ULKEMIZE_KOMSU_DEVLETLER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/ulkemize-komsu-devletler';

export default function UlkemizeKomsuDevletlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={ulkemizeKomsuDevletlerProject}
      sceneComponents={ULKEMIZE_KOMSU_DEVLETLER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
