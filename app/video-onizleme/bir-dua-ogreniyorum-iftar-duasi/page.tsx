'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { birDuaOgreniyorumIftarDuasiProject } from '@/app/src/video-preview/data/birDuaOgreniyorumIftarDuasiProject';
import { IFTAR_DUASI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bir-dua-ogreniyorum-iftar-duasi';

export default function BirDuaOgreniyorumIftarDuasiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={birDuaOgreniyorumIftarDuasiProject}
      sceneComponents={IFTAR_DUASI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
