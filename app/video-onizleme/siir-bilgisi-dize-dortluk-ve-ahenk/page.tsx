'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { siirBilgisiDizeDortlukVeAhenkProject } from '@/app/src/video-preview/data/siirBilgisiDizeDortlukVeAhenkProject';
import { SIIR_BILGISI_DIZE_DORTLUK_VE_AHENK_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/siir-bilgisi-dize-dortluk-ve-ahenk';

export default function SiirBilgisiDizeDortlukVeAhenkVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={siirBilgisiDizeDortlukVeAhenkProject}
      sceneComponents={SIIR_BILGISI_DIZE_DORTLUK_VE_AHENK_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
