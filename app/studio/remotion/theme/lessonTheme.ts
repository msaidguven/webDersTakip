export type LessonThemeName = 'documentary' | 'legacy-dark' | 'legacy-light' | 'legacy-balanced';

export interface LessonThemeTokens {
  background: string;
  surface: string;
  surfaceRaised: string;
  text: string;
  mutedText: string;
  accent: string;
  border: string;
  fontFamily: string;
  pagePadding: number;
  headerTop: number;
  footerBottom: number;
}

export const LESSON_THEMES: Record<LessonThemeName, LessonThemeTokens> = {
  documentary: {
    background: '#F7F4ED', surface: '#FFFFFF', surfaceRaised: '#FFFBF2',
    text: '#172033', mutedText: '#475569', accent: '#A65D21', border: '#DED7C9',
    fontFamily: 'Inter, "Segoe UI", system-ui, -apple-system, sans-serif',
    pagePadding: 76, headerTop: 86, footerBottom: 84,
  },
  'legacy-dark': {
    background: '#040A18', surface: '#0F172A', surfaceRaised: '#172554', text: '#F8FAFC',
    mutedText: '#CBD5E1', accent: '#22D3EE', border: '#334155',
    fontFamily: 'Inter, "Segoe UI", system-ui, -apple-system, sans-serif',
    pagePadding: 76, headerTop: 86, footerBottom: 84,
  },
  'legacy-light': {
    background: '#F7F6F2', surface: '#FFFFFF', surfaceRaised: '#FFFBEB', text: '#0F172A',
    mutedText: '#475569', accent: '#B45309', border: '#CBD5E1',
    fontFamily: 'Inter, "Segoe UI", system-ui, -apple-system, sans-serif',
    pagePadding: 76, headerTop: 86, footerBottom: 84,
  },
  'legacy-balanced': {
    background: '#E4EAF1', surface: '#FFFFFF', surfaceRaised: '#F1F5F9', text: '#0F172A',
    mutedText: '#475569', accent: '#B45309', border: '#CBD5E1',
    fontFamily: 'Inter, "Segoe UI", system-ui, -apple-system, sans-serif',
    pagePadding: 76, headerTop: 86, footerBottom: 84,
  },
};

export function resolveLessonTheme(subject: string, subjectDomain?: string): 'documentary' | 'legacy-dark' {
  const label = `${subjectDomain || ''} ${subject}`.toLocaleLowerCase('tr-TR');
  if (/tarih|inkılap|sosyal|coğrafya/.test(label)) return 'documentary';
  return 'legacy-dark';
}

export function formatProjectBadge(grade: number, subject: string): string {
  const displaySubject = subject.trim().replace(/^T\.C\.\s*/i, '');
  return `${grade}. Sınıf · ${displaySubject}`;
}

export function getLessonTheme(theme: LessonThemeName | 'dark' | 'light' | 'balanced' = 'legacy-dark') {
  const key: LessonThemeName = theme === 'dark' ? 'legacy-dark' : theme === 'light' ? 'legacy-light' : theme === 'balanced' ? 'legacy-balanced' : theme;
  return LESSON_THEMES[key];
}

export const CONCEPT_FLOW_DARK_PALETTE = {
  background: '#050B18',
  backgroundRadial: 'radial-gradient(circle at 50% 42%, #0F1E3A 0%, #050B18 74%)',
  cardBg: '#0B1324',
  cardBorder: '#1E293B',
  titleText: '#F8FAFC',
  bodyText: '#CBD5E1',
  arrowStroke: '#475569',
  accents: {
    cyan: {
      stroke: '#22D3EE',
      glow: 'rgba(34, 211, 238, 0.16)',
      softBg: 'rgba(34, 211, 238, 0.10)',
    },
    purple: {
      stroke: '#A78BFA',
      glow: 'rgba(167, 139, 250, 0.16)',
      softBg: 'rgba(167, 139, 250, 0.10)',
    },
    amber: {
      stroke: '#FBBF24',
      glow: 'rgba(251, 191, 36, 0.16)',
      softBg: 'rgba(251, 191, 36, 0.10)',
    },
  },
} as const;
