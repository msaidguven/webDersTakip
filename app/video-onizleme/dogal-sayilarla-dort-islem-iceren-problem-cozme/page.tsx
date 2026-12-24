'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { dogalSayilarlaDortIslemProject } from '@/app/src/video-preview/data/dogalSayilarlaDortIslemProject';
import { DOGAL_SAYILARLA_DORT_ISLEM_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/dogal-sayilarla-dort-islem-iceren-problem-cozme';

export default function DogalSayilarlaDortIslemVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={dogalSayilarlaDortIslemProject}
      sceneComponents={DOGAL_SAYILARLA_DORT_ISLEM_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
