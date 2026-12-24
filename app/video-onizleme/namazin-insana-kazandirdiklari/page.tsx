'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { namazinInsanaKazandirdiklariProject } from '@/app/src/video-preview/data/namazinInsanaKazandirdiklariProject';
import { NAMAZIN_INSANA_KAZANDIRDIKLARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/namazin-insana-kazandirdiklari';

export default function NamazinInsanaKazandirdiklariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={namazinInsanaKazandirdiklariProject}
      sceneComponents={NAMAZIN_INSANA_KAZANDIRDIKLARI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
