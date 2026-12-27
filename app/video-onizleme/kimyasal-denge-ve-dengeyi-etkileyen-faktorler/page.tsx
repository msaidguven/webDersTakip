'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { kimyasalDengeVeDengeyiEtkileyenFaktorlerProject } from '@/app/src/video-preview/data/kimyasalDengeVeDengeyiEtkileyenFaktorlerProject';
import { KIMYASAL_DENGE_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/kimyasal-denge-ve-dengeyi-etkileyen-faktorler';

export default function KimyasalDengeVeDengeyiEtkileyenFaktorlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={kimyasalDengeVeDengeyiEtkileyenFaktorlerProject}
      sceneComponents={KIMYASAL_DENGE_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
