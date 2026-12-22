'use client';

import type { CSSProperties } from 'react';
import {
  ArrowRight,
  GitCompareArrows,
  Layers,
  Workflow,
} from 'lucide-react';
import type { SlideDeckSlide } from '@/app/src/lib/topicSlideDeck';
import type { SlideAccent } from '@/app/src/components/questionPlayer/QuestionPlayerParts';
import { RichSlideText } from '@/app/src/components/SlideKindViews';

export type SectionLayoutKind = 'flow' | 'compare' | 'pillars' | 'list';

type TextStyle = (baseRem: number, lineHeight?: number) => CSSProperties | undefined;

interface SlideSectionInfographicProps {
  slide: SlideDeckSlide;
  accent: SlideAccent;
  hasCustomVisual: boolean;
  textStyle: TextStyle;
}

const CARD_TINTS = [
  { bg: 'rgba(14, 165, 233, 0.08)', border: 'rgba(14, 165, 233, 0.28)', badge: '#0284c7' },
  { bg: 'rgba(139, 92, 246, 0.08)', border: 'rgba(139, 92, 246, 0.28)', badge: '#7c3aed' },
  { bg: 'rgba(16, 185, 129, 0.08)', border: 'rgba(16, 185, 129, 0.28)', badge: '#059669' },
  { bg: 'rgba(245, 158, 11, 0.09)', border: 'rgba(245, 158, 11, 0.30)', badge: '#d97706' },
  { bg: 'rgba(244, 63, 94, 0.08)', border: 'rgba(244, 63, 94, 0.28)', badge: '#e11d48' },
];

/**
 * Picks the most suitable infographic layout for a section slide without hiding or losing text.
 */
export function detectSectionLayout(slide: SlideDeckSlide, hasCustomVisual: boolean): SectionLayoutKind {
  if (hasCustomVisual || slide.bullets.length <= 1) return 'list';

  const headingLower = slide.heading.toLocaleLowerCase('tr-TR');
  const joinedLower = `${headingLower} ${slide.bullets.join(' ').toLocaleLowerCase('tr-TR')}`;

  if (
    /(fark|karşılaştır|ayrım|nesnel|öznel|doğru.*yanlış|avantaj|dezavantaj|yerine)/.test(joinedLower) &&
    slide.bullets.length >= 2 &&
    slide.bullets.length <= 4
  ) {
    return 'compare';
  }

  if (
    /(nasıl|adım|süreç|aşama|akış|sıra|önce.*sonra|doğrula|kaydet|arama)/.test(headingLower) &&
    slide.bullets.length >= 2 &&
    slide.bullets.length <= 4
  ) {
    return 'flow';
  }

  if (slide.bullets.length >= 3) {
    return 'pillars';
  }

  return 'list';
}

function splitLeadLabel(text: string): { lead: string | null; body: string } {
  const boldMatch = /^\*\*([^*]{2,36})\*\*\s*[:：—-]\s*(.+)$/.exec(text.trim());
  if (boldMatch) {
    return { lead: boldMatch[1].trim(), body: boldMatch[2].trim() };
  }
  const plainMatch = /^([^:：.!?]{2,32})\s*[:：]\s*(.+)$/.exec(text.trim());
  if (plainMatch) {
    return { lead: plainMatch[1].replace(/\*\*/g, '').trim(), body: plainMatch[2].trim() };
  }
  return { lead: null, body: text };
}

export function LayoutKindBadge({ layout, accent }: { layout: SectionLayoutKind; accent: SlideAccent }) {
  if (layout === 'list') return null;
  const meta =
    layout === 'flow'
      ? { icon: <Workflow className="h-3 w-3" />, label: 'Süreç Akışı' }
      : layout === 'compare'
        ? { icon: <GitCompareArrows className="h-3 w-3" />, label: 'Karşılaştırma' }
        : { icon: <Layers className="h-3 w-3" />, label: 'Temel Noktalar' };

  return (
    <span
      className="hidden sm:inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[0.6875rem] font-extrabold"
      style={{
        borderColor: `${accent.bar}35`,
        background: `${accent.soft}95`,
        color: accent.bar,
      }}
    >
      {meta.icon}
      {meta.label}
    </span>
  );
}

export function SlideSectionInfographic({
  slide,
  accent,
  hasCustomVisual,
  textStyle,
}: SlideSectionInfographicProps) {
  const layout = detectSectionLayout(slide, hasCustomVisual);
  const bullets = slide.bullets;

  if (!bullets.length) {
    return <p className="text-sm italic text-slate-400">İçerik özetlenemedi</p>;
  }

  // 1. SÜREÇ / AKIŞ DÜZENİ (Tüm adımlar aynı anda net ve bağlı)
  if (layout === 'flow') {
    const colsClass = bullets.length <= 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-2';
    return (
      <div className="flex flex-1 min-h-0 flex-col justify-center">
        <div className={`grid ${colsClass} gap-3 items-stretch`}>
          {bullets.map((bullet, i) => {
            const { lead, body } = splitLeadLabel(bullet);
            const tint = CARD_TINTS[i % CARD_TINTS.length];
            const hasArrow = i < bullets.length - 1;
            return (
              <div
                key={i}
                className="relative flex flex-col justify-between rounded-2xl border bg-white/95 p-3.5 sm:p-4 shadow-sm"
                style={{
                  borderColor: tint.border,
                  borderLeftWidth: '4px',
                  borderLeftColor: tint.badge,
                  background: `linear-gradient(155deg, ${tint.bg} 0%, #ffffff 70%)`,
                }}
              >
                <div className="flex items-start gap-3">
                  <span
                    className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-xl text-xs font-black text-white shadow-sm"
                    style={{ background: tint.badge }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div className="min-w-0 flex-1">
                    {lead && (
                      <h3 className="mb-1 text-sm font-black text-slate-900 leading-snug" style={textStyle(0.95, 1.3)}>
                        {lead}
                      </h3>
                    )}
                    <p className="text-sm sm:text-[0.9375rem] font-medium text-slate-700 leading-snug" style={textStyle(0.9375, 1.45)}>
                      <RichSlideText text={body} accentColor={tint.badge} />
                    </p>
                  </div>
                  {hasArrow && (
                    <ArrowRight className="mt-1 h-4 w-4 shrink-0 opacity-40" style={{ color: tint.badge }} />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 2. KARŞILAŞTIRMA VEYA TEMEL NOKTALAR (Hepsi tek seferde, tam görünür, net kartlar)
  if (layout === 'compare' || layout === 'pillars') {
    const useTwoCols = bullets.length >= 3;
    return (
      <div className="flex flex-1 min-h-0 flex-col justify-center">
        <div className={`grid gap-3 items-stretch ${useTwoCols ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1'}`}>
          {bullets.map((bullet, i) => {
            const { lead, body } = splitLeadLabel(bullet);
            const tint = CARD_TINTS[i % CARD_TINTS.length];
            return (
              <div
                key={i}
                className="relative flex items-start gap-3 overflow-hidden rounded-2xl border bg-white/95 p-3.5 sm:p-4 shadow-sm"
                style={{
                  borderColor: tint.border,
                  borderTopWidth: '3px',
                  borderTopColor: tint.badge,
                  background: `linear-gradient(160deg, ${tint.bg} 0%, #ffffff 72%)`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-2.5 bottom-0.5 text-2xl font-black opacity-[0.06]"
                  style={{ color: tint.badge }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span
                  className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[0.6875rem] font-black text-white shadow-sm"
                  style={{ background: tint.badge }}
                >
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  {lead && (
                    <h3 className="mb-1 text-sm font-black text-slate-900 leading-snug" style={textStyle(0.95, 1.3)}>
                      {lead}
                    </h3>
                  )}
                  <p className="text-sm sm:text-[0.9375rem] font-medium text-slate-700 leading-snug" style={textStyle(0.9375, 1.45)}>
                    <RichSlideText text={body} accentColor={tint.badge} />
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  // 3. ÖZEL GÖRSEL YANINDA LİSTE (Tümü tek seferde görünür)
  return (
    <div className="flex flex-col gap-2.5">
      {bullets.map((bullet, i) => {
        const { lead, body } = splitLeadLabel(bullet);
        return (
          <div
            key={i}
            className="flex items-start gap-3 rounded-2xl border bg-white/95 px-4 py-3 text-left shadow-sm"
            style={{
              borderColor: `${accent.bar}28`,
              borderLeftWidth: '4px',
              borderLeftColor: accent.bar,
              background: `linear-gradient(120deg, ${accent.soft}70, white 75%)`,
            }}
          >
            <span
              className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg text-[0.6875rem] font-black text-white shadow-sm"
              style={{ background: `linear-gradient(135deg, ${accent.from}, ${accent.to})` }}
            >
              {i + 1}
            </span>
            <span className="text-sm sm:text-[0.9375rem] font-medium text-slate-700 leading-snug" style={textStyle(0.9375, 1.45)}>
              {lead && <strong className="font-extrabold text-slate-900">{lead}: </strong>}
              <RichSlideText text={body} accentColor={accent.bar} />
            </span>
          </div>
        );
      })}
    </div>
  );
}
