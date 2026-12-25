import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  IklimScene01Hook,
  IklimScene02FiveSpheres,
  IklimScene03AtmosphereLayers,
  IklimScene04TempAstronomical,
} from './Scene01To04';
import {
  IklimScene05TempGeographic,
  IklimScene06PressureCenters,
  IklimScene07TurkeyPressure,
  IklimScene08GlobalWinds,
} from './Scene05To08';
import {
  IklimScene09LocalWinds,
  IklimScene10HumidityAndSenOlsan,
  IklimScene11PrecipitationTypes,
  IklimScene12TurkeyRainSolution,
  IklimScene13SummaryAndQuiz,
} from './Scene09To13';

export const IKLIM_SISTEMININ_BILESEN_VE_DEGISKENLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'iklim-s01-acilis-bilmece': IklimScene01Hook,
  'iklim-s02-bes-dogal-kure': IklimScene02FiveSpheres,
  'iklim-s03-atmosfer-katmanlari': IklimScene03AtmosphereLayers,
  'iklim-s04-sicaklik-astronomik': IklimScene04TempAstronomical,
  'iklim-s05-sicaklik-cografi': IklimScene05TempGeographic,
  'iklim-s06-basinc-ve-merkezler': IklimScene06PressureCenters,
  'iklim-s07-turkiye-basinc-merkezleri': IklimScene07TurkeyPressure,
  'iklim-s08-ruzgar-surekli-devirli': IklimScene08GlobalWinds,
  'iklim-s09-yerel-ruzgarlar-fon': IklimScene09LocalWinds,
  'iklim-s10-nem-ve-hissedilen-sicaklik': IklimScene10HumidityAndSenOlsan,
  'iklim-s11-yagis-olusum-tipleri': IklimScene11PrecipitationTypes,
  'iklim-s12-turkiye-yagis-cozum': IklimScene12TurkeyRainSolution,
  'iklim-s13-ozet-ve-kontrol': IklimScene13SummaryAndQuiz,
};
