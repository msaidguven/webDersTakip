import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01AiToolsIntro,
  Scene02AiToolsDefinition,
  Scene03TechnologyVsTool,
  Scene04AlanTuring,
  Scene05JohnMcCarthy,
  Scene06FeiFeiLi,
} from './Scene01To06';
import {
  Scene07ToolSelection,
  Scene08VoiceAssistants,
  Scene09RecommendationSystems,
  Scene10TextImageGenerators,
  Scene11TranslationTools,
  Scene12AudioMusicTools,
  Scene13DataAnalysisTools,
} from './Scene07To13';
import {
  Scene14SelectionCriteria,
  Scene15InputOutput,
  Scene16PromptDefinition,
  Scene17PromptStructure,
  Scene18PromptRefinement,
  Scene19PromptPrivacy,
} from './Scene14To19';
import {
  Scene20HumanCreativity,
  Scene21Efficiency,
  Scene22OutputVerification,
  Scene23AiMistakes,
  Scene24HumanAiCollaboration,
  Scene25PrivacySecurity,
  Scene26Copyright,
} from './Scene20To26';
import {
  Scene27Deepfake,
  Scene28Manipulation,
  Scene29DeepfakeDetection,
  Scene30AiLaw,
  Scene31ResponsibilityExample,
  Scene32ProjectCompletion,
  Scene33LessonSummary,
} from './Scene27To33';
import {
  Scene34QuizToolSelection,
  Scene35QuizPrompt,
  Scene36QuizEfficiency,
  Scene37QuizEthics,
  Scene38FinalDiscussion,
} from './Scene34To38';

export const YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'ai-tools-intro': Scene01AiToolsIntro,
  'ai-tools-definition': Scene02AiToolsDefinition,
  'technology-vs-tool': Scene03TechnologyVsTool,
  'alan-turing': Scene04AlanTuring,
  'john-mccarthy': Scene05JohnMcCarthy,
  'fei-fei-li': Scene06FeiFeiLi,
  'tool-selection': Scene07ToolSelection,
  'voice-assistants': Scene08VoiceAssistants,
  'recommendation-systems': Scene09RecommendationSystems,
  'text-image-generators': Scene10TextImageGenerators,
  'translation-tools': Scene11TranslationTools,
  'audio-music-tools': Scene12AudioMusicTools,
  'data-analysis-tools': Scene13DataAnalysisTools,
  'selection-criteria': Scene14SelectionCriteria,
  'input-output': Scene15InputOutput,
  'prompt-definition': Scene16PromptDefinition,
  'prompt-structure': Scene17PromptStructure,
  'prompt-refinement': Scene18PromptRefinement,
  'prompt-privacy': Scene19PromptPrivacy,
  'human-creativity': Scene20HumanCreativity,
  efficiency: Scene21Efficiency,
  'output-verification': Scene22OutputVerification,
  'ai-mistakes': Scene23AiMistakes,
  'human-ai-collaboration': Scene24HumanAiCollaboration,
  'privacy-security': Scene25PrivacySecurity,
  copyright: Scene26Copyright,
  deepfake: Scene27Deepfake,
  manipulation: Scene28Manipulation,
  'deepfake-detection': Scene29DeepfakeDetection,
  'ai-law': Scene30AiLaw,
  'responsibility-example': Scene31ResponsibilityExample,
  'project-completion': Scene32ProjectCompletion,
  'lesson-summary': Scene33LessonSummary,
  'quiz-tool-selection': Scene34QuizToolSelection,
  'quiz-prompt': Scene35QuizPrompt,
  'quiz-efficiency': Scene36QuizEfficiency,
  'quiz-ethics': Scene37QuizEthics,
  'final-discussion': Scene38FinalDiscussion,
};
