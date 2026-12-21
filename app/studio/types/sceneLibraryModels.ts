/**
 * Ders Takip AI Video Ders Sistemi — v2 Ders Türüne Özel Parametrik Sahne Modelleri
 *
 * Bu dosya mevcut sahnelere veya animasyon motoruna müdahale etmeden,
 * SceneRegistry ve ders türlerine özel yeniden kullanılabilir sahne kütüphanesinin
 * tip güvenli veri sözleşmesini (contract) tanımlar.
 */

export type SubjectDomainId =
  | 'science'
  | 'history'
  | 'mathematics'
  | 'geography'
  | 'informatics'
  | 'turkish'
  | 'social-studies'
  | 'general-pedagogy';

export type PedagogicalStageRole =
  | 'hook_intro'
  | 'daily_life_link'
  | 'core_concept'
  | 'visual_explanation'
  | 'experiment_or_case'
  | 'step_by_step'
  | 'reinforcing_example'
  | 'quick_recap'
  | 'learning_check';

/**
 * 1. & 2. Kuşak çalışan sahne kimlikleri (tamamı korunur ve SceneRegistry içinde 'ready' olarak yaşar).
 */
export type LegacySceneComponentId =
  // 1. Bilimsel Optik Animasyonları (physicsMath + AnimatedRay)
  | 'linear-propagation'
  | 'specular-reflection'
  | 'diffuse-reflection'
  | 'reflection-elements'
  | 'perpendicular-ray'
  | 'custom-ray-lab'
  // 2. Kavram ve Bilişim Animasyonları (Klasik)
  | 'concept-copyright'
  | 'concept-license-cards'
  | 'concept-comparison-matrix'
  | 'concept-security-alert'
  | 'concept-ai-ethics'
  // 3. Tarihî Belgesel ve Harita (Klasik)
  | 'history-map-turkistan'
  | 'history-state-timeline'
  | 'history-culture-artifacts'
  | 'history-islam-institutions'
  | 'history-emeviler-abbasiler'
  // 4. Sinematik Bilişim Belgeseli (Pro)
  | 'cinematic-doc-intro'
  | 'cinematic-licensed-software'
  | 'cinematic-open-source'
  | 'cinematic-freeware-shareware'
  | 'cinematic-security-risk'
  | 'cinematic-finale-summary'
  // 5. Katmanlı Tarih & Medeniyet Belgeseli (Pro — Natural Earth 50m)
  | 'doc-history-intro'
  | 'doc-history-map'
  | 'doc-history-states'
  | 'doc-history-artifacts'
  | 'doc-history-islam'
  | 'doc-history-timeline'
  // 6. Coğrafya & Matematik Modları (Pro)
  | 'doc-geography-map'
  | 'doc-math-step'
  // 7. Genel Sahne (Yalnızca genel kavram anlatımında kontrollü kullanılır; her derse zorlanamaz!)
  | 'dynamic-lesson-scene';

/**
 * v2 Parametrik Sahne Kütüphanesi kimlikleri (Ders türlerine özel yeniden kullanılabilir sahne bileşenleri).
 */
export type LibrarySceneComponentId =
  // TARİH
  | 'HistoricalMapScene'
  | 'MigrationRouteScene'
  | 'HistoricalTimelineScene'
  | 'TerritoryChangeScene'
  | 'HistoricalEventScene'
  // FEN BİLİMLERİ
  | 'LightReflectionScene'
  | 'LightRefractionScene'
  | 'SolarSystemScene'
  | 'SolarEclipseScene'
  | 'SolarEclipseScene3D'
  | 'CellStructureScene'
  | 'ElectricCircuitScene'
  | 'ParticleSimulationScene'
  | 'ExperimentScene'
  // MATEMATİK
  | 'EquationScene'
  | 'FractionScene'
  | 'GeometryScene'
  | 'GraphScene'
  | 'StepByStepSolutionScene'
  // COĞRAFYA
  | 'WorldMapScene'
  | 'ClimateMapScene'
  | 'PopulationMapScene'
  | 'ElevationScene'
  | 'NaturalDisasterScene'
  // BİLİŞİM TEKNOLOJİLERİ
  | 'NetworkTopologyScene'
  | 'DataFlowScene'
  | 'ComputerHardwareScene'
  | 'AlgorithmScene'
  | 'InterfaceSimulationScene'
  // TÜRKÇE VE EDEBİYAT
  | 'SentenceAnalysisScene'
  | 'WordHighlightScene'
  | 'ParagraphAnalysisScene'
  | 'GrammarScene'
  // SOSYAL BİLGİLER
  | 'CivicScenarioScene'
  | 'EconomicActivityScene'
  // ORTAK PEDAGOJİK SAHNELER
  | 'ConceptFlowScene'
  | 'HookIntroScene'
  | 'SummaryRecapScene'
  | 'LearningCheckScene';

export type SceneComponentId = LegacySceneComponentId | LibrarySceneComponentId;

// ─── Kelime ve SSML Bookmark Düzeyi Gerçek Ses Senkronizasyon Modelleri ─────────────────────

export interface WordTiming {
  word: string;
  startSec: number;
  endSec: number;
  charOffset?: number;
  charLength?: number;
  source: 'azure-word-boundary' | 'ssml-bookmark' | 'measured-sentence';
}

export interface BookmarkTiming {
  mark: string;
  timeSec: number;
  targetObjectId?: string;
  description?: string;
}

export type SyncTriggerMode = 'bookmark' | 'word-match' | 'time-sec';

export interface SyncTrigger {
  mode: SyncTriggerMode;
  /** SSML <bookmark mark="..."/> etiketi ile milisaniye hassasiyetinde tetikleme */
  bookmark?: string;
  /** WordBoundary çıktısındaki kelime veya kelime grubu eşleşmesi */
  wordPhrase?: string;
  occurrence?: number;
  /** Doğrudan ölçülmüş saniye başlangıcı */
  atSec?: number;
  offsetSec?: number;
  durationSec?: number;
}

export type MotionActionType =
  | 'appear'
  | 'disappear'
  | 'move'
  | 'draw-svg'
  | 'highlight-region'
  | 'camera-focus'
  | 'morph'
  | 'split'
  | 'merge'
  | 'callout'
  | 'pulse'
  | 'step-reveal';

export interface SceneMotionEvent {
  id: string;
  targetObjectId: string;
  action: MotionActionType;
  trigger: SyncTrigger;
  easing?: 'ease-in-out' | 'ease-out' | 'cinematic-drift' | 'spring';
  params?: Record<string, string | number | boolean>;
}

export interface MultiCameraKeyframe {
  id: string;
  trigger: SyncTrigger;
  x: number;
  y: number;
  zoom: number;
  tiltX?: number;
  tiltY?: number;
  focusObjectId?: string;
  focusLonLat?: [number, number];
  easing: 'ease-in-out' | 'ease-out' | 'cinematic-drift' | 'spring';
}

// ─── Doğrulanmış Coğrafi Veri ve Görsel Varlık Kaynak Modelleri ─────────────────────────────

export interface GeoDatasetReference {
  datasetId:
    | 'natural-earth-50m-eurasia'
    | 'natural-earth-110m-world'
    | 'turkey-physical-provinces-v1'
    | 'historical-period-regions-v1';
  sourceName: string;
  license: string;
  /** Günümüz siyasi sınırları ile tarihî sınırların karıştırılmasını önleyen zorunlu dönem tipi */
  boundaryEpoch: 'physical-geography-only' | 'historical-period-verified' | 'modern-political';
  historicalPeriodLabel?: string;
  projection: 'mercator' | 'equirectangular' | 'anatolia-conic';
  viewport: {
    minLon: number;
    maxLon: number;
    minLat: number;
    maxLat: number;
  };
}

export interface GeoFeaturePin {
  id: string;
  label: string;
  lon: number;
  lat: number;
  category: 'sea' | 'lake' | 'mountain' | 'river' | 'region' | 'capital' | 'city' | 'battle' | 'milestone';
  trigger?: SyncTrigger;
}

export interface GeoAnimatedRoute {
  id: string;
  label: string;
  waypoints: [number, number][];
  color?: string;
  style?: 'migration-arrow' | 'trade-route' | 'front-line' | 'wind-current';
  groupMarkerLabel?: string;
  trigger?: SyncTrigger;
}

export interface GeoRegionPolygon {
  id: string;
  label: string;
  periodLabel?: string;
  coordinates: [number, number][];
  fillColor?: string;
  strokeColor?: string;
  approximateBoundary?: boolean;
  trigger?: SyncTrigger;
}

// ─── Ders Türlerine Özel Parametrik Sahne Konfigürasyonları (Discriminated Union) ───────────

export interface LightReflectionSceneConfig {
  kind: 'LightReflectionScene';
  stageVariant:
    | 'dark-room-source'
    | 'linear-propagation'
    | 'mirror-arrival'
    | 'angle-laws'
    | 'smooth-vs-rough'
    | 'daily-life-mirrors'
    | 'animated-summary';
  ambientDarkness: number; // 0..1
  incidenceAngleDeg: number;
  rayCount: number;
  surfaceType: 'flat-mirror' | 'rough-surface' | 'split-comparison';
  showLightSource: boolean;
  showNormalLine: boolean;
  showAngleArcs: boolean;
  showObserverEye?: boolean;
  dailyLifeExample?: 'bathroom-mirror' | 'calm-lake' | 'car-side-mirror' | 'periscope' | 'moon-reflection';
  cueMarks?: {
    sourceAppearMark?: string;
    mirrorAppearMark?: string;
    rayHitMark?: string;
    normalDrawMark?: string;
    rayReflectMark?: string;
    angleRevealMark?: string;
  };
}

export interface LightRefractionSceneConfig {
  kind: 'LightRefractionScene';
  topMedium: { name: string; refractiveIndex: number; tint: string };
  bottomMedium: { name: string; refractiveIndex: number; tint: string };
  incidenceAngleDeg: number;
  showNormalLine: boolean;
  showSpeedChangeParticles: boolean;
  cueMarks?: { incidentMark?: string; boundaryHitMark?: string; refractedMark?: string };
}

export interface SolarSystemSceneConfig {
  kind: 'SolarSystemScene';
  scaleMode: 'educational-readable' | 'relative-size-comparison';
  focusBodies: string[];
  orbitalSpeedMultiplier: number;
  showOrbits: boolean;
  showInfoCallouts: boolean;
}

export interface SolarEclipseSceneConfig { kind: 'SolarEclipseScene' }
export interface SolarEclipseScene3DConfig { kind: 'SolarEclipseScene3D' }

export interface CellStructureSceneConfig {
  kind: 'CellStructureScene';
  cellType: 'animal' | 'plant' | 'comparison';
  organelles: {
    id: string;
    name: string;
    functionSummary: string;
    trigger?: SyncTrigger;
  }[];
}

export interface ElectricCircuitSceneConfig {
  kind: 'ElectricCircuitScene';
  topology: 'simple-loop' | 'series' | 'parallel';
  batteryVolts: number;
  bulbCount: number;
  switchState: 'open' | 'closed' | 'toggle-on-cue';
  showElectronFlow: boolean;
  switchToggleTrigger?: SyncTrigger;
  visualStyle?: 'schematic' | 'realistic' | 'dual';
}

export interface ParticleSimulationSceneConfig {
  kind: 'ParticleSimulationScene';
  states: ('solid' | 'liquid' | 'gas')[];
  temperatureC: number;
  animateHeatingOrCooling?: 'heating' | 'cooling' | 'steady';
  particleCount: number;
}

export interface ExperimentSceneConfig {
  kind: 'ExperimentScene';
  experimentTitle: string;
  hypothesis: string;
  variables?: { independent?: string; dependent?: string; controlled?: string[] };
  materials?: string[];
  safetyNotes?: string[];
  stages: {
    id: string;
    phase: 'setup' | 'action' | 'observation' | 'conclusion';
    label: string;
    visualNote: string;
    trigger?: SyncTrigger;
  }[];
}

export interface HistoricalMapSceneConfig {
  kind: 'HistoricalMapScene';
  geoDataset: GeoDatasetReference;
  features: GeoFeaturePin[];
  regions?: GeoRegionPolygon[];
  routes?: GeoAnimatedRoute[];
  eraTimeline?: { id: string; period: string; label: string; activeTrigger?: SyncTrigger }[];
}

export interface MigrationRouteSceneConfig {
  kind: 'MigrationRouteScene';
  geoDataset: GeoDatasetReference;
  homelandRegion: GeoRegionPolygon;
  physicalLandmarks: GeoFeaturePin[];
  migrationRoutes: GeoAnimatedRoute[];
  causesCallouts?: { id: string; text: string; trigger?: SyncTrigger }[];
  eraTimeline: { id: string; period: string; label: string; trigger?: SyncTrigger }[];
}

export interface HistoricalTimelineSceneConfig {
  kind: 'HistoricalTimelineScene';
  eraTitle: string;
  events: {
    id: string;
    dateLabel: string;
    title: string;
    summary: string;
    causeEffectLinkToNext?: string;
    trigger?: SyncTrigger;
  }[];
}

export interface TerritoryChangeSceneConfig {
  kind: 'TerritoryChangeScene';
  geoDataset: GeoDatasetReference;
  snapshots: {
    id: string;
    periodLabel: string;
    polityName: string;
    territory: GeoRegionPolygon;
    capital?: GeoFeaturePin;
    trigger?: SyncTrigger;
  }[];
}

export interface HistoricalEventSceneConfig {
  kind: 'HistoricalEventScene';
  eventTitle: string;
  dateLabel: string;
  locationLabel: string;
  stages: { id: string; heading: string; detail: string; trigger?: SyncTrigger }[];
  primarySourceNote?: string;
}

export interface EquationSceneConfig {
  kind: 'EquationScene';
  initialLeft: string;
  initialRight: string;
  steps: {
    id: string;
    operationLabel: string;
    leftExpr: string;
    rightExpr: string;
    movedTerm?: { term: string; fromSide: 'left' | 'right'; toSide: 'left' | 'right'; newSign?: string };
    trigger?: SyncTrigger;
  }[];
}

export interface FractionSceneConfig {
  kind: 'FractionScene';
  visualModel: 'circle-pie' | 'grid-bar' | 'number-line';
  fractions: { numerator: number; denominator: number; label?: string; color?: string }[];
  operation?: 'partition-merge' | 'equivalent' | 'addition' | 'subtraction' | 'comparison';
  steps: { id: string; caption: string; activeParts: number; totalParts: number; trigger?: SyncTrigger }[];
}

export interface GeometrySceneConfig {
  kind: 'GeometryScene';
  shapes: {
    id: string;
    shapeType: 'triangle' | 'rectangle' | 'square' | 'circle' | 'polygon';
    dimensionsLabel?: string;
    highlightedEdgesOrAngles?: string[];
  }[];
  transformations?: {
    id: string;
    type: 'rotate' | 'scale' | 'split' | 'merge' | 'measure-perimeter' | 'fill-area';
    label: string;
    trigger?: SyncTrigger;
  }[];
  showCoordinateGrid?: boolean;
  measureAngleDeg?: number;
}

export interface GraphSceneConfig {
  kind: 'GraphScene';
  chartType?: 'coordinate' | 'bar' | 'line' | 'pie';
  xAxisLabel: string;
  yAxisLabel: string;
  xDomain: [number, number];
  yDomain: [number, number];
  points: { id: string; x: number; y: number; label?: string; trigger?: SyncTrigger }[];
  connectAsCurve?: 'none' | 'linear' | 'quadratic' | 'polyline';
}

export interface StepByStepSolutionSceneConfig {
  kind: 'StepByStepSolutionScene';
  domain?: 'mathematics' | 'science' | 'general';
  problemStatement: string;
  givens: { label: string; value: string; trigger?: SyncTrigger }[];
  goal: string;
  steps: {
    id: string;
    stepNumber: number;
    expression: string;
    explanation: string;
    trigger?: SyncTrigger;
  }[];
}

export interface WorldMapSceneConfig {
  kind: 'WorldMapScene' | 'ClimateMapScene' | 'PopulationMapScene' | 'ElevationScene' | 'NaturalDisasterScene';
  geoDataset: GeoDatasetReference;
  layerType: 'physical' | 'political' | 'climate-zones' | 'population-density' | 'elevation-contours' | 'natural-hazard';
  pins?: GeoFeaturePin[];
  regions?: GeoRegionPolygon[];
  animatedFlows?: GeoAnimatedRoute[];
  legendItems?: { label: string; color: string; valueText?: string }[];
}

export interface InformaticsSceneConfig {
  kind:
    | 'NetworkTopologyScene'
    | 'DataFlowScene'
    | 'ComputerHardwareScene'
    | 'AlgorithmScene'
    | 'InterfaceSimulationScene';
  nodes: { id: string; label: string; role: string; x?: number; y?: number; trigger?: SyncTrigger }[];
  packetsOrConnections?: {
    id: string;
    fromId: string;
    toId: string;
    protocolOrLabel?: string;
    status?: 'normal' | 'encrypted' | 'blocked';
    trigger?: SyncTrigger;
  }[];
  codeOrAlgorithmSteps?: { id: string; line: string; activeVariables?: string; trigger?: SyncTrigger }[];
}

export interface SentenceAnalysisSceneConfig {
  kind: 'SentenceAnalysisScene';
  fullSentence: string;
  segments: {
    id: string;
    text: string;
    grammaticalRole: 'yüklem' | 'özne' | 'belirtili-nesne' | 'belirtisiz-nesne' | 'dolaylı-tümleç' | 'zarf-tümleci' | 'edat-tümleci';
    guidingQuestion: string;
    color: string;
    trigger?: SyncTrigger;
  }[];
}

export interface WordHighlightSceneConfig {
  kind: 'WordHighlightScene' | 'GrammarScene';
  sourceText: string;
  targets: {
    id: string;
    surfaceForm: string;
    correctedForm?: string;
    categoryLabel: string;
    explanation: string;
    trigger?: SyncTrigger;
  }[];
}

export interface ParagraphAnalysisSceneConfig {
  kind: 'ParagraphAnalysisScene';
  blocks: {
    id: string;
    sectionRole: 'giriş' | 'gelişme' | 'sonuç' | 'ana-düşünce' | 'yardımcı-düşünce';
    text: string;
    annotation: string;
    trigger?: SyncTrigger;
  }[];
}

export interface SocialCivicSceneConfig {
  kind: 'CivicScenarioScene' | 'EconomicActivityScene';
  settingTitle: string;
  actors: { id: string; name: string; role: string }[];
  events: { id: string; title: string; rightOrConceptBadge: string; detail: string; trigger?: SyncTrigger }[];
}

export interface PedagogicalFrameSceneConfig {
  kind: 'HookIntroScene' | 'SummaryRecapScene' | 'LearningCheckScene';
  curiosityQuestion?: string;
  keyTakeaways?: { id: string; title: string; visualIcon?: string; trigger?: SyncTrigger }[];
}

export type ConceptFlowIcon =
  | 'army'
  | 'shield'
  | 'ship'
  | 'pin'
  | 'document'
  | 'antenna'
  | 'flag'
  | 'fort'
  | 'people';

export type ConceptFlowAccent = 'cyan' | 'purple' | 'amber';

export interface ConceptFlowNode {
  id: string;
  title: string;
  lines: string[];
  icon: ConceptFlowIcon;
  accent: ConceptFlowAccent;
  dateLabel?: string;
  trigger: {
    mode: 'word-match';
    wordPhrase: string;
    occurrence?: number;
  };
}

export interface ConceptFlowSceneConfig {
  kind: 'ConceptFlowScene';
  heading: string;
  connector?: 'arrow' | 'none';
  nodes: ConceptFlowNode[];
}

export type SceneComponentConfig =
  | ConceptFlowSceneConfig
  | LightReflectionSceneConfig
  | LightRefractionSceneConfig
  | SolarSystemSceneConfig
  | SolarEclipseSceneConfig
  | SolarEclipseScene3DConfig
  | CellStructureSceneConfig
  | ElectricCircuitSceneConfig
  | ParticleSimulationSceneConfig
  | ExperimentSceneConfig
  | HistoricalMapSceneConfig
  | MigrationRouteSceneConfig
  | HistoricalTimelineSceneConfig
  | TerritoryChangeSceneConfig
  | HistoricalEventSceneConfig
  | EquationSceneConfig
  | FractionSceneConfig
  | GeometrySceneConfig
  | GraphSceneConfig
  | StepByStepSolutionSceneConfig
  | WorldMapSceneConfig
  | InformaticsSceneConfig
  | SentenceAnalysisSceneConfig
  | WordHighlightSceneConfig
  | ParagraphAnalysisSceneConfig
  | SocialCivicSceneConfig
  | PedagogicalFrameSceneConfig;

// ─── Gerçek Remotion Render Çıktısı Üzerinden Görsel Kalite Kontrol Modeli (Kural 6) ────────

export interface SceneRenderedFrameAudit {
  sceneId: string;
  componentId: SceneComponentId;
  sampledFrames: number[];
  frameImagePaths?: string[];
  /** Boş/siyah veya bozuk kare tespiti için dolu piksel oranı (0..1) */
  nonBlankPixelRatio: number;
  /** Başlangıç, orta ve bitiş kareleri arasındaki gerçek hareket farkı (statik slayt tespiti!) */
  motionDeltaScore: number;
  textContrastPass: boolean;
  layoutOverflowDetected: boolean;
  status: 'pass' | 'warn' | 'fail';
  notes?: string;
}

export interface RenderOutputQualityAudit {
  auditedAt: string;
  compositionId: string;
  width: number;
  height: number;
  fps: number;
  audioVideoDurationDeltaSec: number;
  allScenesRendered: boolean;
  /** Animasyonlar gerçekten hareket etmiyorsa true döner ve yayın onayı verilmez */
  staticSlideDetected: boolean;
  sceneAudits: SceneRenderedFrameAudit[];
  overallStatus: 'pass' | 'warn' | 'fail';
}
