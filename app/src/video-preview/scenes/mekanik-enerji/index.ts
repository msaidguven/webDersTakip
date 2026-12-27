import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  MekScene01Hook,
  MekScene02Definition,
  MekScene03GravitationalPE,
  MekScene04PotentialVariables,
  MekScene05ReferencePoint,
  MekScene06ElasticPE,
  MekScene07SpringConstant,
} from './Scene01To07';
import {
  MekScene08KineticDef,
  MekScene09KineticMass,
  MekScene10KineticVelocity,
  MekScene11CombinedEnergy,
  MekScene12WorkKinetic,
  MekScene13Seatbelt,
} from './Scene08To13';
import {
  MekScene14Conservation,
  MekScene15Swing,
  MekScene16NewtonCradle,
  MekScene17FrictionLoss,
  MekScene18TotalConservation,
  MekScene19RegenerativeBraking,
  MekScene20Summary,
} from './Scene14To20';
import {
  MekScene21QuizKinetic,
  MekScene22QuizPotential,
  MekScene23QuizWork,
  MekScene24QuizSwing,
  MekScene25FinalChallenge,
} from './Scene21To25';

export const MEKANIK_ENERJI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'mechanical-energy-hook': MekScene01Hook,
  'mechanical-energy-definition': MekScene02Definition,
  'gravitational-potential-energy': MekScene03GravitationalPE,
  'potential-energy-variables': MekScene04PotentialVariables,
  'potential-energy-reference': MekScene05ReferencePoint,
  'elastic-potential-energy': MekScene06ElasticPE,
  'spring-constant': MekScene07SpringConstant,
  'kinetic-energy-definition': MekScene08KineticDef,
  'kinetic-energy-mass': MekScene09KineticMass,
  'kinetic-energy-velocity': MekScene10KineticVelocity,
  'combined-energy-example': MekScene11CombinedEnergy,
  'work-kinetic-energy': MekScene12WorkKinetic,
  'seatbelt-energy': MekScene13Seatbelt,
  'mechanical-energy-conservation': MekScene14Conservation,
  'swing-energy-conversion': MekScene15Swing,
  'newton-cradle-energy': MekScene16NewtonCradle,
  'friction-energy-loss': MekScene17FrictionLoss,
  'total-energy-conservation': MekScene18TotalConservation,
  'regenerative-braking': MekScene19RegenerativeBraking,
  'mechanical-energy-summary': MekScene20Summary,
  'quiz-kinetic-energy': MekScene21QuizKinetic,
  'quiz-potential-energy': MekScene22QuizPotential,
  'quiz-work-energy': MekScene23QuizWork,
  'quiz-swing': MekScene24QuizSwing,
  'final-energy-challenge': MekScene25FinalChallenge,
};
