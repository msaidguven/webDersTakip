import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  MaunScene01Acilis,
  MaunScene02Tanisalim,
  MaunScene03UcOzellik,
  MaunScene04MaunIsmi,
  MaunScene05MaunAnlami,
} from './Scene01To05';
import {
  MaunScene06GunlukOrnekler,
  MaunScene07TemelKonu,
  MaunScene08AhiretGunu,
  MaunScene09YetimiGozetmek,
  MaunScene10YoksuluDoyurmak,
} from './Scene06To10';
import {
  MaunScene11KucukYardimlar,
  MaunScene12RiyaNedir,
  MaunScene13IbadetlerdeGosteris,
  MaunScene14IhlasNedir,
  MaunScene15RiyaVeIhlasFarki,
} from './Scene11To15';
import {
  MaunScene16Ogrettikleri,
  MaunScene17GenelOzet,
  MaunScene18KontrolSorusu1,
  MaunScene19KontrolSorusu2,
  MaunScene20Kapanis,
} from './Scene16To20';

export const MAUN_SURESI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-kucuk-bir-yardimin-onemi': MaunScene01Acilis,
  'scene-02-maun-suresi-ile-tanisalim': MaunScene02Tanisalim,
  'scene-03-surenin-uc-temel-ozelligi': MaunScene03UcOzellik,
  'scene-04-maun-ismi-nereden-geliyor': MaunScene04MaunIsmi,
  'scene-05-maun-kelimesinin-anlami': MaunScene05MaunAnlami,
  'scene-06-gunluk-hayatta-maun-ornekleri': MaunScene06GunlukOrnekler,
  'scene-07-surenin-temel-konusu': MaunScene07TemelKonu,
  'scene-08-ahiret-gununu-yalanlamak': MaunScene08AhiretGunu,
  'scene-09-yetimi-itip-kakmak': MaunScene09YetimiGozetmek,
  'scene-10-yoksulu-doyurmayi-tesvik-etmemek': MaunScene10YoksuluDoyurmak,
  'scene-11-kucuk-yardimlari-engellemek': MaunScene11KucukYardimlar,
  'scene-12-riya-nedir': MaunScene12RiyaNedir,
  'scene-13-ibadetlerde-gosteris': MaunScene13IbadetlerdeGosteris,
  'scene-14-ihlas-nedir': MaunScene14IhlasNedir,
  'scene-15-riya-ve-ihlas-arasindaki-fark': MaunScene15RiyaVeIhlasFarki,
  'scene-16-maun-suresinin-bize-ogrettikleri': MaunScene16Ogrettikleri,
  'scene-17-konunun-genel-ozeti': MaunScene17GenelOzet,
  'scene-18-kontrol-sorusu-1': MaunScene18KontrolSorusu1,
  'scene-19-kontrol-sorusu-2': MaunScene19KontrolSorusu2,
  'scene-20-kapanis-dusun-ve-yorumla': MaunScene20Kapanis,
};
