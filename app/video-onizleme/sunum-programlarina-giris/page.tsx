'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { sunumProgramlarinaGirisProject } from '@/app/src/video-preview/data/sunumProgramlarinaGirisProject';
import { SUNUM_PROGRAMLARINA_GIRIS_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/sunum-programlarina-giris';

export default function SunumProgramlarinaGirisVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={sunumProgramlarinaGirisProject}
      sceneComponents={SUNUM_PROGRAMLARINA_GIRIS_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
