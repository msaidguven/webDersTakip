'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekaAraclariIleModelGelistirmeProject } from '@/app/src/video-preview/data/yapayZekaAraclariIleModelGelistirmeProject';
import { YAPAY_ZEKA_MODEL_GELISTIRME_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zeka-araclari-ile-model-gelistirme';

export default function YapayZekaModelGelistirmeVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekaAraclariIleModelGelistirmeProject}
      sceneComponents={YAPAY_ZEKA_MODEL_GELISTIRME_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
