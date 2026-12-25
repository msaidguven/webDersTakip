'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { bilgisayarAglariVeAgBilesenleriProject } from '@/app/src/video-preview/data/bilgisayarAglariVeAgBilesenleriProject';
import { BILGISAYAR_AGLARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bilgisayar-aglari-ve-ag-bilesenleri';

export default function BilgisayarAglariVeAgBilesenleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={bilgisayarAglariVeAgBilesenleriProject}
      sceneComponents={BILGISAYAR_AGLARI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
