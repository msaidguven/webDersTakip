'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { kategorikVeNicelVeriDagilimlariProject } from '@/app/src/video-preview/data/kategorikVeNicelVeriDagilimlariProject';
import { KATEGORIK_VE_NICEL_VERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/kategorik-ve-nicel-surekli-veri-dagilimlari';

export default function KategorikVeNicelVeriDagilimlariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={kategorikVeNicelVeriDagilimlariProject}
      sceneComponents={KATEGORIK_VE_NICEL_VERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
    />
  );
}
