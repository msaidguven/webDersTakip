import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { FotosentezScene } from './FotosentezScene';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';

export const fotosentezDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: FotosentezScene,
};
