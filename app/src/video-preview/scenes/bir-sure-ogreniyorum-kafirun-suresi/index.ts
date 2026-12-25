import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01OpeningOffer,
  Scene02NuzulSebebi,
  Scene03KafirunAndTevhit,
} from './Scene01To03';
import {
  Scene04KafirunRecitation,
  Scene05FirmnessInFaith,
  Scene06LastAyahAndRespect,
} from './Scene04To06';
import {
  Scene07DailyLife,
  Scene08Summary,
  Scene09QuizAndClosing,
} from './Scene07To09';

export const KAFIRUN_SURESI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'scene-01-bir-teklif-bir-karar': Scene01OpeningOffer,
  'scene-02-nuzul-sebebi': Scene02NuzulSebebi,
  'scene-03-kafirun-adi-ve-tevhit': Scene03KafirunAndTevhit,
  'scene-04-kafirun-suresi-okunusu': Scene04KafirunRecitation,
  'scene-05-inancta-kararlilik': Scene05FirmnessInFaith,
  'scene-06-son-ayet-ve-saygi': Scene06LastAyahAndRespect,
  'scene-07-gunluk-hayat': Scene07DailyLife,
  'scene-08-ozet': Scene08Summary,
  'scene-09-kontrol-sorulari-ve-kapanis': Scene09QuizAndClosing,
};
