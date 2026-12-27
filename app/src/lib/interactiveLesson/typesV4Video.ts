import type { VideoInteractiveStep } from '@/app/src/components/interactive/v2-video/basitOlaylarV2Data';

export interface LessonDefinitionV4Video {
  version: 4;
  schemaVersion: 'video-v2';
  topicId: number;
  videoSlug: string;
  topicRoute: string;
  introSummary: string;
  introOutcomes: string[];
  steps: VideoInteractiveStep[];
}

export interface HydratedLessonV4Video extends LessonDefinitionV4Video {
  topicTitle: string;
}

export function isLessonV4Video(x: unknown): x is LessonDefinitionV4Video {
  return (
    Boolean(x) &&
    typeof x === 'object' &&
    (x as { version?: unknown }).version === 4 &&
    (x as { schemaVersion?: unknown }).schemaVersion === 'video-v2'
  );
}

export function isHydratedV4Video(x: unknown): x is HydratedLessonV4Video {
  return isLessonV4Video(x);
}
