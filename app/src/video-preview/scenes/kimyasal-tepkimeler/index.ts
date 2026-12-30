import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01Hook,
  Scene02ReactantProduct,
  Scene03CompoundFormation,
  Scene04Definition,
  Scene05MolecularStructure,
} from './Scene01To05';
import {
  Scene06BondBreaking,
  Scene07BondFormation,
  Scene08PropertiesComparison,
  Scene09IronRusting,
  Scene10AtomConservation,
} from './Scene06To10';
import {
  Scene11MassConservation,
  Scene12SulfurExample,
  Scene13UnknownMass,
  Scene14OpenClosed,
  Scene15Summary,
} from './Scene11To15';

export const KIMYASAL_TEPKIMELER_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'chemical-reaction-hook': Scene01Hook,
  'reactant-product-intro': Scene02ReactantProduct,
  'compound-formation': Scene03CompoundFormation,
  'chemical-reaction-definition': Scene04Definition,
  'molecular-structure': Scene05MolecularStructure,
  'chemical-bond-breaking': Scene06BondBreaking,
  'chemical-bond-formation': Scene07BondFormation,
  'reactant-product-properties': Scene08PropertiesComparison,
  'iron-rusting': Scene09IronRusting,
  'atom-conservation': Scene10AtomConservation,
  'mass-conservation-intro': Scene11MassConservation,
  'sulfur-oxygen-example': Scene12SulfurExample,
  'unknown-mass-problem': Scene13UnknownMass,
  'open-closed-container': Scene14OpenClosed,
  'chemical-reaction-summary': Scene15Summary,
};
