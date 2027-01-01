import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { TarimSurdurulebilirlikScene } from './TarimSurdurulebilirlikScene';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';

export const tarimSurdurulebilirlikDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: TarimSurdurulebilirlikScene,
};
