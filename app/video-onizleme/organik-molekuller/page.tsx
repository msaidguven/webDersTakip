'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { organikMolekullerProject } from '@/app/src/video-preview/data/organikMolekullerProject';
import { ORGANIK_MOLEKULLER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/organik-molekuller';

export default function OrganikMolekullerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={organikMolekullerProject}
      sceneComponents={ORGANIK_MOLEKULLER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
