'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { hacVeKurbanKulturProject } from '@/app/src/video-preview/data/hacVeKurbanKulturProject';
import { HAC_KURBAN_KULTUR_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/hac-ve-kurban-ibadetinin-kulturumuze-yansimalari';

export default function HacVeKurbanKulturVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={hacVeKurbanKulturProject}
      sceneComponents={HAC_KURBAN_KULTUR_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
