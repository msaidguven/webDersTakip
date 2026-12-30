import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01ToolToPrompt,
  Scene02InputOutput,
  Scene03QualityRelation,
  Scene04PromptDefinition,
  Scene05VagueCity,
} from './Scene01To05';
import {
  Scene06FutureCity,
  Scene07PromptComponents,
  Scene08SpaceBaseExample,
  Scene09FirstOutputNotFinal,
  Scene10IterativeShorten,
} from './Scene06To10';
import {
  Scene11SafePrompt,
  Scene12CreativeVisuals,
  Scene13HumanAgency,
  Scene14TryAndBridge,
} from './Scene11To14';

export const PROMPT_YAZIMI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'prompt-01-arac-seciminden-kullanima': Scene01ToolToPrompt,
  'prompt-02-girdi-ve-cikti': Scene02InputOutput,
  'prompt-03-girdi-isleme-sureci': Scene03QualityRelation,
  'prompt-04-prompt-kavrami': Scene04PromptDefinition,
  'prompt-05-belirsiz-komut': Scene05VagueCity,
  'prompt-06-net-komut': Scene06FutureCity,
  'prompt-07-komutun-bilesenleri': Scene07PromptComponents,
  'prompt-08-uzay-ussu-uygulamasi': Scene08SpaceBaseExample,
  'prompt-09-ilk-cikti': Scene09FirstOutputNotFinal,
  'prompt-10-asamali-gelistirme': Scene10IterativeShorten,
  'prompt-11-guvenli-komut': Scene11SafePrompt,
  'prompt-12-yaratici-gorsel': Scene12CreativeVisuals,
  'prompt-13-insanin-rolu': Scene13HumanAgency,
  'prompt-14-dene-ve-gecis': Scene14TryAndBridge,
};
