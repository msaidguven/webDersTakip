'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { kafirunSuresiProject } from '@/app/src/video-preview/data/kafirunSuresiProject';
import { KAFIRUN_SURESI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bir-sure-ogreniyorum-kafirun-suresi';

export default function KafirunSuresiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={kafirunSuresiProject}
      sceneComponents={KAFIRUN_SURESI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
