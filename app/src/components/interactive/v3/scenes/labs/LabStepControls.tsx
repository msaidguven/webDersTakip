'use client';

// V3 etkileşimli laboratuvarlar için tek kaynaklı (DRY) adım/örnek navigasyon bileşenleri:
// 1) LabProgressDots: Sağ üstteki tıklanabilir ilerleme noktaları (ClassifyTap, StepReveal, CauseEffectDial).
// 2) LabCardNavHeader: Kart üstündeki zarif "<  Örnek X / Y  >" ok şeridi.
import { CheckCircle2, ChevronLeft, ChevronRight, LayoutGrid } from 'lucide-react';

export interface LabProgressDotItem {
  label: string;
  done: boolean;
  active: boolean;
  locked?: boolean;
}

export function LabProgressDots({
  items,
  ariaLabel,
  onSelect,
}: {
  items: LabProgressDotItem[];
  ariaLabel: string;
  onSelect: (idx: number) => void;
}) {
  return (
    <div className="flex items-center gap-0.5" role="group" aria-label={ariaLabel}>
      {items.map((item, i) => {
        const disabled = Boolean(item.locked);
        const pillClass = item.active
          ? item.done
            ? 'w-5 bg-emerald-500 ring-2 ring-emerald-300 ring-offset-1'
            : 'w-5 bg-sky-500 ring-2 ring-sky-200 ring-offset-1'
          : item.done
            ? 'w-4 bg-emerald-500 group-hover:bg-emerald-600'
            : disabled
              ? 'w-2.5 bg-slate-200/80'
              : 'w-2.5 bg-slate-300 group-hover:bg-slate-400';

        return (
          <button
            key={i}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(i)}
            title={item.label}
            aria-label={item.label}
            aria-current={item.active ? 'step' : undefined}
            className={`group inline-flex h-7 items-center justify-center rounded-full px-1 transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400 ${
              disabled
                ? 'cursor-not-allowed opacity-60'
                : 'cursor-pointer active:scale-90'
            }`}
          >
            <span className={`block h-2.5 rounded-full transition-all duration-200 ${pillClass}`} />
          </button>
        );
      })}
    </div>
  );
}

export function LabCardNavHeader({
  label,
  solved,
  canPrev,
  canNext,
  prevLabel,
  nextLabel,
  onPrev,
  onNext,
  showSummaryButton,
  onOpenSummary,
}: {
  label: string;
  solved?: boolean;
  canPrev: boolean;
  canNext: boolean;
  prevLabel: string;
  nextLabel: string;
  onPrev: () => void;
  onNext: () => void;
  showSummaryButton?: boolean;
  onOpenSummary?: () => void;
}) {
  const arrowBase =
    'inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-400';
  const arrowEnabled =
    'cursor-pointer border-slate-200 bg-white text-slate-700 shadow-sm hover:-translate-y-0.5 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700 active:translate-y-0 active:scale-95';
  const arrowDisabled =
    'cursor-not-allowed border-slate-200/70 bg-slate-50/70 text-slate-300';

  return (
    <div className="flex w-full items-center justify-between gap-2">
      <button
        type="button"
        disabled={!canPrev}
        onClick={onPrev}
        aria-label={prevLabel}
        title={prevLabel}
        className={`${arrowBase} ${canPrev ? arrowEnabled : arrowDisabled}`}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>

      <div className="flex flex-wrap items-center justify-center gap-1.5">
        <span
          className={`inline-flex items-center gap-1 font-bold ${
            solved ? 'text-emerald-700' : 'text-slate-400'
          }`}
          style={{ fontSize: 'var(--fs-sm)' }}
        >
          {solved && <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" aria-hidden="true" />}
          <span>{label}</span>
        </span>

        {showSummaryButton && onOpenSummary && (
          <button
            type="button"
            onClick={onOpenSummary}
            className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-xs font-extrabold text-emerald-700 transition-colors hover:border-emerald-300 hover:bg-emerald-100"
          >
            <LayoutGrid className="h-3 w-3 shrink-0" aria-hidden="true" />
            <span>Özet</span>
          </button>
        )}
      </div>

      <button
        type="button"
        disabled={!canNext}
        onClick={onNext}
        aria-label={nextLabel}
        title={nextLabel}
        className={`${arrowBase} ${canNext ? arrowEnabled : arrowDisabled}`}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  );
}
