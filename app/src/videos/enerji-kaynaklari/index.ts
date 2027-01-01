import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { EnerjiKaynaklariScene } from './EnerjiKaynaklariScene';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';

export const enerjiKaynaklariDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: EnerjiKaynaklariScene,
};
