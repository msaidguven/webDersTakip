import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  FemScene01MerakKancasi,
  FemScene02FermantasyonMantigi,
  FemScene03EtilAlkolMekanizma,
  FemScene04EtilAlkolOrnekler,
  FemScene05DeneyDuzenegi,
  FemScene06DeneyDegiskenleri,
} from './Scene01To06';
import {
  FemScene07SicaklikEtkisi,
  FemScene08GazOlcumuAnalizi,
  FemScene09LaktikAsitMekanizma,
  FemScene10LaktikAsitOrnekler,
  FemScene11IkiYolKarsilastirma,
  FemScene12SoruDeney,
} from './Scene07To12';
import {
  FemScene13AtpAdpDongusu,
  FemScene14BesinlerinEnerjiIcerigi,
  FemScene15AnabolizmaKatabolizma,
  FemScene16AtpKullanimAlanlari,
  FemScene17VerimlilikKarsilastirma,
  FemScene18BazalMetabolizmaDengesi,
} from './Scene13To18';
import {
  FemScene19SoruMetabolizma,
  FemScene20ButunculSentez,
  FemScene21SoruKarsilastirma,
  FemScene22Kapanis,
} from './Scene19To22';

export const FERMANTASYON_VE_ENERJI_METABOLIZMA_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'fem-scene-01-merak-kancasi': FemScene01MerakKancasi,
  'fem-scene-02-fermantasyon-mantigi': FemScene02FermantasyonMantigi,
  'fem-scene-03-etil-alkol-mekanizma': FemScene03EtilAlkolMekanizma,
  'fem-scene-04-etil-alkol-ornekler': FemScene04EtilAlkolOrnekler,
  'fem-scene-05-deney-duzenegi': FemScene05DeneyDuzenegi,
  'fem-scene-06-deney-degiskenleri': FemScene06DeneyDegiskenleri,
  'fem-scene-07-sicaklik-etkisi': FemScene07SicaklikEtkisi,
  'fem-scene-08-gaz-olcumu-analizi': FemScene08GazOlcumuAnalizi,
  'fem-scene-09-laktik-asit-mekanizma': FemScene09LaktikAsitMekanizma,
  'fem-scene-10-laktik-asit-ornekler': FemScene10LaktikAsitOrnekler,
  'fem-scene-11-iki-yol-karsilastirma': FemScene11IkiYolKarsilastirma,
  'fem-scene-12-soru-deney': FemScene12SoruDeney,
  'fem-scene-13-atp-adp-dongusu': FemScene13AtpAdpDongusu,
  'fem-scene-14-besinlerin-enerji-icerigi': FemScene14BesinlerinEnerjiIcerigi,
  'fem-scene-15-anabolizma-katabolizma': FemScene15AnabolizmaKatabolizma,
  'fem-scene-16-atp-kullanim-alanlari': FemScene16AtpKullanimAlanlari,
  'fem-scene-17-verimlilik-karsilastirma': FemScene17VerimlilikKarsilastirma,
  'fem-scene-18-bazal-metabolizma-dengesi': FemScene18BazalMetabolizmaDengesi,
  'fem-scene-19-soru-metabolizma': FemScene19SoruMetabolizma,
  'fem-scene-20-butuncul-sentez': FemScene20ButunculSentez,
  'fem-scene-21-soru-karsilastirma': FemScene21SoruKarsilastirma,
  'fem-scene-22-kapanis': FemScene22Kapanis,
};
