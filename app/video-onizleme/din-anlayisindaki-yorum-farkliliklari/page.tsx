'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { dinAnlayisindakiYorumFarkliliklariProject } from '@/app/src/video-preview/data/dinAnlayisindakiYorumFarkliliklariProject';
import { DIN_ANLAYISI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/din-anlayisindaki-yorum-farkliliklari';

export default function DinAnlayisindakiYorumFarkliliklariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={dinAnlayisindakiYorumFarkliliklariProject}
      sceneComponents={DIN_ANLAYISI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
