'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { sunumDosyasiOlusturmaV4Project } from '@/app/src/video-preview/data/sunumDosyasiOlusturmaV4Project';
import { SUNUM_DOSYASI_OLUSTURMA_V4_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/sunum-dosyasi-olusturma-v4';

export default function SunumDosyasiOlusturmaV4PreviewPage() {
  return (
    <VideoPreviewPlayer
      project={sunumDosyasiOlusturmaV4Project}
      sceneComponents={SUNUM_DOSYASI_OLUSTURMA_V4_SCENE_COMPONENTS}
      defaultVoice="gemini:Kore"
      enableTransitionSfx
      hideStageCounter
    />
  );
}
