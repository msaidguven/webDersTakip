import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01KelimelerinDegisimi,
  Scene02UnluDusmesi,
  Scene03DogruYazim,
  Scene04IkilemeIstisnasi,
} from './Scene01To04';
import {
  Scene05UnluDaralmasi,
  Scene06HerYorDaralmaDegildir,
  Scene07DemekVeYemek,
} from './Scene05To07';
import {
  Scene08UnluTuremesi,
  Scene09KucucukDikkat,
  Scene10UcSesOlayiKarsilastirma,
} from './Scene08To10';
import {
  Scene11SoruZihni,
  Scene12SoruAzicik,
  Scene13GenelOzet,
  Scene14Kapanis,
} from './Scene11To14';

export const UNLU_SES_OLAYLARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'unlu-ses-01': Scene01KelimelerinDegisimi,
  'unlu-ses-02': Scene02UnluDusmesi,
  'unlu-ses-03': Scene03DogruYazim,
  'unlu-ses-04': Scene04IkilemeIstisnasi,
  'unlu-ses-05': Scene05UnluDaralmasi,
  'unlu-ses-06': Scene06HerYorDaralmaDegildir,
  'unlu-ses-07': Scene07DemekVeYemek,
  'unlu-ses-08': Scene08UnluTuremesi,
  'unlu-ses-09': Scene09KucucukDikkat,
  'unlu-ses-10': Scene10UcSesOlayiKarsilastirma,
  'unlu-ses-11': Scene11SoruZihni,
  'unlu-ses-12': Scene12SoruAzicik,
  'unlu-ses-13': Scene13GenelOzet,
  'unlu-ses-14': Scene14Kapanis,
};
