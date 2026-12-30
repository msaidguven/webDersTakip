export type SceneTransitionType =
  | 'crossfade'
  | 'slide-left'
  | 'zoom-through'
  | 'wipe-up'
  | 'fade'
  | 'camera-pan'
  | 'masked-reveal'
  | 'iris-reveal'
  | 'scale-morph'
  | 'layered-slide';

export type PedagogicalPhase =
  | 'giris'
  | 'merak-uyandirma'
  | 'kavram-ayrimi'
  | 'kavram-ogretimi'
  | 'arac-turleri'
  | 'karar-verme'
  | 'sistem-mantigi'
  | 'uygulamali-karsilastirma'
  | 'degerlendirme'
  | 'yanilgi-giderme'
  | 'etik-guvenlik'
  | 'butuncul-ozet'
  | 'derinlestirme'
  | 'bilgi-arama'
  | 'dogrulama'
  | 'veri-duzenleme'
  | 'uygulama'
  | 'pekiştirme'
  | 'ozet'
  | 'kapanis'
  | 'konu-anlatimi'
  | 'tutumlarin-karsilastirilmasi'
  | 'karsilastirma'
  | 'dusunme-ve-degerlendirme'
  | 'konu-ozeti';

export interface SceneVisualElement {
  id: string;
  label: string;
  role:
    | 'hero'
    | 'supporting'
    | 'diagram'
    | 'label'
    | 'background'
    | 'input'
    | 'example'
    | 'output'
    | 'effect'
    | 'process'
    | 'annotation'
    | 'warning'
    | 'comparison'
    | 'tool'
    | 'source'
    | 'visualization'
    | 'concept'
    | 'feedback'
    | 'detail'
    | 'overlay';
}

export interface SceneAnimationSpec {
  id: string;
  target: string;
  type:
    | 'reveal'
    | 'draw'
    | 'travel'
    | 'transform'
    | 'compare'
    | 'scan'
    | 'pulse'
    | 'orbit'
    | 'move'
    | 'highlight'
    | 'parallax'
    | 'camera-zoom'
    | 'slide-in'
    | 'fade-out'
    | 'camera-pan'
    | 'crossfade';
  startRatio: number; // 0..1 within scene
  endRatio: number;   // 0..1 within scene
  description: string;
}

export interface PreviewNarrationSegment {
  text: string;
  pauseAfterSec?: number;
}

export interface PreviewSceneDefinition {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  learningObjective: string;
  curriculumOutcome: string;
  phase: PedagogicalPhase;
  durationSec: number;
  transition: SceneTransitionType;
  visualDescription: string;
  visualElements: SceneVisualElement[];
  animations: SceneAnimationSpec[];
  onScreenTexts: string[];
  narrationScript: string;
  narrationSegments?: PreviewNarrationSegment[];
  accentColor: string;
  backgroundGradient: string;
  badgeLabel: string;
}

export interface PreviewWordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface PreviewSceneProps {
  /** 0..1 normalized deterministic progress within this scene */
  progress: number;
  /** Elapsed time in seconds within this scene */
  sceneTime: number;
  /** Total duration of this scene in seconds */
  durationSec: number;
  /** Whether the preview is actively playing (used only for subtle ambient hints if needed) */
  isPlaying: boolean;
  /** Compact mode when rendered as a timeline thumbnail */
  thumbnail?: boolean;
  /** Optional Azure Speech word timings for cue-synced animations */
  wordTimings?: PreviewWordTiming[];
}

export interface PreviewChapterDefinition {
  id: string;
  title: string;
  subtitle?: string;
  /** Optional explicit 1-based playback order for chapters */
  order?: number;
  /** Optional subtopic ID from topic_content_sections for stable 1:1 mapping */
  sectionId?: string | number;
  /** Optional subtopic anchor slug for matching topic sections */
  sectionSlug?: string;
  /** Inclusive scene IDs that belong to this chapter in project order */
  sceneIds: string[];
}

export interface PreviewLessonProject {
  id: string;
  slug: string;
  gradeLabel: string;
  subjectLabel: string;
  unitLabel: string;
  topicTitle: string;
  sourceRoute: string;
  outcomes: string[];
  scenes: PreviewSceneDefinition[];
  /** Optional logical subtopic chapters for splitting long lessons into bite-sized parts */
  chapters?: PreviewChapterDefinition[];
}

export interface TimelineSceneSpan {
  scene: PreviewSceneDefinition;
  index: number;
  startSec: number;
  endSec: number;
}
