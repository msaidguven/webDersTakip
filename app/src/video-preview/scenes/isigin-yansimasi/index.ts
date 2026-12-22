import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  IyScene01KaranlikOda,
  IyScene02YansimaNedir,
  IyScene03AyNedenParlar,
  IyScene04GunlukHayat,
} from './Scene01To04';
import {
  IyScene05DuzgunYansima,
  IyScene06DaginikYansima,
  IyScene07Karsilastirma,
  IyScene08TahminFolyo,
} from './Scene05To08';
import {
  IyScene09YansimaGeometrisi,
  IyScene10GelmeYansimaAcisi,
  IyScene11Kanun50Derece,
  IyScene12DikGelme,
} from './Scene09To12';
import {
  IyScene13DaginikKanun,
  IyScene14Ibnulheysem,
  IyScene15Ozet,
  IyScene16aSoru1,
  IyScene16bSoru2,
  IyScene16cSoru3,
  IyScene17Kapanis,
} from './Scene13To17';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '6. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: '14. Hafta · Işığın Yansıması ve Renkler',
  topicTitle: 'Işığın Yansıması',
  accentColor: '#25C7C9',
  secondaryColor: '#FFD166',
  learningPoints: [
    'Görme olayında yansıyan ışığın rolünü ve Ay örneğini kavrar.',
    'Düzgün ve dağınık yansımayı ışın modelleriyle karşılaştırır.',
    'Yüzey normali, gelme ve yansıma açılarıyla yansıma kanunlarını uygular.',
  ],
  startPointTitle: '1. Adım: Karanlık Odadaki Gizem',
  startPointHint: 'Işıklar kapalıyken kitabı neden göremediğimizi keşfederek başlıyoruz.',
});

export const ISIGIN_YANSIMASI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'iy-scene-01-karanlik-oda': IyScene01KaranlikOda,
  'iy-scene-02-yansima-nedir': IyScene02YansimaNedir,
  'iy-scene-03-ay-neden-parlar': IyScene03AyNedenParlar,
  'iy-scene-04-gunluk-hayat': IyScene04GunlukHayat,
  'iy-scene-05-duzgun-yansima': IyScene05DuzgunYansima,
  'iy-scene-06-daginik-yansima': IyScene06DaginikYansima,
  'iy-scene-07-karsilastirma': IyScene07Karsilastirma,
  'iy-scene-08-tahmin-folyo': IyScene08TahminFolyo,
  'iy-scene-09-yansima-geometrisi': IyScene09YansimaGeometrisi,
  'iy-scene-10-gelme-yansima-acisi': IyScene10GelmeYansimaAcisi,
  'iy-scene-11-kanun-50-derece': IyScene11Kanun50Derece,
  'iy-scene-12-dik-gelme': IyScene12DikGelme,
  'iy-scene-13-daginik-kanun': IyScene13DaginikKanun,
  'iy-scene-14-ibnulheysem': IyScene14Ibnulheysem,
  'iy-scene-15-ozet': IyScene15Ozet,
  'iy-scene-16a-soru-1': IyScene16aSoru1,
  'iy-scene-16b-soru-2': IyScene16bSoru2,
  'iy-scene-16c-soru-3': IyScene16cSoru3,
  'iy-scene-17-kapanis': IyScene17Kapanis,
};
