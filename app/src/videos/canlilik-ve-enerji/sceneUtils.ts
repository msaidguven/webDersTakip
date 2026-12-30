export const PALETTE = {
  bgTop: '#FBF8F1',
  bgBottom: '#F1EBDD',
  surface: '#FFFFFF',
  surfaceSoft: '#F6F1E5',
  border: '#DFD6C3',
  ink: '#0F172A',
  inkSoft: '#334155',
  inkMuted: '#64748B',
  amber: '#D97706',
  amberBright: '#F59E0B',
  amberSoft: '#FEF3C7',
  emerald: '#059669',
  emeraldBright: '#10B981',
  emeraldSoft: '#D1FAE5',
  coral: '#DC2626',
  coralBright: '#F97316',
  coralSoft: '#FFEDD5',
  indigo: '#1E3A5F',
  indigoBright: '#0284C7',
  indigoSoft: '#E0F2FE',
} as const;

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function easeOutCubic(t: number): number {
  const x = clamp01(t);
  return 1 - Math.pow(1 - x, 3);
}

export function easeInOutCubic(t: number): number {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

export function segProgress(p: number, start: number, end: number): number {
  if (end <= start) return p >= end ? 1 : 0;
  return clamp01((p - start) / (end - start));
}
