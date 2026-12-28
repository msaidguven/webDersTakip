'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { denetleyiciVeDuzenleyiciSistemlerProject } from '@/app/src/video-preview/data/denetleyiciVeDuzenleyiciSistemlerProject';
import { DENETLEYICI_VE_DUZENLEYICI_SISTEMLER_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/denetleyici-ve-duzenleyici-sistemler';

export default function DenetleyiciVeDuzenleyiciSistemlerVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={denetleyiciVeDuzenleyiciSistemlerProject}
      sceneComponents={DENETLEYICI_VE_DUZENLEYICI_SISTEMLER_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
