'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { kategorikVeNicelKesikliVeriDagilimlariProject } from '@/app/src/video-preview/data/kategorikVeNicelKesikliVeriDagilimlariProject';
import { KATEGORIK_VE_NICEL_KESIKLI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/kategorik-ve-nicel-kesikli-veri-dagilimlari';

export default function KategorikVeNicelKesikliVeriDagilimlariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={kategorikVeNicelKesikliVeriDagilimlariProject}
      sceneComponents={KATEGORIK_VE_NICEL_KESIKLI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
