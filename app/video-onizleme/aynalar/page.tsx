'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { aynalarProject } from '@/app/src/video-preview/data/aynalarProject';
import { AYNALAR_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/aynalar';

export default function AynalarVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={aynalarProject}
      sceneComponents={AYNALAR_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
