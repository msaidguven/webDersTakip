import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01MerdivenSirri,
  Scene02TasimaAgi,
  Scene03KalpPompa,
  Scene04NabziniBul,
  Scene05MerdivenCevabi,
} from './Scene01To05';
import {
  Scene06UcDamar,
  Scene07ModelLaboratuvari,
  Scene08KucukDolasim,
  Scene09BuyukDolasim,
} from './Scene06To09';
import {
  Scene10Plazma,
  Scene11Alyuvar,
  Scene12Akyuvar,
  Scene13KanPulcuklari,
} from './Scene10To13';
import {
  Scene14BirUniteUmut,
  Scene15DayanismaZinciri,
  Scene16CeliskiyiYakala,
  Scene17OrganBagisi,
} from './Scene14To17';
import {
  Scene18KalpDostuGun,
  Scene19HareketZamani,
  Scene20BilgiDedektifi,
  Scene21BuyukResim,
  Scene22SonGorev,
} from './Scene18To22';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '7. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Vücudumuzdaki Sistemler',
  topicTitle: 'Dolaşım Sistemi',
  accentColor: '#E5484D',
  secondaryColor: '#4C8DFF',
  learningPoints: [
    'Kalp, damarlar ve kanın yapı ve görevlerini açıklamak',
    'Küçük ve büyük kan dolaşımını model üzerinde karşılaştırmak',
    'Kan–organ bağışı ve kalp–damar sağlığı bilinci geliştirmek',
  ],
  startPointTitle: '1. Adım: Merdivenin Sırrı',
  startPointHint: 'Koşarak merdiven çıkınca kalbimiz neden birden hızlanır?',
});

export const DOLASIM_SISTEMI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'ds-scene-01-merdiven-sirri': Scene01MerdivenSirri,
  'ds-scene-02-tasima-agi': Scene02TasimaAgi,
  'ds-scene-03-kalp-pompa': Scene03KalpPompa,
  'ds-scene-04-nabzini-bul': Scene04NabziniBul,
  'ds-scene-05-merdiven-cevabi': Scene05MerdivenCevabi,
  'ds-scene-06-uc-damar': Scene06UcDamar,
  'ds-scene-07-model-laboratuvari': Scene07ModelLaboratuvari,
  'ds-scene-08-kucuk-dolasim': Scene08KucukDolasim,
  'ds-scene-09-buyuk-dolasim': Scene09BuyukDolasim,
  'ds-scene-10-plazma': Scene10Plazma,
  'ds-scene-11-alyuvar': Scene11Alyuvar,
  'ds-scene-12-akyuvar': Scene12Akyuvar,
  'ds-scene-13-kan-pulcuklari': Scene13KanPulcuklari,
  'ds-scene-14-bir-unite-umut': Scene14BirUniteUmut,
  'ds-scene-15-dayanisma-zinciri': Scene15DayanismaZinciri,
  'ds-scene-16-celiskiyi-yakala': Scene16CeliskiyiYakala,
  'ds-scene-17-organ-bagisi': Scene17OrganBagisi,
  'ds-scene-18-kalp-dostu-gun': Scene18KalpDostuGun,
  'ds-scene-19-hareket-zamani': Scene19HareketZamani,
  'ds-scene-20-bilgi-dedektifi': Scene20BilgiDedektifi,
  'ds-scene-21-buyuk-resim': Scene21BuyukResim,
  'ds-scene-22-son-gorev': Scene22SonGorev,
};
