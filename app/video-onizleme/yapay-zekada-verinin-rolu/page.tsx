'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekadaVerininRoluV4Project } from '@/app/src/video-preview/data/yapayZekadaVerininRoluV4Project';
import { YAPAY_ZEKADA_VERININ_ROLU_V4_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zekada-verinin-rolu-v4';

export default function YapayZekadaVerininRoluVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekadaVerininRoluV4Project}
      sceneComponents={YAPAY_ZEKADA_VERININ_ROLU_V4_SCENE_COMPONENTS}
      hideStageCounter
    />
  );
}
