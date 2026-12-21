import type { NarrativePlan, NarrativeStyleId, VisualLayoutArchetype } from './narrativeLibrary';
import type {
  BookmarkTiming,
  MultiCameraKeyframe,
  PedagogicalStageRole,
  RenderOutputQualityAudit,
  SceneComponentConfig,
  SceneComponentId,
  SceneMotionEvent,
  SubjectDomainId,
  WordTiming,
} from './sceneLibraryModels';

export type {
  BookmarkTiming,
  MultiCameraKeyframe,
  PedagogicalStageRole,
  RenderOutputQualityAudit,
  SceneComponentConfig,
  SceneComponentId,
  SceneMotionEvent,
  SubjectDomainId,
  WordTiming,
} from './sceneLibraryModels';

export type NarrativeMode =
  | 'scientific'
  | 'concept-story'
  | 'historical-doc'
  | 'cinematic-documentary'
  | 'geography-env'
  | 'mathematics';

export type AnimationType =
  // 1. Bilimsel Animasyon
  | 'linear-propagation'
  | 'specular-reflection'
  | 'diffuse-reflection'
  | 'reflection-elements'
  | 'perpendicular-ray'
  | 'custom-ray-lab'
  // 2. Kavram ve Hikâye Animasyonu
  | 'concept-copyright'
  | 'concept-license-cards'
  | 'concept-comparison-matrix'
  | 'concept-security-alert'
  | 'concept-ai-ethics'
  // 3. Tarihî Belgesel ve Harita Animasyonu (Klasik)
  | 'history-map-turkistan'
  | 'history-state-timeline'
  | 'history-culture-artifacts'
  | 'history-islam-institutions'
  | 'history-emeviler-abbasiler'
  // 4. Sinematik Bilişim & Kavram Belgeseli (Pro)
  | 'cinematic-doc-intro'
  | 'cinematic-licensed-software'
  | 'cinematic-open-source'
  | 'cinematic-freeware-shareware'
  | 'cinematic-security-risk'
  | 'cinematic-finale-summary'
  // 5. Katmanlı Tarih & Medeniyet Belgeseli (Pro)
  | 'doc-history-intro'
  | 'doc-history-map'
  | 'doc-history-states'
  | 'doc-history-artifacts'
  | 'doc-history-islam'
  | 'doc-history-timeline'
  // 6. Coğrafya & Matematik Modları (Pro)
  | 'doc-geography-map'
  | 'doc-math-step'
  // 7. AI Sahne Planlayıcı Dinamik Sahnesi (Her ders ve görsel türü destekler)
  | 'dynamic-lesson-scene';

export type SceneVisualType =
  | 'intro_title'
  | 'historical_map'
  | 'historical_scene'
  | 'timeline'
  | 'geography_map'
  | 'science_experiment'
  | 'science_model'
  | 'math_step'
  | 'turkish_analysis'
  | 'concept_card'
  | 'comparison'
  | 'summary_recap'
  | 'quiz_check';

export interface SentenceTiming {
  index: number;
  text: string;
  startSec: number;
  endSec: number;
  timingMode: 'measured' | 'estimated';
}

export interface SceneSyncCue {
  id: string;
  text: string;
  triggerPhrase?: string;
  startSec: number;
  endSec: number;
  action: 'highlight' | 'callout' | 'focus' | 'reveal';
  timingMode: 'measured' | 'estimated';
}

export interface SceneAudioAsset {
  url?: string;
  durationSec?: number;
  voice?: string;
  provider?: 'azure' | 'gemini' | 'upload';
  textHash?: string;
  narrationHash?: string;
  timingSource?: 'measured' | 'estimated';
  sentenceTimings?: SentenceTiming[];
  /** v2: Kelime düzeyinde (Azure WordBoundary) gerçek milisaniye zamanlamaları */
  wordTimings?: WordTiming[];
  /** v2: SSML <bookmark mark="..."/> gerçek milisaniye tetikleyicileri */
  bookmarkTimings?: BookmarkTiming[];
  /** v2: Bookmark etiketleri yerleştirilmiş kaynak SSML metni */
  ssmlWithBookmarks?: string;
  storageMode?: 'public-static' | 'supabase-storage' | 'worker-local' | 'inline-data';
  generatedAt?: string;
}

export interface SceneConnection {
  previousLink?: string;
  nextLink?: string;
}

export interface SourceVerification {
  groundedInSource: boolean;
  extraExplanation?: string;
  needsVerification?: boolean;
  verificationNote?: string;
}

export interface ReinforcementQuestion {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface SceneVisualPayload {
  scienceSimulation?: {
    kind?: 'optics' | 'cell' | 'force' | 'matter' | 'system';
    subtitle?: string;
    nodes?: { label: string; detail?: string }[];
    flowDirection?: 'cycle' | 'linear' | 'split';
  };
  mathVisual?: {
    formula?: string;
    steps?: { expr: string; note?: string }[];
    fraction?: { numerator: number; denominator: number; label?: string };
  };
  mapVisual?: {
    regionTitle?: string;
    eraLabel?: string;
    points?: {
      label: string;
      lon: number;
      lat: number;
      role?: 'origin' | 'milestone' | 'capital';
    }[];
    routeLabel?: string;
  };
  storyVisual?: {
    setting?: string;
    characters?: { name: string; role: string }[];
    dialogue?: { speaker: string; line: string }[];
    takeaway?: string;
  };
  timelineVisual?: {
    eraLabel?: string;
    events?: { date: string; title: string; detail?: string }[];
  };
  comparisonVisual?: {
    leftTitle?: string;
    rightTitle?: string;
    rows?: { label: string; left: string; right: string }[];
  };
  archiveVisual?: {
    documentTitle?: string;
    dateBadge?: string;
    quote?: string;
    facts?: { label: string; value: string }[];
  };
  infographicVisual?: {
    centerConcept?: string;
    pillars?: { title: string; detail: string }[];
  };
}

export type SceneLayerKind =
  | 'background'
  | 'terrain'
  | 'rivers'
  | 'seas'
  | 'mountains'
  | 'borders'
  | 'historical-regions'
  | 'empire-domains'
  | 'cities'
  | 'trade-routes'
  | 'artifact'
  | 'diagram'
  | 'formula'
  | 'typography'
  | 'highlight'
  | 'lighting'
  | 'foreground';

export interface SceneLayer {
  id: string;
  kind: SceneLayerKind;
  label: string;
  visible: boolean;
  opacity: number;
  x: number;
  y: number;
  scale: number;
  zIndex: number;
  enterAnim?: 'fade' | 'slide-up' | 'zoom' | 'draw' | 'none';
}

export type AssetCategory =
  | 'map'
  | 'artifact'
  | 'illustration'
  | 'character'
  | 'object'
  | 'scientific-model'
  | 'icon'
  | 'background'
  | 'sfx'
  | 'music';

export interface MediaAssetLibraryItem {
  id: string;
  name: string;
  category: AssetCategory;
  source: string;
  license: string;
  usagePermission: 'commercial-ok' | 'educational-ok' | 'internal-generated';
  previewUrl: string;
  subject: string;
  topic: string;
  format: string;
  historicalVerificationNote?: string;
}

export type RayDirection =
  | 'down-right'
  | 'down-left'
  | 'up-right'
  | 'up-left'
  | 'straight-down'
  | 'radial';

export type CameraEasing = 'ease-in-out' | 'ease-out' | 'cinematic-drift' | 'spring';

export type SceneTransitionType =
  | 'crossfade'
  | 'cinema-wipe'
  | 'zoom-through'
  | 'iris-glow'
  | 'dip-to-black';

export type SfxPresetType =
  | 'none'
  | 'whoosh'
  | 'chime'
  | 'unlock'
  | 'code-pulse'
  | 'alert-tone'
  | 'shield-lock'
  | 'finale-swell';

export type RenderQualityPreset = 'preview-720p' | 'hd-1080p' | 'master-1080p';

export interface CameraKeyframeConfig {
  startX: number;
  startY: number;
  startZoom: number;
  endX: number;
  endY: number;
  endZoom: number;
  tiltX?: number;
  tiltY?: number;
  easing: CameraEasing;
  focalPoint?: string;
}

export interface SceneAssetRef {
  id: string;
  role: 'backdrop' | 'hero' | 'overlay';
  src: string;
  alt: string;
  opacity?: number;
  parallaxDepth?: number;
}

export interface SceneAudioCue {
  sfxPreset?: SfxPresetType;
  sfxUrl?: string;
  sfxAtSec?: number;
  sfxVolume?: number;
  secondarySfxUrl?: string;
  secondarySfxAtSec?: number;
  narrationStartSec?: number;
  narrationEndSec?: number;
}

export type ElementType =
  | 'ray'
  | 'surface'
  | 'normal'
  | 'angleArc'
  | 'lightSource'
  | 'eye'
  | 'label'
  | 'callout'
  | 'card'
  | 'mapPin'
  | 'timelineNode';

export interface SceneElement {
  id: string;
  type: ElementType;
  name: string;
  direction?: RayDirection;
  animation?: 'move' | 'draw' | 'pulse' | 'fade';
  x?: number;
  y?: number;
  angleDeg?: number;
  color?: string;
  label?: string;
}

export interface SceneParams {
  incidenceAngleDeg: number;
  rayCount: number;
  raySpeed: number;
  surfaceType: 'mirror' | 'rough' | 'both';
  showNormal: boolean;
  showAngles: boolean;
  showLabels: boolean;
  showComparison: boolean;
  showMoonExample: boolean;
  incidentColor: string;
  reflectedColor: string;
  primaryColor: string;
  fontSize: number;
  objectScale: number;
  offsetX: number;
  offsetY: number;
  direction: RayDirection;
  conceptVariant?: 'licensed' | 'opensource' | 'freeware-shareware' | 'in-app' | 'all';
  historicalEra?: 'turkistan-states' | 'abbasid-umayyad' | 'early-islam';
  mapViewMode?: 'atlas' | 'schematic';
  accentSecondary?: string;
}

export interface SceneOverlays {
  titleText: string;
  explanationText: string;
  badgeText?: string;
  highlightFormula?: string;
  subtitleText?: string;
}

export interface SceneDefinition {
  id: string;
  title: string;
  section: string;
  mode?: NarrativeMode;
  animationType: AnimationType;
  startTime: number;
  duration: number;
  bookmarkId?: string;
  params: SceneParams;
  overlays: SceneOverlays;
  /** Optional project-level display metadata; absent in older saved projects. */
  projectGrade?: number;
  projectSubject?: string;
  lessonTheme?: 'documentary' | 'legacy-dark';
  elements: SceneElement[];
  // Professional Edition extensions (backward-compatible optional fields)
  camera?: CameraKeyframeConfig;
  transitionIn?: SceneTransitionType;
  transitionOut?: SceneTransitionType;
  assets?: SceneAssetRef[];
  audioCue?: SceneAudioCue;
  layers?: SceneLayer[];
  effects?: string[];
  narrationText?: string;
  humanReviewRequired?: boolean;
  humanReviewNote?: string;
  // AI Scene Planner & Per-Scene Sync extensions (backward-compatible optional fields)
  learningObjective?: string;
  keyInfo?: string;
  narrativeStyle?: NarrativeStyleId;
  compositionArchetype?: VisualLayoutArchetype;
  visualType?: SceneVisualType;
  visualPrompt?: string;
  /** Sahneye özel kompozisyon ve animasyon yönetmenliği notu. */
  visualDirection?: string;
  onScreenTexts?: string[];
  highlights?: string[];
  syncCues?: SceneSyncCue[];
  connection?: SceneConnection;
  sceneAudio?: SceneAudioAsset;
  sourceVerification?: SourceVerification;
  reinforcementQuestion?: ReinforcementQuestion;
  visualPayload?: SceneVisualPayload;
  // v2 SceneRegistry & Parametric Library extensions (100% backward-compatible)
  componentId?: SceneComponentId;
  subjectDomain?: SubjectDomainId;
  pedagogicalRole?: PedagogicalStageRole;
  componentConfig?: SceneComponentConfig;
  motionTimeline?: SceneMotionEvent[];
  cameraTimeline?: MultiCameraKeyframe[];
}

export interface AudioBookmark {
  id: string;
  timeSec: number;
  sceneId: string;
  label: string;
}

export interface AudioTrackChannel {
  enabled: boolean;
  url?: string;
  label?: string;
  volume: number;
  duckingVolume?: number;
}

export interface AudioConfig {
  mode: 'none' | 'upload' | 'tts' | 'browser-tts';
  url?: string;
  fileName?: string;
  durationInSeconds?: number;
  volume: number;
  ssmlText: string;
  bookmarks: AudioBookmark[];
  // Multi-channel audio architecture
  musicTrack?: AudioTrackChannel;
  sfxMasterVolume?: number;
  timingSource?: 'measured' | 'estimated';
}

export interface ProjectMetadata {
  id?: string;
  /** 1 = legacy/v1 StudioProject, 2 = SceneRegistry + parametric v2 library project */
  schemaVersion?: 1 | 2;
  subjectDomain?: SubjectDomainId;
  title: string;
  grade: number;
  subject: string;
  unit: string;
  topic: string;
  narrativeMode?: NarrativeMode;
  narrativePlan?: NarrativePlan;
  aspectRatio: '16:9';
  fps: number;
  width: number;
  height: number;
  outcomes: string[];
  sourceUrl?: string;
  renderQuality?: RenderQualityPreset;
  status?: 'draft' | 'published';
  topicId?: number;
  sectionId?: number;
  episodeIndex?: number;
  totalEpisodes?: number;
  updatedAt?: string;
  /** v2: Gerçek Remotion render çıktısı üzerinden yapılan görsel kalite denetimi kaydı */
  renderAudit?: RenderOutputQualityAudit;
  colorPalette?: {
    navy: string;
    anthracite: string;
    white: string;
    turquoise: string;
    accent: string;
  };
}

export interface StudioProject {
  project: ProjectMetadata;
  audio: AudioConfig;
  scenes: SceneDefinition[];
}

export interface QualityCheckItem {
  id: string;
  category:
    | 'visual'
    | 'typography'
    | 'assets'
    | 'audio-sync'
    | 'audio-levels'
    | 'transitions'
    | 'render'
    | 'pedagogy'
    | 'scene-registry'
    | 'render-frames';
  label: string;
  status: 'pass' | 'warn' | 'fail';
  detail: string;
  sceneId?: string;
}

export interface QualityCheckReport {
  checkedAt: string;
  score: number;
  publishable: boolean;
  needsHumanReview: boolean;
  humanReviewReasons: string[];
  passCount: number;
  warnCount: number;
  failCount: number;
  items: QualityCheckItem[];
}

export interface RenderJobStatus {
  jobId: string;
  projectId?: string;
  status:
    | 'queued'
    | 'bundling'
    | 'rendering'
    | 'encoding'
    | 'processing'
    | 'uploading'
    | 'done'
    | 'completed'
    | 'error'
    | 'failed'
    | 'cancelled';
  progress: number;
  message: string;
  outputUrl?: string;
  downloadUrl?: string;
  outputSize?: number | null;
  error?: string;
  quality?: RenderQualityPreset;
  cacheKey?: string;
  cacheHit?: boolean;
  deduplicated?: boolean;
  attemptCount?: number;
  maxAttempts?: number;
  completedAt?: string | null;
}
