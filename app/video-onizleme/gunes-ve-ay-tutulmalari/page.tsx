'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { gunesVeAyTutulmalariProject } from '@/app/src/video-preview/data/gunesVeAyTutulmalariProject';
import { GUNES_VE_AY_TUTULMALARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/gunes-ve-ay-tutulmalari';

export default function GunesVeAyTutulmalariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={gunesVeAyTutulmalariProject}
      sceneComponents={GUNES_VE_AY_TUTULMALARI_SCENE_COMPONENTS}
      defaultVoice="tr-TR-Grant:MAI-Voice-2.1"
      hideStageCounter
    />
  );
}
