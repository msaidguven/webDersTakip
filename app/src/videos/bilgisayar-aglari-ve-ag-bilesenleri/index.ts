import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { BilgisayarAglariScene } from './BilgisayarAglariScene';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';

export const bilgisayarAglariDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: BilgisayarAglariScene,
};
