'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { havaOlaylariVeGunlukHayataEtkileriProject } from '@/app/src/video-preview/data/havaOlaylariVeGunlukHayataEtkileriProject';
import { HAVA_OLAYLARI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/hava-olaylari-ve-gunluk-hayata-etkileri';

export default function HavaOlaylariVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={havaOlaylariVeGunlukHayataEtkileriProject}
      sceneComponents={HAVA_OLAYLARI_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
