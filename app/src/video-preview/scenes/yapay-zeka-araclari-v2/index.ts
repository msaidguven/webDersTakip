import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  V2Scene01HookIntro,
  V2Scene02WhatAreTools,
  V2Scene03TechVsTool,
  V2Scene04Pioneers,
  V2Scene05ToolTypes,
  V2Scene06ToolSelection,
} from './Scene01To06';
import {
  V2Scene07CheckSchoolBoard,
  V2Scene08InputOutput,
  V2Scene09PromptWriting,
  V2Scene10IterativePrompt,
  V2Scene11SafePrompt,
  V2Scene12DesignPrompt,
} from './Scene07To12';
import {
  V2Scene13EvaluateTool,
  V2Scene14FastVsEfficient,
  V2Scene15TrustAndVerify,
  V2Scene16HumanCreativity,
  V2Scene17Privacy,
  V2Scene18Copyright,
} from './Scene13To18';
import {
  V2Scene19Deepfake,
  V2Scene20Manipulation,
  V2Scene21Responsibility,
  V2Scene22CheckEfficiency,
  V2Scene23SummaryRecap,
} from './Scene19To23';

const V2Scene00Intro = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: 'Yapay Zekâ',
  topicTitle: 'Yapay Zekâ Araçları',
  accentColor: '#0369a1',
  secondaryColor: '#38bdf8',
  learningPoints: [
    'Yapay zekâ araçlarını ve teknoloji farkını tanımak',
    'İhtiyaca uygun aracı seçip açık ve güvenli komut yazmak',
    'Çıktıları değerlendirip etik ve sorumlu kullanmak',
  ],
  startPointTitle: '1. Adım: Yapay Zekâ Her İşi Yapabilir mi?',
  startPointHint: 'Hikâye yazma, resim çizme ve dil çevirisi örnekleriyle başlayacağız.',
});

export const YAPAY_ZEKA_ARACLARI_V2_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'v2-scene-00-giris-ve-hedefler': V2Scene00Intro,
  'v2-scene-1': V2Scene01HookIntro,
  'v2-scene-2': V2Scene02WhatAreTools,
  'v2-scene-3': V2Scene03TechVsTool,
  'v2-scene-4': V2Scene04Pioneers,
  'v2-scene-5': V2Scene05ToolTypes,
  'v2-scene-6': V2Scene06ToolSelection,
  'v2-scene-7': V2Scene07CheckSchoolBoard,
  'v2-scene-8': V2Scene08InputOutput,
  'v2-scene-9': V2Scene09PromptWriting,
  'v2-scene-10': V2Scene10IterativePrompt,
  'v2-scene-11': V2Scene11SafePrompt,
  'v2-scene-12': V2Scene12DesignPrompt,
  'v2-scene-13': V2Scene13EvaluateTool,
  'v2-scene-14': V2Scene14FastVsEfficient,
  'v2-scene-15': V2Scene15TrustAndVerify,
  'v2-scene-16': V2Scene16HumanCreativity,
  'v2-scene-17': V2Scene17Privacy,
  'v2-scene-18': V2Scene18Copyright,
  'v2-scene-19': V2Scene19Deepfake,
  'v2-scene-20': V2Scene20Manipulation,
  'v2-scene-21': V2Scene21Responsibility,
  'v2-scene-22': V2Scene22CheckEfficiency,
  'v2-scene-23': V2Scene23SummaryRecap,
};
