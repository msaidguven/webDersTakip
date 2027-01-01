import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';
import { YerlesmelerinKurulusuScene } from './YerlesmelerinKurulusuScene';

export const yerlesmelerinKurulusuDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: YerlesmelerinKurulusuScene,
};
