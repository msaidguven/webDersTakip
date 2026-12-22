import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  V2Scene01CatOrDog,
  V2Scene02DataVsInput,
  V2Scene03FiveInputTypes,
  V2Scene04DataQuality,
} from './Scene01To04';
import {
  V2Scene05LabelAndQuantity,
  V2Scene06ClearPrompt,
  V2Scene07ChooseYourTool,
  V2Scene08KeywordSearch,
} from './Scene05To08';
import {
  V2Scene09VerificationGate,
  V2Scene10ObjectiveSubjectiveFalse,
  V2Scene11SaveAndOrganize,
  V2Scene12ChartClue,
  V2Scene13JourneyAndQuestion,
  V2Scene14TestYourself,
} from './Scene09To13';

export const YAPAY_ZEKADA_VERININ_ROLU_V2_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'v2-scene-01-kedi-mi-kopek-mi': V2Scene01CatOrDog,
  'v2-scene-02-veri-ve-girdi': V2Scene02DataVsInput,
  'v2-scene-03-bes-girdi-turu': V2Scene03FiveInputTypes,
  'v2-scene-04-kaliteli-veri': V2Scene04DataQuality,
  'v2-scene-05-etiket-ve-miktar': V2Scene05LabelAndQuantity,
  'v2-scene-06-net-komut': V2Scene06ClearPrompt,
  'v2-scene-07-aracini-sec': V2Scene07ChooseYourTool,
  'v2-scene-08-anahtar-sozcuk': V2Scene08KeywordSearch,
  'v2-scene-09-dogrulama-kapisi': V2Scene09VerificationGate,
  'v2-scene-10-nesnel-oznel-yanlis': V2Scene10ObjectiveSubjectiveFalse,
  'v2-scene-11-kaydet-ve-duzenle': V2Scene11SaveAndOrganize,
  'v2-scene-12-grafik-ipucu': V2Scene12ChartClue,
  'v2-scene-13-veri-yolculugu-ve-soru': V2Scene13JourneyAndQuestion,
  'v2-scene-14-kendini-dene': V2Scene14TestYourself,
};
