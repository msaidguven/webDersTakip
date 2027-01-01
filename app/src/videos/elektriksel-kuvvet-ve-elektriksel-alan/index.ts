import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { ElektrikselKuvvetScene } from './ElektrikselKuvvetScene';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';

export const elektrikselKuvvetDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: ElektrikselKuvvetScene,
};
