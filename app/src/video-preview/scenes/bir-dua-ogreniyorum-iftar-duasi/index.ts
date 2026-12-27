import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  IftarScene01Opening,
  IftarScene02Definition,
  IftarScene03Sunnah,
  IftarScene04ArabicRecitation,
  IftarScene05Translation,
} from './Scene01To05';
import {
  IftarScene06Intention,
  IftarScene07Faith,
  IftarScene08Tawakkul,
  IftarScene09Rizq,
  IftarScene10Gratitude,
} from './Scene06To10';
import {
  IftarScene11Spiritual,
  IftarScene12Distinction,
  IftarScene13DailyLife,
  IftarScene14Summary,
  IftarScene15CheckOne,
  IftarScene16CheckTwoAndClosing,
} from './Scene11To16';

export const IFTAR_DUASI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'iftar-opening': IftarScene01Opening,
  'iftar-prayer-definition': IftarScene02Definition,
  'iftar-sunnah': IftarScene03Sunnah,
  'iftar-arabic-recitation': IftarScene04ArabicRecitation,
  'iftar-prayer-translation': IftarScene05Translation,
  'intention-and-sincerity': IftarScene06Intention,
  'faith-concept': IftarScene07Faith,
  'trust-and-tawakkul': IftarScene08Tawakkul,
  'rizq-concept': IftarScene09Rizq,
  'gratitude-concept': IftarScene10Gratitude,
  'spiritual-meaning': IftarScene11Spiritual,
  'important-distinction': IftarScene12Distinction,
  'daily-life-gratitude': IftarScene13DailyLife,
  'concept-summary': IftarScene14Summary,
  'knowledge-check-one': IftarScene15CheckOne,
  'knowledge-check-two': IftarScene16CheckTwoAndClosing,
};
