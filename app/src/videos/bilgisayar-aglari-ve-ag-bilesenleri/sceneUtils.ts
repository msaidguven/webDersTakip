export {
  clamp01,
  lerp,
  segProgress,
  easeOutCubic,
  easeInOutCubic,
  easeOutBack,
  hasReachedPhrase,
  phraseProgress,
  getTransitionStyle,
} from '@/app/src/video-core/motion/cueSync';

export const PILL_STYLE = {
  background: '#F1F5F9',
  border: '1.5px solid #94A3B8',
  color: '#0F172A',
  boxShadow: '0 2px 6px rgba(15, 23, 42, 0.08)',
} as const;

export const PILL_DARK_STYLE = {
  background: '#1E293B',
  border: '1.5px solid #475569',
  color: '#F8FAFC',
  boxShadow: '0 4px 10px rgba(0, 0, 0, 0.25)',
} as const;

/** Ortak SVG tuval sabitleri (1280x720 oranında ferah, taşmasız alan) */
export const STAGE_W = 1280;
export const STAGE_H = 720;

/**
 * Yumuşak nabız/titreşim olmadan sade görünürlük hesaplamak için yardımcı.
 * t=0 anında başlık ve ana düğümler okunaklı kalır.
 */
export function softEntry(progress: number, start = 0, end = 0.25): number {
  if (end <= start) return 1;
  const raw = Math.max(0, Math.min(1, (progress - start) / (end - start)));
  return 1 - Math.pow(1 - raw, 3);
}
