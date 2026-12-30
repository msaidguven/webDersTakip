export type ChapterId =
  | 'intro'
  | 'ch1'
  | 'ch2'
  | 'ch3'
  | 'ch4'
  | 'ch5'
  | 'outro';

export type SceneId =
  | 'intro-world'
  | 'intro-roadmap'
  | 'ch1-bumper'
  | 'ch1-grid-morph'
  | 'ch1-human-loop'
  | 'ch1-timeline'
  | 'ch1-quiz'
  | 'ch2-bumper'
  | 'ch2-board-build'
  | 'ch2-criteria'
  | 'ch2-quiz'
  | 'ch3-bumper'
  | 'ch3-ipo-machine'
  | 'ch3-prompt-city'
  | 'ch3-refine-privacy'
  | 'ch3-creativity'
  | 'ch3-quiz'
  | 'ch4-bumper'
  | 'ch4-race'
  | 'ch4-myths'
  | 'ch4-quiz'
  | 'ch5-bumper'
  | 'ch5-privacy-copyright'
  | 'ch5-deepfake'
  | 'ch5-responsibility'
  | 'ch5-quiz'
  | 'outro-recap';

export interface NarrationSentence {
  /** Benzersiz cümle kimliği (ses dosyası eşleştirmesi için hazır) */
  id: string;
  chapter: ChapterId;
  sceneId: SceneId;
  /** Doğal Türkçe anlatım / altyazı metni */
  text: string;
  /** Cümlenin tahmini veya gerçek ses süresi (saniye) */
  durationSec: number;
  /** Cümle sonrası bekleme (ör. bölüm sorusunda 4.0 sn düşünme süresi) */
  pauseAfterSec?: number;
  /** Gelecekte ses dosyası bağlanacaksa göreli yol */
  audioSrc?: string;
}

export interface ChapterMeta {
  id: ChapterId;
  index: number; // 0 for intro, 1..5 for chapters, 6 for outro
  shortLabel: string;
  title: string;
  accent: string;
  accentSoft: string;
  bg: string;
  ink: string;
}

export interface TimedSentence extends NarrationSentence {
  start: number;
  speakEnd: number;
  end: number;
  indexInScene: number;
  sceneSentenceCount: number;
}

export interface TimedScene {
  sceneId: SceneId;
  chapter: ChapterId;
  start: number;
  end: number;
  duration: number;
  sentences: TimedSentence[];
}

export interface TimedChapter {
  meta: ChapterMeta;
  start: number;
  end: number;
  duration: number;
}

export interface PlaybackSnapshot {
  time: number;
  totalDuration: number;
  chapter: TimedChapter;
  scene: TimedScene;
  sceneTime: number;
  sceneProgress: number;
  sentence: TimedSentence;
  sentenceTime: number;
  sentenceProgress: number;
  isPausedAfterSentence: boolean;
  /** Yalnızca açık düşünme süresi (ör. 4 sn) aktif mi? */
  isThinkPause: boolean;
  pauseRemainingSec: number;
  pauseTotalSec: number;
}
