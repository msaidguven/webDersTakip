'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { destekVeHareketSistemiProject } from '@/app/src/video-preview/data/destekVeHareketSistemiProject';
import { DESTEK_VE_HAREKET_SISTEMI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/destek-ve-hareket-sistemi';

export default function DestekVeHareketSistemiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={destekVeHareketSistemiProject}
      sceneComponents={DESTEK_VE_HAREKET_SISTEMI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
