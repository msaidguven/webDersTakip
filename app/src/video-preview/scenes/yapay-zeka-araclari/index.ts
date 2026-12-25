import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01AiToolsIntro,
  Scene02AiToolsDefinition,
  Scene03TechnologyVsTool,
  Scene04AiDevelopmentHumanWork,
  Scene05AlanTuring,
  Scene06JohnMcCarthy,
  Scene07FeiFeiLiImageNet,
  Scene08TechnologyToolCheck,
} from './Scene01To08';
import {
  Scene09VoiceAssistants,
  Scene10RecommendationSystems,
  Scene11TextGenerators,
  Scene12ImageGenerators,
  Scene13TranslationTools,
  Scene14VoiceGenerationTools,
  Scene15MusicTools,
  Scene16DataAnalysisTools,
  Scene17ToolSelection,
  Scene18ToolSelectionCriteria,
} from './Scene09To18';
import {
  Scene19InputOutput,
  Scene20PromptDefinition,
  Scene21PromptBeforeAfter,
  Scene22PromptIteration,
  Scene23PromptSafetyCreativity,
} from './Scene19To23';
import {
  Scene24EfficiencyDefinition,
  Scene25OutputVerification,
  Scene26AiAccuracyMyth,
  Scene27HumanCreativityMyth,
} from './Scene24To27';
import {
  Scene28PrivacyProtection,
  Scene29CopyrightResponsibility,
  Scene30DeepfakeDefinition,
  Scene31Manipulation,
  Scene32DeepfakeDetection,
  Scene33AiLegalResponsibility,
  Scene34EthicsSummary,
} from './Scene28To34';
import {
  Scene35AiToolsSummary,
  Scene36QuizToolSelection,
  Scene37QuizEfficiency,
  Scene38QuizResponsibility,
  Scene39AiToolsFinal,
} from './Scene35To39';

export const YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'ai-tools-intro': Scene01AiToolsIntro,
  'ai-tools-definition': Scene02AiToolsDefinition,
  'technology-vs-tool': Scene03TechnologyVsTool,
  'ai-development-human-work': Scene04AiDevelopmentHumanWork,
  'alan-turing': Scene05AlanTuring,
  'john-mccarthy': Scene06JohnMcCarthy,
  'fei-fei-li-imagenet': Scene07FeiFeiLiImageNet,
  'technology-tool-check': Scene08TechnologyToolCheck,
  'voice-assistants': Scene09VoiceAssistants,
  'recommendation-systems': Scene10RecommendationSystems,
  'text-generators': Scene11TextGenerators,
  'image-generators': Scene12ImageGenerators,
  'translation-tools': Scene13TranslationTools,
  'voice-generation-tools': Scene14VoiceGenerationTools,
  'music-tools': Scene15MusicTools,
  'data-analysis-tools': Scene16DataAnalysisTools,
  'tool-selection': Scene17ToolSelection,
  'tool-selection-criteria': Scene18ToolSelectionCriteria,
  'input-output': Scene19InputOutput,
  'prompt-definition': Scene20PromptDefinition,
  'prompt-before-after': Scene21PromptBeforeAfter,
  'prompt-iteration': Scene22PromptIteration,
  'prompt-safety-creativity': Scene23PromptSafetyCreativity,
  'efficiency-definition': Scene24EfficiencyDefinition,
  'output-verification': Scene25OutputVerification,
  'ai-accuracy-myth': Scene26AiAccuracyMyth,
  'human-creativity-myth': Scene27HumanCreativityMyth,
  'privacy-protection': Scene28PrivacyProtection,
  'copyright-responsibility': Scene29CopyrightResponsibility,
  'deepfake-definition': Scene30DeepfakeDefinition,
  manipulation: Scene31Manipulation,
  'deepfake-detection': Scene32DeepfakeDetection,
  'ai-legal-responsibility': Scene33AiLegalResponsibility,
  'ethics-summary': Scene34EthicsSummary,
  'ai-tools-summary': Scene35AiToolsSummary,
  'quiz-tool-selection': Scene36QuizToolSelection,
  'quiz-efficiency': Scene37QuizEfficiency,
  'quiz-responsibility': Scene38QuizResponsibility,
  'ai-tools-final': Scene39AiToolsFinal,
};
