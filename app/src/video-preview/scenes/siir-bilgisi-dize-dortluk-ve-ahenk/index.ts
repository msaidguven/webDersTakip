import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  PoemScene01MysteryOpening,
  PoemScene02LineDefinition,
  PoemScene03QuatrainFormation,
  PoemScene04FiveQuatrains,
} from './Scene01To04';
import {
  PoemScene05EightLinesQuestion,
  PoemScene06HarmonyDiscovery,
  PoemScene07WordRepetition,
  PoemScene08RepetitionExample,
  PoemScene09ProseComparison,
} from './Scene05To09';
import {
  PoemScene10ProseStructure,
  PoemScene11ConceptSummary,
  PoemScene12FinalKnowledgeCheck,
  PoemScene13ReflectionEnding,
} from './Scene10To13';

export const SIIR_BILGISI_DIZE_DORTLUK_VE_AHENK_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'poem-mystery-opening': PoemScene01MysteryOpening,
  'poem-line-definition': PoemScene02LineDefinition,
  'poem-quatrain-formation': PoemScene03QuatrainFormation,
  'poem-five-quatrains': PoemScene04FiveQuatrains,
  'poem-eight-lines-question': PoemScene05EightLinesQuestion,
  'poem-harmony-discovery': PoemScene06HarmonyDiscovery,
  'poem-word-repetition': PoemScene07WordRepetition,
  'poem-repetition-example': PoemScene08RepetitionExample,
  'poem-prose-comparison': PoemScene09ProseComparison,
  'poem-prose-structure': PoemScene10ProseStructure,
  'poem-concept-summary': PoemScene11ConceptSummary,
  'poem-final-knowledge-check': PoemScene12FinalKnowledgeCheck,
  'poem-reflection-ending': PoemScene13ReflectionEnding,
};
