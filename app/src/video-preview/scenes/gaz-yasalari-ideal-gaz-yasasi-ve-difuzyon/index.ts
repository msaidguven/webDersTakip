import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  GasScene01Intro,
  GasScene02GeneralProperties,
  GasScene03KmtPrinciples,
  GasScene04EqualKineticEnergy,
} from './Scene01To04';
import {
  GasScene05FourVariables,
  GasScene06PressureUnits,
  GasScene07KelvinTemperature,
  GasScene08BoyleLaw,
  GasScene09BoyleGraph,
} from './Scene05To09';
import {
  GasScene10CharlesLaw,
  GasScene11CharlesGraph,
  GasScene12GayLussacLaw,
  GasScene13AvogadroLaw,
  GasScene14LawsComparison,
} from './Scene10To14';
import {
  GasScene15IdealDerivation,
  GasScene16IdealGasModel,
  GasScene17IdealGasEquation,
} from './Scene15To17';
import {
  GasScene18Diffusion,
  GasScene19Effusion,
  GasScene20DiffVsEff,
  GasScene21GrahamLaw,
  GasScene22TempDiffusion,
  GasScene23UraniumIsotope,
  GasScene24NaturalGasOdorant,
} from './Scene18To24';
import {
  GasScene25Summary,
  GasScene26QuizBoyle,
  GasScene27QuizCharles,
  GasScene28QuizGraham,
  GasScene29SafetyThinking,
} from './Scene25To29';

export const GAZ_YASALARI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'gas-intro-molecular-world': GasScene01Intro,
  'gas-general-properties': GasScene02GeneralProperties,
  'kinetic-molecular-principles': GasScene03KmtPrinciples,
  'equal-kinetic-energy': GasScene04EqualKineticEnergy,
  'four-gas-variables': GasScene05FourVariables,
  'pressure-units': GasScene06PressureUnits,
  'kelvin-temperature': GasScene07KelvinTemperature,
  'boyle-law': GasScene08BoyleLaw,
  'boyle-graph': GasScene09BoyleGraph,
  'charles-law': GasScene10CharlesLaw,
  'charles-graph': GasScene11CharlesGraph,
  'gay-lussac-law': GasScene12GayLussacLaw,
  'avogadro-law': GasScene13AvogadroLaw,
  'gas-laws-comparison': GasScene14LawsComparison,
  'ideal-gas-derivation': GasScene15IdealDerivation,
  'ideal-gas-model': GasScene16IdealGasModel,
  'ideal-gas-equation': GasScene17IdealGasEquation,
  'diffusion-definition': GasScene18Diffusion,
  'effusion-definition': GasScene19Effusion,
  'diffusion-effusion-comparison': GasScene20DiffVsEff,
  'graham-law': GasScene21GrahamLaw,
  'temperature-diffusion-speed': GasScene22TempDiffusion,
  'uranium-isotope-diffusion': GasScene23UraniumIsotope,
  'natural-gas-odorant': GasScene24NaturalGasOdorant,
  'gas-laws-summary': GasScene25Summary,
  'quiz-boyle': GasScene26QuizBoyle,
  'quiz-charles': GasScene27QuizCharles,
  'quiz-graham': GasScene28QuizGraham,
  'gas-safety-thinking': GasScene29SafetyThinking,
};
