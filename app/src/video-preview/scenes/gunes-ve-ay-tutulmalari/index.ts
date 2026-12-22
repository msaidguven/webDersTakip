import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  GeScene01GunduzKarariyor,
  GeScene02UcGokCismi,
  GeScene03GunesTutulmasi,
  GeScene04GolgeAlani,
  GeScene05YeniAy,
} from './Scene01To05';
import {
  GeScene06YorungeEgikligi,
  GeScene07GuvenliGozlem,
  GeScene08AyTutulmasi,
  GeScene09Dolunay,
  GeScene10Karsilastirma,
} from './Scene06To10';
import {
  GeScene11GozlemAlaniSure,
  GeScene12TurkiyeTutulmalari,
  GeScene13FerganiVeBettani,
  GeScene14HalkaliTutulma,
  GeScene15ModelOlustur,
} from './Scene11To15';
import {
  GeScene16HataliModel,
  GeScene17aSoru1,
  GeScene17bSoru2,
  GeScene17cSoru3,
  GeScene18KonuOzeti,
  GeScene19DusunVeYorumla,
} from './Scene16To19';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: '14. Hafta · Güneş Sistemi ve Tutulmalar',
  topicTitle: 'Güneş ve Ay Tutulmaları',
  accentColor: '#2563EB',
  secondaryColor: '#D97706',
  learningPoints: [
    'Güneş ve Ay tutulmalarının oluşumunu, sıralanışını ve Ay evresi ilişkisini kavrar.',
    'Yörünge eğikliği, gözlem alanı, güvenli gözlem ve bilim tarihi katkılarını açıklar.',
    'Büyüklük ve sıralamaya dayalı bilimsel tutulma modelleri oluşturup düzeltir.',
  ],
  startPointTitle: '1. Adım: Gündüz Neden Kararıyor?',
  startPointHint: 'Gündüz vakti gökyüzünün aniden karardığı merak uyandıran olayla başlıyoruz.',
});

export const GUNES_VE_AY_TUTULMALARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'ge-scene-01-gunduz-karariyor': GeScene01GunduzKarariyor,
  'ge-scene-02-uc-gok-cismi': GeScene02UcGokCismi,
  'ge-scene-03-gunes-tutulmasi': GeScene03GunesTutulmasi,
  'ge-scene-04-golge-alani': GeScene04GolgeAlani,
  'ge-scene-05-yeni-ay': GeScene05YeniAy,
  'ge-scene-06-yorunge-egikligi': GeScene06YorungeEgikligi,
  'ge-scene-07-guvenli-gozlem': GeScene07GuvenliGozlem,
  'ge-scene-08-ay-tutulmasi': GeScene08AyTutulmasi,
  'ge-scene-09-dolunay': GeScene09Dolunay,
  'ge-scene-10-karsilastirma': GeScene10Karsilastirma,
  'ge-scene-11-gozlem-alani-sure': GeScene11GozlemAlaniSure,
  'ge-scene-12-turkiye-tutulmalari': GeScene12TurkiyeTutulmalari,
  'ge-scene-13-fergani-ve-bettani': GeScene13FerganiVeBettani,
  'ge-scene-14-halkali-tutulma': GeScene14HalkaliTutulma,
  'ge-scene-15-model-olustur': GeScene15ModelOlustur,
  'ge-scene-16-hatali-model': GeScene16HataliModel,
  'ge-scene-17a-soru-1': GeScene17aSoru1,
  'ge-scene-17b-soru-2': GeScene17bSoru2,
  'ge-scene-17c-soru-3': GeScene17cSoru3,
  'ge-scene-18-konu-ozeti': GeScene18KonuOzeti,
  'ge-scene-19-dusun-ve-yorumla': GeScene19DusunVeYorumla,
};
