import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  EffectivePresentationScene,
  PresentationDefinitionScene,
  PresentationProblemOpeningScene,
  SlideDefinitionScene,
  WordProcessorVsPresentationScene,
} from './Scenes01To05';
import {
  ObjectAnimationScene,
  PresentationThemeScene,
  SlideElementsScene,
  SlideTransitionScene,
  TransitionAnimationComparisonScene,
} from './Scenes06To10';
import {
  InterfaceOverviewScene,
  InterfaceToolbarAndPanelScene,
  InterfaceWorkspaceStatusScene,
  ShortcutsAndSaveScene,
  TraditionalPresentationToolsScene,
} from './Scenes11To15';
import {
  AiPresentationToolsScene,
  PresentationFileFormatsScene,
  PresentationFinalReviewScene,
  PresentationSoftwareSelectionScene,
  PresentationUseCasesScene,
} from './Scenes16To20';

export const SUNUM_PROGRAMLARINA_GIRIS_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  'presentation-problem-opening': PresentationProblemOpeningScene,
  'presentation-definition': PresentationDefinitionScene,
  'slide-definition': SlideDefinitionScene,
  'word-processor-vs-presentation': WordProcessorVsPresentationScene,
  'effective-presentation': EffectivePresentationScene,
  'slide-elements': SlideElementsScene,
  'presentation-theme': PresentationThemeScene,
  'slide-transition': SlideTransitionScene,
  'object-animation': ObjectAnimationScene,
  'transition-animation-comparison': TransitionAnimationComparisonScene,
  'interface-overview': InterfaceOverviewScene,
  'interface-toolbar-and-panel': InterfaceToolbarAndPanelScene,
  'interface-workspace-status': InterfaceWorkspaceStatusScene,
  'shortcuts-and-save': ShortcutsAndSaveScene,
  'traditional-presentation-tools': TraditionalPresentationToolsScene,
  'ai-presentation-tools': AiPresentationToolsScene,
  'presentation-software-selection': PresentationSoftwareSelectionScene,
  'presentation-file-formats': PresentationFileFormatsScene,
  'presentation-use-cases': PresentationUseCasesScene,
  'presentation-final-review': PresentationFinalReviewScene,
};
