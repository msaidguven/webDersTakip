import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  UzunlukScene01,
  UzunlukScene02,
  UzunlukScene03,
  UzunlukScene04,
} from './Scene01To04';
import {
  UzunlukScene05,
  UzunlukScene06,
  UzunlukScene07,
  UzunlukScene08,
} from './Scene05To08';
import {
  UzunlukScene09,
  UzunlukScene10,
  UzunlukScene11,
  UzunlukScene12,
} from './Scene09To12';
import {
  UzunlukScene13,
  UzunlukScene14,
  UzunlukScene15,
  UzunlukScene16,
  UzunlukScene17,
} from './Scene13To17';

export const UZUNLUK_OLCME_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'uzunluk-01': UzunlukScene01,
  'uzunluk-02': UzunlukScene02,
  'uzunluk-03': UzunlukScene03,
  'uzunluk-04': UzunlukScene04,
  'uzunluk-05': UzunlukScene05,
  'uzunluk-06': UzunlukScene06,
  'uzunluk-07': UzunlukScene07,
  'uzunluk-08': UzunlukScene08,
  'uzunluk-09': UzunlukScene09,
  'uzunluk-10': UzunlukScene10,
  'uzunluk-11': UzunlukScene11,
  'uzunluk-12': UzunlukScene12,
  'uzunluk-13': UzunlukScene13,
  'uzunluk-14': UzunlukScene14,
  'uzunluk-15': UzunlukScene15,
  'uzunluk-16': UzunlukScene16,
  'uzunluk-17': UzunlukScene17,
};
