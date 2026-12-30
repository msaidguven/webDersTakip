'use client';

import React from 'react';
import { VideoPreviewPlayer } from '@/app/src/video-preview/components/VideoPreviewPlayer';
import { yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject } from '@/app/src/video-preview/data/yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject';
import { PROMPT_YAZIMI_SCENE_COMPONENTS } from '@/app/src/video-preview/scenes/yapay-zeka-araclarini-kullanma-ve-komut-prompt-yazimi';

export default function YapayZekaAraclariniKullanmaVeKomutPromptYazimiVideoPreviewPage() {
  return (
    <VideoPreviewPlayer
      project={yapayZekaAraclariniKullanmaVeKomutPromptYazimiProject}
      sceneComponents={PROMPT_YAZIMI_SCENE_COMPONENTS}
      hideStageCounter
      hideSyncBadge
      defaultShowSubtitles
      enableTransitionSfx
    />
  );
}
