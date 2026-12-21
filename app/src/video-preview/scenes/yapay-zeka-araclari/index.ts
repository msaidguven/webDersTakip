import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01HookIntro,
  Scene02WhatIsAiTool,
  Scene03TechVsTool,
  Scene04Pioneers,
  Scene05CheckTechVsTool,
} from './Scene01To05';
import {
  Scene06ToolTypesNetwork,
  Scene07ToolSelection,
  Scene08CheckSchoolBoard,
  Scene09InputOutput,
  Scene10PromptComparison,
} from './Scene06To10';
import {
  Scene11IterativeRefinement,
  Scene12HumanCreativity,
  Scene13CheckSpacePrompt,
  Scene14EfficiencyEval,
  Scene15CheckTenSecondHomework,
} from './Scene11To15';
import {
  Scene16CriticalReview,
  Scene17PrivacyCopyright,
  Scene18DeepfakeManipulation,
  Scene19CheckDeepfakeClues,
  Scene20AiLawResponsibility,
  Scene21SummaryRecap,
} from './Scene16To21';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâ Araçları',
  accentColor: '#0369a1',
  secondaryColor: '#38bdf8',
  learningPoints: [
    'Yapay zekâ araçlarını ve teknoloji farkını anlamak',
    'İhtiyaca uygun aracı seçip etkili komut yazmak',
    'Güvenli, eleştirel ve sorumlu kullanım kurallarını uygulamak',
  ],
  startPointTitle: '1. Adım: Merak Uyandıran Giriş',
  startPointHint: 'Önce sesli alarm ve yazıyla resim üretme örnekleriyle başlayacağız.',
});

export const YAPAY_ZEKA_ARACLARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-1': Scene01HookIntro,
  'scene-2': Scene02WhatIsAiTool,
  'scene-3': Scene03TechVsTool,
  'scene-4': Scene04Pioneers,
  'scene-5': Scene05CheckTechVsTool,
  'scene-6': Scene06ToolTypesNetwork,
  'scene-7': Scene07ToolSelection,
  'scene-8': Scene08CheckSchoolBoard,
  'scene-9': Scene09InputOutput,
  'scene-10': Scene10PromptComparison,
  'scene-11': Scene11IterativeRefinement,
  'scene-12': Scene12HumanCreativity,
  'scene-13': Scene13CheckSpacePrompt,
  'scene-14': Scene14EfficiencyEval,
  'scene-15': Scene15CheckTenSecondHomework,
  'scene-16': Scene16CriticalReview,
  'scene-17': Scene17PrivacyCopyright,
  'scene-18': Scene18DeepfakeManipulation,
  'scene-19': Scene19CheckDeepfakeClues,
  'scene-20': Scene20AiLawResponsibility,
  'scene-21': Scene21SummaryRecap,
};
