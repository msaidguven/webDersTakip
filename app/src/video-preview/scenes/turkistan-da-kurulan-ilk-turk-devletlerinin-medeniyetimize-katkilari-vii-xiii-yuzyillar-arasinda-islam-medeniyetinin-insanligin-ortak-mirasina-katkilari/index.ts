import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01TurkistanCografyasi,
  Scene02IlkTurkDevletleri,
  Scene03KonargocerdenYerlesige,
  Scene04ManihaizmVeUygurSanati,
} from './Scene01To04';
import {
  Scene05KutKurultayTore,
  Scene06OnlukSistemVeOrdu,
  Scene07ToplumEkonomiBalbal,
  Scene08SuffeVeKuttab,
} from './Scene05To08';
import {
  Scene09MedineVesikasiDortHalife,
  Scene10EmevilerVeEndulus,
  Scene11Beytulhikme,
  Scene12IbniSinaVeTip,
} from './Scene09To12';
import {
  Scene13HatTezhipMimari,
  Scene14BilgiyiSorgula,
  Scene15OrtakMirasAgi,
  Scene16OzetVeKontrol,
} from './Scene13To16';

export const TURKISTAN_VE_ISLAM_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-turkistan-cografyasi': Scene01TurkistanCografyasi,
  'scene-02-ilk-turk-devletleri': Scene02IlkTurkDevletleri,
  'scene-03-konargocerden-yerlesige': Scene03KonargocerdenYerlesige,
  'scene-04-manihaizm-ve-uygur-sanati': Scene04ManihaizmVeUygurSanati,
  'scene-05-kut-kurultay-tore': Scene05KutKurultayTore,
  'scene-06-onluk-sistem-ve-ordu': Scene06OnlukSistemVeOrdu,
  'scene-07-toplum-ekonomi-balbal': Scene07ToplumEkonomiBalbal,
  'scene-08-suffe-ve-kuttab': Scene08SuffeVeKuttab,
  'scene-09-medine-vesikasi-dort-halife': Scene09MedineVesikasiDortHalife,
  'scene-10-emeviler-ve-endulus': Scene10EmevilerVeEndulus,
  'scene-11-beytulhikme': Scene11Beytulhikme,
  'scene-12-ibni-sina-ve-tip': Scene12IbniSinaVeTip,
  'scene-13-hat-tezhip-mimari': Scene13HatTezhipMimari,
  'scene-14-bilgiyi-sorgula': Scene14BilgiyiSorgula,
  'scene-15-ortak-miras-agi': Scene15OrtakMirasAgi,
  'scene-16-ozet-ve-kontrol': Scene16OzetVeKontrol,
};
