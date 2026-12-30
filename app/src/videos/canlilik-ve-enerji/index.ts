import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { CanlilikVeEnerjiScene } from './CanlilikVeEnerjiScene';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';

export const canlilikVeEnerjiDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: CanlilikVeEnerjiScene,
};
