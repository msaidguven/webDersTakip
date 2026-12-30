import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  DaScene01ElephantMystery,
  DaScene02WholeTruth,
  DaScene03RevelationAndUnderstanding,
  DaScene04ConstantAndVariable,
  DaScene05Reflection,
} from './Scene01To05';
import {
  DaScene06MasnaviElephant,
  DaScene07HistoricalExpansion,
  DaScene08CulturalInteraction,
  DaScene09HumanDifferences,
  DaScene10GeographyArchitecture,
} from './Scene06To10';
import {
  DaScene11TextualInterpretation,
  DaScene12SocialPoliticalEvents,
  DaScene13IslamicSciences,
  DaScene14CulturalRichness,
  DaScene15Tolerance,
} from './Scene11To15';
import {
  DaScene16LocalTraditions,
  DaScene17ThinkingQuestion,
  DaScene18Comparison,
  DaScene19Summary,
  DaScene20FinalChallenge,
} from './Scene16To20';

export const DIN_ANLAYISI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-elephant-mystery': DaScene01ElephantMystery,
  'scene-02-whole-truth': DaScene02WholeTruth,
  'scene-03-revelation-and-understanding': DaScene03RevelationAndUnderstanding,
  'scene-04-constant-and-variable': DaScene04ConstantAndVariable,
  'scene-05-reflection': DaScene05Reflection,
  'scene-06-masnavi-elephant': DaScene06MasnaviElephant,
  'scene-07-historical-expansion': DaScene07HistoricalExpansion,
  'scene-08-cultural-interaction': DaScene08CulturalInteraction,
  'scene-09-human-differences': DaScene09HumanDifferences,
  'scene-10-geography-architecture': DaScene10GeographyArchitecture,
  'scene-11-textual-interpretation': DaScene11TextualInterpretation,
  'scene-12-social-political-events': DaScene12SocialPoliticalEvents,
  'scene-13-islamic-sciences': DaScene13IslamicSciences,
  'scene-14-cultural-richness': DaScene14CulturalRichness,
  'scene-15-tolerance': DaScene15Tolerance,
  'scene-16-local-traditions': DaScene16LocalTraditions,
  'scene-17-thinking-question': DaScene17ThinkingQuestion,
  'scene-18-comparison': DaScene18Comparison,
  'scene-19-summary': DaScene19Summary,
  'scene-20-final-challenge': DaScene20FinalChallenge,
};
