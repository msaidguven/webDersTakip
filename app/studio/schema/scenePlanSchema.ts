import { z } from 'zod';
import {
  BookmarkTimingSchema,
  MultiCameraKeyframeSchema,
  PedagogicalStageRoleSchema,
  RenderOutputQualityAuditSchema,
  SceneComponentConfigSchema,
  SceneComponentIdSchema,
  SceneMotionEventSchema,
  SubjectDomainIdSchema,
  WordTimingSchema,
} from './sceneLibrarySchema';

export const NarrativeModeSchema = z.enum([
  'scientific',
  'concept-story',
  'historical-doc',
  'cinematic-documentary',
  'geography-env',
  'mathematics',
]);

export const AnimationTypeSchema = z.enum([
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

export const SceneVisualTypeSchema = z.enum([
  'intro_title',
  'historical_map',
  'historical_scene',
  'timeline',
  'geography_map',
  'science_experiment',
  'science_model',
  'math_step',
  'turkish_analysis',
  'concept_card',
  'comparison',
  'summary_recap',
  'quiz_check',
]);

export const SentenceTimingSchema = z.object({
  index: z.number().int().min(0),
  text: z.string().min(1),
  startSec: z.number().min(0),
  endSec: z.number().min(0),
  timingMode: z.enum(['measured', 'estimated']),
});

export const SceneSyncCueSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  triggerPhrase: z.string().optional(),
  startSec: z.number().min(0),
  endSec: z.number().min(0),
  action: z.enum(['highlight', 'callout', 'focus', 'reveal']),
  timingMode: z.enum(['measured', 'estimated']),
});

export const SceneAudioAssetSchema = z.object({
  url: z.string().optional(),
  durationSec: z.number().positive().optional(),
  voice: z.string().optional(),
  provider: z.enum(['azure', 'gemini', 'upload']).optional(),
  textHash: z.string().optional(),
  narrationHash: z.string().optional(),
  timingSource: z.enum(['measured', 'estimated']).optional(),
  sentenceTimings: z.array(SentenceTimingSchema).optional(),
  wordTimings: z.array(WordTimingSchema).optional(),
  bookmarkTimings: z.array(BookmarkTimingSchema).optional(),
  ssmlWithBookmarks: z.string().optional(),
  storageMode: z
    .enum(['public-static', 'supabase-storage', 'worker-local', 'inline-data'])
    .optional(),
  generatedAt: z.string().optional(),
});

export const SceneConnectionSchema = z.object({
  previousLink: z.string().optional(),
  nextLink: z.string().optional(),
});

export const SourceVerificationSchema = z.object({
  groundedInSource: z.boolean().default(true),
  extraExplanation: z.string().optional(),
  needsVerification: z.boolean().optional(),
  verificationNote: z.string().optional(),
});

export const ReinforcementQuestionSchema = z.object({
  question: z.string().min(1),
  options: z.array(z.string().min(1)).min(2).max(5),
  correctIndex: z.number().int().min(0).max(4),
  explanation: z.string().min(1),
});

export const SceneVisualPayloadSchema = z
  .object({
    scienceSimulation: z
      .object({
        kind: z.enum(['optics', 'cell', 'force', 'matter', 'system']).optional(),
        subtitle: z.string().optional(),
        nodes: z
          .array(z.object({ label: z.string(), detail: z.string().optional() }))
          .optional(),
        flowDirection: z.enum(['cycle', 'linear', 'split']).optional(),
      })
      .optional(),
    mathVisual: z
      .object({
        formula: z.string().optional(),
        steps: z
          .array(z.object({ expr: z.string(), note: z.string().optional() }))
          .optional(),
        fraction: z
          .object({
            numerator: z.number().int().min(0),
            denominator: z.number().int().min(1),
            label: z.string().optional(),
          })
          .optional(),
      })
      .optional(),
    mapVisual: z
      .object({
        regionTitle: z.string().optional(),
        eraLabel: z.string().optional(),
        points: z
          .array(
            z.object({
              label: z.string(),
              lon: z.number(),
              lat: z.number(),
              role: z.enum(['origin', 'milestone', 'capital']).optional(),
            })
          )
          .optional(),
        routeLabel: z.string().optional(),
      })
      .optional(),
    storyVisual: z
      .object({
        setting: z.string().optional(),
        characters: z
          .array(z.object({ name: z.string(), role: z.string() }))
          .optional(),
        dialogue: z
          .array(z.object({ speaker: z.string(), line: z.string() }))
          .optional(),
        takeaway: z.string().optional(),
      })
      .optional(),
    timelineVisual: z
      .object({
        eraLabel: z.string().optional(),
        events: z
          .array(
            z.object({
              date: z.string(),
              title: z.string(),
              detail: z.string().optional(),
            })
          )
          .optional(),
      })
      .optional(),
    comparisonVisual: z
      .object({
        leftTitle: z.string().optional(),
        rightTitle: z.string().optional(),
        rows: z
          .array(
            z.object({
              label: z.string(),
              left: z.string(),
              right: z.string(),
            })
          )
          .optional(),
      })
      .optional(),
    archiveVisual: z
      .object({
        documentTitle: z.string().optional(),
        dateBadge: z.string().optional(),
        quote: z.string().optional(),
        facts: z
          .array(z.object({ label: z.string(), value: z.string() }))
          .optional(),
      })
      .optional(),
    infographicVisual: z
      .object({
        centerConcept: z.string().optional(),
        pillars: z
          .array(z.object({ title: z.string(), detail: z.string() }))
          .optional(),
      })
      .optional(),
  })
  .optional();

export const SceneLayerSchema = z.object({
  id: z.string().min(1),
  kind: z.enum([
    'background',
    'terrain',
    'rivers',
    'seas',
    'mountains',
    'borders',
    'historical-regions',
    'empire-domains',
    'cities',
    'trade-routes',
    'artifact',
    'diagram',
    'formula',
    'typography',
    'highlight',
    'lighting',
    'foreground',
  ]),
  label: z.string().min(1),
  visible: z.boolean().default(true),
  opacity: z.number().min(0).max(1).default(1),
  x: z.number().default(0),
  y: z.number().default(0),
  scale: z.number().min(0.2).max(2.5).default(1),
  zIndex: z.number().int().default(1),
  enterAnim: z.enum(['fade', 'slide-up', 'zoom', 'draw', 'none']).optional(),
});

export const RayDirectionSchema = z.enum([
  'down-right',
  'down-left',
  'up-right',
  'up-left',
  'straight-down',
  'radial',
]);

export const CameraEasingSchema = z.enum([
  'ease-in-out',
  'ease-out',
  'cinematic-drift',
  'spring',
]);

export const SceneTransitionTypeSchema = z.enum([
  'crossfade',
  'cinema-wipe',
  'zoom-through',
  'iris-glow',
  'dip-to-black',
]);

export const SfxPresetTypeSchema = z.enum([
  'none',
  'whoosh',
  'chime',
  'unlock',
  'code-pulse',
  'alert-tone',
  'shield-lock',
  'finale-swell',
]);

export const CameraKeyframeSchema = z.object({
  startX: z.number().min(-400).max(400).default(0),
  startY: z.number().min(-300).max(300).default(0),
  startZoom: z.number().min(0.8).max(1.6).default(1),
  endX: z.number().min(-400).max(400).default(0),
  endY: z.number().min(-300).max(300).default(0),
  endZoom: z.number().min(0.8).max(1.6).default(1.06),
  tiltX: z.number().min(-15).max(15).optional(),
  tiltY: z.number().min(-15).max(15).optional(),
  easing: CameraEasingSchema.default('ease-in-out'),
  focalPoint: z.string().optional(),
});

export const SceneAssetRefSchema = z.object({
  id: z.string().min(1),
  role: z.enum(['backdrop', 'hero', 'overlay']),
  src: z.string().min(1),
  alt: z.string().default(''),
  opacity: z.number().min(0).max(1).optional(),
  parallaxDepth: z.number().min(0).max(2).optional(),
});

export const SceneAudioCueSchema = z.object({
  sfxPreset: SfxPresetTypeSchema.optional(),
  sfxUrl: z.string().optional(),
  sfxAtSec: z.number().min(0).optional(),
  sfxVolume: z.number().min(0).max(1).optional(),
  secondarySfxUrl: z.string().optional(),
  secondarySfxAtSec: z.number().min(0).optional(),
  narrationStartSec: z.number().min(0).optional(),
  narrationEndSec: z.number().min(0).optional(),
});

export const SceneElementSchema = z.object({
  id: z.string().min(1),
  type: z.enum([
    'ray',
    'surface',
    'normal',
    'angleArc',
    'lightSource',
    'eye',
    'label',
    'callout',
    'card',
    'mapPin',
    'timelineNode',
  ]),
  name: z.string().min(1),
  direction: RayDirectionSchema.optional(),
  animation: z.enum(['move', 'draw', 'pulse', 'fade']).optional(),
  x: z.number().optional(),
  y: z.number().optional(),
  angleDeg: z.number().min(0).max(89).optional(),
  color: z.string().optional(),
  label: z.string().optional(),
});

export const SceneParamsSchema = z.object({
  incidenceAngleDeg: z.number().min(0).max(75).default(40),
  rayCount: z.number().int().min(1).max(7).default(3),
  raySpeed: z.number().min(0.4).max(3).default(1),
  surfaceType: z.enum(['mirror', 'rough', 'both']).default('mirror'),
  showNormal: z.boolean().default(true),
  showAngles: z.boolean().default(true),
  showLabels: z.boolean().default(true),
  showComparison: z.boolean().default(false),
  showMoonExample: z.boolean().default(false),
  incidentColor: z.string().default('#FEF08A'),
  reflectedColor: z.string().default('#22D3EE'),
  primaryColor: z.string().default('#38BDF8'),
  fontSize: z.number().min(16).max(48).default(28),
  objectScale: z.number().min(0.5).max(1.5).default(1),
  offsetX: z.number().min(-400).max(400).default(0),
  offsetY: z.number().min(-250).max(250).default(0),
  direction: RayDirectionSchema.default('down-right'),
  conceptVariant: z.enum(['licensed', 'opensource', 'freeware-shareware', 'in-app', 'all']).optional(),
  historicalEra: z.enum(['turkistan-states', 'abbasid-umayyad', 'early-islam']).optional(),
  mapViewMode: z.enum(['atlas', 'schematic']).optional(),
  accentSecondary: z.string().optional(),
});

export const SceneOverlaysSchema = z.object({
  titleText: z.string().min(1),
  explanationText: z.string().min(1),
  badgeText: z.string().optional(),
  highlightFormula: z.string().optional(),
  subtitleText: z.string().optional(),
});

export const SceneDefinitionSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  section: z.string().default('Genel'),
  mode: NarrativeModeSchema.optional(),
  animationType: AnimationTypeSchema,
  startTime: z.number().min(0),
  duration: z.number().min(1).max(120),
  bookmarkId: z.string().optional(),
  params: SceneParamsSchema,
  overlays: SceneOverlaysSchema,
  elements: z.array(SceneElementSchema).default([]),
  camera: CameraKeyframeSchema.optional(),
  transitionIn: SceneTransitionTypeSchema.optional(),
  transitionOut: SceneTransitionTypeSchema.optional(),
  assets: z.array(SceneAssetRefSchema).optional(),
  audioCue: SceneAudioCueSchema.optional(),
  layers: z.array(SceneLayerSchema).optional(),
  effects: z.array(z.string()).optional(),
  narrationText: z.string().optional(),
  humanReviewRequired: z.boolean().optional(),
  humanReviewNote: z.string().optional(),
  learningObjective: z.string().optional(),
  keyInfo: z.string().optional(),
  narrativeStyle: z.string().min(1).optional(),
  compositionArchetype: z
    .enum([
      'science-simulation',
      'documentary-archive',
      'animated-map',
      'climate-geo-layer',
      'math-step-board',
      'comparison-matrix',
      'story-scenario',
      'system-3d-flow',
      'timeline-rail',
      'experiment-lab',
      'concept-infographic',
      'interactive-quiz',
    ])
    .optional(),
  visualType: SceneVisualTypeSchema.optional(),
  visualPrompt: z.string().optional(),
  visualDirection: z.string().max(1200).optional(),
  onScreenTexts: z.array(z.string()).optional(),
  highlights: z.array(z.string()).optional(),
  syncCues: z.array(SceneSyncCueSchema).optional(),
  connection: SceneConnectionSchema.optional(),
  sceneAudio: SceneAudioAssetSchema.optional(),
  sourceVerification: SourceVerificationSchema.optional(),
  reinforcementQuestion: ReinforcementQuestionSchema.optional(),
  visualPayload: SceneVisualPayloadSchema,
  componentId: SceneComponentIdSchema.optional(),
  subjectDomain: SubjectDomainIdSchema.optional(),
  pedagogicalRole: PedagogicalStageRoleSchema.optional(),
  componentConfig: SceneComponentConfigSchema.optional(),
  motionTimeline: z.array(SceneMotionEventSchema).optional(),
  cameraTimeline: z.array(MultiCameraKeyframeSchema).optional(),
});

export const AudioBookmarkSchema = z.object({
  id: z.string().min(1),
  timeSec: z.number().min(0),
  sceneId: z.string().min(1),
  label: z.string(),
});

export const AudioTrackChannelSchema = z.object({
  enabled: z.boolean().default(true),
  url: z.string().optional(),
  label: z.string().optional(),
  volume: z.number().min(0).max(1).default(0.16),
  duckingVolume: z.number().min(0).max(1).optional(),
});

export const AudioConfigSchema = z.object({
  mode: z.enum(['none', 'upload', 'tts', 'browser-tts']).default('none'),
  url: z.string().optional(),
  fileName: z.string().optional(),
  durationInSeconds: z.number().positive().optional(),
  volume: z.number().min(0).max(1).default(0.95),
  ssmlText: z.string().default(''),
  bookmarks: z.array(AudioBookmarkSchema).default([]),
  musicTrack: AudioTrackChannelSchema.optional(),
  sfxMasterVolume: z.number().min(0).max(1).optional(),
  timingSource: z.enum(['measured', 'estimated']).optional(),
});

export const StudioProjectSchema = z.object({
  project: z.object({
    id: z.string().optional(),
    schemaVersion: z.union([z.literal(1), z.literal(2)]).optional(),
    subjectDomain: SubjectDomainIdSchema.optional(),
    title: z.string().min(1),
    grade: z.number().int().min(1).max(12),
    subject: z.string().min(1),
    unit: z.string().min(1),
    topic: z.string().min(1),
    narrativeMode: NarrativeModeSchema.optional(),
    narrativePlan: z
      .object({
        topicName: z.string().min(1),
        subject: z.string().min(1),
        grade: z.number().int().min(1).max(12),
        learningOutcome: z.string().min(1),
        primaryNarrative: z.string().min(1),
        supportingNarratives: z.array(z.string().min(1)).default([]),
        selectionRationale: z.string().min(1),
        visualLanguage: z.string().min(1),
        animationTechniques: z.array(z.string()).default([]),
        pedagogicalApproach: z.string().min(1),
        estimatedSceneCount: z.number().int().min(1).max(24),
        sceneSequence: z
          .array(
            z.object({
              order: z.number().int().min(1),
              title: z.string().min(1),
              role: z.enum(['intro', 'core', 'supporting', 'application', 'summary', 'quiz']),
              narrativeStyle: z.string().min(1),
              visualType: SceneVisualTypeSchema,
              animationTechnique: z.string().min(1),
              focus: z.string().min(1),
              visualDirection: z.string().max(1200).optional(),
            })
          )
          .default([]),
        generatedBy: z.enum(['gemini-2.5-flash', 'deterministic-analyzer', 'admin-edited']).optional(),
      })
      .optional(),
    aspectRatio: z.literal('16:9').default('16:9'),
    fps: z.number().int().default(30),
    width: z.number().int().default(1920),
    height: z.number().int().default(1080),
    outcomes: z.array(z.string()).default([]),
    sourceUrl: z.string().optional(),
    renderQuality: z.enum(['preview-720p', 'hd-1080p', 'master-1080p']).optional(),
    status: z.enum(['draft', 'published']).optional(),
    topicId: z.number().int().optional(),
    sectionId: z.number().int().optional(),
    episodeIndex: z.number().int().min(1).optional(),
    totalEpisodes: z.number().int().min(1).optional(),
    updatedAt: z.string().optional(),
    renderAudit: RenderOutputQualityAuditSchema.optional(),
    colorPalette: z
      .object({
        navy: z.string(),
        anthracite: z.string(),
        white: z.string(),
        turquoise: z.string(),
        accent: z.string(),
      })
      .optional(),
  }),
  audio: AudioConfigSchema,
  scenes: z.array(SceneDefinitionSchema).min(1),
});

export function validateScenePlan(input: unknown) {
  return StudioProjectSchema.safeParse(input);
}
