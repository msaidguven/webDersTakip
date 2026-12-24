import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01TeleferikMerak,
  Scene02KonuBasligi,
  Scene03VerilenIstenen,
  Scene04CizVeAnlat,
  Scene05TahminEt,
  Scene06StratejiyiUygula,
  Scene07SonucMantikliMi,
} from './Scene01To07';
import {
  Scene08KagitVeAgac,
  Scene09VerilmeyenToplanan,
  Scene10VerilmeyenEksilen,
  Scene11VerilmeyenCikan,
  Scene12VerilmeyenCarpan,
  Scene13VerilmeyenBolunen,
} from './Scene08To13';
import {
  Scene14ButceyeHangisiUyar,
  Scene15TeleferikCevabi,
  Scene16HerKalandaBirEklenirMi,
  Scene17DakikaSaat,
  Scene18CalismaKactaBiter,
  Scene19GunYetmezseAyBoz,
} from './Scene14To19';
import {
  Scene20SifirlariSonaSakla,
  Scene21SifirlariEsitSil,
  Scene22KuralHerZamanCalisirMi,
  Scene23Ozet,
  Scene24KendiniSina,
  Scene25DusunVeYorumla,
} from './Scene20To25';

export const DOGAL_SAYILARLA_DORT_ISLEM_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-teleferik-merak': Scene01TeleferikMerak,
  'scene-02-konu-basligi': Scene02KonuBasligi,
  'scene-03-verilen-istenen': Scene03VerilenIstenen,
  'scene-04-ciz-ve-anlat': Scene04CizVeAnlat,
  'scene-05-tahmin-et': Scene05TahminEt,
  'scene-06-stratejiyi-uygula': Scene06StratejiyiUygula,
  'scene-07-sonuc-mantikli-mi': Scene07SonucMantikliMi,
  'scene-08-kagit-ve-agac': Scene08KagitVeAgac,
  'scene-09-verilmeyen-toplanan': Scene09VerilmeyenToplanan,
  'scene-10-verilmeyen-eksilen': Scene10VerilmeyenEksilen,
  'scene-11-verilmeyen-cikan': Scene11VerilmeyenCikan,
  'scene-12-verilmeyen-carpan': Scene12VerilmeyenCarpan,
  'scene-13-verilmeyen-bolunen': Scene13VerilmeyenBolunen,
  'scene-14-butceye-hangisi-uyar': Scene14ButceyeHangisiUyar,
  'scene-15-teleferik-cevabi': Scene15TeleferikCevabi,
  'scene-16-her-kalanda-bir-eklenir-mi': Scene16HerKalandaBirEklenirMi,
  'scene-17-170-dakika-kac-saat': Scene17DakikaSaat,
  'scene-18-calisma-kacta-biter': Scene18CalismaKactaBiter,
  'scene-19-gun-yetmezse-ay-boz': Scene19GunYetmezseAyBoz,
  'scene-20-sifirlari-sona-sakla': Scene20SifirlariSonaSakla,
  'scene-21-sifirlari-esit-sil': Scene21SifirlariEsitSil,
  'scene-22-kural-her-zaman-calisir-mi': Scene22KuralHerZamanCalisirMi,
  'scene-23-ozet': Scene23Ozet,
  'scene-24-kendini-sina': Scene24KendiniSina,
  'scene-25-dusun-ve-yorumla': Scene25DusunVeYorumla,
};
