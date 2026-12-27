// Elle yazılmış etkileşimli dersler (704, 817, 818, 861, 881). Diğer konuların dersleri worker'ın ürettiği interactive_lessons tablosundan (hydrate.ts).
import type { LessonDefinition } from './types';
import type { LessonDefinitionV2 } from './typesV2';
import type { LessonDefinitionV3 } from './typesV3';
import type { LessonDefinitionV4Video } from './typesV4Video';
import { HAND_WRITTEN_LESSON_TOPIC_IDS } from './handWritten';
import { lesson577 } from './lessons/577';
import { lesson704 } from './lessons/704';
import { lesson751 } from './lessons/751';
import { lesson817 } from './lessons/817';
import { lesson818 } from './lessons/818';
import { lesson861 } from './lessons/861';
import { lesson881 } from './lessons/881';

export type AnyLessonDefinition = LessonDefinition | LessonDefinitionV2 | LessonDefinitionV3 | LessonDefinitionV4Video;

const LESSONS: Record<number, AnyLessonDefinition> = {
  577: lesson577,
  704: lesson704,
  751: lesson751,
  817: lesson817,
  818: lesson818,
  861: lesson861,
  881: lesson881,
};

// Worker bu konulara ders üretmez (elle yazılmış ders önceliklidir).
export const HAND_WRITTEN_TOPIC_IDS = Object.keys(LESSONS).map(Number);
// Hafif listeyle (handWritten.ts, konu sayfası kullanır) ayrışmasın.
if (HAND_WRITTEN_TOPIC_IDS.length !== HAND_WRITTEN_LESSON_TOPIC_IDS.length || HAND_WRITTEN_TOPIC_IDS.some((id) => !HAND_WRITTEN_LESSON_TOPIC_IDS.includes(id))) {
  throw new Error('interactiveLesson/handWritten.ts listesi registry.ts dersleriyle aynı olmalı');
}

export function getLessonDefinition(topicId: number): AnyLessonDefinition | null {
  return LESSONS[topicId] ?? null;
}
