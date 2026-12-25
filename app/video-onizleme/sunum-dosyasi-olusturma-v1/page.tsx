'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { sunumDosyasiOlusturmaV1Project } from '@/app/src/video-preview/data/sunumDosyasiOlusturmaV1Project';
import { SUNUM_DOSYASI_OLUSTURMA_V1_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/sunum-dosyasi-olusturma-v1';

export default function SunumDosyasiOlusturmaV1PreviewPage() {
  return (
    <VideoPreviewPlayer
      project={sunumDosyasiOlusturmaV1Project}
      sceneComponents={SUNUM_DOSYASI_OLUSTURMA_V1_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
