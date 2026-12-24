'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { sunumDosyasiOlusturmaProject } from '@/app/src/video-preview/data/sunumDosyasiOlusturmaProject';
import { SUNUM_DOSYASI_OLUSTURMA_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/sunum-dosyasi-olusturma';

export default function SunumDosyasiOlusturmaVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={sunumDosyasiOlusturmaProject}
      sceneComponents={SUNUM_DOSYASI_OLUSTURMA_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
