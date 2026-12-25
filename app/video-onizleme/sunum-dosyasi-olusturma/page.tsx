'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { sunumDosyasiOlusturmaV21Project } from '@/app/src/video-preview/data/sunumDosyasiOlusturmaV21Project';
import { SUNUM_DOSYASI_OLUSTURMA_V21_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/sunum-dosyasi-olusturma-v21';

export default function SunumDosyasiOlusturmaVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={sunumDosyasiOlusturmaV21Project}
      sceneComponents={SUNUM_DOSYASI_OLUSTURMA_V21_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
