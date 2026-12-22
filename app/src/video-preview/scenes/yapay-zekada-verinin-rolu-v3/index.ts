import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  V3Scene01HowAiLearns,
  V3Scene02DataInputLabeling,
  V3Scene03FiveInputTypes,
  V3Scene04DataQualityAndDataset,
} from './Scene01To04';
import {
  V3Scene05InformationResearch,
  V3Scene06VerificationAndTypes,
  V3Scene07SaveAndTable,
  V3Scene08DataVisualization,
  V3Scene09ClosingAndSummary,
} from './Scene05To09';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Bilişim Teknolojileri ve Yazılım',
  unitLabel: '14. Hafta · Yapay Zekâ',
  topicTitle: 'Yapay Zekâda Verinin Rolü',
  accentColor: '#06b6d4',
  secondaryColor: '#a855f7',
  learningPoints: [
    'Veri, girdi ve etiketleme kavramlarını örneklerle ayırt eder.',
    'Beş girdi türünü, veri kalitesini ve araştırma araçlarını tanır.',
    'Bilgiyi doğrular, tabloya kaydeder ve grafiklerle yorumlar.',
  ],
  startPointTitle: '1. Adım: Bir Yapay Zekâ Nasıl Öğrenir?',
  startPointHint: 'Verilerin yapay zekâ merkezine nasıl ulaştığını inceleyerek başlıyoruz.',
});

export const YAPAY_ZEKADA_VERININ_ROLU_V3_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'v3-scene-01-yapay-zeka-nasil-ogrenir': V3Scene01HowAiLearns,
  'v3-scene-02-veri-girdi-etiketleme': V3Scene02DataInputLabeling,
  'v3-scene-03-bes-farkli-girdi': V3Scene03FiveInputTypes,
  'v3-scene-04-veri-kalitesi-ve-egitim-seti': V3Scene04DataQualityAndDataset,
  'v3-scene-05-bilgiye-ulasma-ve-araclar': V3Scene05InformationResearch,
  'v3-scene-06-bilgiyi-dogrulama-ve-turleri': V3Scene06VerificationAndTypes,
  'v3-scene-07-kaydetme-ve-tablolama': V3Scene07SaveAndTable,
  'v3-scene-08-grafiklerle-gorsellestirme': V3Scene08DataVisualization,
  'v3-scene-09-kapanis-ve-degerlendirme': V3Scene09ClosingAndSummary,
};
