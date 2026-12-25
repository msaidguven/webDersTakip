import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  WeatherScene01Opening,
  WeatherScene02SciComparison,
  WeatherScene03Atmosphere,
  WeatherScene04Troposphere,
} from './Scene01To04';
import {
  WeatherScene05Temperature,
  WeatherScene06PressureWind,
  WeatherScene07HumidityRain,
} from './Scene05To07';
import {
  WeatherScene08ExtremeEvents,
  WeatherScene09FrostDrought,
  WeatherScene10Mgm,
  WeatherScene11FolkMeteorology,
} from './Scene08To11';
import {
  WeatherScene12Summary,
  WeatherScene13Reflection,
  WeatherScene14Quiz,
} from './Scene12To14';

export const HAVA_OLAYLARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-gunesli-tuzak': WeatherScene01Opening,
  'scene-02-meteoroloji-ve-klimatoloji': WeatherScene02SciComparison,
  'scene-03-atmosferin-yapisi': WeatherScene03Atmosphere,
  'scene-04-troposfer': WeatherScene04Troposphere,
  'scene-05-hava-sicakligi-ve-olcum': WeatherScene05Temperature,
  'scene-06-basinc-ve-ruzgar': WeatherScene06PressureWind,
  'scene-07-nem-yagis-ve-ruzgar-gozlemi': WeatherScene07HumidityRain,
  'scene-08-asiri-hava-olaylari': WeatherScene08ExtremeEvents,
  'scene-09-don-kuraklik-ve-tarim': WeatherScene09FrostDrought,
  'scene-10-hava-tahmini-ve-mgm': WeatherScene10Mgm,
  'scene-11-halk-meteorolojisi': WeatherScene11FolkMeteorology,
  'scene-12-konu-ozeti': WeatherScene12Summary,
  'scene-13-dusun-ve-yorumla': WeatherScene13Reflection,
  'scene-14-kontrol-sorulari': WeatherScene14Quiz,
};
