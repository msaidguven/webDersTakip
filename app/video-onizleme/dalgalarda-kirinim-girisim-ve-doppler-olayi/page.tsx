'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { dalgalardaKirinimGirisimVeDopplerOlayiProject } from '@/app/src/video-preview/data/dalgalardaKirinimGirisimVeDopplerOlayiProject';
import { DALGALARDA_KIRINIM_GIRISIM_DOPPLER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/dalgalarda-kirinim-girisim-ve-doppler-olayi';

export default function DalgalardaKirinimGirisimVeDopplerOlayiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={dalgalardaKirinimGirisimVeDopplerOlayiProject}
      sceneComponents={DALGALARDA_KIRINIM_GIRISIM_DOPPLER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
