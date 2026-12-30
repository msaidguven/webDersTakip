import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01OpeningQuestion,
  Scene02Definition,
  Scene03TechVsTool,
  Scene04SystemDevelopment,
  Scene05AlanTuring,
} from './Scene01To05';
import {
  Scene06JohnMcCarthy,
  Scene07FeiFeiLi,
  Scene08Specialization,
  Scene09Analogy,
  Scene10ComparisonActivity,
} from './Scene06To10';

export const YAPAY_ZEKA_ARACLARI_VE_GELISIMI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'ai-tools-opening-question': Scene01OpeningQuestion,
  'ai-tools-definition': Scene02Definition,
  'ai-technology-vs-tool': Scene03TechVsTool,
  'ai-system-development': Scene04SystemDevelopment,
  'alan-turing-1950': Scene05AlanTuring,
  'john-mccarthy-1956': Scene06JohnMcCarthy,
  'fei-fei-li-imagenet': Scene07FeiFeiLi,
  'ai-tools-specialization': Scene08Specialization,
  'infrastructure-appliance-analogy': Scene09Analogy,
  'ai-tools-comparison-activity': Scene10ComparisonActivity,
};
