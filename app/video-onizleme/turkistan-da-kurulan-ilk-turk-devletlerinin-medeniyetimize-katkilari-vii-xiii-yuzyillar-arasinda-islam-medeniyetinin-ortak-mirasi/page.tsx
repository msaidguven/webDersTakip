'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { turkistanOrtakMirasProject } from '@/app/src/video-preview/data/turkistanOrtakMirasProject';
import { TURKISTAN_ORTAK_MIRAS_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/turkistan-ortak-miras';

export default function TurkistanOrtakMirasVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={turkistanOrtakMirasProject}
      sceneComponents={TURKISTAN_ORTAK_MIRAS_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
    />
  );
}
