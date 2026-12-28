import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01DataAnalysisOpening,
  Scene02MultipleDataGroups,
  Scene03ColumnChartDefinition,
  Scene04LineChartDefinition,
  Scene05DualTripleCharts,
  Scene06BabyWeightExample,
} from './Scene01To06';
import {
  Scene07BabyWeightSolution,
  Scene08ColumnLineComparison,
  Scene09ChartSelection,
  Scene10PieChartDefinition,
  Scene11CentralAngle,
  Scene12TrainingAngleExample,
} from './Scene07To12';
import {
  Scene13ReadingAngleExample,
  Scene14ChartTransformation,
  Scene15DailyTimeDistribution,
  Scene16ChartTypesSummary,
  Scene17PopulationClosingQuestion,
  Scene18FinalKnowledgeCheck,
} from './Scene13To18';

export const VERI_ANALIZI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'data-analysis-opening': Scene01DataAnalysisOpening,
  'multiple-data-groups': Scene02MultipleDataGroups,
  'column-chart-definition': Scene03ColumnChartDefinition,
  'line-chart-definition': Scene04LineChartDefinition,
  'dual-triple-charts': Scene05DualTripleCharts,
  'baby-weight-example': Scene06BabyWeightExample,
  'baby-weight-solution': Scene07BabyWeightSolution,
  'column-line-comparison': Scene08ColumnLineComparison,
  'chart-selection': Scene09ChartSelection,
  'pie-chart-definition': Scene10PieChartDefinition,
  'central-angle': Scene11CentralAngle,
  'training-angle-example': Scene12TrainingAngleExample,
  'reading-angle-example': Scene13ReadingAngleExample,
  'chart-transformation': Scene14ChartTransformation,
  'daily-time-distribution': Scene15DailyTimeDistribution,
  'chart-types-summary': Scene16ChartTypesSummary,
  'population-closing-question': Scene17PopulationClosingQuestion,
  'final-knowledge-check': Scene18FinalKnowledgeCheck,
};
