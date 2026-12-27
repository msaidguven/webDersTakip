'use client';

// Soru Bankası için sınıf içi Akıllı Tahta (Sunum) Modu.
// Tek soru tek sahne, varsayılan kapalı cevap/çözüm, büyük yazı ölçeği, klavye okları + Space/C ile
// cevabı aç/kapa ve Fullscreen API desteği. Dış çerçeve remount olmaz (geçiş sürekliliği).
import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Maximize2,
  Minimize2,
  Minus,
  Monitor,
  Plus,
  X,
} from 'lucide-react';
import type { QuizQuestion } from '@/app/src/lib/quizQuestionTypes';
import { QuestionAnswerKeyItem, TYPE_LABELS } from '@/app/src/components/QuizClient';
import { SLIDE_ACCENTS, useFullscreen } from '@/app/src/components/questionPlayer/QuestionPlayerParts';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';

const MIN_BOARD_SCALE = 1.15;
const MAX_BOARD_SCALE = 2.4;
const BOARD_SCALE_STEP = 0.15;

export interface QuestionBoardModeModalProps {
  open: boolean;
  onClose: () => void;
  questions: QuizQuestion[];
  title?: string;
  subtitle?: string;
  initialIndex?: number;
}

export function QuestionBoardModeModal({
  open,
  onClose,
  questions,
  title,
  subtitle,
  initialIndex = 0,
}: QuestionBoardModeModalProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFullscreen, toggle: toggleFullscreen } = useFullscreen(containerRef);
  const [index, setIndex] = useState(initialIndex);
  const [scale, setScale] = useState(1.55);
  const [revealedIds, setRevealedIds] = useState<Set<number>>(() => new Set());
  const [selectedByQ, setSelectedByQ] = useState<Record<number, number>>({});
  const [explanationOpenIds, setExplanationOpenIds] = useState<Set<number>>(() => new Set());

  useDismissOnBack(open, onClose);

  const safeIndex = Math.min(Math.max(0, index), Math.max(0, questions.length - 1));
  const current = questions[safeIndex] ?? null;
  const isRevealed = current ? revealedIds.has(current.id) : false;

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, Math.min(i, questions.length - 1) - 1));
  }, [questions.length]);

  const goNext = useCallback(() => {
    setIndex((i) => Math.min(questions.length - 1, Math.max(0, i) + 1));
  }, [questions.length]);

  const toggleRevealCurrent = useCallback(() => {
    if (!current) return;
    const id = current.id;
    setRevealedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
    setExplanationOpenIds((prev) => {
      const next = new Set(prev);
      if (prev.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, [current]);

  useEffect(() => {
    if (!open) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA') return;
      if (e.key === 'Escape') {
        if (!document.fullscreenElement) onClose();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        goNext();
      } else if (e.key === ' ' || e.key.toLowerCase() === 'c') {
        e.preventDefault();
        toggleRevealCurrent();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose, goPrev, goNext, toggleRevealCurrent]);

  if (!open || !current || typeof document === 'undefined') return null;

  const accent = SLIDE_ACCENTS[safeIndex % SLIDE_ACCENTS.length].bar;
  const progressPct = questions.length > 0 ? ((safeIndex + 1) / questions.length) * 100 : 0;

  return createPortal(
    <div
      ref={containerRef}
      className="fixed inset-0 z-[85] flex flex-col bg-background text-default"
      role="dialog"
      aria-modal="true"
      aria-label="Akıllı Tahta Soru Sunumu"
    >
      {/* İnce ilerleme çizgisi */}
      <div className="h-1 w-full bg-surface-elevated">
        <div
          className="h-full transition-all duration-300"
          style={{ width: `${progressPct}%`, backgroundColor: accent }}
        />
      </div>

      {/* Üst sabit Akıllı Tahta kontrol çubuğu */}
      <header className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-default bg-surface px-4 py-2.5 sm:px-6">
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl text-white"
            style={{ backgroundColor: accent }}
            aria-hidden="true"
          >
            <Monitor className="h-4 w-4" />
          </span>
          <div className="min-w-0">
            <p className="truncate text-sm font-extrabold text-default">
              {title || 'Akıllı Tahta Modu'}
            </p>
            <p className="truncate text-[11px] font-medium text-muted-foreground">
              {subtitle ? `${subtitle} · ` : ''}
              Soru {safeIndex + 1} / {questions.length} · {TYPE_LABELS[current.type]}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Yazı ölçeği */}
          <div
            className="flex items-center gap-0.5 rounded-xl border border-default bg-background p-0.5"
            role="group"
            aria-label="Tahta yazı boyutu"
          >
            <button
              type="button"
              onClick={() => setScale((v) => Math.max(MIN_BOARD_SCALE, Math.round((v - BOARD_SCALE_STEP) * 100) / 100))}
              disabled={scale <= MIN_BOARD_SCALE}
              aria-label="Yazıyı küçült"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface hover:text-default disabled:opacity-40"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-11 text-center text-xs font-extrabold tabular-nums text-default">
              %{Math.round(scale * 100)}
            </span>
            <button
              type="button"
              onClick={() => setScale((v) => Math.min(MAX_BOARD_SCALE, Math.round((v + BOARD_SCALE_STEP) * 100) / 100))}
              disabled={scale >= MAX_BOARD_SCALE}
              aria-label="Yazıyı büyüt"
              className="flex h-8 w-8 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-surface hover:text-default disabled:opacity-40"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={toggleFullscreen}
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            title={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-xl border border-default bg-background text-muted-foreground transition-colors hover:text-default"
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onClose}
            aria-label="Akıllı Tahta Modunu kapat"
            className="inline-flex h-9 items-center gap-1.5 rounded-xl border border-default bg-background px-3 text-xs font-bold text-default transition-colors hover:border-rose-500/50 hover:text-rose-600 dark:hover:text-rose-400"
          >
            <X className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Çık</span>
          </button>
        </div>
      </header>

      {/* Orta ferah soru sahnesi — geniş alan, minimum kenar boşluğu */}
      <main className="min-h-0 flex-1 overflow-y-auto px-3 py-3 sm:px-5 sm:py-4">
        <div className="mx-auto w-full max-w-[1440px] rounded-2xl border border-default bg-surface p-4 shadow-sm sm:rounded-3xl sm:p-6">
          <QuestionAnswerKeyItem
            question={current}
            index={safeIndex}
            interactive
            fontScale={scale}
            numberBadge="label"
            accentColor={accent}
            controlledSelectedId={selectedByQ[current.id] ?? null}
            controlledRevealed={isRevealed}
            forcedAnswered={isRevealed}
            twoStepExplanation
            explanationRevealed={explanationOpenIds.has(current.id)}
            onRevealExplanation={() =>
              setExplanationOpenIds((prev) => {
                const next = new Set(prev);
                next.add(current.id);
                return next;
              })
            }
            onAnswered={(qId, _status, optionId) => {
              if (optionId != null) {
                setSelectedByQ((prev) => ({ ...prev, [qId]: optionId }));
              }
              setRevealedIds((prev) => {
                const next = new Set(prev);
                next.add(qId);
                return next;
              });
            }}
          />
        </div>
      </main>

      {/* Alt sabit navigasyon + Cevabı Göster / Gizle */}
      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-t border-default bg-surface px-4 py-3 sm:px-6">
        <button
          type="button"
          onClick={goPrev}
          disabled={safeIndex === 0}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-default bg-background px-4 text-sm font-bold text-default transition-colors hover:border-indigo-400 disabled:opacity-35"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Önceki
        </button>

        <button
          type="button"
          onClick={toggleRevealCurrent}
          className={`inline-flex min-h-11 items-center gap-2 rounded-xl px-5 text-sm font-extrabold transition-colors ${
            isRevealed
              ? 'border border-amber-500/40 bg-amber-500/12 text-amber-800 dark:text-amber-300'
              : 'bg-indigo-600 text-white hover:bg-indigo-700'
          }`}
          title="Kısayol: Boşluk veya C"
        >
          {isRevealed ? (
            <>
              <EyeOff className="h-4 w-4" aria-hidden="true" />
              Cevabı Gizle
            </>
          ) : (
            <>
              <Eye className="h-4 w-4" aria-hidden="true" />
              Cevabı Göster
            </>
          )}
        </button>

        <button
          type="button"
          onClick={goNext}
          disabled={safeIndex >= questions.length - 1}
          className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-default bg-background px-4 text-sm font-bold text-default transition-colors hover:border-indigo-400 disabled:opacity-35"
        >
          Sonraki
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </footer>
    </div>,
    document.body
  );
}
