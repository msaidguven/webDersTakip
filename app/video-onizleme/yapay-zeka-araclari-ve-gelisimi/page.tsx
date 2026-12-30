'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekaAraclariVeGelisimiProject } from '@/app/src/video-preview/data/yapayZekaAraclariVeGelisimiProject';
import { YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zeka-araclari-ve-gelisimi';

export default function YapayZekaAraclariVeGelisimiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekaAraclariVeGelisimiProject}
      sceneComponents={YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
