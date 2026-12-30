import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01ToolboxIntro,
  Scene02ToolTaxonomy,
  Scene03VoiceAndRecommendation,
  Scene04TextGenerators,
  Scene05ImageGenerators,
} from './Scene01To05';
import {
  Scene06TranslationControl,
  Scene07VoiceoverAndMusic,
  Scene08DataAnalysis,
  Scene09DefineNeedFirst,
  Scene10SameTopicDifferentTool,
} from './Scene06To10';
import {
  Scene11PopularVsFit,
  Scene12SixCriteria,
  Scene13EcoProject,
  Scene14ChallengeAndBridge,
} from './Scene11To14';

export const AMACA_UYGUN_YAPAY_ZEKA_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'ai-tool-selection-01': Scene01ToolboxIntro,
  'ai-tool-selection-02': Scene02ToolTaxonomy,
  'ai-tool-selection-03': Scene03VoiceAndRecommendation,
  'ai-tool-selection-04': Scene04TextGenerators,
  'ai-tool-selection-05': Scene05ImageGenerators,
  'ai-tool-selection-06': Scene06TranslationControl,
  'ai-tool-selection-07': Scene07VoiceoverAndMusic,
  'ai-tool-selection-08': Scene08DataAnalysis,
  'ai-tool-selection-09': Scene09DefineNeedFirst,
  'ai-tool-selection-10': Scene10SameTopicDifferentTool,
  'ai-tool-selection-11': Scene11PopularVsFit,
  'ai-tool-selection-12': Scene12SixCriteria,
  'ai-tool-selection-13': Scene13EcoProject,
  'ai-tool-selection-14': Scene14ChallengeAndBridge,
};
