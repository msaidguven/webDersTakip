'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekadaVerininRoluProject } from '@/app/src/video-preview/data/yapayZekadaVerininRoluProject';
import { YAPAY_ZEKADA_VERININ_ROLU_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zekada-verinin-rolu';

export default function YapayZekadaVerininRoluVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekadaVerininRoluProject}
      sceneComponents={YAPAY_ZEKADA_VERININ_ROLU_SCENE_COMPONENTS}
    />
  );
}
