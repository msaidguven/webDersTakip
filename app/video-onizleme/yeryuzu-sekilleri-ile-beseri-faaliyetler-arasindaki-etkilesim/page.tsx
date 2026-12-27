'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yeryuzuSekilleriVeBeseriFaaliyetlerProject } from '@/app/src/video-preview/data/yeryuzuSekilleriVeBeseriFaaliyetlerProject';
import { YERYUZU_SEKILLERI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim';

export default function YeryuzuSekilleriVeBeseriFaaliyetlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yeryuzuSekilleriVeBeseriFaaliyetlerProject}
      sceneComponents={YERYUZU_SEKILLERI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
