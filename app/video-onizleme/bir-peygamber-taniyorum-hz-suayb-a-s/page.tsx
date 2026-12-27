'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { birPeygamberTaniyorumHzSuaybProject } from '@/app/src/video-preview/data/birPeygamberTaniyorumHzSuaybProject';
import { HZ_SUAYB_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bir-peygamber-taniyorum-hz-suayb-a-s';

export default function BirPeygamberTaniyorumHzSuaybVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={birPeygamberTaniyorumHzSuaybProject}
      sceneComponents={HZ_SUAYB_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
