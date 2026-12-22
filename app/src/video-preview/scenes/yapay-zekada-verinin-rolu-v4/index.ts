import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  V4Scene00OpeningProblem,
  V4Scene01HowAiLearns,
  V4Scene02DataVsInput,
  V4Scene03Labeling,
} from './Scene00To03';
import {
  V4Scene04FiveInputTypes,
  V4Scene05DataQuality,
  V4Scene06VolumeAndPrompts,
  V4Scene07ResearchTools,
} from './Scene04To07';
import {
  V4Scene08EffectiveSearch,
  V4Scene09VerifyInformation,
  V4Scene10FactOpinionFalse,
  V4Scene11SaveAndSpreadsheet,
} from './Scene08To11';
import {
  V4Scene12DataCharts,
  V4Scene13ClosingIntegration,
  V4Scene14TopicSummary,
  V4Scene15QuizAndFinale,
} from './Scene12To15';

export const YAPAY_ZEKADA_VERININ_ROLU_V4_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'v4-scene-00-acilis-yanlis-tahmin': V4Scene00OpeningProblem,
  'v4-scene-01-yapay-zeka-nasil-ogrenir': V4Scene01HowAiLearns,
  'v4-scene-02-veri-ve-girdi-farki': V4Scene02DataVsInput,
  'v4-scene-03-etiketleme': V4Scene03Labeling,
  'v4-scene-04-bes-girdi-turu': V4Scene04FiveInputTypes,
  'v4-scene-05-veri-kalitesi': V4Scene05DataQuality,
  'v4-scene-06-veri-miktari-ve-komut': V4Scene06VolumeAndPrompts,
  'v4-scene-07-bilgiye-ulasma-araclari': V4Scene07ResearchTools,
  'v4-scene-08-dogru-arama': V4Scene08EffectiveSearch,
  'v4-scene-09-bilgiyi-dogrulama': V4Scene09VerifyInformation,
  'v4-scene-10-nesnel-oznel-yanlis': V4Scene10FactOpinionFalse,
  'v4-scene-11-verileri-kaydetme': V4Scene11SaveAndSpreadsheet,
  'v4-scene-12-grafikler': V4Scene12DataCharts,
  'v4-scene-13-kapanis-surec': V4Scene13ClosingIntegration,
  'v4-scene-14-konu-ozeti': V4Scene14TopicSummary,
  'v4-scene-15-kontrol-sorulari': V4Scene15QuizAndFinale,
};
