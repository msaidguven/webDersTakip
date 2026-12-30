import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01BreathingMystery,
  Scene02SystemOverview,
  Scene03NoseProtection,
  Scene04UpperAirwayRoute,
  Scene05TracheaCartilage,
  Scene06BronchiBranching,
} from './Scene01To06';
import {
  Scene07BronchioleNetwork,
  Scene08AlveoliAnatomy,
  Scene09GasExchange,
  Scene10TreeAnalogy,
  Scene11LungLobes,
  Scene12DiaphragmLocation,
} from './Scene07To12';
import {
  Scene13InhalationMechanism,
  Scene14ExhalationMechanism,
  Scene15BreathingComparison,
  Scene16HealthyWeight,
  Scene17CleanAirExercise,
  Scene18NoseVsMouth,
} from './Scene13To18';
import {
  Scene19SmokingHarm,
  Scene20AddictionDefinition,
  Scene21GreenCrescentSupport,
  Scene22HealthInformationResearch,
  Scene23GreenDetector,
  Scene24FinalReview,
} from './Scene19To24';

export const SOLUNUM_SISTEMI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'breathing-mystery': Scene01BreathingMystery,
  'respiratory-system-overview': Scene02SystemOverview,
  'nose-protection': Scene03NoseProtection,
  'upper-airway-route': Scene04UpperAirwayRoute,
  'trachea-cartilage': Scene05TracheaCartilage,
  'bronchi-branching': Scene06BronchiBranching,
  'bronchiole-network': Scene07BronchioleNetwork,
  'alveoli-anatomy': Scene08AlveoliAnatomy,
  'gas-exchange': Scene09GasExchange,
  'tree-analogy': Scene10TreeAnalogy,
  'lung-lobes': Scene11LungLobes,
  'diaphragm-location': Scene12DiaphragmLocation,
  'inhalation-mechanism': Scene13InhalationMechanism,
  'exhalation-mechanism': Scene14ExhalationMechanism,
  'breathing-comparison': Scene15BreathingComparison,
  'healthy-weight': Scene16HealthyWeight,
  'clean-air-exercise': Scene17CleanAirExercise,
  'nose-vs-mouth': Scene18NoseVsMouth,
  'smoking-harm': Scene19SmokingHarm,
  'addiction-definition': Scene20AddictionDefinition,
  'green-crescent-support': Scene21GreenCrescentSupport,
  'health-information-research': Scene22HealthInformationResearch,
  'green-detector': Scene23GreenDetector,
  'final-review': Scene24FinalReview,
};
