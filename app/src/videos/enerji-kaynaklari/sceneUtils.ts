export function clamp01(v: number): number {
  if (Number.isNaN(v)) return 0;
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function pop(p: number, start: number, end: number): number {
  if (end <= start) return p >= start ? 1 : 0;
  return easeOutCubic((p - start) / (end - start));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function wave(t: number, freq = 1, phase = 0): number {
  return Math.sin(t * Math.PI * 2 * freq + phase);
}

/**
 * Aynı cue içinde birden fazla cümle varsa ilerlemeyi tek bir kesintisiz 0..1
 * aralığına yayar. İlk karede (t = 0) temel şekiller ve bağlantılar görünür kalır.
 */
export function getCueProgress(
  sentenceId: string | undefined,
  sentenceProgress: number,
  ...orderedIds: string[]
): number {
  if (!orderedIds.length) return clamp01(sentenceProgress);
  const idx = sentenceId ? orderedIds.indexOf(sentenceId) : -1;
  if (idx === -1) return clamp01(sentenceProgress);
  return clamp01((idx + clamp01(sentenceProgress)) / orderedIds.length);
}
