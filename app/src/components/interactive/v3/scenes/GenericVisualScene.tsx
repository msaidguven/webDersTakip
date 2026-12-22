'use client';

// Genel Konular İçin v3 Yapısal Görsel Sahne (Gemini AI worker ile üretilen tüm derslerde kullanılır).
// Web/masaüstünde yatay sahne oranına uygun dengeli, tek-kalan (orphan) kutusuz infografik akış;
// mobilde dikey okunaklı, dokunsal derinlikli kartlar. Bölümün vurgu rengiyle (accent) otomatik uyumludur.
import { useEffect, useRef } from 'react';
import {
  ArrowLeftRight,
  ChevronDown,
  ChevronRight,
  Equal,
  Layers,
  Plus,
  Sparkles,
  Volume2,
} from 'lucide-react';
import type {
  V3BeatVisual,
  V3ContrastPanelSide,
  V3FilterSandboxActivityResults,
  V3ThemeTone,
} from '@/app/src/lib/interactiveLesson/typesV3';
import { CauseEffectDialLab } from './labs/CauseEffectDialLab';
import { ClassifyTapLab } from './labs/ClassifyTapLab';
import { FilterSandboxLab } from './labs/FilterSandboxLab';
import { ACCENT_PALETTES, ITEM_JEWELS, type AccentKey } from './labs/labTheme';
import { SpotHighlightLab } from './labs/SpotHighlightLab';
import { ConceptMatchLab } from './labs/ConceptMatchLab';
import { StepRevealLab } from './labs/StepRevealLab';
import { TokenBuilderLab } from './labs/TokenBuilderLab';
import { CustomSvgIllustration, resolveIllustrationId, TopicIllustration } from './TopicIllustrations';
import s from '../v3.module.css';

export function GenericVisualScene({
  visual,
  title,
  accent = 'sky',
  soundOn = true,
  onLabComplete,
  activeStage = null,
  revealedCount,
  onSelectStage,
}: {
  visual?: V3BeatVisual;
  title: string;
  accent?: AccentKey;
  soundOn?: boolean;
  onLabComplete?: (results?: V3FilterSandboxActivityResults) => void;
  /** Şu an sesli anlatılan parça indeksi (0..N-1); null ise tüm parçalar eşit netlikte. */
  activeStage?: number | null;
  /** Kademeli açılımda görünür parça sayısı; undefined ise tüm parçalar görünür. */
  revealedCount?: number;
  /** Açılmış bir parçaya dokunulduğunda o parçayı tek başına tekrar dinletir. */
  onSelectStage?: (index: number) => void;
}) {
  const palette = ACCENT_PALETTES[accent] ?? ACCENT_PALETTES.sky;
  const jewels = ITEM_JEWELS[accent] ?? ITEM_JEWELS.sky;
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (activeStage === null || activeStage === undefined) return;
    const el = containerRef.current?.querySelector<HTMLElement>(`[data-stage-index="${activeStage}"]`);
    if (el && typeof el.scrollIntoView === 'function') {
      el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
  }, [activeStage]);

  const isVisible = (idx: number) => revealedCount === undefined || idx < revealedCount;
  const stageClass = (idx: number) => {
    const reveal = revealedCount !== undefined ? s.stageRevealItem : '';
    const focus =
      activeStage === null
        ? ''
        : activeStage === idx
          ? 'ring-2 ring-sky-400/90 ring-offset-2 ring-offset-white/60 scale-[1.01]'
          : 'opacity-75';
    const clickable = onSelectStage ? 'cursor-pointer' : '';
    return `${reveal} ${focus} ${clickable} transition-all duration-300`;
  };
  const stageHandlers = (idx: number) =>
    onSelectStage
      ? {
          'data-stage-index': idx,
          role: 'button' as const,
          tabIndex: 0,
          title: 'Bu bölümü dinlemek için dokun',
          onClick: () => onSelectStage(idx),
          onKeyDown: (e: React.KeyboardEvent) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              onSelectStage(idx);
            }
          },
        }
      : { 'data-stage-index': idx };
  const speakingBadge = (idx: number) =>
    activeStage === idx ? (
      <span
        aria-label="Anlatılıyor"
        className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-600/90 px-2 py-0.5 text-[11px] font-extrabold text-white shadow-sm"
      >
        <Volume2 className="h-3 w-3 animate-pulse" aria-hidden="true" />
      </span>
    ) : null;

  const renderTitleFallback = () => (
    <div className="flex w-full flex-col items-center justify-center gap-3 py-7 text-center">
      <span
        className="grid h-14 w-14 place-items-center rounded-2xl text-white shadow-lg"
        style={{ background: palette.badgeBg }}
      >
        <Sparkles className="h-7 w-7" aria-hidden="true" />
      </span>
      <p className="m-0 font-black text-slate-900" style={{ fontSize: 'var(--fs-body)' }}>
        {title}
      </p>
    </div>
  );

  if (!visual) {
    return renderTitleFallback();
  }

  if (visual.kind === 'filter_sandbox') {
    return <FilterSandboxLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'token_builder') {
    return <TokenBuilderLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'classify_tap') {
    return <ClassifyTapLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'spot_highlight') {
    return <SpotHighlightLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'concept_match') {
    return <ConceptMatchLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'cause_effect_dial') {
    return <CauseEffectDialLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'step_reveal') {
    return <StepRevealLab visual={visual} accent={accent} soundOn={soundOn} onComplete={onLabComplete} />;
  }

  if (visual.kind === 'highlight') {
    const count = visual.bullets.length;
    const maxLen = visual.bullets.reduce((m, b) => Math.max(m, b.length), 0);
    // 3 kısa madde varsa masaüstünde 3 sütunlu simetrik vitrin kartı (sağ altta boşluk/orphan kalmaz).
    // 3 uzun madde varsa 2 sütun + 3. madde tam genişlik (sm:col-span-2) ile yine sıfır boşluk.
    const useThreeCols = count === 3 && maxLen <= 62;
    const spanLastFull = count === 3 && !useThreeCols;
    const gridClass =
      count === 1
        ? 'grid-cols-1 max-w-2xl mx-auto'
        : useThreeCols
          ? 'grid-cols-1 md:grid-cols-3'
          : 'grid-cols-1 sm:grid-cols-2';

    return (
      <div className="flex w-full flex-col gap-3 p-1 sm:p-2">
        {/* Dengeli Mücevher Madde Kartları */}
        <div ref={containerRef} className={`grid w-full gap-3 ${gridClass}`}>
          {visual.bullets.map((b, i) => {
            if (!isVisible(i)) return null;
            const jewel = jewels[i % jewels.length];
            const isFullSpan = spanLastFull && i === count - 1;
            return (
              <div
                key={i}
                {...stageHandlers(i)}
                className={`group relative flex items-center gap-3.5 overflow-hidden rounded-2xl border bg-white px-4 py-3.5 hover:-translate-y-0.5 sm:px-5 sm:py-4 ${
                  isFullSpan ? 'sm:col-span-2' : ''
                } ${stageClass(i)}`}
                style={{
                  borderColor: jewel.border,
                  background: jewel.softBg,
                  boxShadow: `0 4px 0 ${jewel.border}, 0 8px 18px rgba(15, 23, 42, 0.05)`,
                }}
              >
                {/* Üst Renkli Vurgu Çizgisi */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1"
                  style={{ background: jewel.strip }}
                />

                {/* 3B Mücevher Numara Rozeti */}
                <span
                  className="relative grid h-8 w-8 shrink-0 place-items-center rounded-xl text-sm font-black text-white sm:h-9 sm:w-9"
                  style={{
                    background: jewel.badge,
                    boxShadow: jewel.badgeShadow,
                  }}
                >
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-1 top-1 h-2.5 rounded-full bg-white/30"
                  />
                  <span className="relative">{i + 1}</span>
                </span>

                <span
                  className="font-extrabold leading-snug text-slate-800"
                  style={{ fontSize: 'var(--fs-label)' }}
                >
                  {b}
                </span>
                {speakingBadge(i)}
              </div>
            );
          })}
        </div>
      </div>
    );
  }

const THEME_TONES: Record<
  V3ThemeTone,
  { headerBg: string; headerText: string; softBg: string; badgeBg: string; border: string }
> = {
  blue: { headerBg: '#DBEAFE', headerText: '#1E40AF', softBg: '#EFF6FF', badgeBg: '#2563EB', border: '#93C5FD' },
  green: { headerBg: '#DCFCE7', headerText: '#166534', softBg: '#F0FDF4', badgeBg: '#16A34A', border: '#86EFAC' },
  amber: { headerBg: '#FEF3C7', headerText: '#92400E', softBg: '#FFFBEB', badgeBg: '#D97706', border: '#FCD34D' },
  rose: { headerBg: '#FFE4E6', headerText: '#9F1239', softBg: '#FFF1F2', badgeBg: '#E11D48', border: '#FDA4AF' },
  violet: { headerBg: '#F3E8FF', headerText: '#6B21A8', softBg: '#FAF5FF', badgeBg: '#7C3AED', border: '#D8B4FE' },
};

const TONE_ORDER: V3ThemeTone[] = ['blue', 'amber', 'rose', 'violet', 'green'];

  if (visual.kind === 'contrast_panels') {
    const renderSide = (side: V3ContrastPanelSide, idx: number, defaultTone: V3ThemeTone) => {
      if (!isVisible(idx)) return null;
      const t = THEME_TONES[side.tone ?? defaultTone];
      return (
        <div
          {...stageHandlers(idx)}
          className={`flex flex-col overflow-hidden rounded-2xl border-2 border-slate-800 bg-white ${stageClass(idx)}`}
          style={{ boxShadow: '0 4px 0 #1e293b' }}
        >
          <div
            className="flex items-center justify-between gap-2 border-b-2 border-slate-800 px-3.5 py-2"
            style={{ background: t.headerBg, color: t.headerText }}
          >
            <h4 className="m-0 font-black tracking-tight" style={{ fontSize: 'var(--fs-choice)' }}>
              {side.title}
            </h4>
            {activeStage === idx && (
              <span className="inline-flex shrink-0 items-center rounded-full bg-white/70 p-1">
                <Volume2 className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col gap-2 p-2.5 sm:p-3">
            {side.focus && (
              <div
                className="rounded-xl border px-3 py-1.5 text-center font-black"
                style={{
                  borderColor: t.border,
                  background: t.softBg,
                  color: t.headerText,
                  fontSize: 'var(--fs-choice)',
                }}
              >
                {side.focus}
              </div>
            )}
            <ul className="m-0 flex flex-1 list-none flex-col gap-1.5 p-0">
              {side.rows.map((row, rIdx) => {
                return (
                  <li
                    key={rIdx}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50/80 px-2.5 py-1.5 font-semibold leading-snug text-slate-800"
                    style={{ fontSize: 'var(--fs-label)' }}
                  >
                    <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-slate-400" />
                    <span className="min-w-0 flex-1">{row.text}</span>
                  </li>
                );
              })}
            </ul>
          </div>
          {side.footer && (
            <div
              className="border-t border-slate-200 bg-slate-50 px-3 py-1.5 text-center font-bold text-slate-600"
              style={{ fontSize: 'var(--fs-label)' }}
            >
              {side.footer}
            </div>
          )}
        </div>
      );
    };

    return (
      <div
        ref={containerRef}
        className="flex w-full flex-col gap-2.5 rounded-3xl border border-amber-200/80 bg-[#FFF9EE] p-3 sm:gap-3 sm:p-3.5"
      >
        {visual.banner && (
          <div
            className="mx-auto max-w-full rounded-full border-2 border-slate-800 bg-white px-4 py-1 text-center font-black text-slate-900 shadow-sm"
            style={{ fontSize: 'var(--fs-choice)' }}
          >
            {visual.banner}
          </div>
        )}
        <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-3.5">
          {renderSide(visual.left, 0, 'green')}
          {renderSide(visual.right, 1, 'rose')}
        </div>
      </div>
    );
  }

  if (visual.kind === 'annotated_focus') {
    const callouts = visual.callouts ?? [];
    const splitAt = Math.ceil(callouts.length / 2);
    const topCallouts = callouts.slice(0, splitAt);
    const bottomCallouts = callouts.slice(splitAt);
    const illustrationId = resolveIllustrationId(
      visual.illustration,
      `${title} ${visual.centerTitle} ${(visual.parts ?? []).join(' ')}`,
    );

    const useHorizontalDesktopLayout = topCallouts.length > 0 && bottomCallouts.length > 0;

    const renderCallout = (
      c: { number: number; title: string; detail: string; tone?: V3ThemeTone },
      idx: number,
      position: 'top' | 'bottom',
    ) => {
      if (!isVisible(idx)) return null;
      const t = THEME_TONES[c.tone ?? TONE_ORDER[idx % TONE_ORDER.length]];
      return (
        <div key={`${c.number}-${idx}`} className="flex flex-col items-center">
          {position === 'bottom' && (
            <span
              aria-hidden="true"
              className={`hidden h-3 w-0 border-l-2 border-dashed sm:block ${useHorizontalDesktopLayout ? 'lg:hidden' : ''}`}
              style={{ borderColor: t.badgeBg }}
            />
          )}
          <div
            {...stageHandlers(idx)}
            className={`w-full rounded-2xl border-2 border-slate-800 p-2.5 text-left sm:p-3 ${stageClass(idx)}`}
            style={{ background: t.softBg, boxShadow: '0 3px 0 #1e293b' }}
          >
            <div className="flex items-center gap-2">
              <span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-black text-white"
                style={{ background: t.badgeBg }}
              >
                {c.number}
              </span>
              <span className="font-black leading-tight" style={{ color: t.headerText, fontSize: 'var(--fs-label)' }}>
                {c.title}
              </span>
              {speakingBadge(idx)}
            </div>
            <p className="m-0 mt-1 font-semibold leading-snug text-slate-700" style={{ fontSize: 'var(--fs-label)' }}>
              {c.detail}
            </p>
          </div>
          {position === 'top' && (
            <span
              aria-hidden="true"
              className={`hidden h-3 w-0 border-l-2 border-dashed sm:block ${useHorizontalDesktopLayout ? 'lg:hidden' : ''}`}
              style={{ borderColor: t.badgeBg }}
            />
          )}
        </div>
      );
    };

    const centerNode = illustrationId ? (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border-2 border-slate-800 bg-white px-4 py-3 shadow-sm [&_svg]:h-auto [&_svg]:max-h-[clamp(130px,24dvh,240px)] [&_svg]:w-auto [&_svg]:max-w-full">
        <TopicIllustration id={illustrationId} />
      </div>
    ) : visual.customSvg ? (
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center rounded-2xl border-2 border-slate-800 bg-white px-4 py-3 shadow-sm">
        <CustomSvgIllustration svg={visual.customSvg} label={visual.centerTitle} />
      </div>
    ) : (
      <div className="mx-auto flex w-full max-w-2xl flex-wrap items-center justify-center gap-2.5 rounded-full border-2 border-slate-800 bg-white px-5 py-3 shadow-sm">
        {visual.centerBadge && (
          <span className="rounded-full bg-slate-900 px-3 py-1 text-xs font-black text-white">
            {visual.centerBadge}
          </span>
        )}
        <span className="font-black text-slate-900" style={{ fontSize: 'var(--fs-choice)' }}>
          {visual.centerTitle}
        </span>
        {Array.isArray(visual.parts) &&
          visual.parts.map((part, pIdx) => (
            <span
              key={pIdx}
              className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1 text-xs font-extrabold text-slate-700"
            >
              {part}
            </span>
          ))}
      </div>
    );

    if (useHorizontalDesktopLayout) {
      return (
        <div
          ref={containerRef}
          className="flex w-full flex-col gap-3 rounded-3xl border border-amber-200/80 bg-[#FFF9EE] p-3.5 sm:p-4 lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)_minmax(0,1fr)] lg:items-center lg:gap-4"
        >
          <div
            className={`grid w-full grid-cols-1 gap-2.5 ${topCallouts.length === 2 ? 'sm:grid-cols-2 lg:grid-cols-1' : topCallouts.length >= 3 ? 'sm:grid-cols-3 lg:grid-cols-1' : ''}`}
          >
            {topCallouts.map((c, i) => renderCallout(c, i, 'top'))}
          </div>

          <div className="flex w-full items-center justify-center">{centerNode}</div>

          <div
            className={`grid w-full grid-cols-1 gap-2.5 ${bottomCallouts.length === 2 ? 'sm:grid-cols-2 lg:grid-cols-1' : bottomCallouts.length >= 3 ? 'sm:grid-cols-3 lg:grid-cols-1' : ''}`}
          >
            {bottomCallouts.map((c, i) => renderCallout(c, splitAt + i, 'bottom'))}
          </div>
        </div>
      );
    }

    return (
      <div
        ref={containerRef}
        className="flex w-full flex-col gap-3 rounded-3xl border border-amber-200/80 bg-[#FFF9EE] p-3.5 sm:gap-0 sm:p-4"
      >
        {topCallouts.length > 0 && (
          <div className={`grid w-full grid-cols-1 gap-3 ${topCallouts.length === 1 ? 'sm:max-w-md sm:mx-auto' : topCallouts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {topCallouts.map((c, i) => renderCallout(c, i, 'top'))}
          </div>
        )}

        {centerNode}

        {bottomCallouts.length > 0 && (
          <div className={`grid w-full grid-cols-1 gap-3 ${bottomCallouts.length === 1 ? 'sm:max-w-md sm:mx-auto' : bottomCallouts.length === 2 ? 'sm:grid-cols-2' : 'sm:grid-cols-3'}`}>
            {bottomCallouts.map((c, i) => renderCallout(c, splitAt + i, 'bottom'))}
          </div>
        )}
      </div>
    );
  }

  if (visual.kind === 'compare') {
    const showRight = isVisible(1);
    return (
      <div
        ref={containerRef}
        className={`relative grid w-full grid-cols-1 gap-3.5 p-1.5 sm:gap-5 sm:p-2 ${
          showRight ? 'sm:grid-cols-2' : 'sm:max-w-xl sm:mx-auto'
        }`}
      >
        {/* Sol Karşılaştırma Kartı */}
        {isVisible(0) && (
          <div
            {...stageHandlers(0)}
            className={`flex flex-col overflow-hidden rounded-2xl border-2 border-sky-200 bg-white ${stageClass(0)}`}
            style={{ boxShadow: '0 5px 0 #bae6fd, 0 10px 22px rgba(2, 132, 199, 0.08)' }}
          >
            <div
              className="flex items-center gap-2.5 px-4 py-3 text-white"
              style={{ background: 'linear-gradient(135deg, #0ea5e9 0%, #2563eb 100%)' }}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white/20 text-xs font-black">
                A
              </span>
              <h4 className="m-0 font-black tracking-tight" style={{ fontSize: 'var(--fs-choice)' }}>
                {visual.left.title}
              </h4>
              {activeStage === 0 && (
                <span className="ml-auto inline-flex shrink-0 items-center rounded-full bg-white/25 p-1 text-white">
                  <Volume2 className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                </span>
              )}
            </div>
            <ul className="m-0 flex flex-1 list-none flex-col gap-1.5 bg-sky-50/45 p-2.5 sm:p-3">
              {visual.left.points.map((p, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 rounded-xl border border-sky-100 bg-white px-3 py-1.5 font-bold leading-snug text-slate-800 shadow-sm"
                  style={{ fontSize: 'var(--fs-label)' }}
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-500"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Masaüstü Orta Karşılaştırma Madalyonu */}
        {showRight && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 hidden h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border-2 border-slate-200 bg-white text-slate-600 shadow-md sm:grid"
          >
            <ArrowLeftRight className="h-4 w-4" />
          </span>
        )}

        {/* Sağ Karşılaştırma Kartı */}
        {showRight && (
          <div
            {...stageHandlers(1)}
            className={`flex flex-col overflow-hidden rounded-2xl border-2 border-amber-200 bg-white ${stageClass(1)}`}
            style={{ boxShadow: '0 5px 0 #fde68a, 0 10px 22px rgba(217, 119, 6, 0.08)' }}
          >
            <div
              className="flex items-center gap-2.5 px-4 py-3 text-white"
              style={{ background: 'linear-gradient(135deg, #f59e0b 0%, #ea580c 100%)' }}
            >
              <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-white/20 text-xs font-black">
                B
              </span>
              <h4 className="m-0 font-black tracking-tight" style={{ fontSize: 'var(--fs-choice)' }}>
                {visual.right.title}
              </h4>
              {activeStage === 1 && (
                <span className="ml-auto inline-flex shrink-0 items-center rounded-full bg-white/25 p-1 text-white">
                  <Volume2 className="h-3.5 w-3.5 animate-pulse" aria-hidden="true" />
                </span>
              )}
            </div>
            <ul className="m-0 flex flex-1 list-none flex-col gap-1.5 bg-amber-50/45 p-2.5 sm:p-3">
              {visual.right.points.map((p, i) => (
                <li
                  key={i}
                  className="flex items-start gap-2 rounded-xl border border-amber-100 bg-white px-3 py-1.5 font-bold leading-snug text-slate-800 shadow-sm"
                  style={{ fontSize: 'var(--fs-label)' }}
                >
                  <span
                    aria-hidden="true"
                    className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500"
                  />
                  <span>{p}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    );
  }

  if (visual.kind === 'steps') {
    const visibleSteps = revealedCount === undefined ? visual.items.length : Math.min(revealedCount, visual.items.length);
    const horizontalOnDesktop = visual.items.length <= 4;
    return (
      <div
        ref={containerRef}
        className={`w-full p-1.5 sm:p-2.5 ${
          horizontalOnDesktop
            ? 'flex flex-col items-stretch gap-2 sm:flex-row sm:items-stretch sm:justify-center sm:gap-2'
            : 'mx-auto flex max-w-2xl flex-col items-stretch gap-2'
        }`}
      >
        {visual.items.map((item, i) => {
          if (!isVisible(i)) return null;
          const jewel = jewels[i % jewels.length];
          return (
            <div
              key={i}
              className={
                horizontalOnDesktop
                  ? 'flex flex-col items-center sm:flex-1 sm:flex-row sm:items-center sm:gap-2'
                  : 'flex flex-col items-center'
              }
            >
              <div
                {...stageHandlers(i)}
                className={`relative flex h-full w-full items-center gap-3 overflow-hidden rounded-2xl border bg-white px-4 py-3.5 hover:-translate-y-0.5 sm:flex-col sm:items-start sm:justify-start sm:gap-2.5 sm:p-4 ${stageClass(i)}`}
                style={{
                  borderColor: jewel.border,
                  background: jewel.softBg,
                  boxShadow: `0 4px 0 ${jewel.border}, 0 8px 18px rgba(15, 23, 42, 0.05)`,
                }}
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-1"
                  style={{ background: jewel.strip }}
                />
                <div className="flex w-full items-center gap-2">
                  <span
                    className="inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2.5 text-xs font-black text-white shadow-sm"
                    style={{ background: jewel.badge }}
                  >
                    {i + 1}. Adım
                  </span>
                  {speakingBadge(i)}
                </div>
                <span
                  className="font-extrabold leading-snug text-slate-900"
                  style={{ fontSize: 'var(--fs-label)' }}
                >
                  {item}
                </span>
              </div>
              {i < visibleSteps - 1 && (
                <>
                  <span
                    aria-hidden="true"
                    className={`my-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full border border-slate-200 bg-white shadow-sm ${
                      horizontalOnDesktop ? 'sm:hidden' : ''
                    }`}
                    style={{ color: palette.stepConnector }}
                  >
                    <ChevronDown className="h-3.5 w-3.5" />
                  </span>
                  {horizontalOnDesktop && (
                    <span
                      aria-hidden="true"
                      className="hidden h-7 w-7 shrink-0 place-items-center rounded-full border border-slate-200 bg-white shadow-sm sm:grid"
                      style={{ color: palette.stepConnector }}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </span>
                  )}
                </>
              )}
            </div>
          );
        })}
      </div>
    );
  }

  if (visual.kind === 'equation') {
    const showResult = isVisible(1);
    return (
      <div ref={containerRef} className="flex w-full flex-wrap items-center justify-center gap-2.5 p-2.5 sm:gap-3.5 sm:p-4">
        {isVisible(0) && (
          <div
            {...stageHandlers(0)}
            className={`flex flex-wrap items-center justify-center gap-2.5 rounded-2xl p-1 sm:gap-3.5 ${stageClass(0)}`}
          >
            {visual.inputs.map((inp, i) => {
              const jewel = jewels[i % jewels.length];
              return (
                <div key={i} className="flex items-center gap-2.5 sm:gap-3.5">
                  <span
                    className="relative overflow-hidden rounded-2xl border bg-white px-4 py-3 font-extrabold text-slate-900 sm:px-5 sm:py-3.5"
                    style={{
                      fontSize: 'var(--fs-choice)',
                      borderColor: jewel.border,
                      background: jewel.softBg,
                      boxShadow: `0 4px 0 ${jewel.border}, 0 8px 18px rgba(15, 23, 42, 0.06)`,
                    }}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-1"
                      style={{ background: jewel.strip }}
                    />
                    {inp}
                  </span>
                  {i < visual.inputs.length - 1 && (
                    <span
                      aria-hidden="true"
                      className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-white shadow-sm"
                      style={{ background: palette.badgeBg }}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        )}
        {showResult && (
          <>
            <span
              aria-hidden="true"
              className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-emerald-600 text-white shadow-md"
            >
              <Equal className="h-5 w-5" />
            </span>
            <span
              {...stageHandlers(1)}
              className={`inline-flex items-center gap-2 rounded-2xl border-2 border-emerald-400 px-5 py-3 font-black text-emerald-950 sm:px-6 sm:py-3.5 ${stageClass(1)}`}
              style={{
                fontSize: 'var(--fs-choice)',
                background: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
                boxShadow: '0 4px 0 #34d399, 0 10px 22px rgba(16, 185, 129, 0.16)',
              }}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{visual.result}</span>
              {speakingBadge(1)}
            </span>
          </>
        )}
      </div>
    );
  }

  if (visual.kind === 'cards' && Array.isArray(visual.items)) {
    // cards — kart sayısına göre otomatik dengeli ızgara (orphan yok)
    const cardGridClass =
      visual.items.length === 1
        ? 'grid-cols-1 max-w-xl mx-auto'
        : visual.items.length === 2 || visual.items.length === 4
          ? 'grid-cols-1 sm:grid-cols-2'
          : 'grid-cols-1 md:grid-cols-3';

    return (
      <div
        ref={containerRef}
        className={`grid w-full gap-3 p-1.5 sm:p-2 ${cardGridClass} ${
          visual.items.some((c) => Boolean(c.header))
            ? 'rounded-3xl border border-amber-200/80 bg-[#FFF9EE] p-3.5 sm:p-5'
            : ''
        }`}
      >
        {visual.items.map((card, i) => {
          if (!isVisible(i)) return null;
          const jewel = jewels[i % jewels.length];
          const tone = THEME_TONES[TONE_ORDER[i % TONE_ORDER.length]];
          if (card.header) {
            return (
              <div
                key={i}
                {...stageHandlers(i)}
                className={`flex flex-col overflow-hidden rounded-2xl border-2 border-slate-800 bg-white text-center hover:-translate-y-0.5 ${stageClass(i)}`}
                style={{ boxShadow: '0 4px 0 #1e293b' }}
              >
                <div
                  className="flex items-center justify-center gap-2 border-b-2 border-slate-800 px-3.5 py-2"
                  style={{ background: tone.headerBg, color: tone.headerText }}
                >
                  <span className="font-black leading-tight" style={{ fontSize: 'var(--fs-label)' }}>
                    {card.header}
                  </span>
                  {speakingBadge(i)}
                </div>
                <div className="flex flex-1 flex-col items-center justify-center gap-2 px-4 py-3.5">
                  {card.iconSvg && (
                    <div
                      className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border border-slate-200 p-1.5"
                      style={{ background: tone.softBg }}
                      aria-hidden="true"
                      // generateV3Core.ts tarafından script/style/event temizliği yapılmış 48x48 SVG
                      dangerouslySetInnerHTML={{ __html: card.iconSvg }}
                    />
                  )}
                  <span
                    className="font-black leading-tight"
                    style={{ color: tone.badgeBg, fontSize: 'var(--fs-choice)' }}
                  >
                    {card.title}
                  </span>
                  <span
                    className="font-semibold leading-snug text-slate-700"
                    style={{ fontSize: 'var(--fs-label)' }}
                  >
                    {card.detail}
                  </span>
                </div>
              </div>
            );
          }
          return (
            <div
              key={i}
              {...stageHandlers(i)}
              className={`relative flex flex-col gap-2 overflow-hidden rounded-2xl border bg-white p-4 text-left hover:-translate-y-0.5 sm:p-5 ${stageClass(i)}`}
              style={{
                borderColor: jewel.border,
                background: jewel.softBg,
                boxShadow: `0 4px 0 ${jewel.border}, 0 8px 18px rgba(15, 23, 42, 0.05)`,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1"
                style={{ background: jewel.strip }}
              />
              <div className="flex items-center gap-2.5">
                <span
                  className="grid h-7 w-7 shrink-0 place-items-center rounded-lg text-xs font-black text-white shadow-sm"
                  style={{ background: jewel.badge }}
                >
                  <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span
                  className="font-black leading-tight text-slate-900"
                  style={{ fontSize: 'var(--fs-choice)' }}
                >
                  {card.title}
                </span>
                {speakingBadge(i)}
              </div>
              <span
                className="font-semibold leading-snug text-slate-700"
                style={{ fontSize: 'var(--fs-label)' }}
              >
                {card.detail}
              </span>
            </div>
          );
        })}
      </div>
    );
  }

  // Bilinmeyen veya eski/yeni şema farkındaki visual.kind değerleri asla TypeError fırlatmaz.
  return renderTitleFallback();
}
