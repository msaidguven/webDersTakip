'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { islamiyetinKabuluyleDegisimlerProject } from '@/app/src/video-preview/data/islamiyetinKabuluyleDegisimlerProject';
import { ISLAMIYETIN_KABULUYLE_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/islamiyetin-kabuluyle-turklerin-sosyal-ve-kulturel-hayatlarinda-meydana-gelen-degisimler';

export default function IslamiyetinKabuluyleDegisimlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={islamiyetinKabuluyleDegisimlerProject}
      sceneComponents={ISLAMIYETIN_KABULUYLE_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
    />
  );
}
