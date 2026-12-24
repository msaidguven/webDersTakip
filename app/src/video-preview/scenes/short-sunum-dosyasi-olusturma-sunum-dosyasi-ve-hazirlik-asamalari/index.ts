import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  ShortScene01Kanca,
  ShortScene02HedefKitle,
  ShortScene03BesBolum,
  ShortScene04SoruCta,
} from './ShortScenes';

export const SHORT_SUNUM_DOSYASI_VE_HAZIRLIK_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'short-scene-01-kanca': ShortScene01Kanca,
  'short-scene-02-hedef-kitle': ShortScene02HedefKitle,
  'short-scene-03-bes-bolum': ShortScene03BesBolum,
  'short-scene-04-soru-cta': ShortScene04SoruCta,
};
