'use client';

// Motor 4: Olayda / Metinde Dokun-Bul (spot_highlight).
// Kısa bir günlük hayat olayı, cümle veya örnek tıklanabilir parçalara ayrılır;
// öğrenci sorulan parçaya dokunup anında öğretici dönüt alır. 1 saniyede anlaşılır, tek ekrana sığar.
import { useMemo, useRef, useState } from 'react';
import { Check, Lightbulb, MousePointerClick, Sparkles } from 'lucide-react';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import type { V3SpotHighlightVisual } from '@/app/src/lib/interactiveLesson/typesV3';
import { ACCENT_PALETTES, type AccentKey } from './labTheme';

export function SpotHighlightLab({
  visual,
  accent = 'sky',
  soundOn = true,
  onComplete,
}: {
  visual: V3SpotHighlightVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: () => void;
}) {
  const palette = ACCENT_PALETTES[accent];
  const [foundIndices, setFoundIndices] = useState<number[]>([]);
  const [lastTappedIdx, setLastTappedIdx] = useState<number | null>(null);
  const completedRef = useRef(false);

  const targetIndices = useMemo(
    () =>
      visual.segments.reduce<number[]>((acc, seg, i) => {
        if (seg.isTarget) acc.push(i);
        return acc;
      }, []),
    [visual.segments],
  );

  const foundSet = useMemo(() => new Set(foundIndices), [foundIndices]);
  const isAllFound =
    targetIndices.length > 0 && targetIndices.every((idx) => foundSet.has(idx));

  const lastSegment = lastTappedIdx !== null ? visual.segments[lastTappedIdx] : null;

  const handleTap = (idx: number) => {
    if (isAllFound) return;
    const seg = visual.segments[idx];
    if (!seg) return;

    lessonSound().unlock();
    setLastTappedIdx(idx);

    if (seg.isTarget) {
      if (foundSet.has(idx)) return;
      const next = [...foundIndices, idx];
      setFoundIndices(next);
      const nextSet = new Set(next);
      const finished = targetIndices.every((ti) => nextSet.has(ti));

      if (finished) {
        if (!completedRef.current) {
          completedRef.current = true;
          if (onComplete) onComplete();
          else if (soundOn) lessonSound().sfx('ok');
        } else if (soundOn) {
          lessonSound().sfx('ok');
        }
      } else if (soundOn) {
        lessonSound().sfx('ok');
      }
    } else if (soundOn) {
      lessonSound().sfx('retry');
    }
  };

  return (
    <div className="flex w-full flex-col items-center gap-3 px-1 py-1 sm:gap-3.5 sm:px-2">
      {/* Tek Satır Net Görev */}
      <p
        className="m-0 text-center font-extrabold leading-snug"
        style={{ fontSize: 'var(--fs-label)', color: palette.titleText }}
      >
        {visual.task}
      </p>

      {/* İncele ve Dokun Kartı */}
      <div className="w-full max-w-2xl overflow-hidden rounded-2xl border-2 border-slate-800 bg-white shadow-[0_4px_0_#1e293b]">
        <div
          className="flex items-center justify-between gap-2 border-b border-slate-200 px-4 py-2 text-xs font-extrabold"
          style={{ background: palette.headerBg, color: palette.titleText }}
        >
          <span className="inline-flex items-center gap-1.5">
            <MousePointerClick className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>İlgili satıra dokunarak seç</span>
          </span>
          {targetIndices.length > 1 && (
            <span className="rounded-full bg-white/80 px-2 py-0.5 text-[11px]">
              {foundIndices.length} / {targetIndices.length}
            </span>
          )}
        </div>

        <div className="flex flex-col gap-2 bg-[#FFFDF8] p-3.5 sm:p-4">
          {visual.segments.map((seg, idx) => {
            const isFound = foundSet.has(idx);
            const isWrongTap = !seg.isTarget && lastTappedIdx === idx;
            return (
              <button
                key={`${idx}-${seg.text}`}
                type="button"
                disabled={isAllFound && !isFound}
                onClick={() => handleTap(idx)}
                className={`flex w-full items-center gap-3 rounded-xl border-2 px-3.5 py-2.5 text-left font-bold transition-all duration-150 ${
                  isFound
                    ? 'cursor-default border-emerald-500 bg-emerald-50 text-emerald-950'
                    : isWrongTap
                      ? 'cursor-pointer border-amber-400 bg-amber-50 text-amber-950'
                      : isAllFound
                        ? 'cursor-default border-slate-200/70 bg-white/60 text-slate-400'
                        : 'cursor-pointer border-slate-200 bg-white text-slate-800 hover:-translate-y-0.5 hover:border-sky-400 hover:bg-sky-50/40 active:translate-y-0'
                }`}
                style={{ fontSize: 'var(--fs-label)' }}
              >
                <span
                  className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-xs font-black ${
                    isFound
                      ? 'bg-emerald-500 text-white'
                      : isWrongTap
                        ? 'bg-amber-500 text-white'
                        : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  {isFound ? <Check className="h-3.5 w-3.5" aria-hidden="true" /> : idx + 1}
                </span>
                <span className="min-w-0 flex-1 leading-snug">{seg.text}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Anlık Öğretici Dönüt */}
      {lastSegment && (
        <div className="w-full max-w-2xl" aria-live="polite">
          {lastSegment.isTarget ? (
            <div
              className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-center font-bold text-emerald-900"
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>{lastSegment.feedback}</span>
            </div>
          ) : (
            <div
              className="flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-center font-bold text-amber-900"
              style={{ fontSize: 'var(--fs-sm)' }}
            >
              <Lightbulb className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
              <span>{lastSegment.feedback}</span>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
