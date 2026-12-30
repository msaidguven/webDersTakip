export interface NarrationCue {
  /** Scene-relative start time in seconds */
  start: number;
  /** Scene-relative end time in seconds */
  end: number;
  /** Subtitle / narration text displayed cleanly */
  text: string;
}

export interface SceneMeta {
  id: string;
  number: number;
  title: string;
  subtitle: string;
  duration: number;
  mood: 'lab' | 'energy' | 'studio' | 'prompt' | 'cosmos' | 'compare' | 'alert' | 'ethics' | 'finale';
  cues: NarrationCue[];
}

export interface SceneProps {
  /** Normalized progress within the scene [0, 1] */
  progress: number;
  /** Elapsed seconds inside the scene */
  elapsed: number;
  /** Total duration of the scene in seconds */
  duration: number;
  /** Whether playback is actively running */
  isPlaying: boolean;
}
