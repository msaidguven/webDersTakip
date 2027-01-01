import type React from 'react';

export type VideoLessonStatus = 'draft' | 'published';

export type VideoTransitionType =
  | 'none'
  | 'crossfade'
  | 'fade'
  | 'slide-left'
  | 'camera-pan'
  | 'zoom-through'
  | 'scale-morph'
  | 'wipe-up'
  | 'layered-slide'
  | 'masked-reveal'
  | 'iris-reveal';

export interface VideoWordTiming {
  word: string;
  startSec: number;
  endSec: number;
}

export interface VideoChapterMeta {
  id: number;
  title: string;
}

export interface VideoSentence {
  id: string;
  chapterId: number;
  text: string;
  /** Cümle sonrası bekleme/düşünme süresi (saniye). Soru düşünme süresi için 4 verilir. */
  pauseAfterSec?: number;
  /** Soru sonrası cevap açılışını işaretlemek gibi sahne içi ipuçları. */
  cue?: string;
  /** Opsiyonel sahne/cue giriş geçiş efekti (belirtilmezse mevcut videolar etkilenmez). */
  transition?: VideoTransitionType;
}

export interface VideoFrameContext {
  /** Toplam zaman çizelgesindeki geçerli saniye */
  currentTimeSec: number;
  /** Toplam süre (saniye) */
  durationSec: number;
  /** Aktif bölüm numarası */
  chapterId: number;
  /** Aktif cümle */
  sentence: VideoSentence | null;
  /** Aktif cümlenin kendi başlangıcına göre geçen süre (saniye) */
  sentenceTimeSec: number;
  /** Aktif cümlenin kendi başlangıcına göre ilerlemesi (0..1) */
  sentenceProgress: number;
  /** Aktif cümlenin kendi süresi (saniye) */
  sentenceDurationSec: number;
  /** Aktif bölümün başından bu yana geçen oran (0..1) */
  chapterProgress: number;
  /** Aktif cue bloğundan bir önceki cue (yumuşak geçişler için) */
  previousCue: string | null;
  /** Aktif cue bloğunun başından bu yana geçen süre (saniye) */
  cueElapsedSec: number;
  /** Aktif cümle için kelime zamanlamaları (R2'den veya metinden deterministik tahmin) */
  wordTimings: VideoWordTiming[];
  /** Videonun oynatılıp oynatılmadığı */
  isPlaying: boolean;
}

export interface VideoLessonDefinition {
  slug: string;
  topicRoute: string;
  title: string;
  grade: string;
  lesson: string;
  outcome?: string;
  chapters: VideoChapterMeta[];
  sentences: VideoSentence[];
  defaultVoice?: string;
  /** Videoya özgü tam sahne bileşeni. Tasarım ve animasyon tamamen videonun klasörüne aittir. */
  SceneComponent: React.ComponentType<VideoFrameContext>;
}

export interface VideoLessonRegistryEntry {
  slug: string;
  topicRoute: string;
  title: string;
  grade: string;
  lesson: string;
  chapterCount: number;
  load: () => Promise<VideoLessonDefinition>;
}

export interface AzureVideoVoiceOption {
  id: string;
  label: string;
}

export const DEFAULT_VIDEO_VOICE = 'tr-TR-Grant:MAI-Voice-2.1';
export const DEFAULT_VIDEO_TTS_RATE = '-12%';

export const AZURE_VIDEO_VOICES: AzureVideoVoiceOption[] = [
  { id: 'tr-TR-Grant:MAI-Voice-2.1', label: 'Grant HD (Eğitsel)' },
  { id: 'tr-TR-Elif:MAI-Voice-2.1', label: 'Elif HD (Doğal)' },
  { id: 'tr-TR-Aydin:MAI-Voice-2.1', label: 'Aydın HD (Doğal)' },
  { id: 'tr-TR-Harper:MAI-Voice-2.1', label: 'Harper HD (Anlatıcı)' },
];

export const ALLOWED_VIDEO_VOICE_IDS = new Set(AZURE_VIDEO_VOICES.map((v) => v.id));

export interface VideoLessonDbState {
  slug: string;
  topicRoute: string;
  title: string;
  status: VideoLessonStatus;
  voice: string;
  publishedAt: string | null;
  updatedAt: string | null;
}
