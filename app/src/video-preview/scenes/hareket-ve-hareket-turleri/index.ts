import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  HhtScene01Hook,
  HhtScene02Referans,
  HhtScene03Konum,
  HhtScene04AlinanYol,
  HhtScene05YerDegistirme,
  HhtScene06YolVsYerDegistirme,
  HhtScene07YerDegistirmeFormulu,
} from './Scene01To07';
import {
  HhtScene08SuratNedir,
  HhtScene09AnlikSurat,
  HhtScene10OrtalamaSurat,
  HhtScene11HizNedir,
  HhtScene12AnlikHiz,
  HhtScene13OrtalamaHiz,
  HhtScene14SuratVsHiz,
} from './Scene08To14';
import {
  HhtScene15IvmeNedir,
  HhtScene16IvmeFormulu,
  HhtScene17SabitHiz,
  HhtScene18DusunmeSorusu,
  HhtScene19OtelemeHareketi,
  HhtScene20OtelemeOrnekleri,
  HhtScene21DonmeHareketi,
  HhtScene22DonmeOrnekleri,
} from './Scene15To22';
import {
  HhtScene23TitresimHareketi,
  HhtScene24TitresimOrnekleri,
  HhtScene25Karsilastirma,
  HhtScene26BilesikHareket,
  HhtScene27DuvarSaati,
  HhtScene28GenelOzet,
  HhtScene29KontrolSorusu,
  HhtScene30KapanisTrafik,
} from './Scene23To30';

export const HAREKET_VE_HAREKET_TURLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'hareket-nasil-tanimlanir': HhtScene01Hook,
  'referans-noktasi': HhtScene02Referans,
  'konum-kavrami': HhtScene03Konum,
  'alinan-yol': HhtScene04AlinanYol,
  'yer-degistirme': HhtScene05YerDegistirme,
  'yol-ve-yer-degistirme-farki': HhtScene06YolVsYerDegistirme,
  'yer-degistirme-formulu': HhtScene07YerDegistirmeFormulu,
  'surat-nedir': HhtScene08SuratNedir,
  'anlik-surat': HhtScene09AnlikSurat,
  'ortalama-surat': HhtScene10OrtalamaSurat,
  'hiz-nedir': HhtScene11HizNedir,
  'anlik-hiz': HhtScene12AnlikHiz,
  'ortalama-hiz': HhtScene13OrtalamaHiz,
  'surat-ve-hiz-farki': HhtScene14SuratVsHiz,
  'ivme-nedir': HhtScene15IvmeNedir,
  'ivme-formulu': HhtScene16IvmeFormulu,
  'sabit-hiz-sifir-ivme': HhtScene17SabitHiz,
  'otomobil-gostergesi-dusun': HhtScene18DusunmeSorusu,
  'oteleme-hareketi': HhtScene19OtelemeHareketi,
  'oteleme-ornekleri': HhtScene20OtelemeOrnekleri,
  'donme-hareketi': HhtScene21DonmeHareketi,
  'donme-ornekleri': HhtScene22DonmeOrnekleri,
  'titresim-hareketi': HhtScene23TitresimHareketi,
  'titresim-ornekleri': HhtScene24TitresimOrnekleri,
  'uc-hareket-karsilastirma': HhtScene25Karsilastirma,
  'bilesik-hareket': HhtScene26BilesikHareket,
  'duvar-saati-karsilastirma': HhtScene27DuvarSaati,
  'genel-konu-ozeti': HhtScene28GenelOzet,
  'cozumlu-kontrol-sorusu': HhtScene29KontrolSorusu,
  'kapanis-trafik-guvenligi': HhtScene30KapanisTrafik,
};
