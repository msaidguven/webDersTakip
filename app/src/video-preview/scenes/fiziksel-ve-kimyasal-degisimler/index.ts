import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  FkdScene01Hook,
  FkdScene02PhysicalDef,
  FkdScene03ParticleStructure,
  FkdScene04StateChanges,
  FkdScene05Dissolution,
  FkdScene06ShapeChanges,
  FkdScene07Attention,
} from './Scene01To07';
import {
  FkdScene08ChemicalDef,
  FkdScene09ChemicalParticles,
  FkdScene10Indicators,
  FkdScene11Rusting,
  FkdScene12Combustion,
  FkdScene13Decay,
  FkdScene14CookingFermentation,
} from './Scene08To14';
import {
  FkdScene15AppleComparison,
  FkdScene16Comparison,
  FkdScene17Summary,
  FkdScene18Reflection,
  FkdScene19Quiz1,
  FkdScene19Quiz2,
  FkdScene19Quiz3,
  FkdScene20Ending,
} from './Scene15To20';

export const FIZIKSEL_VE_KIMYASAL_DEGISIMLER_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'matter-change-hook': FkdScene01Hook,
  'physical-change-definition': FkdScene02PhysicalDef,
  'physical-particle-structure': FkdScene03ParticleStructure,
  'physical-state-changes': FkdScene04StateChanges,
  'physical-dissolution': FkdScene05Dissolution,
  'physical-shape-changes': FkdScene06ShapeChanges,
  'physical-change-attention': FkdScene07Attention,
  'chemical-change-definition': FkdScene08ChemicalDef,
  'chemical-particle-structure': FkdScene09ChemicalParticles,
  'chemical-change-indicators': FkdScene10Indicators,
  'chemical-rusting': FkdScene11Rusting,
  'chemical-combustion': FkdScene12Combustion,
  'chemical-decay': FkdScene13Decay,
  'chemical-cooking-fermentation': FkdScene14CookingFermentation,
  'apple-physical-chemical-comparison': FkdScene15AppleComparison,
  'physical-chemical-comparison': FkdScene16Comparison,
  'matter-change-summary': FkdScene17Summary,
  'matter-change-reflection': FkdScene18Reflection,
  'matter-change-quiz-1': FkdScene19Quiz1,
  'matter-change-quiz-2': FkdScene19Quiz2,
  'matter-change-quiz-3': FkdScene19Quiz3,
  'matter-change-ending': FkdScene20Ending,
};
