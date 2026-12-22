'use client';

// İçeriği bulunduğu sahne yüksekliğine (taşma yapmadan) otomatik ölçekler.
// Kısa/orta içeriklerde ve eşleştirme/soru ekranlarında akıllı tahta ve PC için puntoları büyütür.
import { useCallback, useLayoutEffect, useRef, type ReactNode, type RefObject } from 'react';
import s from './v3.module.css';

const DESKTOP_BREAKPOINT_PX = 768;
const FIT_SAFETY_MARGIN_PX = 18;
const BINARY_SEARCH_STEPS = 7;

export type AutoFitScaleOptions = {
  /** Minimum ölçek çarpanı (ders sahnelerinde 1.0, çok uzun sorularda 0.9). */
  minScale?: number;
  /** Masaüstü / akıllı tahta maksimum ölçek çarpanı. */
  maxScaleDesktop?: number;
  /** Mobil maksimum ölçek çarpanı. */
  maxScaleMobile?: number;
};

/**
 * Verilen içerik öğesi üzerinde `--stage-fs-scale` değişkenini sahne yüksekliğine sığacak
 * en büyük değere otomatik ayarlar.
 */
export function useAutoFitStageScale(
  targetRef: RefObject<HTMLElement | null>,
  fitKey: string | number,
  options: AutoFitScaleOptions = {},
) {
  const {
    minScale = 1.0,
    maxScaleDesktop = 1.55,
    maxScaleMobile = 1.15,
  } = options;

  const fitToStage = useCallback(() => {
    const el = targetRef.current;
    if (!el) return;

    const stage = (el.closest(`.${s.gamePlayStage}`) as HTMLElement | null) ?? el.parentElement;
    if (!stage || stage.clientHeight <= 0) return;

    const stageStyle = getComputedStyle(stage);
    const padTop = Number.parseFloat(stageStyle.paddingTop) || 0;
    const padBottom = Number.parseFloat(stageStyle.paddingBottom) || 0;
    const availableHeight = stage.clientHeight - padTop - padBottom - FIT_SAFETY_MARGIN_PX;
    if (availableHeight <= 0) return;

    const maxScale =
      typeof window !== 'undefined' && window.innerWidth >= DESKTOP_BREAKPOINT_PX
        ? maxScaleDesktop
        : maxScaleMobile;

    // En büyük ölçek sığıyorsa ek ölçüm yapmadan doğrudan uygula
    el.style.setProperty('--stage-fs-scale', String(maxScale));
    if (el.scrollHeight <= availableHeight) return;

    // Sığmıyorsa taşma olmayan en büyük ölçeği binary search ile bul
    let low = minScale;
    let high = maxScale;
    for (let i = 0; i < BINARY_SEARCH_STEPS; i++) {
      const mid = (low + high) / 2;
      el.style.setProperty('--stage-fs-scale', mid.toFixed(3));
      if (el.scrollHeight <= availableHeight) {
        low = mid;
      } else {
        high = mid;
      }
    }

    el.style.setProperty('--stage-fs-scale', low.toFixed(3));
  }, [maxScaleDesktop, maxScaleMobile, minScale, targetRef]);

  useLayoutEffect(() => {
    fitToStage();

    const el = targetRef.current;
    const stage = (el?.closest(`.${s.gamePlayStage}`) as HTMLElement | null) ?? el?.parentElement;
    if (!stage || typeof ResizeObserver === 'undefined') return;

    const ro = new ResizeObserver(() => {
      fitToStage();
    });
    ro.observe(stage);
    return () => ro.disconnect();
  }, [fitKey, fitToStage, targetRef]);
}

export function AutoFitQuestionWrap({
  fitKey,
  children,
}: {
  /** Soru içeriği veya alt dönüt paneli değiştiğinde yeniden ölçüm tetikler. */
  fitKey: string | number;
  children: ReactNode;
}) {
  const wrapRef = useRef<HTMLDivElement | null>(null);

  useAutoFitStageScale(wrapRef, fitKey, {
    minScale: 0.9,
    maxScaleDesktop: 1.6,
    maxScaleMobile: 1.2,
  });

  return (
    <div ref={wrapRef} className={s.gameQuestionWrap}>
      {children}
    </div>
  );
}
