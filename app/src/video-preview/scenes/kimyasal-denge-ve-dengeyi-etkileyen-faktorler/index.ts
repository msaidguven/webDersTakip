import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  ChemScene01Hook,
  ChemScene02Reversible,
  ChemScene03Comparison,
  ChemScene04PhysicalEquilibrium,
  ChemScene05ChemicalEquilibrium,
  ChemScene06DynamicEquilibrium,
  ChemScene07CollisionTheory,
} from './Scene01To07';
import {
  ChemScene08HomogeneousHeterogeneous,
  ChemScene09KcDefinition,
  ChemScene10StoichiometricPowers,
  ChemScene11PureSolidsLiquids,
  ChemScene12KcTemperatureOnly,
} from './Scene08To12';
import {
  ChemScene13QcDefinition,
  ChemScene14QcEqualsKc,
  ChemScene15QcLessThanKc,
  ChemScene16QcGreaterThanKc,
} from './Scene13To16';
import {
  ChemScene17LeChatelier,
  ChemScene18Concentration,
  ChemScene19Volume,
  ChemScene20Pressure,
  ChemScene21Temperature,
  ChemScene22TempKcComparison,
  ChemScene23Catalyst,
} from './Scene17To23';
import {
  ChemScene24FactorsSummary,
  ChemScene25FinalSummary,
  ChemScene26Question01,
  ChemScene27Question02,
  ChemScene28EcosystemActivity,
} from './Scene24To28';

export const KIMYASAL_DENGE_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'chemical-equilibrium-hook': ChemScene01Hook,
  'reversible-reaction': ChemScene02Reversible,
  'reversible-irreversible-comparison': ChemScene03Comparison,
  'physical-equilibrium': ChemScene04PhysicalEquilibrium,
  'chemical-equilibrium-definition': ChemScene05ChemicalEquilibrium,
  'dynamic-equilibrium': ChemScene06DynamicEquilibrium,
  'collision-theory-equilibrium': ChemScene07CollisionTheory,
  'homogeneous-heterogeneous-equilibrium': ChemScene08HomogeneousHeterogeneous,
  'kc-definition': ChemScene09KcDefinition,
  'kc-stoichiometric-powers': ChemScene10StoichiometricPowers,
  'kc-pure-solids-liquids': ChemScene11PureSolidsLiquids,
  'kc-temperature-only': ChemScene12KcTemperatureOnly,
  'qc-definition': ChemScene13QcDefinition,
  'qc-equals-kc': ChemScene14QcEqualsKc,
  'qc-less-than-kc': ChemScene15QcLessThanKc,
  'qc-greater-than-kc': ChemScene16QcGreaterThanKc,
  'le-chatelier-principle': ChemScene17LeChatelier,
  'concentration-effect': ChemScene18Concentration,
  'volume-effect': ChemScene19Volume,
  'pressure-effect': ChemScene20Pressure,
  'temperature-effect': ChemScene21Temperature,
  'temperature-kc-comparison': ChemScene22TempKcComparison,
  'catalyst-effect': ChemScene23Catalyst,
  'equilibrium-factors-summary': ChemScene24FactorsSummary,
  'chemical-equilibrium-final-summary': ChemScene25FinalSummary,
  'equilibrium-solved-question-01': ChemScene26Question01,
  'equilibrium-solved-question-02': ChemScene27Question02,
  'chemical-equilibrium-ecosystem-activity': ChemScene28EcosystemActivity,
};
