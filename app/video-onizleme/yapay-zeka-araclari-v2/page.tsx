'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekaAraclariV2Project } from '@/app/src/video-preview/data/yapayZekaAraclariV2Project';
import { YAPAY_ZEKA_ARACLARI_V2_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zeka-araclari-v2';

export default function YapayZekaAraclariV2VideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekaAraclariV2Project}
      sceneComponents={YAPAY_ZEKA_ARACLARI_V2_SCENE_COMPONENTS}
    />
  );
}
