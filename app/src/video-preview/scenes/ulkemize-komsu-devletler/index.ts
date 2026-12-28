import type React from 'react';
import type { PreviewSceneProps } from '../../types';
import {
  UkdScene01OpeningMap,
  UkdScene02LandNeighbor,
  UkdScene03ResearchSources,
  UkdScene04VerifyRecord,
  UkdScene05KnowledgeCheckSources,
  UkdScene06WestNeighborsMap,
  UkdScene07Bulgaria,
} from './Scene01To07';
import {
  UkdScene08Greece,
  UkdScene09WestComparison,
  UkdScene10EdirneGates,
  UkdScene11Georgia,
  UkdScene12Armenia,
  UkdScene13Nakhchivan,
  UkdScene14Iran,
} from './Scene08To14';
import {
  UkdScene15IgdirThreeNeighbors,
  UkdScene16Iraq,
  UkdScene17SyriaLongestBorder,
  UkdScene18EightNeighborsOverview,
  UkdScene19BorderFeatures,
  UkdScene20HakkariNeighbors,
  UkdScene21BorderGate,
} from './Scene15To21';
import {
  UkdScene22RecordCountryFacts,
  UkdScene23Summary,
  UkdScene24CheckNeighbor,
  UkdScene25CheckShortestBorder,
  UkdScene26CheckVerification,
  UkdScene27ClosingReflection,
} from './Scene22To27';

export const ULKEMIZE_KOMSU_DEVLETLER_SCENE_COMPONENTS: Record<
  string,
  React.ComponentType<PreviewSceneProps>
> = {
  's01-opening-map': UkdScene01OpeningMap,
  's02-land-neighbor': UkdScene02LandNeighbor,
  's03-research-sources': UkdScene03ResearchSources,
  's04-verify-record': UkdScene04VerifyRecord,
  's05-knowledge-check-sources': UkdScene05KnowledgeCheckSources,
  's06-west-neighbors-map': UkdScene06WestNeighborsMap,
  's07-bulgaria': UkdScene07Bulgaria,
  's08-greece': UkdScene08Greece,
  's09-west-comparison': UkdScene09WestComparison,
  's10-edirne-gates': UkdScene10EdirneGates,
  's11-georgia': UkdScene11Georgia,
  's12-armenia': UkdScene12Armenia,
  's13-nakhchivan': UkdScene13Nakhchivan,
  's14-iran': UkdScene14Iran,
  's15-igdir-three-neighbors': UkdScene15IgdirThreeNeighbors,
  's16-iraq': UkdScene16Iraq,
  's17-syria-longest-border': UkdScene17SyriaLongestBorder,
  's18-eight-neighbors-overview': UkdScene18EightNeighborsOverview,
  's19-border-features': UkdScene19BorderFeatures,
  's20-hakkari-neighbors': UkdScene20HakkariNeighbors,
  's21-border-gate': UkdScene21BorderGate,
  's22-record-country-facts': UkdScene22RecordCountryFacts,
  's23-summary': UkdScene23Summary,
  's24-check-neighbor': UkdScene24CheckNeighbor,
  's25-check-shortest-border': UkdScene25CheckShortestBorder,
  's26-check-verification': UkdScene26CheckVerification,
  's27-closing-reflection': UkdScene27ClosingReflection,
};
