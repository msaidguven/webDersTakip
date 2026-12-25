'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { orucIbadetininInsanaKazandirdiklariProject } from '@/app/src/video-preview/data/orucIbadetininInsanaKazandirdiklariProject';
import { ORUC_IBADETI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/oruc-ibadetinin-insana-kazandirdiklari';

export default function OrucIbadetininInsanaKazandirdiklariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={orucIbadetininInsanaKazandirdiklariProject}
      sceneComponents={ORUC_IBADETI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
