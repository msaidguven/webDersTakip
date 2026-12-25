import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  TomScene01TurkistanCografyasi,
  TomScene02AsyaHunMeteHan,
  TomScene03GokturklerOrhun,
  TomScene04UygurlarYerlesik,
  TomScene05KutKurultayTore,
} from './Scene01To05';
import {
  TomScene06aOnlukSistem,
  TomScene06bTuranTaktigi,
  TomScene07aToplumsalYapi,
  TomScene07bBalbalVeSanat,
  TomScene08TurkMirasindanGunumuze,
  TomScene09aSuffe,
  TomScene09bKuttab,
  TomScene10MedineVesikasi,
} from './Scene06To10';
import {
  TomScene11TipHukukKurumlar,
  TomScene12EmevilerEndulus,
  TomScene13Beytulhikme,
  TomScene14IbniSina,
  TomScene15aKitapSanatlari,
  TomScene15bSamerraMimari,
} from './Scene11To15';
import {
  TomScene16OrtakMirasKatkisi,
  TomScene17BilgileriHatirlayalim,
  TomScene18OgrenmeyiKontrolEdelim,
  TomScene19KapanisOrtakMiras,
} from './Scene16To19';

export const TURKISTAN_ORTAK_MIRAS_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-turkistan-cografyasi': TomScene01TurkistanCografyasi,
  'scene-02-asya-hun-mete-han': TomScene02AsyaHunMeteHan,
  'scene-03-gokturkler-orhun': TomScene03GokturklerOrhun,
  'scene-04-uygurlar-yerlesik': TomScene04UygurlarYerlesik,
  'scene-05-kut-kurultay-tore': TomScene05KutKurultayTore,
  'scene-06a-onluk-sistem': TomScene06aOnlukSistem,
  'scene-06b-turan-taktigi': TomScene06bTuranTaktigi,
  'scene-07a-toplumsal-yapi': TomScene07aToplumsalYapi,
  'scene-07b-balbal-ve-sanat': TomScene07bBalbalVeSanat,
  'scene-08-turk-mirasindan-gunumuze': TomScene08TurkMirasindanGunumuze,
  'scene-09a-suffe': TomScene09aSuffe,
  'scene-09b-kuttab': TomScene09bKuttab,
  'scene-10-medine-vesikasi': TomScene10MedineVesikasi,
  'scene-11-tip-hukuk-kurumlar': TomScene11TipHukukKurumlar,
  'scene-12-emeviler-endulus': TomScene12EmevilerEndulus,
  'scene-13-beytulhikme': TomScene13Beytulhikme,
  'scene-14-ibni-sina': TomScene14IbniSina,
  'scene-15a-kitap-sanatlari': TomScene15aKitapSanatlari,
  'scene-15b-samerra-mimari': TomScene15bSamerraMimari,
  'scene-16-ortak-miras-katkisi': TomScene16OrtakMirasKatkisi,
  'scene-17-bilgileri-hatirlayalim': TomScene17BilgileriHatirlayalim,
  'scene-18-ogrenmeyi-kontrol-edelim': TomScene18OgrenmeyiKontrolEdelim,
  'scene-19-kapanis-ortak-miras': TomScene19KapanisOrtakMiras,
};
