import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  BagScene01Hook,
  BagScene02MetalIonization,
  BagScene03ElectronSea,
  BagScene04MetallicAttraction,
  BagScene05BondStrength,
  BagScene06Conductivity,
} from './Scene01To06';
import {
  BagScene07ElectronTransfer,
  BagScene08OppositeAttraction,
  BagScene09NaClFormation,
  BagScene10CrystalLattice,
  BagScene11IonicFormulas,
} from './Scene07To11';
import {
  BagScene12CovalentSharing,
  BagScene13Equilibrium74pm,
  BagScene14CovalentTerms,
  BagScene15ApolarBond,
  BagScene16PolarBond,
} from './Scene12To16';
import {
  BagScene17LewisDots,
  BagScene18DubletOktet,
  BagScene19WaterGeometry,
  BagScene20DipoleMoment,
  BagScene21PolarBondVsMolecule,
} from './Scene17To21';
import {
  BagScene22IonicNaming,
  BagScene23IronRomanNumerals,
  BagScene24CovalentNaming,
  BagScene25CommonNames,
  BagScene26ThreeBondsComparison,
  BagScene27MetalVsSaltProperties,
} from './Scene22To27';
import {
  BagScene28Quiz1,
  BagScene29Quiz2,
  BagScene30Quiz3,
  BagScene31Summary,
} from './Scene28To31';

export const METALIK_IYONIK_VE_KOVALENT_BAGLAR_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'bag-01-neden-bir-arada': BagScene01Hook,
  'bag-02-metal-elektron-birakma': BagScene02MetalIonization,
  'bag-03-elektron-denizi': BagScene03ElectronSea,
  'bag-04-metalik-bag-kuvveti': BagScene04MetallicAttraction,
  'bag-05-bag-kuvveti-etkenleri': BagScene05BondStrength,
  'bag-06-metal-iletkenlik': BagScene06Conductivity,
  'bag-07-iyonik-elektron-alisverisi': BagScene07ElectronTransfer,
  'bag-08-zit-yuk-cekimi': BagScene08OppositeAttraction,
  'bag-09-sodyum-klorur-olusumu': BagScene09NaClFormation,
  'bag-10-iyonik-kristal-orgu': BagScene10CrystalLattice,
  'bag-11-iyonik-formuller': BagScene11IonicFormulas,
  'bag-12-kovalent-ortaklasma': BagScene12CovalentSharing,
  'bag-13-kovalent-denge-74pm': BagScene13Equilibrium74pm,
  'bag-14-kovalent-temel-kavramlar': BagScene14CovalentTerms,
  'bag-15-apolar-kovalent': BagScene15ApolarBond,
  'bag-16-polar-kovalent': BagScene16PolarBond,
  'bag-17-lewis-nokta': BagScene17LewisDots,
  'bag-18-dublet-ve-oktet': BagScene18DubletOktet,
  'bag-19-merkez-atom-su': BagScene19WaterGeometry,
  'bag-20-molekul-polarligi-dipol': BagScene20DipoleMoment,
  'bag-21-polar-bag-vs-molekul': BagScene21PolarBondVsMolecule,
  'bag-22-iyonik-adlandirma': BagScene22IonicNaming,
  'bag-23-degisken-degerlik-demir': BagScene23IronRomanNumerals,
  'bag-24-kovalent-adlandirma': BagScene24CovalentNaming,
  'bag-25-yaygin-adlar-su-amonyak': BagScene25CommonNames,
  'bag-26-uc-bag-karsilastirma': BagScene26ThreeBondsComparison,
  'bag-27-kapanis-iletken-kirilgan': BagScene27MetalVsSaltProperties,
  'bag-28-soru-1-bag-turu': BagScene28Quiz1,
  'bag-29-soru-2-elektron-transferi': BagScene29Quiz2,
  'bag-30-soru-3-polarlik': BagScene30Quiz3,
  'bag-31-genel-ozet': BagScene31Summary,
};
