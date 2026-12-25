import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01OttomanBazaar,
  Scene02ChangingWorld,
  Scene03GeographicalDiscoveries,
  Scene04RenaissanceAndReform,
  Scene05IndustrialRevolution,
  Scene06FrenchRevolution,
  Scene07EconomicOrPolitical,
} from './Scene01To07';
import {
  Scene08TulipPeriod,
  Scene09PrintingPress,
  Scene10ParisEmbassy,
  Scene11SocialTechInnovations,
  Scene12OldArmyNewNeeds,
  Scene13NizamAndTreasury,
  Scene14PermanentEmbassies,
  Scene15DomesticProduction,
} from './Scene08To15';
import {
  Scene16VakayiHayriye,
  Scene17Census,
  Scene18PostAndQuarantine,
  Scene19EducationAndPress,
  Scene20TanzimatEdict,
  Scene21IslahatEdict,
  Scene22Constitution,
  Scene23PressEduTurquerie,
} from './Scene16To23';
import {
  Scene24MasterTimeline,
  Scene25ClassifyByField,
  Scene26ThinkAndInterpret,
  Scene27ClosingQuiz,
} from './Scene24To27';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Sosyal Bilgiler',
  unitLabel: 'Ortak Mirasımız',
  topicTitle: "Osmanlı Devleti'nin Uygulamaya Koyduğu Yenilikler",
  accentColor: '#1e3a5f',
  secondaryColor: '#d97706',
  learningPoints: [
    "Avrupa'daki gelişmelerin Osmanlı'yı neden etkilediğini incelemek",
    'Lale Devri, III. Selim ve II. Mahmud yeniliklerini neden-sonuçla bağlamak',
    'Tanzimat, Islahat ve Kanun-i Esasi ile değişimi yorumlamak',
  ],
  startPointTitle: "1. Adım: Osmanlı'nın Pazarı Neden Değişti?",
  startPointHint: 'Önce günlük hayattan bir çarşı sahnesiyle değişen dünyayı keşfedeceğiz.',
});

export const OSMANLI_YENILIKLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'scene-01-osmanli-pazari': Scene01OttomanBazaar,
  'scene-02-degisen-dunya': Scene02ChangingWorld,
  'scene-03-cografi-kesifler': Scene03GeographicalDiscoveries,
  'scene-04-ronesans-ve-reform': Scene04RenaissanceAndReform,
  'scene-05-sanayi-inkilabi': Scene05IndustrialRevolution,
  'scene-06-fransiz-ihtilali': Scene06FrenchRevolution,
  'scene-07-ekonomik-mi-siyasi-mi': Scene07EconomicOrPolitical,
  'scene-08-lale-devri': Scene08TulipPeriod,
  'scene-09-matbaa-1727': Scene09PrintingPress,
  'scene-10-paris-elciligi': Scene10ParisEmbassy,
  'scene-11-toplumsal-teknik-yenilikler': Scene11SocialTechInnovations,
  'scene-12-eski-ordu-yeni-ihtiyac': Scene12OldArmyNewNeeds,
  'scene-13-nizam-i-cedid-irad-i-cedid': Scene13NizamAndTreasury,
  'scene-14-daimi-elcilikler-muhendishane': Scene14PermanentEmbassies,
  'scene-15-yerli-uretim': Scene15DomesticProduction,
  'scene-16-vaka-yi-hayriye': Scene16VakayiHayriye,
  'scene-17-nufus-sayimi': Scene17Census,
  'scene-18-posta-ve-karantina': Scene18PostAndQuarantine,
  'scene-19-egitim-ve-basin': Scene19EducationAndPress,
  'scene-20-tanzimat-fermani': Scene20TanzimatEdict,
  'scene-21-islahat-fermani': Scene21IslahatEdict,
  'scene-22-kanun-i-esasi': Scene22Constitution,
  'scene-23-basin-egitim-turquerie': Scene23PressEduTurquerie,
  'scene-24-buyuk-zaman-cizelgesi': Scene24MasterTimeline,
  'scene-25-alanlara-gore-siniflandirma': Scene25ClassifyByField,
  'scene-26-dusun-ve-yorumla': Scene26ThinkAndInterpret,
  'scene-27-kapanis-ozeti-ve-sorular': Scene27ClosingQuiz,
};
