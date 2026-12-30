'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { birDuaOgreniyorumTahiyyatDuasiProject } from '@/app/src/video-preview/data/birDuaOgreniyorumTahiyyatDuasiProject';
import { TAHIYYAT_DUASI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/bir-dua-ogreniyorum-tahiyyat-duasi';

export default function BirDuaOgreniyorumTahiyyatDuasiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={birDuaOgreniyorumTahiyyatDuasiProject}
      sceneComponents={TAHIYYAT_DUASI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
