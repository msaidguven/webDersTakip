'use client';

// Tek Sabit Sahne — Sol Adım Çizelgesi + Sağ Tek Odak Paneli.
// Aynı konunun giriş → 1/2/3. adım → "Aklında Kalsın" ekranları bu tek bileşen içinde akar: sahne yeniden
// monte edilmez (sayfa kayması yok), yalnızca soldaki vurgu ilerler ve sağ paneldeki tek metin yerinde
// yumuşakça değişir. Mayer: ekranda aynı anda tek açıklama; soldaki kısa başlıklar yalnızca yol haritasıdır.
import type { ReactNode } from 'react';
import { ArrowLeft, Check, Lightbulb } from 'lucide-react';
import MathText from '@/app/src/components/MathText';
import s from '../v3.module.css';

export type StepFocusMode = 'intro' | 'step' | 'summary';

type RowState = 'upcoming' | 'active' | 'done' | 'idle';

export function StepFocusStage({
  labels,
  stepTexts,
  mode,
  activeIdx,
  summaryFocusIdx,
  introText,
  summaryNode,
  talking,
  onSelect,
  onBackToSummary,
}: {
  /** Sol çizelgedeki kısa adım başlıkları (görsel şemadaki maddeler). */
  labels: string[];
  /** Her adımın sesli anlatım metni (narrationSteps) — sağ panelde tek tek gösterilir. */
  stepTexts: string[];
  mode: StepFocusMode;
  /** Adım modunda o an anlatılan adım. */
  activeIdx: number;
  /** Özet modunda öğrencinin tekrar dinlemek için seçtiği adım (null → özet kartı). */
  summaryFocusIdx: number | null;
  introText: string;
  summaryNode: ReactNode;
  talking: boolean;
  onSelect?: (idx: number) => void;
  onBackToSummary?: () => void;
}) {
  const total = labels.length;
  const focusIdx = mode === 'step' ? activeIdx : mode === 'summary' ? summaryFocusIdx : null;

  const rowState = (i: number): RowState => {
    if (mode === 'intro') return 'idle';
    if (mode === 'summary') return summaryFocusIdx === i ? 'active' : 'done';
    if (i < activeIdx) return 'done';
    if (i === activeIdx) return 'active';
    return 'upcoming';
  };

  // İlk geçişte sıra korunur: henüz anlatılmamış adıma atlanmaz; özet anında hepsi seçilebilir.
  const isSelectable = (i: number) =>
    Boolean(onSelect) && (mode === 'summary' || (mode === 'step' && i <= activeIdx));

  const panelKey = mode === 'step' ? `step-${activeIdx}` : mode === 'summary' ? `sum-${summaryFocusIdx ?? 'x'}` : 'intro';
  const showStepText = focusIdx !== null && focusIdx >= 0 && focusIdx < total;

  return (
    <div className={s.stepFocusStage} data-mode={mode}>
      {/* Sol: Dikey Adım Çizelgesi (mobilde kompakt numaralı şerit) */}
      <ol className={s.stepFocusRail} aria-label="Adımlar">
        {labels.map((label, i) => {
          const state = rowState(i);
          const selectable = isSelectable(i);
          const content = (
            <>
              <span className={s.stepFocusDot} aria-hidden="true">
                {state === 'done' ? <Check className="h-3.5 w-3.5" strokeWidth={3} /> : i + 1}
              </span>
              <span className={s.stepFocusLabel}>{label}</span>
              {state === 'active' && talking && <span className={s.stepFocusWave} aria-hidden="true" />}
            </>
          );
          return (
            <li key={i} className={s.stepFocusRow} data-state={state}>
              {selectable ? (
                <button
                  type="button"
                  className={s.stepFocusRowBtn}
                  onClick={() => onSelect?.(i)}
                  aria-current={state === 'active' ? 'step' : undefined}
                  title={mode === 'summary' ? 'Bu adımı tekrar dinle' : 'Bu adıma dön'}
                >
                  {content}
                </button>
              ) : (
                <div className={s.stepFocusRowBtn} aria-current={state === 'active' ? 'step' : undefined}>
                  {content}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Sağ: Tek Odak Paneli */}
      <div className={s.stepFocusPanel} data-mode={showStepText ? 'step' : mode} data-talking={talking ? 'true' : 'false'}>
        <div key={panelKey} className={s.stepFocusPanelInner}>
          {showStepText && focusIdx !== null ? (
            <>
              <div className={s.stepFocusPanelHead}>
                <span className={s.stepFocusStepPill}>
                  {talking && <span className={s.teachCaptionDot} data-talking="true" aria-hidden="true" />}
                  <span>
                    {focusIdx + 1}. Adım
                    <span className={s.stepFocusStepTotal}> / {total}</span>
                  </span>
                </span>
                {mode === 'summary' && onBackToSummary && (
                  <button type="button" className={s.stepFocusBackBtn} onClick={onBackToSummary}>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Aklında Kalsın</span>
                  </button>
                )}
              </div>
              {/* Mobilde sol başlıklar gizli olduğu için aktif adımın başlığı yalnız burada görünür. */}
              <p className={s.stepFocusMobileTitle}>{labels[focusIdx]}</p>
              <p className={s.stepFocusText}>
                <MathText text={stepTexts[focusIdx] ?? ''} />
              </p>
            </>
          ) : mode === 'summary' ? (
            <>
              <div className={s.stepFocusPanelHead}>
                <span className={s.teachSummaryBadge}>
                  <Lightbulb className="h-3 w-3 shrink-0 text-amber-600" aria-hidden="true" />
                  <span>Aklında Kalsın</span>
                </span>
              </div>
              <p className={s.stepFocusText}>{summaryNode}</p>
              {onSelect && <p className={s.stepFocusHint}>Bir adımı tekrar dinlemek için soldaki adıma dokun.</p>}
            </>
          ) : (
            <>
              <div className={s.stepFocusPanelHead}>
                <span className={s.stepFocusStepPill}>
                  {talking && <span className={s.teachCaptionDot} data-talking="true" aria-hidden="true" />}
                  <span>Başlıyoruz</span>
                </span>
              </div>
              <p className={s.stepFocusText}>
                {/* Giriş cümlesi başlığın birebir tekrarıysa (ör. "Kuruluş Yolculuğu.") ikinci kez yazılmaz. */}
                <MathText text={introText || `Bu konuyu ${total} adımda sırayla inceleyeceğiz.`} />
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
