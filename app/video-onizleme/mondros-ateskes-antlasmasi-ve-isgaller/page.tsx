'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { mondrosAteskesProject } from '@/app/src/video-preview/data/mondrosAteskesProject';
import { MONDROS_ATESKES_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/mondros-ateskes-antlasmasi-ve-isgaller';

export default function MondrosAteskesVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={mondrosAteskesProject}
      sceneComponents={MONDROS_ATESKES_SCENE_COMPONENTS}
    />
  );
}
