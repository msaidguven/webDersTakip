'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { turkistanVeIslamMedeniyetiProject } from '@/app/src/video-preview/data/turkistanVeIslamMedeniyetiProject';
import { TURKISTAN_VE_ISLAM_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/turkistan-da-kurulan-ilk-turk-devletlerinin-medeniyetimize-katkilari-vii-xiii-yuzyillar-arasinda-islam-medeniyetinin-insanligin-ortak-mirasina-katkilari';

export default function TurkistanVeIslamMedeniyetiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={turkistanVeIslamMedeniyetiProject}
      sceneComponents={TURKISTAN_VE_ISLAM_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
    />
  );
}
