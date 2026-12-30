'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { dikdortgeninCevreUzunluguVeAlaniProject } from '@/app/src/video-preview/data/dikdortgeninCevreUzunluguVeAlaniProject';
import { DIKDORTGENIN_CEVRE_VE_ALANI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/dikdortgenin-cevre-uzunlugu-ve-alani';

export default function DikdortgeninCevreUzunluguVeAlaniVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={dikdortgeninCevreUzunluguVeAlaniProject}
      sceneComponents={DIKDORTGENIN_CEVRE_VE_ALANI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
