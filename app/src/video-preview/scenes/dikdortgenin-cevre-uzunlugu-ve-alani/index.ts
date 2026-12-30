import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  Scene01RectangleIntro,
  Scene02PerimeterDefinition,
  Scene03PerimeterEvenRule,
  Scene04SamePerimeterDifferentRectangles,
  Scene05SquareSpecialRectangle,
  Scene06MinimumSideExample,
} from './Scene01To06';
import {
  Scene07AreaDefinition,
  Scene08AreaFormula,
  Scene09GardenAreaExample,
  Scene10UnknownSideCalculation,
  Scene11UnitSquareReason,
} from './Scene07To11';
import {
  Scene12SameAreaDifferentPerimeter,
  Scene13SameArea36,
  Scene14SamePerimeterDifferentArea,
  Scene15WireMaximumArea,
  Scene16MaximumAreaExample,
} from './Scene12To16';
import {
  Scene17FloorTilingIntro,
  Scene18TileCostExample,
  Scene19FenceMinimumPerimeter,
  Scene20NestedAreaProblem,
  Scene21ConceptSummary,
} from './Scene17To21';
import {
  Scene22QuizPerimeter,
  Scene23QuizArea,
  Scene24QuizUnknownSide,
  Scene25QuizMaximumArea,
  Scene26ClosingDiscussion,
} from './Scene22To26';

export const DIKDORTGENIN_CEVRE_VE_ALANI_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'rectangle-intro': Scene01RectangleIntro,
  'perimeter-definition': Scene02PerimeterDefinition,
  'perimeter-even-rule': Scene03PerimeterEvenRule,
  'same-perimeter-different-rectangles': Scene04SamePerimeterDifferentRectangles,
  'square-special-rectangle': Scene05SquareSpecialRectangle,
  'minimum-side-example': Scene06MinimumSideExample,
  'area-definition': Scene07AreaDefinition,
  'area-formula': Scene08AreaFormula,
  'garden-area-example': Scene09GardenAreaExample,
  'unknown-side-calculation': Scene10UnknownSideCalculation,
  'unit-square-reason': Scene11UnitSquareReason,
  'same-area-different-perimeter': Scene12SameAreaDifferentPerimeter,
  'same-area-36': Scene13SameArea36,
  'same-perimeter-different-area': Scene14SamePerimeterDifferentArea,
  'wire-maximum-area': Scene15WireMaximumArea,
  'maximum-area-example': Scene16MaximumAreaExample,
  'floor-tiling-intro': Scene17FloorTilingIntro,
  'tile-cost-example': Scene18TileCostExample,
  'fence-minimum-perimeter': Scene19FenceMinimumPerimeter,
  'nested-area-problem': Scene20NestedAreaProblem,
  'concept-summary': Scene21ConceptSummary,
  'quiz-perimeter': Scene22QuizPerimeter,
  'quiz-area': Scene23QuizArea,
  'quiz-unknown-side': Scene24QuizUnknownSide,
  'quiz-maximum-area': Scene25QuizMaximumArea,
  'closing-discussion': Scene26ClosingDiscussion,
};
