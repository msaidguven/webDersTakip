import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01CografyaninEtkisi,
  Scene02BeseriFaaliyetler,
  Scene03DogalCevreSiniri,
  Scene04NufusDagilimi,
  Scene05MisirNilVadisi,
} from './Scene01To05';
import {
  Scene06NevsehirPeribacalari,
  Scene07KapadokyaYeralti,
  Scene08RizeElevitYaylasi,
  Scene09PamukkaleTravertenleri,
  Scene10IstanbulBogaziKopru,
} from './Scene06To10';
import {
  Scene11CukurovaDelta,
  Scene12HakkariDaglik,
  Scene13OrnekKarsilastirma,
  Scene14InsanDogayiDegistirir,
  Scene15AntroposenEtkisi,
} from './Scene11To15';
import {
  Scene16BarajlarinEtkisi,
  Scene17MadenOcaklari,
  Scene18YarmaVeDolgu,
  Scene19SehirlesmeErozyon,
  Scene20HollandaPolder,
} from './Scene16To20';
import {
  Scene21TunelVeViyaduk,
  Scene22CiftYonluEtkilesim,
  Scene23OzetDogalEkonomi,
  Scene24OzetInsanEtkisi,
  Scene25KontrolSorusu,
  Scene26Surdurulebilirlik,
} from './Scene21To26';

export const YERYUZU_SEKILLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-cografyanin-etkisi': Scene01CografyaninEtkisi,
  'scene-02-beseri-faaliyetler': Scene02BeseriFaaliyetler,
  'scene-03-dogal-cevre-siniri': Scene03DogalCevreSiniri,
  'scene-04-nufus-dagilimi': Scene04NufusDagilimi,
  'scene-05-misir-nil-vadisi': Scene05MisirNilVadisi,
  'scene-06-nevsehir-peribacalari': Scene06NevsehirPeribacalari,
  'scene-07-kapadokya-yeralti': Scene07KapadokyaYeralti,
  'scene-08-rize-elevit-yaylasi': Scene08RizeElevitYaylasi,
  'scene-09-pamukkale-travertenleri': Scene09PamukkaleTravertenleri,
  'scene-10-istanbul-bogazi-kopru': Scene10IstanbulBogaziKopru,
  'scene-11-cukurova-delta': Scene11CukurovaDelta,
  'scene-12-hakkari-daglik': Scene12HakkariDaglik,
  'scene-13-ornek-karsilastirma': Scene13OrnekKarsilastirma,
  'scene-14-insan-dogayi-degistirir': Scene14InsanDogayiDegistirir,
  'scene-15-antroposen-etkisi': Scene15AntroposenEtkisi,
  'scene-16-barajlarin-etkisi': Scene16BarajlarinEtkisi,
  'scene-17-maden-ocaklari': Scene17MadenOcaklari,
  'scene-18-yarma-ve-dolgu': Scene18YarmaVeDolgu,
  'scene-19-sehirlesme-erozyon': Scene19SehirlesmeErozyon,
  'scene-20-hollanda-polder': Scene20HollandaPolder,
  'scene-21-tunel-ve-viyaduk': Scene21TunelVeViyaduk,
  'scene-22-cift-yonlu-etkilesim': Scene22CiftYonluEtkilesim,
  'scene-23-ozet-dogal-ekonomi': Scene23OzetDogalEkonomi,
  'scene-24-ozet-insan-etkisi': Scene24OzetInsanEtkisi,
  'scene-25-kontrol-sorusu': Scene25KontrolSorusu,
  'scene-26-surdurulebilirlik': Scene26Surdurulebilirlik,
};
