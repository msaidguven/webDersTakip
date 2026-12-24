'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { shortSunumDosyasiVeHazirlikAsamalariProject } from '@/app/src/video-preview/data/shortSunumDosyasiVeHazirlikAsamalariProject';
import { SHORT_SUNUM_DOSYASI_VE_HAZIRLIK_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/short-sunum-dosyasi-olusturma-sunum-dosyasi-ve-hazirlik-asamalari';

export default function ShortSunumDosyasiVeHazirlikPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={shortSunumDosyasiVeHazirlikAsamalariProject}
      sceneComponents={SHORT_SUNUM_DOSYASI_VE_HAZIRLIK_SCENE_COMPONENTS}
      aspectRatio="9:16"
      defaultVoice="tr-TR-Elif:MAI-Voice-2.1"
      defaultTtsRate="+8%"
      enableTransitionSfx
      hideStageCounter
    />
  );
}
