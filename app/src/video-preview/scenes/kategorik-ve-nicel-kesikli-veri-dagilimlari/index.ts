import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01DataOpening,
  Scene02CategoricalData,
  Scene03DiscreteData,
  Scene04DataTypeComparison,
  Scene05ResearchQuestion,
  Scene06ResearchQuestionExample,
  Scene07ComparativeResearch,
} from './Scene01To07';
import {
  Scene08ResearchPlanning,
  Scene09OfficialDataSources,
  Scene10SurveyDesign,
  Scene11BiasedSurvey,
  Scene12DataPrivacy,
  Scene13DataCollectionExample,
  Scene14CanteenResearch,
} from './Scene08To14';
import {
  Scene15StemLeafIntro,
  Scene16StemLeafConstruction,
  Scene17StemLeafSpecialCases,
  Scene18StemLeafPractice,
} from './Scene15To18';
import {
  Scene19ArithmeticMean,
  Scene20MeanNotInData,
  Scene21Median,
  Scene22EvenMedian,
  Scene23Range,
  Scene24Mode,
  Scene25MeasureSelection,
  Scene26OutlierEffect,
} from './Scene19To26';
import {
  Scene27AProductClaim,
  Scene27BMisleadingBarChart,
  Scene27CPieChartValidation,
  Scene28FinalSummary,
} from './Scene27To30';
import {
  Scene31QuizDataType,
  Scene32QuizResearchQuestion,
  Scene33QuizStemLeaf,
  Scene34QuizMean,
  Scene35QuizMedianMode,
  Scene36QuizRange,
  Scene37QuizChartError,
  Scene38FinalReflection,
} from './Scene31To38';

export const KATEGORIK_VE_NICEL_KESIKLI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'data-opening': Scene01DataOpening,
  'categorical-data': Scene02CategoricalData,
  'discrete-quantitative-data': Scene03DiscreteData,
  'data-type-comparison': Scene04DataTypeComparison,
  'research-question': Scene05ResearchQuestion,
  'research-question-example': Scene06ResearchQuestionExample,
  'comparative-research': Scene07ComparativeResearch,
  'research-planning': Scene08ResearchPlanning,
  'official-data-sources': Scene09OfficialDataSources,
  'survey-design': Scene10SurveyDesign,
  'biased-survey': Scene11BiasedSurvey,
  'data-privacy': Scene12DataPrivacy,
  'data-collection-example': Scene13DataCollectionExample,
  'canteen-research': Scene14CanteenResearch,
  'stem-leaf-introduction': Scene15StemLeafIntro,
  'stem-leaf-construction': Scene16StemLeafConstruction,
  'stem-leaf-special-cases': Scene17StemLeafSpecialCases,
  'stem-leaf-practice': Scene18StemLeafPractice,
  'arithmetic-mean': Scene19ArithmeticMean,
  'mean-not-in-data': Scene20MeanNotInData,
  median: Scene21Median,
  'even-median': Scene22EvenMedian,
  range: Scene23Range,
  mode: Scene24Mode,
  'statistical-measure-selection': Scene25MeasureSelection,
  'mean-median-outlier': Scene26OutlierEffect,
  'product-claim': Scene27AProductClaim,
  'misleading-bar-chart': Scene27BMisleadingBarChart,
  'pie-chart-validation': Scene27CPieChartValidation,
  'final-summary': Scene28FinalSummary,
  'quiz-data-type': Scene31QuizDataType,
  'quiz-research-question': Scene32QuizResearchQuestion,
  'quiz-stem-leaf': Scene33QuizStemLeaf,
  'quiz-mean': Scene34QuizMean,
  'quiz-median-mode': Scene35QuizMedianMode,
  'quiz-range': Scene36QuizRange,
  'quiz-chart-error': Scene37QuizChartError,
  'final-reflection': Scene38FinalReflection,
};
