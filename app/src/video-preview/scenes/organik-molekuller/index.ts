import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import { Scene001OrganicIntroCell } from './Chapter01';
import { Scene002OrganicSixGroups } from './Chapter01';
import { Scene003OrganicAtomStructure } from './Chapter01';
import { Scene004OrganicMonomer } from './Chapter01';
import { Scene005OrganicPolymer } from './Chapter01';
import { Scene006OrganicLipidException } from './Chapter01';
import { Scene007OrganicDehydration } from './Chapter01';
import { Scene008OrganicHydrolysis } from './Chapter01';
import { Scene009OrganicReactionsCompare } from './Chapter01';
import { Scene010OrganicDigestionHydrolysis } from './Chapter01';
import { Scene011CarbohydrateIntro } from './Chapter02';
import { Scene012CarbohydrateElements } from './Chapter02';
import { Scene013CarbohydrateMonosaccharide } from './Chapter02';
import { Scene014CarbohydrateRibose } from './Chapter02';
import { Scene015CarbohydrateDeoxyribose } from './Chapter02';
import { Scene016CarbohydrateHexoses } from './Chapter02';
import { Scene017CarbohydrateGlucose } from './Chapter02';
import { Scene018CarbohydrateFructose } from './Chapter02';
import { Scene019CarbohydrateGalactose } from './Chapter02';
import { Scene020CarbohydrateDisaccharide } from './Chapter02';
import { Scene021CarbohydrateMaltose } from './Chapter02';
import { Scene022CarbohydrateSucrose } from './Chapter02';
import { Scene023CarbohydrateLactose } from './Chapter02';
import { Scene024CarbohydrateDisaccharideCompare } from './Chapter02';
import { Scene025CarbohydratePolysaccharide } from './Chapter02';
import { Scene026CarbohydrateStarch } from './Chapter02';
import { Scene027CarbohydrateGlycogen } from './Chapter02';
import { Scene028CarbohydrateStorageCompare } from './Chapter02';
import { Scene029CarbohydrateCellulose } from './Chapter02';
import { Scene030CarbohydrateCelluloseDigestion } from './Chapter02';
import { Scene031CarbohydrateCelluloseHerbivores } from './Chapter02';
import { Scene032CarbohydrateChitin } from './Chapter02';
import { Scene033CarbohydrateChitinApplication } from './Chapter02';
import { Scene034CarbohydrateSummary } from './Chapter02';
import { Scene035LipidIntro } from './Chapter03';
import { Scene036LipidNotPolymer } from './Chapter03';
import { Scene037LipidFattyAcid } from './Chapter03';
import { Scene038LipidSaturated } from './Chapter03';
import { Scene039LipidUnsaturated } from './Chapter03';
import { Scene040LipidFattyAcidCompare } from './Chapter03';
import { Scene041LipidHydrogenation } from './Chapter03';
import { Scene042LipidEssentialFattyAcids } from './Chapter03';
import { Scene043LipidTriglyceride } from './Chapter03';
import { Scene044LipidEnergyStorage } from './Chapter03';
import { Scene045LipidPhospholipid } from './Chapter03';
import { Scene046LipidHydrophilicHydrophobic } from './Chapter03';
import { Scene047LipidMembraneBilayer } from './Chapter03';
import { Scene048LipidMembraneThought } from './Chapter03';
import { Scene049LipidSteroids } from './Chapter03';
import { Scene050LipidCholesterol } from './Chapter03';
import { Scene051LipidSummary } from './Chapter03';
import { Scene052ProteinIntro } from './Chapter04';
import { Scene053ProteinAminoAcid } from './Chapter04';
import { Scene054ProteinRGroup } from './Chapter04';
import { Scene055ProteinPeptideBond } from './Chapter04';
import { Scene056ProteinPolypeptide } from './Chapter04';
import { Scene057ProteinRibosome } from './Chapter04';
import { Scene058ProteinFolding } from './Chapter04';
import { Scene059ProteinDenaturation } from './Chapter04';
import { Scene060ProteinPrimaryStructure } from './Chapter04';
import { Scene061ProteinRenaturation } from './Chapter04';
import { Scene062ProteinMilkRenaturation } from './Chapter04';
import { Scene063ProteinEggDenaturation } from './Chapter04';
import { Scene064ProteinSummary } from './Chapter04';
import { Scene065EnzymeIntro } from './Chapter05';
import { Scene066EnzymeActivationEnergy } from './Chapter05';
import { Scene067EnzymeDoesNotStart } from './Chapter05';
import { Scene068EnzymeSubstrate } from './Chapter05';
import { Scene069EnzymeLockKey } from './Chapter05';
import { Scene070EnzymeInducedFit } from './Chapter05';
import { Scene071EnzymeSimple } from './Chapter05';
import { Scene072EnzymeComplex } from './Chapter05';
import { Scene073EnzymeCofactorCoenzyme } from './Chapter05';
import { Scene074EnzymeFeedback } from './Chapter05';
import { Scene075EnzymeWater } from './Chapter05';
import { Scene076EnzymeActivatorInhibitor } from './Chapter05';
import { Scene077EnzymeTemperature } from './Chapter05';
import { Scene078EnzymeLowTemperature } from './Chapter05';
import { Scene079EnzymePh } from './Chapter05';
import { Scene080EnzymeSurfaceArea } from './Chapter05';
import { Scene081EnzymeCatalase } from './Chapter05';
import { Scene082EnzymeCatalaseReaction } from './Chapter05';
import { Scene083EnzymeCatalaseTemperatureExperiment } from './Chapter05';
import { Scene084EnzymeYeastTemperature } from './Chapter05';
import { Scene085EnzymeSummary } from './Chapter05';
import { Scene086NucleicIntro } from './Chapter06';
import { Scene087NucleicNucleotide } from './Chapter06';
import { Scene088NucleicBases } from './Chapter06';
import { Scene089NucleicDna } from './Chapter06';
import { Scene090NucleicDnaPairing } from './Chapter06';
import { Scene091NucleicDnaRatio } from './Chapter06';
import { Scene092NucleicRna } from './Chapter06';
import { Scene093NucleicDnaRnaCompare } from './Chapter06';
import { Scene094VitaminIntro } from './Chapter07';
import { Scene095VitaminSolubility } from './Chapter07';
import { Scene096VitaminA } from './Chapter07';
import { Scene097VitaminD } from './Chapter07';
import { Scene098VitaminEK } from './Chapter07';
import { Scene099VitaminBC } from './Chapter07';
import { Scene100VitaminStorage } from './Chapter07';
import { Scene101FoodAnalysisIntro } from './Chapter08';
import { Scene102FoodLugolStarch } from './Chapter08';
import { Scene103FoodLugolGlycogen } from './Chapter08';
import { Scene104FoodCelluloseTest } from './Chapter08';
import { Scene105FoodBenedictGlucose } from './Chapter08';
import { Scene106FoodFehling } from './Chapter08';
import { Scene107FoodBarfoed } from './Chapter08';
import { Scene108FoodBiuret } from './Chapter08';
import { Scene109FoodNitricAcid } from './Chapter08';
import { Scene110FoodNinhydrin } from './Chapter08';
import { Scene111FoodProteinIndicators } from './Chapter08';
import { Scene112FoodSudan } from './Chapter08';
import { Scene113FoodOsmicAcid } from './Chapter08';
import { Scene114FoodIndicatorsSummary } from './Chapter08';
import { Scene115FoodExperimentDesign } from './Chapter09';
import { Scene116FoodResultValidation } from './Chapter09';
import { Scene117EnzymeExperimentDesign } from './Chapter09';
import { Scene118EnzymeExperimentMeasurement } from './Chapter09';
import { Scene119OrganicFinalSummary } from './Chapter10';
import { Scene120OrganicFinalStarvation } from './Chapter10';

export const ORGANIK_MOLEKULLER_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'organic-intro-cell': Scene001OrganicIntroCell,
  'organic-six-groups': Scene002OrganicSixGroups,
  'organic-atom-structure': Scene003OrganicAtomStructure,
  'organic-monomer': Scene004OrganicMonomer,
  'organic-polymer': Scene005OrganicPolymer,
  'organic-lipid-exception': Scene006OrganicLipidException,
  'organic-dehydration': Scene007OrganicDehydration,
  'organic-hydrolysis': Scene008OrganicHydrolysis,
  'organic-reactions-compare': Scene009OrganicReactionsCompare,
  'organic-digestion-hydrolysis': Scene010OrganicDigestionHydrolysis,
  'carbohydrate-intro': Scene011CarbohydrateIntro,
  'carbohydrate-elements': Scene012CarbohydrateElements,
  'carbohydrate-monosaccharide': Scene013CarbohydrateMonosaccharide,
  'carbohydrate-ribose': Scene014CarbohydrateRibose,
  'carbohydrate-deoxyribose': Scene015CarbohydrateDeoxyribose,
  'carbohydrate-hexoses': Scene016CarbohydrateHexoses,
  'carbohydrate-glucose': Scene017CarbohydrateGlucose,
  'carbohydrate-fructose': Scene018CarbohydrateFructose,
  'carbohydrate-galactose': Scene019CarbohydrateGalactose,
  'carbohydrate-disaccharide': Scene020CarbohydrateDisaccharide,
  'carbohydrate-maltose': Scene021CarbohydrateMaltose,
  'carbohydrate-sucrose': Scene022CarbohydrateSucrose,
  'carbohydrate-lactose': Scene023CarbohydrateLactose,
  'carbohydrate-disaccharide-compare': Scene024CarbohydrateDisaccharideCompare,
  'carbohydrate-polysaccharide': Scene025CarbohydratePolysaccharide,
  'carbohydrate-starch': Scene026CarbohydrateStarch,
  'carbohydrate-glycogen': Scene027CarbohydrateGlycogen,
  'carbohydrate-storage-compare': Scene028CarbohydrateStorageCompare,
  'carbohydrate-cellulose': Scene029CarbohydrateCellulose,
  'carbohydrate-cellulose-digestion': Scene030CarbohydrateCelluloseDigestion,
  'carbohydrate-cellulose-herbivores': Scene031CarbohydrateCelluloseHerbivores,
  'carbohydrate-chitin': Scene032CarbohydrateChitin,
  'carbohydrate-chitin-application': Scene033CarbohydrateChitinApplication,
  'carbohydrate-summary': Scene034CarbohydrateSummary,
  'lipid-intro': Scene035LipidIntro,
  'lipid-not-polymer': Scene036LipidNotPolymer,
  'lipid-fatty-acid': Scene037LipidFattyAcid,
  'lipid-saturated': Scene038LipidSaturated,
  'lipid-unsaturated': Scene039LipidUnsaturated,
  'lipid-fatty-acid-compare': Scene040LipidFattyAcidCompare,
  'lipid-hydrogenation': Scene041LipidHydrogenation,
  'lipid-essential-fatty-acids': Scene042LipidEssentialFattyAcids,
  'lipid-triglyceride': Scene043LipidTriglyceride,
  'lipid-energy-storage': Scene044LipidEnergyStorage,
  'lipid-phospholipid': Scene045LipidPhospholipid,
  'lipid-hydrophilic-hydrophobic': Scene046LipidHydrophilicHydrophobic,
  'lipid-membrane-bilayer': Scene047LipidMembraneBilayer,
  'lipid-membrane-thought': Scene048LipidMembraneThought,
  'lipid-steroids': Scene049LipidSteroids,
  'lipid-cholesterol': Scene050LipidCholesterol,
  'lipid-summary': Scene051LipidSummary,
  'protein-intro': Scene052ProteinIntro,
  'protein-amino-acid': Scene053ProteinAminoAcid,
  'protein-r-group': Scene054ProteinRGroup,
  'protein-peptide-bond': Scene055ProteinPeptideBond,
  'protein-polypeptide': Scene056ProteinPolypeptide,
  'protein-ribosome': Scene057ProteinRibosome,
  'protein-folding': Scene058ProteinFolding,
  'protein-denaturation': Scene059ProteinDenaturation,
  'protein-primary-structure': Scene060ProteinPrimaryStructure,
  'protein-renaturation': Scene061ProteinRenaturation,
  'protein-milk-renaturation': Scene062ProteinMilkRenaturation,
  'protein-egg-denaturation': Scene063ProteinEggDenaturation,
  'protein-summary': Scene064ProteinSummary,
  'enzyme-intro': Scene065EnzymeIntro,
  'enzyme-activation-energy': Scene066EnzymeActivationEnergy,
  'enzyme-does-not-start': Scene067EnzymeDoesNotStart,
  'enzyme-substrate': Scene068EnzymeSubstrate,
  'enzyme-lock-key': Scene069EnzymeLockKey,
  'enzyme-induced-fit': Scene070EnzymeInducedFit,
  'enzyme-simple': Scene071EnzymeSimple,
  'enzyme-complex': Scene072EnzymeComplex,
  'enzyme-cofactor-coenzyme': Scene073EnzymeCofactorCoenzyme,
  'enzyme-feedback': Scene074EnzymeFeedback,
  'enzyme-water': Scene075EnzymeWater,
  'enzyme-activator-inhibitor': Scene076EnzymeActivatorInhibitor,
  'enzyme-temperature': Scene077EnzymeTemperature,
  'enzyme-low-temperature': Scene078EnzymeLowTemperature,
  'enzyme-ph': Scene079EnzymePh,
  'enzyme-surface-area': Scene080EnzymeSurfaceArea,
  'enzyme-catalase': Scene081EnzymeCatalase,
  'enzyme-catalase-reaction': Scene082EnzymeCatalaseReaction,
  'enzyme-catalase-temperature-experiment': Scene083EnzymeCatalaseTemperatureExperiment,
  'enzyme-yeast-temperature': Scene084EnzymeYeastTemperature,
  'enzyme-summary': Scene085EnzymeSummary,
  'nucleic-intro': Scene086NucleicIntro,
  'nucleic-nucleotide': Scene087NucleicNucleotide,
  'nucleic-bases': Scene088NucleicBases,
  'nucleic-dna': Scene089NucleicDna,
  'nucleic-dna-pairing': Scene090NucleicDnaPairing,
  'nucleic-dna-ratio': Scene091NucleicDnaRatio,
  'nucleic-rna': Scene092NucleicRna,
  'nucleic-dna-rna-compare': Scene093NucleicDnaRnaCompare,
  'vitamin-intro': Scene094VitaminIntro,
  'vitamin-solubility': Scene095VitaminSolubility,
  'vitamin-a': Scene096VitaminA,
  'vitamin-d': Scene097VitaminD,
  'vitamin-e-k': Scene098VitaminEK,
  'vitamin-b-c': Scene099VitaminBC,
  'vitamin-storage': Scene100VitaminStorage,
  'food-analysis-intro': Scene101FoodAnalysisIntro,
  'food-lugol-starch': Scene102FoodLugolStarch,
  'food-lugol-glycogen': Scene103FoodLugolGlycogen,
  'food-cellulose-test': Scene104FoodCelluloseTest,
  'food-benedict-glucose': Scene105FoodBenedictGlucose,
  'food-fehling': Scene106FoodFehling,
  'food-barfoed': Scene107FoodBarfoed,
  'food-biuret': Scene108FoodBiuret,
  'food-nitric-acid': Scene109FoodNitricAcid,
  'food-ninhydrin': Scene110FoodNinhydrin,
  'food-protein-indicators': Scene111FoodProteinIndicators,
  'food-sudan': Scene112FoodSudan,
  'food-osmic-acid': Scene113FoodOsmicAcid,
  'food-indicators-summary': Scene114FoodIndicatorsSummary,
  'food-experiment-design': Scene115FoodExperimentDesign,
  'food-result-validation': Scene116FoodResultValidation,
  'enzyme-experiment-design': Scene117EnzymeExperimentDesign,
  'enzyme-experiment-measurement': Scene118EnzymeExperimentMeasurement,
  'organic-final-summary': Scene119OrganicFinalSummary,
  'organic-final-starvation': Scene120OrganicFinalStarvation,
};
