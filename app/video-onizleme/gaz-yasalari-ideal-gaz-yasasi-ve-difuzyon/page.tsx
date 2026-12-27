'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { gazYasalariIdealGazYasasiVeDifuzyonProject } from '@/app/src/video-preview/data/gazYasalariIdealGazYasasiVeDifuzyonProject';
import { GAZ_YASALARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/gaz-yasalari-ideal-gaz-yasasi-ve-difuzyon';

export default function GazYasalariIdealGazYasasiVeDifuzyonVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={gazYasalariIdealGazYasasiVeDifuzyonProject}
      sceneComponents={GAZ_YASALARI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
