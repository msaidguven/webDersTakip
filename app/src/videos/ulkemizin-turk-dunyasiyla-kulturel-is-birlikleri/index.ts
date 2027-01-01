import type { VideoLessonDefinition } from '@/app/src/video-core/types';
import { CHAPTERS, SENTENCES, VIDEO_META } from './data';
import { UlkemizinTurkDunyasiScene } from './UlkemizinTurkDunyasiScene';

export const ulkemizinTurkDunyasiDefinition: VideoLessonDefinition = {
  ...VIDEO_META,
  chapters: CHAPTERS,
  sentences: SENTENCES,
  SceneComponent: UlkemizinTurkDunyasiScene,
};
