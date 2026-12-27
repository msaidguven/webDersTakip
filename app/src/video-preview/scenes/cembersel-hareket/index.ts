import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01SurprizSoru,
  Scene02ChKonuBasligi,
  Scene03DuzgunCembersel,
  Scene04Periyot,
  Scene05Frekans,
  Scene06PeriyotFrekans,
} from './Scene01To06';
import {
  Scene07YaricapVektoru,
  Scene08CizgiselSurat,
  Scene09CizgiselHizTeget,
  Scene10SuratHizFarki,
  Scene11AcisalHiz,
  Scene12CizgiselAcisalIliski,
} from './Scene07To12';
import {
  Scene13AcisalIvme,
  Scene14YonDegisimiIvme,
  Scene15MerkezcilIvme,
  Scene16FrekansMerkezcilIvme,
  Scene17MerkezcilKuvvet,
  Scene18MerkezcilKuvvetFormulleri,
} from './Scene13To18';
import {
  Scene19YeniKuvvetDegildir,
  Scene20DuseyDuzlem,
  Scene21DuseyUstNokta,
  Scene22DuseyYanNoktalar,
  Scene23DuseyAltNokta,
  Scene24AraNoktalar,
} from './Scene19To24';
import {
  Scene25YatayVirajSurtunme,
  Scene26GuvenliVirajOrnek,
  Scene27OzetVeKapanis,
  Scene28Soru1,
  Scene29Soru2,
  Scene30Soru3,
} from './Scene25To30';

export const CEMBERSEL_HAREKET_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-surpriz-soru': Scene01SurprizSoru,
  'scene-02-konu-basligi': Scene02ChKonuBasligi,
  'scene-03-duzgun-cembersel': Scene03DuzgunCembersel,
  'scene-04-periyot': Scene04Periyot,
  'scene-05-frekans': Scene05Frekans,
  'scene-06-periyot-frekans': Scene06PeriyotFrekans,
  'scene-07-yaricap-vektoru': Scene07YaricapVektoru,
  'scene-08-cizgisel-surat': Scene08CizgiselSurat,
  'scene-09-cizgisel-hiz-teget': Scene09CizgiselHizTeget,
  'scene-10-surat-hiz-farki': Scene10SuratHizFarki,
  'scene-11-acisal-hiz': Scene11AcisalHiz,
  'scene-12-cizgisel-acisal-iliski': Scene12CizgiselAcisalIliski,
  'scene-13-acisal-ivme': Scene13AcisalIvme,
  'scene-14-yon-degisimi-ivme': Scene14YonDegisimiIvme,
  'scene-15-merkezcil-ivme': Scene15MerkezcilIvme,
  'scene-16-frekans-merkezcil-ivme': Scene16FrekansMerkezcilIvme,
  'scene-17-merkezcil-kuvvet': Scene17MerkezcilKuvvet,
  'scene-18-merkezcil-kuvvet-formulleri': Scene18MerkezcilKuvvetFormulleri,
  'scene-19-yeni-kuvvet-degildir': Scene19YeniKuvvetDegildir,
  'scene-20-dusey-duzlem': Scene20DuseyDuzlem,
  'scene-21-dusey-ust-nokta': Scene21DuseyUstNokta,
  'scene-22-dusey-yan-noktalar': Scene22DuseyYanNoktalar,
  'scene-23-dusey-alt-nokta': Scene23DuseyAltNokta,
  'scene-24-ara-noktalar': Scene24AraNoktalar,
  'scene-25-yatay-viraj-surtunme': Scene25YatayVirajSurtunme,
  'scene-26-guvenli-viraj-ornek': Scene26GuvenliVirajOrnek,
  'scene-27-ozet-ve-kapanis': Scene27OzetVeKapanis,
  'scene-28-soru-1': Scene28Soru1,
  'scene-29-soru-2': Scene29Soru2,
  'scene-30-soru-3': Scene30Soru3,
};
