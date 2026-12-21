'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekaAraclariProject } from '@/app/src/video-preview/data/yapayZekaAraclariProject';
import { YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zeka-araclari';

export default function YapayZekaAraclariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekaAraclariProject}
      sceneComponents={YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS}
    />
  );
}
