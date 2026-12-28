'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { sevrAntlasmasiVeTepkilerProject } from '@/app/src/video-preview/data/sevrAntlasmasiVeTepkilerProject';
import { SEVR_ANTLASMASI_VE_TEPKILER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/sevr-antlasmasi-ve-tepkiler';

export default function SevrAntlasmasiVeTepkilerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={sevrAntlasmasiVeTepkilerProject}
      sceneComponents={SEVR_ANTLASMASI_VE_TEPKILER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
