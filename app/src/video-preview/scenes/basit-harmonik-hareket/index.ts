import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01NedenGeriDonuyor,
  Scene02SalinimVeDenge,
  Scene03GenlikVeUzanim,
  Scene04PeriyotVeFrekans,
  Scene05EsitOlmayanSureler,
} from './Scene01To05';
import {
  Scene06HizIvmeKuvvet,
  Scene07CemberselIzdusum,
  Scene08YaySarkaciHooke,
  Scene09SeriParalelYaylar,
  Scene10BasitSarkac,
} from './Scene06To10';
import {
  Scene11SonumluHareket,
  Scene12Rezonans,
  Scene13SistemKarsilastirma,
  Scene14KontrolSorulari,
  Scene15BuyukResimOzet,
} from './Scene11To15';

export const BASIT_HARMONIK_HAREKET_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-neden-geri-donuyor': Scene01NedenGeriDonuyor,
  'scene-02-salinim-ve-denge': Scene02SalinimVeDenge,
  'scene-03-genlik-ve-uzanim': Scene03GenlikVeUzanim,
  'scene-04-periyot-ve-frekans': Scene04PeriyotVeFrekans,
  'scene-05-esit-olmayan-sureler': Scene05EsitOlmayanSureler,
  'scene-06-hiz-ivme-kuvvet': Scene06HizIvmeKuvvet,
  'scene-07-cembersel-izdusum': Scene07CemberselIzdusum,
  'scene-08-yay-sarkaci-hooke': Scene08YaySarkaciHooke,
  'scene-09-seri-paralel-yaylar': Scene09SeriParalelYaylar,
  'scene-10-basit-sarkac': Scene10BasitSarkac,
  'scene-11-sonumlu-hareket': Scene11SonumluHareket,
  'scene-12-rezonans': Scene12Rezonans,
  'scene-13-sistem-karsilastirma': Scene13SistemKarsilastirma,
  'scene-14-kontrol-sorulari': Scene14KontrolSorulari,
  'scene-15-buyuk-resim-ozet': Scene15BuyukResimOzet,
};
