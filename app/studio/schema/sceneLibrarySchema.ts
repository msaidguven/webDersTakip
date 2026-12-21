import { z } from 'zod';

export const SubjectDomainIdSchema = z.enum([
  'science',
  'history',
  'mathematics',
  'geography',
  'informatics',
  'turkish',
  'social-studies',
  'general-pedagogy',
]);

export const PedagogicalStageRoleSchema = z.enum([
  'hook_intro',
  'daily_life_link',
  'core_concept',
  'visual_explanation',
  'experiment_or_case',
  'step_by_step',
  'reinforcing_example',
  'quick_recap',
  'learning_check',
]);

export const LegacySceneComponentIdSchema = z.enum([
  'linear-propagation',
  'specular-reflection',
  'diffuse-reflection',
  'reflection-elements',
  'perpendicular-ray',
  'custom-ray-lab',
  'concept-copyright',
  'concept-license-cards',
  'concept-comparison-matrix',
  'concept-security-alert',
  'concept-ai-ethics',
  'history-map-turkistan',
  'history-state-timeline',
  'history-culture-artifacts',
  'history-islam-institutions',
  'history-emeviler-abbasiler',
  'cinematic-doc-intro',
  'cinematic-licensed-software',
  'cinematic-open-source',
  'cinematic-freeware-shareware',
  'cinematic-security-risk',
  'cinematic-finale-summary',
  'doc-history-intro',
  'doc-history-map',
  'doc-history-states',
  'doc-history-artifacts',
  'doc-history-islam',
  'doc-history-timeline',
  'doc-geography-map',
  'doc-math-step',
  'dynamic-lesson-scene',
]);

export const LibrarySceneComponentIdSchema = z.enum([
  'HistoricalMapScene',
  'MigrationRouteScene',
  'HistoricalTimelineScene',
  'TerritoryChangeScene',
  'HistoricalEventScene',
  'LightReflectionScene',
  'LightRefractionScene',
  'SolarSystemScene',
  'SolarEclipseScene',
  'SolarEclipseScene3D',
  'CellStructureScene',
  'ElectricCircuitScene',
  'ParticleSimulationScene',
  'ExperimentScene',
  'EquationScene',
  'FractionScene',
  'GeometryScene',
  'GraphScene',
  'StepByStepSolutionScene',
  'WorldMapScene',
  'ClimateMapScene',
  'PopulationMapScene',
  'ElevationScene',
  'NaturalDisasterScene',
  'NetworkTopologyScene',
  'DataFlowScene',
  'ComputerHardwareScene',
  'AlgorithmScene',
  'InterfaceSimulationScene',
  'SentenceAnalysisScene',
  'WordHighlightScene',
  'ParagraphAnalysisScene',
  'GrammarScene',
  'CivicScenarioScene',
  'EconomicActivityScene',
  'ConceptFlowScene',
  'HookIntroScene',
  'SummaryRecapScene',
  'LearningCheckScene',
]);

export const SceneComponentIdSchema = z.union([
  LegacySceneComponentIdSchema,
  LibrarySceneComponentIdSchema,
]);

// ─── Kelime & Bookmark Senkron Şemaları ─────────────────────────────────────────────────────

export const WordTimingSchema = z.object({
  word: z.string().min(1),
  startSec: z.number().min(0),
  endSec: z.number().min(0),
  charOffset: z.number().int().min(0).optional(),
  charLength: z.number().int().min(0).optional(),
  source: z.enum(['azure-word-boundary', 'ssml-bookmark', 'measured-sentence']),
});

export const BookmarkTimingSchema = z.object({
  mark: z.string().min(1),
  timeSec: z.number().min(0),
  targetObjectId: z.string().optional(),
  description: z.string().optional(),
});

export const SyncTriggerSchema = z.object({
  mode: z.enum(['bookmark', 'word-match', 'time-sec']),
  bookmark: z.string().min(1).optional(),
  wordPhrase: z.string().min(1).optional(),
  occurrence: z.number().int().min(1).optional(),
  atSec: z.number().min(0).optional(),
  offsetSec: z.number().optional(),
  durationSec: z.number().positive().optional(),
});

export const SceneMotionEventSchema = z.object({
  id: z.string().min(1),
  targetObjectId: z.string().min(1),
  action: z.enum([
    'appear',
    'disappear',
    'move',
    'draw-svg',
    'highlight-region',
    'camera-focus',
    'morph',
    'split',
    'merge',
    'callout',
    'pulse',
    'step-reveal',
  ]),
  trigger: SyncTriggerSchema,
  easing: z.enum(['ease-in-out', 'ease-out', 'cinematic-drift', 'spring']).optional(),
  params: z.record(z.string(), z.union([z.string(), z.number(), z.boolean()])).optional(),
});

export const MultiCameraKeyframeSchema = z.object({
  id: z.string().min(1),
  trigger: SyncTriggerSchema,
  x: z.number().min(-960).max(960),
  y: z.number().min(-540).max(540),
  zoom: z.number().min(0.6).max(3.0),
  tiltX: z.number().min(-20).max(20).optional(),
  tiltY: z.number().min(-20).max(20).optional(),
  focusObjectId: z.string().optional(),
  focusLonLat: z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)]).optional(),
  easing: z.enum(['ease-in-out', 'ease-out', 'cinematic-drift', 'spring']).default('ease-in-out'),
});

// ─── Coğrafi Veri Şemaları ──────────────────────────────────────────────────────────────────

export const GeoDatasetReferenceSchema = z.object({
  datasetId: z.enum([
    'natural-earth-50m-eurasia',
    'natural-earth-110m-world',
    'turkey-physical-provinces-v1',
    'historical-period-regions-v1',
  ]),
  sourceName: z.string().min(1),
  license: z.string().min(1),
  boundaryEpoch: z.enum(['physical-geography-only', 'historical-period-verified', 'modern-political']),
  historicalPeriodLabel: z.string().optional(),
  projection: z.enum(['mercator', 'equirectangular', 'anatolia-conic']),
  viewport: z.object({
    minLon: z.number().min(-180).max(180),
    maxLon: z.number().min(-180).max(180),
    minLat: z.number().min(-90).max(90),
    maxLat: z.number().min(-90).max(90),
  }),
});

export const GeoFeaturePinSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  lon: z.number().min(-180).max(180),
  lat: z.number().min(-90).max(90),
  category: z.enum([
    'sea',
    'lake',
    'mountain',
    'river',
    'region',
    'capital',
    'city',
    'battle',
    'milestone',
  ]),
  trigger: SyncTriggerSchema.optional(),
});

export const GeoAnimatedRouteSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  waypoints: z.array(z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)])).min(2),
  color: z.string().optional(),
  style: z.enum(['migration-arrow', 'trade-route', 'front-line', 'wind-current']).optional(),
  groupMarkerLabel: z.string().optional(),
  trigger: SyncTriggerSchema.optional(),
});

export const GeoRegionPolygonSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1),
  periodLabel: z.string().optional(),
  coordinates: z.array(z.tuple([z.number().min(-180).max(180), z.number().min(-90).max(90)])).min(3),
  fillColor: z.string().optional(),
  strokeColor: z.string().optional(),
  approximateBoundary: z.boolean().optional(),
  trigger: SyncTriggerSchema.optional(),
});

// ─── Ders Türlerine Özel Parametrik Sahne Konfigürasyon Şemaları ────────────────────────────

export const LightReflectionSceneConfigSchema = z.object({
  kind: z.literal('LightReflectionScene'),
  stageVariant: z.enum([
    'dark-room-source',
    'linear-propagation',
    'mirror-arrival',
    'angle-laws',
    'smooth-vs-rough',
    'daily-life-mirrors',
    'animated-summary',
  ]),
  ambientDarkness: z.number().min(0).max(1).default(0.85),
  incidenceAngleDeg: z.number().min(0).max(80).default(40),
  rayCount: z.number().int().min(1).max(9).default(1),
  surfaceType: z.enum(['flat-mirror', 'rough-surface', 'split-comparison']).default('flat-mirror'),
  showLightSource: z.boolean().default(true),
  showNormalLine: z.boolean().default(true),
  showAngleArcs: z.boolean().default(true),
  showObserverEye: z.boolean().optional(),
  dailyLifeExample: z
    .enum(['bathroom-mirror', 'calm-lake', 'car-side-mirror', 'periscope', 'moon-reflection'])
    .optional(),
  cueMarks: z
    .object({
      sourceAppearMark: z.string().optional(),
      mirrorAppearMark: z.string().optional(),
      rayHitMark: z.string().optional(),
      normalDrawMark: z.string().optional(),
      rayReflectMark: z.string().optional(),
      angleRevealMark: z.string().optional(),
    })
    .optional(),
});

export const LightRefractionSceneConfigSchema = z.object({
  kind: z.literal('LightRefractionScene'),
  topMedium: z.object({ name: z.string().min(1), refractiveIndex: z.number().min(1), tint: z.string() }),
  bottomMedium: z.object({ name: z.string().min(1), refractiveIndex: z.number().min(1), tint: z.string() }),
  incidenceAngleDeg: z.number().min(0).max(85),
  showNormalLine: z.boolean().default(true),
  showSpeedChangeParticles: z.boolean().default(true),
  cueMarks: z
    .object({
      incidentMark: z.string().optional(),
      boundaryHitMark: z.string().optional(),
      refractedMark: z.string().optional(),
    })
    .optional(),
});

export const SolarSystemSceneConfigSchema = z.object({
  kind: z.literal('SolarSystemScene'),
  scaleMode: z.enum(['educational-readable', 'relative-size-comparison']).default('educational-readable'),
  focusBodies: z.array(z.string().min(1)).min(1),
  orbitalSpeedMultiplier: z.number().min(0.1).max(10).default(1),
  showOrbits: z.boolean().default(true),
  showInfoCallouts: z.boolean().default(true),
});

export const SolarEclipseSceneConfigSchema = z.object({ kind: z.literal('SolarEclipseScene') });
export const SolarEclipseScene3DConfigSchema = z.object({ kind: z.literal('SolarEclipseScene3D') });

export const CellStructureSceneConfigSchema = z.object({
  kind: z.literal('CellStructureScene'),
  cellType: z.enum(['animal', 'plant', 'comparison']),
  organelles: z
    .array(
      z.object({
        id: z.string().min(1),
        name: z.string().min(1),
        functionSummary: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const ElectricCircuitSceneConfigSchema = z.object({
  kind: z.literal('ElectricCircuitScene'),
  topology: z.enum(['simple-loop', 'series', 'parallel']),
  batteryVolts: z.number().positive().default(9),
  bulbCount: z.number().int().min(1).max(6).default(1),
  switchState: z.enum(['open', 'closed', 'toggle-on-cue']).default('closed'),
  showElectronFlow: z.boolean().default(true),
  switchToggleTrigger: SyncTriggerSchema.optional(),
  visualStyle: z.enum(['schematic', 'realistic', 'dual']).optional(),
});

export const ParticleSimulationSceneConfigSchema = z.object({
  kind: z.literal('ParticleSimulationScene'),
  states: z.array(z.enum(['solid', 'liquid', 'gas'])).min(1),
  temperatureC: z.number().min(-273).max(2000),
  animateHeatingOrCooling: z.enum(['heating', 'cooling', 'steady']).optional(),
  particleCount: z.number().int().min(8).max(120).default(36),
});

export const ExperimentSceneConfigSchema = z.object({
  kind: z.literal('ExperimentScene'),
  experimentTitle: z.string().min(1),
  hypothesis: z.string().min(1),
  variables: z
    .object({
      independent: z.string().optional(),
      dependent: z.string().optional(),
      controlled: z.array(z.string()).optional(),
    })
    .optional(),
  materials: z.array(z.string().min(1)).optional(),
  safetyNotes: z.array(z.string().min(1)).optional(),
  stages: z
    .array(
      z.object({
        id: z.string().min(1),
        phase: z.enum(['setup', 'action', 'observation', 'conclusion']),
        label: z.string().min(1),
        visualNote: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(2),
});

export const HistoricalMapSceneConfigSchema = z.object({
  kind: z.literal('HistoricalMapScene'),
  geoDataset: GeoDatasetReferenceSchema,
  features: z.array(GeoFeaturePinSchema).min(1),
  regions: z.array(GeoRegionPolygonSchema).optional(),
  routes: z.array(GeoAnimatedRouteSchema).optional(),
  eraTimeline: z
    .array(
      z.object({
        id: z.string().min(1),
        period: z.string().min(1),
        label: z.string().min(1),
        activeTrigger: SyncTriggerSchema.optional(),
      })
    )
    .optional(),
});

export const MigrationRouteSceneConfigSchema = z.object({
  kind: z.literal('MigrationRouteScene'),
  geoDataset: GeoDatasetReferenceSchema,
  homelandRegion: GeoRegionPolygonSchema,
  physicalLandmarks: z.array(GeoFeaturePinSchema).min(2),
  migrationRoutes: z.array(GeoAnimatedRouteSchema).min(1),
  causesCallouts: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .optional(),
  eraTimeline: z
    .array(
      z.object({
        id: z.string().min(1),
        period: z.string().min(1),
        label: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const HistoricalTimelineSceneConfigSchema = z.object({
  kind: z.literal('HistoricalTimelineScene'),
  eraTitle: z.string().min(1),
  events: z
    .array(
      z.object({
        id: z.string().min(1),
        dateLabel: z.string().min(1),
        title: z.string().min(1),
        summary: z.string().min(1),
        causeEffectLinkToNext: z.string().optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(2),
});

export const TerritoryChangeSceneConfigSchema = z.object({
  kind: z.literal('TerritoryChangeScene'),
  geoDataset: GeoDatasetReferenceSchema,
  snapshots: z
    .array(
      z.object({
        id: z.string().min(1),
        periodLabel: z.string().min(1),
        polityName: z.string().min(1),
        territory: GeoRegionPolygonSchema,
        capital: GeoFeaturePinSchema.optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(2),
});

export const HistoricalEventSceneConfigSchema = z.object({
  kind: z.literal('HistoricalEventScene'),
  eventTitle: z.string().min(1),
  dateLabel: z.string().min(1),
  locationLabel: z.string().min(1),
  stages: z
    .array(
      z.object({
        id: z.string().min(1),
        heading: z.string().min(1),
        detail: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
  primarySourceNote: z.string().optional(),
});

export const EquationSceneConfigSchema = z.object({
  kind: z.literal('EquationScene'),
  initialLeft: z.string().min(1),
  initialRight: z.string().min(1),
  steps: z
    .array(
      z.object({
        id: z.string().min(1),
        operationLabel: z.string().min(1),
        leftExpr: z.string().min(1),
        rightExpr: z.string().min(1),
        movedTerm: z
          .object({
            term: z.string().min(1),
            fromSide: z.enum(['left', 'right']),
            toSide: z.enum(['left', 'right']),
            newSign: z.string().optional(),
          })
          .optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const FractionSceneConfigSchema = z.object({
  kind: z.literal('FractionScene'),
  visualModel: z.enum(['circle-pie', 'grid-bar', 'number-line']),
  fractions: z
    .array(
      z.object({
        numerator: z.number().int().min(0),
        denominator: z.number().int().min(1),
        label: z.string().optional(),
        color: z.string().optional(),
      })
    )
    .min(1),
  operation: z
    .enum(['partition-merge', 'equivalent', 'addition', 'subtraction', 'comparison'])
    .optional(),
  steps: z
    .array(
      z.object({
        id: z.string().min(1),
        caption: z.string().min(1),
        activeParts: z.number().int().min(0),
        totalParts: z.number().int().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const GeometrySceneConfigSchema = z.object({
  kind: z.literal('GeometryScene'),
  shapes: z
    .array(
      z.object({
        id: z.string().min(1),
        shapeType: z.enum(['triangle', 'rectangle', 'square', 'circle', 'polygon']),
        dimensionsLabel: z.string().optional(),
        highlightedEdgesOrAngles: z.array(z.string()).optional(),
      })
    )
    .min(1),
  transformations: z
    .array(
      z.object({
        id: z.string().min(1),
        type: z.enum(['rotate', 'scale', 'split', 'merge', 'measure-perimeter', 'fill-area']),
        label: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .optional(),
  showCoordinateGrid: z.boolean().optional(),
  measureAngleDeg: z.number().min(1).max(360).optional(),
});

export const GraphSceneConfigSchema = z.object({
  kind: z.literal('GraphScene'),
  chartType: z.enum(['coordinate', 'bar', 'line', 'pie']).optional(),
  xAxisLabel: z.string().min(1),
  yAxisLabel: z.string().min(1),
  xDomain: z.tuple([z.number(), z.number()]),
  yDomain: z.tuple([z.number(), z.number()]),
  points: z
    .array(
      z.object({
        id: z.string().min(1),
        x: z.number(),
        y: z.number(),
        label: z.string().optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
  connectAsCurve: z.enum(['none', 'linear', 'quadratic', 'polyline']).optional(),
});

export const StepByStepSolutionSceneConfigSchema = z.object({
  kind: z.literal('StepByStepSolutionScene'),
  domain: z.enum(['mathematics', 'science', 'general']).optional(),
  problemStatement: z.string().min(1),
  givens: z.array(
    z.object({
      label: z.string().min(1),
      value: z.string().min(1),
      trigger: SyncTriggerSchema.optional(),
    })
  ),
  goal: z.string().min(1),
  steps: z
    .array(
      z.object({
        id: z.string().min(1),
        stepNumber: z.number().int().min(1),
        expression: z.string().min(1),
        explanation: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const WorldMapSceneConfigSchema = z.object({
  kind: z.enum([
    'WorldMapScene',
    'ClimateMapScene',
    'PopulationMapScene',
    'ElevationScene',
    'NaturalDisasterScene',
  ]),
  geoDataset: GeoDatasetReferenceSchema,
  layerType: z.enum([
    'physical',
    'political',
    'climate-zones',
    'population-density',
    'elevation-contours',
    'natural-hazard',
  ]),
  pins: z.array(GeoFeaturePinSchema).optional(),
  regions: z.array(GeoRegionPolygonSchema).optional(),
  animatedFlows: z.array(GeoAnimatedRouteSchema).optional(),
  legendItems: z
    .array(z.object({ label: z.string().min(1), color: z.string(), valueText: z.string().optional() }))
    .optional(),
});

export const InformaticsSceneConfigSchema = z.object({
  kind: z.enum([
    'NetworkTopologyScene',
    'DataFlowScene',
    'ComputerHardwareScene',
    'AlgorithmScene',
    'InterfaceSimulationScene',
  ]),
  nodes: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        role: z.string().min(1),
        x: z.number().optional(),
        y: z.number().optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
  packetsOrConnections: z
    .array(
      z.object({
        id: z.string().min(1),
        fromId: z.string().min(1),
        toId: z.string().min(1),
        protocolOrLabel: z.string().optional(),
        status: z.enum(['normal', 'encrypted', 'blocked']).optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .optional(),
  codeOrAlgorithmSteps: z
    .array(
      z.object({
        id: z.string().min(1),
        line: z.string().min(1),
        activeVariables: z.string().optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .optional(),
});

export const SentenceAnalysisSceneConfigSchema = z.object({
  kind: z.literal('SentenceAnalysisScene'),
  fullSentence: z.string().min(1),
  segments: z
    .array(
      z.object({
        id: z.string().min(1),
        text: z.string().min(1),
        grammaticalRole: z.enum([
          'yüklem',
          'özne',
          'belirtili-nesne',
          'belirtisiz-nesne',
          'dolaylı-tümleç',
          'zarf-tümleci',
          'edat-tümleci',
        ]),
        guidingQuestion: z.string().min(1),
        color: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(2),
});

export const WordHighlightSceneConfigSchema = z.object({
  kind: z.enum(['WordHighlightScene', 'GrammarScene']),
  sourceText: z.string().min(1),
  targets: z
    .array(
      z.object({
        id: z.string().min(1),
        surfaceForm: z.string().min(1),
        correctedForm: z.string().optional(),
        categoryLabel: z.string().min(1),
        explanation: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const ParagraphAnalysisSceneConfigSchema = z.object({
  kind: z.literal('ParagraphAnalysisScene'),
  blocks: z
    .array(
      z.object({
        id: z.string().min(1),
        sectionRole: z.enum([
          'giriş',
          'gelişme',
          'sonuç',
          'ana-düşünce',
          'yardımcı-düşünce',
        ]),
        text: z.string().min(1),
        annotation: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(2),
});

export const SocialCivicSceneConfigSchema = z.object({
  kind: z.enum(['CivicScenarioScene', 'EconomicActivityScene']),
  settingTitle: z.string().min(1),
  actors: z.array(z.object({ id: z.string().min(1), name: z.string().min(1), role: z.string().min(1) })),
  events: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        rightOrConceptBadge: z.string().min(1),
        detail: z.string().min(1),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .min(1),
});

export const PedagogicalFrameSceneConfigSchema = z.object({
  kind: z.enum(['HookIntroScene', 'SummaryRecapScene', 'LearningCheckScene']),
  curiosityQuestion: z.string().optional(),
  keyTakeaways: z
    .array(
      z.object({
        id: z.string().min(1),
        title: z.string().min(1),
        visualIcon: z.string().optional(),
        trigger: SyncTriggerSchema.optional(),
      })
    )
    .optional(),
});

export const ConceptFlowIconSchema = z.enum([
  'army',
  'shield',
  'ship',
  'pin',
  'document',
  'antenna',
  'flag',
  'fort',
  'people',
]);

export const ConceptFlowAccentSchema = z.enum(['cyan', 'purple', 'amber']);

export const ConceptFlowNodeSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  lines: z.array(z.string().min(1)).max(3),
  icon: ConceptFlowIconSchema,
  accent: ConceptFlowAccentSchema,
  dateLabel: z.string().min(1).optional(),
  trigger: z.object({
    mode: z.literal('word-match'),
    wordPhrase: z.string().min(1),
    occurrence: z.number().int().min(1).optional(),
  }),
});

export const ConceptFlowSceneConfigSchema = z.object({
  kind: z.literal('ConceptFlowScene'),
  heading: z.string().min(1),
  connector: z.enum(['arrow', 'none']).optional(),
  nodes: z.array(ConceptFlowNodeSchema).min(2).max(5),
});

export const SceneComponentConfigSchema = z.union([
  ConceptFlowSceneConfigSchema,
  LightReflectionSceneConfigSchema,
  LightRefractionSceneConfigSchema,
  SolarSystemSceneConfigSchema,
  SolarEclipseSceneConfigSchema,
  SolarEclipseScene3DConfigSchema,
  CellStructureSceneConfigSchema,
  ElectricCircuitSceneConfigSchema,
  ParticleSimulationSceneConfigSchema,
  ExperimentSceneConfigSchema,
  HistoricalMapSceneConfigSchema,
  MigrationRouteSceneConfigSchema,
  HistoricalTimelineSceneConfigSchema,
  TerritoryChangeSceneConfigSchema,
  HistoricalEventSceneConfigSchema,
  EquationSceneConfigSchema,
  FractionSceneConfigSchema,
  GeometrySceneConfigSchema,
  GraphSceneConfigSchema,
  StepByStepSolutionSceneConfigSchema,
  WorldMapSceneConfigSchema,
  InformaticsSceneConfigSchema,
  SentenceAnalysisSceneConfigSchema,
  WordHighlightSceneConfigSchema,
  ParagraphAnalysisSceneConfigSchema,
  SocialCivicSceneConfigSchema,
  PedagogicalFrameSceneConfigSchema,
]);

// ─── Gerçek Remotion Render Çıktısı Görsel QC Şemaları ──────────────────────────────────────

export const SceneRenderedFrameAuditSchema = z.object({
  sceneId: z.string().min(1),
  componentId: SceneComponentIdSchema,
  sampledFrames: z.array(z.number().int().min(0)).min(1),
  frameImagePaths: z.array(z.string()).optional(),
  nonBlankPixelRatio: z.number().min(0).max(1),
  motionDeltaScore: z.number().min(0),
  textContrastPass: z.boolean(),
  layoutOverflowDetected: z.boolean(),
  status: z.enum(['pass', 'warn', 'fail']),
  notes: z.string().optional(),
});

export const RenderOutputQualityAuditSchema = z.object({
  auditedAt: z.string(),
  compositionId: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  fps: z.number().int().positive(),
  audioVideoDurationDeltaSec: z.number().min(0),
  allScenesRendered: z.boolean(),
  staticSlideDetected: z.boolean(),
  sceneAudits: z.array(SceneRenderedFrameAuditSchema),
  overallStatus: z.enum(['pass', 'warn', 'fail']),
});
