import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01Opening,
  Scene02Scope,
  Scene03NaturalFactors,
  Scene04IntensiveVsExtensive,
} from './Scene01To04';
import {
  Scene05FourDimensions,
  Scene06SecurityVsSafety,
  Scene07GlobalMap,
  Scene08TurkeyMap,
} from './Scene05To08';
import {
  Scene09ClimateAndWater,
  Scene10FoodWaste,
  Scene11SmartAgriculture,
  Scene12Quiz1,
  Scene13Quiz2,
  Scene14Summary,
} from './Scene09To14';

export const TARIMSAL_FAALIYETLER_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-dolu-sofralar-kirilgan-sistem': Scene01Opening,
  'scene-02-tarimsal-faaliyetlerin-kapsami': Scene02Scope,
  'scene-03-dogal-kosullarin-tarima-etkisi': Scene03NaturalFactors,
  'scene-04-intansif-ve-ekstansif-tarim': Scene04IntensiveVsExtensive,
  'scene-05-gida-guvencesinin-dort-boyutu': Scene05FourDimensions,
  'scene-06-gida-guvencesi-ve-gida-guvenligi': Scene06SecurityVsSafety,
  'scene-07-kuresel-uretim-ve-kirilgan-kusaklar': Scene07GlobalMap,
  'scene-08-turkiyenin-tarimsal-potansiyeli': Scene08TurkeyMap,
  'scene-09-iklim-degisikligi-ve-su-stresi': Scene09ClimateAndWater,
  'scene-10-gida-israfi-ve-tedarik-zinciri': Scene10FoodWaste,
  'scene-11-surdurulebilir-tarim-ve-akilli-cozumler': Scene11SmartAgriculture,
  'scene-12-kontrol-sorusu-1': Scene12Quiz1,
  'scene-13-kontrol-sorusu-2': Scene13Quiz2,
  'scene-14-buyuk-ozet-ve-kapanis': Scene14Summary,
};
