'use client';

import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01UcAyna,
  Scene02AynaNedir,
  Scene03DuzAyna,
  Scene04BoyUzaklik,
  Scene05SagSolSimetri,
  Scene06Ambulans,
} from './Scene01To06';
import {
  Scene07TumsekAyna,
  Scene08TumsekIsik,
  Scene09TumsekKucuk,
  Scene10TumsekKullanim,
  Scene11KasikDeneyi,
} from './Scene07To11';
import {
  Scene12CukurAyna,
  Scene13CukurIsik,
  Scene14CukurKonum,
  Scene15CukurDurumlar,
  Scene16CukurKullanim,
} from './Scene12To16';
import {
  Scene17Karsilastirma,
  Scene18DusunYorumla,
  Scene19BilgiKontrolu,
  Scene20OzetKapanis,
} from './Scene17To20';

const AynalarIntroScene = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: 'Işığın Yansıması ve Renkler',
  topicTitle: 'Aynalar',
  accentColor: '#0284C7',
  secondaryColor: '#EA580C',
  learningPoints: [
    'Ayna çeşitlerinin yüzey şekillerini deneyerek tanımlamak',
    'Işığın ve görüntülerin aynalardaki davranışını karşılaştırmak',
    'Günlük hayattaki aynaları özelliklerine göre yorumlamak',
  ],
  startPointTitle: 'Üç ayna, üç farklı görüntü!',
  startPointHint: 'Aynı kişi üç farklı aynada neden farklı boyutta görünür?',
});

export const AYNALAR_SCENE_COMPONENTS: Record<string, React.ComponentType<PreviewSceneProps>> = {
  'scene-00-giris-ve-hedefler': AynalarIntroScene,
  'ay-scene-01-uc-ayna': Scene01UcAyna,
  'ay-scene-02-ayna-nedir': Scene02AynaNedir,
  'ay-scene-03-duz-ayna': Scene03DuzAyna,
  'ay-scene-04-boy-uzaklik': Scene04BoyUzaklik,
  'ay-scene-05-sag-sol-simetri': Scene05SagSolSimetri,
  'ay-scene-06-ambulans': Scene06Ambulans,
  'ay-scene-07-tumsek-ayna': Scene07TumsekAyna,
  'ay-scene-08-tumsek-isik': Scene08TumsekIsik,
  'ay-scene-09-tumsek-kucuk': Scene09TumsekKucuk,
  'ay-scene-10-tumsek-kullanim': Scene10TumsekKullanim,
  'ay-scene-11-kasik-deneyi': Scene11KasikDeneyi,
  'ay-scene-12-cukur-ayna': Scene12CukurAyna,
  'ay-scene-13-cukur-isik': Scene13CukurIsik,
  'ay-scene-14-cukur-konum': Scene14CukurKonum,
  'ay-scene-15-cukur-durumlar': Scene15CukurDurumlar,
  'ay-scene-16-cukur-kullanim': Scene16CukurKullanim,
  'ay-scene-17-karsilastirma': Scene17Karsilastirma,
  'ay-scene-18-dusun-yorumla': Scene18DusunYorumla,
  'ay-scene-19-bilgi-kontrolu': Scene19BilgiKontrolu,
  'ay-scene-20-ozet-kapanis': Scene20OzetKapanis,
};
