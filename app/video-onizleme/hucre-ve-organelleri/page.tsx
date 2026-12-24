'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { hucreVeOrganelleriProject } from '@/app/src/video-preview/data/hucreVeOrganelleriProject';
import { HUCRE_VE_ORGANELLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/hucre-ve-organelleri';

export default function HucreVeOrganelleriVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={hucreVeOrganelleriProject}
      sceneComponents={HUCRE_VE_ORGANELLERI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
