import type {
  BookmarkTiming,
  PedagogicalStageRole,
  ReinforcementQuestion,
  SceneSyncCue,
  SentenceTiming,
  WordTiming,
} from '../../types/scenePlan';

export type PlayerSourceMode = 'mp4' | 'remotion';

export type PlayerSubtitleMode = 'off' | 'sentence' | 'word-highlight' | 'concept-highlight';

export type PlaybackSpeedOption = 0.5 | 0.75 | 1 | 1.25 | 1.5 | 1.75 | 2;

export const PLAYBACK_SPEED_OPTIONS: PlaybackSpeedOption[] = [
  0.5, 0.75, 1, 1.25, 1.5, 1.75, 2,
];

export interface PlayerSceneItem {
  id: string;
  index: number;
  title: string;
  section: string;
  startSec: number;
  endSec: number;
  durationSec: number;
  category?: PedagogicalStageRole | string;
  learningObjective?: string;
  keyInfo?: string;
  highlights: string[];
  onScreenTexts: string[];
  narrationText?: string;
  wordTimings: WordTiming[];
  sentenceTimings: SentenceTiming[];
  bookmarkTimings: BookmarkTiming[];
  syncCues: SceneSyncCue[];
  reinforcementQuestion?: ReinforcementQuestion;
}

export interface PlayerBookmarkItem {
  id: string;
  label: string;
  description?: string;
  timeSec: number;
  sceneId: string;
  sceneTitle: string;
  sceneIndex: number;
  source: 'bookmark-timing' | 'audio-bookmark' | 'highlight';
}

export interface StudentLearningNote {
  id: string;
  videoId: string;
  sceneId: string;
  sceneTitle: string;
  timeSec: number;
  text: string;
  createdAt: string;
}

export interface StudentVideoProgressRecord {
  studentId?: string;
  videoId: string;
  lastPosition: number;
  duration: number;
  watchedPercentage: number;
  completedSceneIds: string[];
  completed: boolean;
  lastWatchedAt: string;
  completedAt?: string;
  notes?: StudentLearningNote[];
}

export interface TopicQuizLink {
  topicHref: string;
  topicTitle: string;
  questionCount?: number;
}

export interface SubtitleWordChunk {
  words: WordTiming[];
  startSec: number;
  endSec: number;
}

export interface ActiveSubtitleState {
  mode: Exclude<PlayerSubtitleMode, 'off'>;
  sceneId: string;
  sceneLocalSec: number;
  activeChunk: SubtitleWordChunk | null;
  activeSentence: SentenceTiming | null;
  highlights: string[];
}
