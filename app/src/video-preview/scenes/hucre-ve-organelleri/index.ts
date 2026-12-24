import type React from 'react';
import { createLessonIntroScene } from '../../components/LessonIntroScene';
import type { PreviewSceneProps } from '../../types';
import {
  HvScene01GorunmeyenDunya,
  HvScene02MikroskobunKesfi,
  HvScene03MikroskobunBolumleri,
  HvScene04PreparatHazirlama,
  HvScene05MikroskopKullanimi,
} from './Scene01To05';
import {
  HvScene06HucreyeYakindanBakis,
  HvScene07ZarVeDuvar,
  HvScene08SitoplazmaVeCekirdek,
} from './Scene06To08';
import {
  HvScene09Mitokondri,
  HvScene10Ribozom,
  HvScene11EndoplazmikRetikulum,
  HvScene12GolgiCisimcigi,
  HvScene13Koful,
  HvScene14Lizozom,
  HvScene15Kloroplast,
  HvScene16Sentrozom,
  HvScene17OrganellerinBulusmasi,
} from './Scene09To17';
import {
  HvScene18OrtakYapilar,
  HvScene19BitkiHucresi,
  HvScene20HayvanHucresi,
  HvScene21KarsilastirmaOyunu,
  HvScene22KarsilastirmaTablosu,
  HvScene23HucredenOrganizmaya,
  HvScene24KapanisOzet,
} from './Scene18To24';

const Scene00Intro = createLessonIntroScene({
  gradeLabel: '5. Sınıf',
  subjectLabel: 'Fen Bilimleri',
  unitLabel: '14. Hafta · Canlıların Yapısına Yolculuk',
  topicTitle: 'Hücre ve Organelleri',
  accentColor: '#0D9488',
  secondaryColor: '#2563EB',
  learningPoints: [
    'Mikroskobun keşfini, temel parçalarını ve preparat hazırlamayı öğrenir.',
    'Hücrenin temel kısımlarını ve organellerin görevlerini ayırt eder.',
    'Bitki-hayvan hücrelerini karşılaştırıp hücreden organizmaya düzeni kurar.',
  ],
  startPointTitle: '1. Adım: Bir Yaprağın İçindeki Gizli Dünya',
  startPointHint: 'Gözle göremediğimiz mikroskobik hücrelere doğru yakınlaşarak başlıyoruz.',
});

export const HUCRE_VE_ORGANELLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-00-giris-ve-hedefler': Scene00Intro,
  'hv-scene-01-gorunmeyen-dunya': HvScene01GorunmeyenDunya,
  'hv-scene-02-mikroskobun-kesfi': HvScene02MikroskobunKesfi,
  'hv-scene-03-mikroskobun-bolumleri': HvScene03MikroskobunBolumleri,
  'hv-scene-04-preparat-hazirlama': HvScene04PreparatHazirlama,
  'hv-scene-05-mikroskop-kullanimi': HvScene05MikroskopKullanimi,
  'hv-scene-06-hucreye-yakindan-bakis': HvScene06HucreyeYakindanBakis,
  'hv-scene-07-zar-ve-duvar': HvScene07ZarVeDuvar,
  'hv-scene-08-sitoplazma-ve-cekirdek': HvScene08SitoplazmaVeCekirdek,
  'hv-scene-09-mitokondri': HvScene09Mitokondri,
  'hv-scene-10-ribozom': HvScene10Ribozom,
  'hv-scene-11-endoplazmik-retikulum': HvScene11EndoplazmikRetikulum,
  'hv-scene-12-golgi-cisimcigi': HvScene12GolgiCisimcigi,
  'hv-scene-13-koful': HvScene13Koful,
  'hv-scene-14-lizozom': HvScene14Lizozom,
  'hv-scene-15-kloroplast': HvScene15Kloroplast,
  'hv-scene-16-sentrozom': HvScene16Sentrozom,
  'hv-scene-17-organellerin-bulusmasi': HvScene17OrganellerinBulusmasi,
  'hv-scene-18-ortak-yapilar': HvScene18OrtakYapilar,
  'hv-scene-19-bitki-hucresi': HvScene19BitkiHucresi,
  'hv-scene-20-hayvan-hucresi': HvScene20HayvanHucresi,
  'hv-scene-21-karsilastirma-oyunu': HvScene21KarsilastirmaOyunu,
  'hv-scene-22-karsilastirma-tablosu': HvScene22KarsilastirmaTablosu,
  'hv-scene-23-hucreden-organizmaya': HvScene23HucredenOrganizmaya,
  'hv-scene-24-kapanis-ozet': HvScene24KapanisOzet,
};
