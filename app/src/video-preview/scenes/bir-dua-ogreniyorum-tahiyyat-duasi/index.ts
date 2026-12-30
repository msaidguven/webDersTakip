import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  TahiyyatScene01Opening,
  TahiyyatScene02PrayerPosition,
  TahiyyatScene03Meaning,
  TahiyyatScene04SpiritualImportance,
  TahiyyatScene05Teaching,
} from './Scene01To05';
import {
  TahiyyatScene06SalihServants,
  TahiyyatScene07ArabicRecitation,
  TahiyyatScene08CompleteArabic,
  TahiyyatScene09FirstMeaning,
  TahiyyatScene10ProphetSalutation,
} from './Scene06To10';
import {
  TahiyyatScene11GoodServantsMeaning,
  TahiyyatScene12Testimony,
  TahiyyatScene13Comparison,
  TahiyyatScene14Summary,
  TahiyyatScene15Reflection,
  TahiyyatScene16FinalCheck,
} from './Scene11To16';

export const TAHIYYAT_DUASI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'tahiyyat-01-opening': TahiyyatScene01Opening,
  'tahiyyat-02-prayer-position': TahiyyatScene02PrayerPosition,
  'tahiyyat-03-meaning': TahiyyatScene03Meaning,
  'tahiyyat-04-spiritual-importance': TahiyyatScene04SpiritualImportance,
  'tahiyyat-05-teaching': TahiyyatScene05Teaching,
  'tahiyyat-06-salih-servants': TahiyyatScene06SalihServants,
  'tahiyyat-07-arabic-recitation': TahiyyatScene07ArabicRecitation,
  'tahiyyat-08-complete-arabic': TahiyyatScene08CompleteArabic,
  'tahiyyat-09-first-meaning': TahiyyatScene09FirstMeaning,
  'tahiyyat-10-prophet-salutation': TahiyyatScene10ProphetSalutation,
  'tahiyyat-11-good-servants-meaning': TahiyyatScene11GoodServantsMeaning,
  'tahiyyat-12-testimony': TahiyyatScene12Testimony,
  'tahiyyat-13-comparison': TahiyyatScene13Comparison,
  'tahiyyat-14-summary': TahiyyatScene14Summary,
  'tahiyyat-15-reflection': TahiyyatScene15Reflection,
  'tahiyyat-16-final-check': TahiyyatScene16FinalCheck,
};
