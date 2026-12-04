'use client';

// Motor 6: Tahmin Et & İlerle (step_reveal).
// Tek odak / tek soru ilkesi: Aktif aşamada ekranda yalnızca bir önceki adımın kısa bağlamı,
// sıradaki tek soru ve 2 büyük seçenek yer alır. Öğrenci çözdüğü adımlar ve aktif adım arasında
// kart okları veya üstteki ilerleme noktalarıyla ileri-geri gezebilir (henüz çözülmemiş sonraki
// adımlar önceki cevabı açığa çıkarmamak için kilitli kalır).
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, CheckCircle2, ChevronLeft, Lightbulb, Sparkles } from 'lucide-react';
import { lessonSound } from '@/app/src/lib/interactiveLesson/sound';
import type { V3StepRevealVisual } from '@/app/src/lib/interactiveLesson/typesV3';
import { ACCENT_PALETTES, ITEM_JEWELS, type AccentKey } from './labTheme';
import { LabCardNavHeader, LabProgressDots } from './LabStepControls';

function buildOptionOrders(count: number): [0 | 1, 0 | 1][] {
  return Array.from({ length: count }, () => (Math.random() < 0.5 ? [0, 1] : [1, 0]));
}

export function StepRevealLab({
  visual,
  accent = 'sky',
  soundOn = true,
  onComplete,
}: {
  visual: V3StepRevealVisual;
  accent?: AccentKey;
  soundOn?: boolean;
  onComplete?: () => void;
}) {
  const palette = ACCENT_PALETTES[accent];
  const jewels = ITEM_JEWELS[accent];
  const [optionOrders] = useState<[0 | 1, 0 | 1][]>(() =>
    buildOptionOrders(visual.nextSteps.length),
  );
  const [stepIdx, setStepIdx] = useState(0);
  const [solvedCount, setSolvedCount] = useState(0);
  const [wrongOptIdx, setWrongOptIdx] = useState<number | null>(null);
  const [showSummary, setShowSummary] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const completedRef = useRef(false);

  const clearTimer = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimer, [clearTimer]);

  const total = visual.nextSteps.length;
  const maxUnlockedIdx = total > 0 ? Math.min(solvedCount, total - 1) : 0;
  const allSolved = total > 0 && solvedCount >= total;
  const currentStep = visual.nextSteps[stepIdx];
  const isCurrentSolved = stepIdx < solvedCount;
  const status: 'idle' | 'ok' | 'wrong' = isCurrentSolved
    ? 'ok'
    : wrongOptIdx !== null
      ? 'wrong'
      : 'idle';

  const prevStepText =
    stepIdx === 0
      ? visual.startStep
      : visual.nextSteps[stepIdx - 1]?.options[visual.nextSteps[stepIdx - 1].answer] ?? visual.startStep;

  const goToStep = useCallback(
    (idx: number) => {
      if (total === 0 || idx < 0 || idx > maxUnlockedIdx) return;
      clearTimer();
      lessonSound().unlock();
      if (soundOn) lessonSound().sfx('tap');
      setShowSummary(false);
      setStepIdx(idx);
      setWrongOptIdx(null);
    },
    [clearTimer, maxUnlockedIdx, soundOn, total],
  );

  const openSummary = useCallback(() => {
    if (!allSolved) return;
    clearTimer();
    lessonSound().unlock();
    if (soundOn) lessonSound().sfx('tap');
    setShowSummary(true);
    setWrongOptIdx(null);
  }, [allSolved, clearTimer, soundOn]);

  const handleChoose = (optIdx: 0 | 1) => {
    if (showSummary || isCurrentSolved || !currentStep) return;
    lessonSound().unlock();

    if (optIdx === currentStep.answer) {
      clearTimer();
      setWrongOptIdx(null);
      const nextSolved = Math.max(solvedCount, stepIdx + 1);
      setSolvedCount(nextSolved);

      if (nextSolved >= total) {
        if (!completedRef.current) {
          completedRef.current = true;
          if (onComplete) onComplete();
          else if (soundOn) lessonSound().sfx('ok');
        } else if (soundOn) {
          lessonSound().sfx('ok');
        }
        timerRef.current = setTimeout(() => {
          setShowSummary(true);
        }, 900);
      } else {
        if (soundOn) lessonSound().sfx('ok');
        const nextIdx = stepIdx + 1;
        timerRef.current = setTimeout(() => {
          setStepIdx(nextIdx);
          setWrongOptIdx(null);
        }, 1050);
      }
    } else {
      setWrongOptIdx(optIdx);
      if (soundOn) lessonSound().sfx('retry');
    }
  };

  const displayPair = optionOrders[stepIdx] ?? [0, 1];

  const dotItems = useMemo(
    () =>
      visual.nextSteps.map((_, i) => {
        const done = i < solvedCount;
        const active = !showSummary && i === stepIdx;
        const locked = i > maxUnlockedIdx;
        return {
          label: locked
            ? `Adım ${i + 1} (önceki adımı tamamla)`
            : `Adım ${i + 1}${done ? ' (tamamlandı)' : ''}`,
          done,
          active,
          locked,
        };
      }),
    [maxUnlockedIdx, showSummary, solvedCount, stepIdx, visual.nextSteps],
  );

  const canPrev = stepIdx > 0;
  const canNext = stepIdx < maxUnlockedIdx || (allSolved && !showSummary);

  return (
    <div className="flex w-full flex-col items-center gap-3 px-1 py-1 sm:gap-3.5 sm:px-2">
      {/* Üst Satır: Kısa Görev + Tıklanabilir İlerleme Noktaları */}
      <div className="flex w-full max-w-2xl flex-wrap items-center justify-between gap-2">
        <p
          className="m-0 font-extrabold leading-snug"
          style={{ fontSize: 'var(--fs-label)', color: palette.titleText }}
        >
          {visual.task}
        </p>

        <LabProgressDots
          items={dotItems}
          ariaLabel={`${solvedCount} / ${total} adım tamamlandı`}
          onSelect={goToStep}
        />
      </div>

      {showSummary ? (
        /* Tamamlandı: Temiz Süreç Özeti */
        <div className="flex w-full max-w-2xl flex-col gap-2.5">
          <div
            className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-center font-extrabold text-emerald-900"
            style={{ fontSize: 'var(--fs-sm)' }}
            aria-live="polite"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
              <span>Harika! Sürecin tüm adımlarını doğru tamamladın.</span>
            </div>
            {total > 0 && (
              <button
                type="button"
                onClick={() => goToStep(stepIdx)}
                className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-emerald-300 bg-white px-2.5 py-1 text-xs font-extrabold text-emerald-800 shadow-sm transition-colors hover:bg-emerald-100"
              >
                <ChevronLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                <span>Adımlara Dön</span>
              </button>
            )}
          </div>

          <div
            className="flex flex-col gap-1.5 rounded-2xl border bg-white p-3.5"
            style={{ borderColor: palette.headerBorder, background: palette.headerBg }}
          >
            {[visual.startStep, ...visual.nextSteps.map((st) => st.options[st.answer])].map((text, idx) => (
              <div
                key={idx}
                className="flex items-center gap-2.5 rounded-xl border border-emerald-200/80 bg-white px-3 py-2 font-bold text-slate-800 shadow-sm"
                style={{ fontSize: 'var(--fs-sm)' }}
              >
                <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-emerald-500 text-xs font-black text-white">
                  {idx + 1}
                </span>
                <span>{text}</span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        /* Tek Odaklı Aktif Soru Kartı */
        currentStep && (
          <>
            <div
              className="relative flex w-full max-w-2xl flex-col items-center gap-3 overflow-hidden rounded-2xl border-2 bg-white px-4 py-3.5 text-center sm:px-5 sm:py-4"
              style={{
                borderColor:
                  status === 'ok'
                    ? '#34d399'
                    : status === 'wrong'
                      ? '#fcd34d'
                      : palette.cardBorder,
                boxShadow: status === 'idle' ? palette.cardShadow : undefined,
              }}
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-1"
                style={{
                  background:
                    status === 'ok'
                      ? 'linear-gradient(90deg, #34d399 0%, #059669 100%)'
                      : palette.topStrip,
                }}
              />

              <LabCardNavHeader
                label={`Adım ${stepIdx + 1} / ${total}`}
                solved={isCurrentSolved}
                canPrev={canPrev}
                canNext={canNext}
                prevLabel="Önceki adım"
                nextLabel={stepIdx < maxUnlockedIdx ? 'Sonraki adım' : 'Özeti gör'}
                onPrev={() => goToStep(stepIdx - 1)}
                onNext={() => (stepIdx < maxUnlockedIdx ? goToStep(stepIdx + 1) : openSummary())}
                showSummaryButton={allSolved}
                onOpenSummary={openSummary}
              />

              {/* Önceki durum bağlamı */}
              <div
                className="flex w-full items-center gap-2 rounded-xl border px-3 py-1.5 text-left font-bold text-slate-700"
                style={{
                  background: palette.headerBg,
                  borderColor: palette.headerBorder,
                  fontSize: 'var(--fs-sm)',
                }}
              >
                <span className="shrink-0 rounded-md bg-white/85 px-1.5 py-0.5 text-[10px] font-black uppercase tracking-wider text-slate-500">
                  Durum
                </span>
                <span className="min-w-0 flex-1 leading-snug">{prevStepText}</span>
              </div>

              <p
                className="m-0 font-black leading-snug text-slate-900"
                style={{ fontSize: 'var(--fs-choice)' }}
              >
                {currentStep.prompt}
              </p>

              <div className="grid w-full grid-cols-1 gap-2.5 sm:grid-cols-2">
                {displayPair.map((optIdx, posIdx) => {
                  const text = currentStep.options[optIdx];
                  const jewel = jewels[posIdx % jewels.length];
                  const isOkBtn = status === 'ok' && optIdx === currentStep.answer;
                  const isWrongBtn = status === 'wrong' && optIdx === wrongOptIdx;
                  const letter = posIdx === 0 ? 'A' : 'B';
                  return (
                    <button
                      key={`${stepIdx}-${optIdx}`}
                      type="button"
                      disabled={status === 'ok'}
                      onClick={() => handleChoose(optIdx)}
                      className={`inline-flex min-h-[48px] items-center gap-2.5 rounded-2xl border-2 px-3.5 py-2.5 text-left font-extrabold transition-all duration-150 ${
                        status === 'ok' ? 'cursor-default' : 'cursor-pointer active:translate-y-0.5'
                      } ${
                        isOkBtn
                          ? 'border-emerald-500 bg-emerald-500 text-white shadow-md'
                          : isWrongBtn
                            ? 'border-amber-300 bg-amber-50 text-amber-800 opacity-70'
                            : status === 'ok'
                              ? 'border-slate-200 bg-white/70 text-slate-400 opacity-60'
                              : 'bg-white text-slate-900 hover:-translate-y-0.5'
                      }`}
                      style={
                        !isOkBtn && !isWrongBtn && status !== 'ok'
                          ? {
                              borderColor: jewel.border,
                              background: jewel.softBg,
                              boxShadow: `0 4px 0 ${jewel.border}`,
                              fontSize: 'var(--fs-label)',
                            }
                          : { fontSize: 'var(--fs-label)' }
                      }
                    >
                      <span
                        className={`grid h-6 w-6 shrink-0 place-items-center rounded-lg text-xs font-black ${
                          isOkBtn
                            ? 'bg-white/25 text-white'
                            : 'bg-white/90 text-slate-700'
                        }`}
                      >
                        {isOkBtn ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : letter}
                      </span>
                      <span className="min-w-0 flex-1 leading-snug">{text}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {status !== 'idle' && (
              <div className="w-full max-w-2xl" aria-live="polite">
                {status === 'ok' ? (
                  <div
                    className="flex items-center justify-center gap-2 rounded-xl border border-emerald-300 bg-emerald-50 px-3.5 py-2 text-center font-bold text-emerald-900"
                    style={{ fontSize: 'var(--fs-sm)' }}
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                    <span>{currentStep.okNote}</span>
                  </div>
                ) : (
                  <div
                    className="flex items-center justify-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3.5 py-2 text-center font-bold text-amber-900"
                    style={{ fontSize: 'var(--fs-sm)' }}
                  >
                    <Lightbulb className="h-4 w-4 shrink-0 text-amber-600" aria-hidden="true" />
                    <span>Bir kez daha düşün; diğer seçeneği incele!</span>
                  </div>
                )}
              </div>
            )}
          </>
        )
      )}
    </div>
  );
}
