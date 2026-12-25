import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01GizemliVadi,
  Scene02MakroMikro,
  Scene03DunyaIklimKusaklari,
} from './Scene01To03';
import {
  Scene04TurkiyeKonumFaktorler,
  Scene05TurkiyeAnaIklimler,
  Scene06GrafikAmaciVeVeri,
} from './Scene04To06';
import {
  Scene07GrafikInsasi,
  Scene08GrafikOkuma,
  Scene09Ozet,
  Scene10DegerlendirmeKapanis,
} from './Scene07To10';

export const IKLIM_TURLERI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-gizemli-vadi': Scene01GizemliVadi,
  'scene-02-makro-mikro': Scene02MakroMikro,
  'scene-03-dunya-iklim-kusaklari': Scene03DunyaIklimKusaklari,
  'scene-04-turkiye-konum-faktorler': Scene04TurkiyeKonumFaktorler,
  'scene-05-turkiye-ana-iklimler': Scene05TurkiyeAnaIklimler,
  'scene-06-grafik-amaci-ve-veri': Scene06GrafikAmaciVeVeri,
  'scene-07-grafik-insasi': Scene07GrafikInsasi,
  'scene-08-grafik-okuma': Scene08GrafikOkuma,
  'scene-09-ozet': Scene09Ozet,
  'scene-10-degerlendirme-kapanis': Scene10DegerlendirmeKapanis,
};
