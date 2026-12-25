import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01LightAbsorptionOpening,
  Scene02LightMatterInteraction,
  Scene03AbsorptionHeatConversion,
  Scene04DarkLightAbsorption,
  Scene05ClothingSeasonExample,
  Scene06RadiometerOperation,
} from './Scene01To06';
import {
  Scene07WhiteLightComposition,
  Scene08PrismDispersion,
  Scene09RainbowFormation,
  Scene10DispersionDailyExamples,
  Scene11LightPrimaryColors,
  Scene12LightSecondaryColors,
} from './Scene07To12';
import {
  Scene13NewtonDiscRotation,
  Scene14FarisiRainbowHistory,
  Scene15ObjectVisibility,
  Scene16RedAppleColor,
  Scene17WhiteBlackObject,
} from './Scene13To17';
import {
  Scene18BlueObjectBlueLight,
  Scene19BlueObjectOtherLight,
  Scene20WhiteAndGreenObject,
  Scene21RedPencilLightComparison,
} from './Scene18To21';
import {
  Scene22SolarEnergyIntroduction,
  Scene23SolarPanelEnergyConversion,
  Scene24SolarDailyApplications,
  Scene25SolarAgriculture,
  Scene26SolarTechnologyApplications,
  Scene27SolarWaterPurification,
} from './Scene22To27';
import {
  Scene28LightAbsorptionSummary,
  Scene29Quiz01,
  Scene30Quiz02,
  Scene31Quiz03,
  Scene32Quiz04,
  Scene33SolarCriticalThinking,
} from './Scene28To33';

export const ISIGIN_SOGURULMASI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'light-absorption-opening': Scene01LightAbsorptionOpening,
  'light-matter-interaction': Scene02LightMatterInteraction,
  'absorption-heat-conversion': Scene03AbsorptionHeatConversion,
  'dark-light-absorption': Scene04DarkLightAbsorption,
  'clothing-season-example': Scene05ClothingSeasonExample,
  'radiometer-operation': Scene06RadiometerOperation,
  'white-light-composition': Scene07WhiteLightComposition,
  'prism-dispersion': Scene08PrismDispersion,
  'rainbow-formation': Scene09RainbowFormation,
  'dispersion-daily-examples': Scene10DispersionDailyExamples,
  'light-primary-colors': Scene11LightPrimaryColors,
  'light-secondary-colors': Scene12LightSecondaryColors,
  'newton-disc-rotation': Scene13NewtonDiscRotation,
  'farisi-rainbow-history': Scene14FarisiRainbowHistory,
  'object-visibility': Scene15ObjectVisibility,
  'red-apple-color': Scene16RedAppleColor,
  'white-black-object': Scene17WhiteBlackObject,
  'blue-object-blue-light': Scene18BlueObjectBlueLight,
  'blue-object-other-light': Scene19BlueObjectOtherLight,
  'white-and-green-object': Scene20WhiteAndGreenObject,
  'red-pencil-light-comparison': Scene21RedPencilLightComparison,
  'solar-energy-introduction': Scene22SolarEnergyIntroduction,
  'solar-panel-energy-conversion': Scene23SolarPanelEnergyConversion,
  'solar-daily-applications': Scene24SolarDailyApplications,
  'solar-agriculture': Scene25SolarAgriculture,
  'solar-technology-applications': Scene26SolarTechnologyApplications,
  'solar-water-purification': Scene27SolarWaterPurification,
  'light-absorption-summary': Scene28LightAbsorptionSummary,
  'light-absorption-quiz-01': Scene29Quiz01,
  'light-absorption-quiz-02': Scene30Quiz02,
  'light-absorption-quiz-03': Scene31Quiz03,
  'light-absorption-quiz-04': Scene32Quiz04,
  'solar-critical-thinking': Scene33SolarCriticalThinking,
};
