import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  V4Scene01Kanca,
  V4Scene02SunumVsDosya,
  V4Scene03CanliAtolye,
} from './V4Scenes';

export const SUNUM_DOSYASI_OLUSTURMA_V4_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'v4-scene-01-kanca': V4Scene01Kanca,
  'v4-scene-02-sunum-vs-dosya': V4Scene02SunumVsDosya,
  'v4-scene-03-canli-atolye': V4Scene03CanliAtolye,
};
