'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { genetikSifreVeProteinSenteziProject } from '@/app/src/video-preview/data/genetikSifreVeProteinSenteziProject';
import { GENETIK_SIFRE_VE_PROTEIN_SENTEZI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/genetik-sifre-ve-protein-sentezi';

export default function GenetikSifreVeProteinSenteziVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={genetikSifreVeProteinSenteziProject}
      sceneComponents={GENETIK_SIFRE_VE_PROTEIN_SENTEZI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
