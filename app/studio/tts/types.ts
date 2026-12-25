import type {
  BookmarkTiming,
  SceneMotionEvent,
  SceneSyncCue,
  SentenceTiming,
  WordTiming,
} from '../types/scenePlan';

export type AzureTurkishVoiceId =
  | 'tr-TR-AhmetNeural'
  | 'tr-TR-EmelNeural'
  | 'tr-TR-Elif:MAI-Voice-2.1'
  | 'tr-TR-Aydin:MAI-Voice-2.1'
  | 'tr-TR-Grant:MAI-Voice-2.1'
  | 'tr-TR-Harper:MAI-Voice-2.1'
  | 'en-US-Ava:DragonHDOmniLatestNeural'
  | 'en-US-Andrew:DragonHDOmniLatestNeural'
  | 'en-US-AvaMultilingualNeural'
  | 'en-US-AndrewMultilingualNeural';

export interface VoiceProfile {
  id: AzureTurkishVoiceId;
  label: string;
  gender: 'male' | 'female';
  styleDescription: string;
  defaultRate: string;
  defaultPitch: string;
}

export type TtsAudioFormat = 'mp3' | 'wav';

export type PedagogicalPauseKind =
  | 'topic-shift'
  | 'concept-emphasis'
  | 'question-think'
  | 'reinforcement'
  | 'section-transition';

export interface SsmlBookmarkCue {
  mark: string;
  /** Anlatım metni içinde bu ifadeden hemen önce <bookmark> yerleştirilir */
  beforePhrase?: string;
  /** İsteğe bağlı nesne/katman eşleşmesi */
  targetObjectId?: string;
  description?: string;
}

export interface SsmlBuildOptions {
  text: string;
  voice?: AzureTurkishVoiceId;
  /** Örn: '0%', '+4%', '-5%' veya '0.95' */
  rate?: string;
  /** Örn: '0%', '-1%', '+2%' */
  pitch?: string;
  /** İsteğe bağlı Azure <mstts:express-as style="..."> duygu stili (örn. 'excited', 'cheerful') */
  style?: string;
  leadingSilenceMs?: number;
  tailingSilenceMs?: number;
  /** Vurgulanacak önemli kavramlar (<emphasis>) */
  emphasisWords?: string[];
  /** Metin içine yerleştirilecek yer imleri */
  bookmarks?: SsmlBookmarkCue[];
  /** Pedagojik duraklamaların otomatik eklenip eklenmeyeceği */
  autoPedagogicalPauses?: boolean;
  /** Başlangıç yer imi (ör. scene_1) */
  sceneStartBookmark?: string;
}

export interface SsmlBuildResult {
  ssml: string;
  chunks: string[];
  declaredBookmarks: string[];
  plainText: string;
  validation: {
    valid: boolean;
    errors: string[];
  };
}

export interface RawAzureWordEvent {
  text: string;
  audioOffsetTicks: number;
  durationTicks: number;
  boundaryType: 'WordBoundary' | 'PunctuationBoundary' | 'SentenceBoundary' | string;
  textOffset: number;
  wordLength: number;
}

export interface RawAzureBookmarkEvent {
  mark: string;
  audioOffsetTicks: number;
}

export interface RawAzureVisemeEvent {
  visemeId: number;
  audioOffsetTicks: number;
}

export interface NormalizedWordTiming extends WordTiming {
  index: number;
  durationMs: number;
  startMs: number;
  endMs: number;
  startFrame: number;
  endFrame: number;
  sentenceId: string;
  sceneId?: string;
  isHighlightedConcept?: boolean;
  visualHighlight?: string;
}

export interface NormalizedSentenceTiming extends SentenceTiming {
  id: string;
  startMs: number;
  endMs: number;
  startFrame: number;
  endFrame: number;
  wordIndices: number[];
}

export interface NormalizedBookmarkTiming extends BookmarkTiming {
  timeMs: number;
  frame: number;
}

export interface VisemeTiming {
  visemeId: number;
  timeMs: number;
  timeSec: number;
  frame: number;
}

export interface TimingIntegrityReport {
  valid: boolean;
  audioDurationMs: number;
  timelineEndMs: number;
  driftMs: number;
  wordCount: number;
  sentenceCount: number;
  bookmarkCount: number;
  overlaps: number;
  gaps: number;
  missingBookmarks: string[];
  warnings: string[];
  errors: string[];
}

export interface TtsSynthesisRequest {
  text: string;
  sceneId?: string;
  voice?: AzureTurkishVoiceId;
  rate?: string;
  pitch?: string;
  style?: string;
  format?: TtsAudioFormat;
  fps?: number;
  emphasisWords?: string[];
  highlights?: string[];
  bookmarks?: SsmlBookmarkCue[];
  sceneStartBookmark?: string;
  autoPedagogicalPauses?: boolean;
  leadingSilenceMs?: number;
  tailingSilenceMs?: number;
  useCache?: boolean;
  forceRefresh?: boolean;
}

export interface TtsSynthesisResult {
  cacheKey: string;
  fromCache: boolean;
  provider: 'azure-speech-sdk';
  voice: AzureTurkishVoiceId;
  format: TtsAudioFormat;
  mimeType: 'audio/mpeg' | 'audio/wav';
  fps: number;
  audioBuffer: Uint8Array;
  audioFilePath?: string;
  publicAudioUrl?: string;
  durationMs: number;
  durationSec: number;
  durationFrames: number;
  ssml: string;
  wordTimings: NormalizedWordTiming[];
  sentenceTimings: NormalizedSentenceTiming[];
  bookmarkTimings: NormalizedBookmarkTiming[];
  visemeTimings: VisemeTiming[];
  integrity: TimingIntegrityReport;
}

export type SyncEventCategory =
  | 'scene_enter'
  | 'word_highlight'
  | 'concept_reveal'
  | 'visual_emphasis'
  | 'diagram_update'
  | 'map_focus'
  | 'animation_start'
  | 'subtitle_update'
  | 'scene_exit';

export interface UnifiedSyncEvent {
  id: string;
  category: SyncEventCategory;
  sceneId: string;
  timeMs: number;
  timeSec: number;
  frame: number;
  durationMs: number;
  label: string;
  targetObjectId?: string;
  bookmarkMark?: string;
  wordPhrase?: string;
  source: 'bookmark' | 'word-boundary' | 'sentence' | 'scene-boundary';
}

export type SubtitleDisplayMode = 'sentence' | 'word-highlight' | 'concept-highlight';

export interface SceneSyncAssembly {
  tts: TtsSynthesisResult;
  syncCues: SceneSyncCue[];
  motionEvents: SceneMotionEvent[];
  unifiedEvents: UnifiedSyncEvent[];
}
