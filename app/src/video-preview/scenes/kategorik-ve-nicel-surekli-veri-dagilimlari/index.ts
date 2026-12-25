import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01KocKimiSecmeli,
  Scene02Baslik,
  Scene03SayiMiOzellikMi,
  Scene04AradaKacDegerVar,
  Scene05SiraSendeKesikliSurekli,
  Scene06HangiSoruArastirilir,
} from './Scene01To06';
import {
  Scene07ArastirmaninDortDuragi,
  Scene08HerkeseSoramazsak,
  Scene09TekSinifHerkesiAnlatirMi,
  Scene10IyiAnketYonlendirmez,
  Scene11NoktalarNeredeToplaniyor,
  Scene12DengeNoktasiOrtalama,
} from './Scene07To12';
import {
  Scene13OrtadakiVeEnSikOlan,
  Scene14EnUctanEnUcaAciklik,
  Scene15OrtalamadanNeKadarUzak,
  Scene16KocunCevabi,
  Scene17AtesNasilDegisti,
  Scene18DogruGrafigiSec,
} from './Scene13To18';
import {
  Scene19SorumuzaCevapVerdikMi,
  Scene20ReklamDogruMu,
  Scene21ManseteInanmaKontrolEt,
  Scene22BirGoldenDigerine,
  Scene23KisaOzet,
  Scene24KendiniKontrolEt,
} from './Scene19To24';

export const KATEGORIK_VE_NICEL_VERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-koc-kimi-secmeli': Scene01KocKimiSecmeli,
  'scene-02-baslik': Scene02Baslik,
  'scene-03-sayi-mi-ozellik-mi': Scene03SayiMiOzellikMi,
  'scene-04-arada-kac-deger-var': Scene04AradaKacDegerVar,
  'scene-05-sira-sende-kesikli-surekli': Scene05SiraSendeKesikliSurekli,
  'scene-06-hangi-soru-arastirilir': Scene06HangiSoruArastirilir,
  'scene-07-arastirmanin-dort-duragi': Scene07ArastirmaninDortDuragi,
  'scene-08-herkese-soramazsak': Scene08HerkeseSoramazsak,
  'scene-09-tek-sinif-herkesi-anlatir-mi': Scene09TekSinifHerkesiAnlatirMi,
  'scene-10-iyi-anket-yonlendirmez': Scene10IyiAnketYonlendirmez,
  'scene-11-noktalar-nerede-toplaniyor': Scene11NoktalarNeredeToplaniyor,
  'scene-12-denge-noktasi-ortalama': Scene12DengeNoktasiOrtalama,
  'scene-13-ortadaki-ve-en-sik-olan': Scene13OrtadakiVeEnSikOlan,
  'scene-14-en-uctan-en-uca-aciklik': Scene14EnUctanEnUcaAciklik,
  'scene-15-ortalamadan-ne-kadar-uzak': Scene15OrtalamadanNeKadarUzak,
  'scene-16-kocun-cevabi': Scene16KocunCevabi,
  'scene-17-ates-nasil-degisti': Scene17AtesNasilDegisti,
  'scene-18-dogru-grafigi-sec': Scene18DogruGrafigiSec,
  'scene-19-sorumuza-cevap-verdik-mi': Scene19SorumuzaCevapVerdikMi,
  'scene-20-reklam-dogru-mu': Scene20ReklamDogruMu,
  'scene-21-mansete-inanma-kontrol-et': Scene21ManseteInanmaKontrolEt,
  'scene-22-bir-golden-digerine': Scene22BirGoldenDigerine,
  'scene-23-kisa-ozet': Scene23KisaOzet,
  'scene-24-kendini-kontrol-et': Scene24KendiniKontrolEt,
};
