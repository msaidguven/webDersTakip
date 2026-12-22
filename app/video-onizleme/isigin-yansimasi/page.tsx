'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { isiginYansimasiProject } from '@/app/src/video-preview/data/isiginYansimasiProject';
import { ISIGIN_YANSIMASI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/isigin-yansimasi';

export default function IsiginYansimasiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={isiginYansimasiProject}
      sceneComponents={ISIGIN_YANSIMASI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
