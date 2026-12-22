'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronLeft,
  ChevronRight,
  FileText,
  Layers,
  ListChecks,
  Loader2,
  Maximize2,
  Minimize2,
  PanelBottom,
  Sparkles,
  X,
} from 'lucide-react';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import type { LoadedCustomSlidePreview, TopicSlidePreviewMeta } from '../types';

interface CustomSlideDeckPlayerProps {
  meta: TopicSlidePreviewMeta;
  onClose?: () => void;
  onSwitchToStandard?: () => void;
  onStartTest?: () => void;
}

export default function CustomSlideDeckPlayer({
  meta,
  onClose,
  onSwitchToStandard,
  onStartTest,
}: CustomSlideDeckPlayerProps) {
  const [loaded, setLoaded] = useState<LoadedCustomSlidePreview | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [index, setIndex] = useState(0);
  const [tocOpen, setTocOpen] = useState(false);
  const [showNote, setShowNote] = useState(true);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useDismissOnBack(Boolean(onClose), () => onClose?.());

  useEffect(() => {
    let cancelled = false;
    meta
      .load()
      .then((res) => {
        if (!cancelled) setLoaded(res);
      })
      .catch((err) => {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Slayt destesi yüklenemedi.');
        }
      });
    return () => {
      cancelled = true;
    };
  }, [meta]);

  const slides = loaded?.project.slides ?? [];
  const currentSlide = slides[index] ?? null;

  const goPrev = useCallback(() => {
    setIndex((i) => Math.max(0, i - 1));
  }, []);

  const goNext = useCallback(() => {
    if (!slides.length) return;
    setIndex((i) => Math.min(slides.length - 1, i + 1));
  }, [slides.length]);

  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const onFs = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFs);
    return () => document.removeEventListener('fullscreenchange', onFs);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (tocOpen) setTocOpen(false);
        else onClose?.();
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [tocOpen, onClose, goNext, goPrev]);

  const SlideComponent =
    currentSlide && loaded ? loaded.slideComponents[currentSlide.id] : null;
  const isFirst = index === 0;
  const isLast = slides.length > 0 && index === slides.length - 1;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-[100] flex h-[100dvh] flex-col bg-[#020617] text-slate-100 select-none"
      role="dialog"
      aria-modal="true"
      aria-label={`${meta.title} Slayt Sunumu`}
    >
      {/* Üst kontrol çubuğu */}
      <header className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-800/80 bg-slate-950/95 px-3 py-2 sm:px-5">
        <div className="flex min-w-0 items-center gap-2.5">
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:bg-slate-800 hover:text-white"
              aria-label="Kapat"
              title="Slayttan çık (Esc)"
            >
              <X className="h-4 w-4" />
            </button>
          )}
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2 py-0.5 text-[11px] font-bold text-indigo-300 border border-indigo-500/30">
                <Sparkles className="h-3 w-3" /> Görsel Slayt
              </span>
              {loaded && (
                <span className="hidden md:inline truncate text-xs font-medium text-slate-400">
                  {loaded.project.gradeLabel} · {loaded.project.subjectLabel} · {loaded.project.unitLabel}
                </span>
              )}
            </div>
            <h1 className="truncate text-sm sm:text-base font-bold text-white leading-tight mt-0.5">
              {meta.title}
            </h1>
          </div>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          {slides.length > 0 && (
            <span className="rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1 text-xs font-bold tabular-nums text-slate-200">
              {index + 1} / {slides.length}
            </span>
          )}
          <button
            type="button"
            onClick={() => setTocOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              tocOpen
                ? 'border-indigo-500/50 bg-indigo-500/20 text-indigo-200'
                : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Slaytlar</span>
          </button>
          <button
            type="button"
            onClick={() => setShowNote((v) => !v)}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition ${
              showNote
                ? 'border-sky-500/40 bg-sky-500/15 text-sky-200'
                : 'border-slate-800 bg-slate-900 text-slate-300 hover:bg-slate-800 hover:text-white'
            }`}
          >
            <PanelBottom className="h-3.5 w-3.5" />
            <span>Not</span>
          </button>
          {onSwitchToStandard && (
            <button
              type="button"
              onClick={onSwitchToStandard}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900 px-2.5 py-1.5 text-xs font-semibold text-slate-300 transition hover:bg-slate-800 hover:text-white"
            >
              <FileText className="h-3.5 w-3.5" />
              <span className="hidden md:inline">Standart Slayt</span>
            </button>
          )}
          {onStartTest && (
            <button
              type="button"
              onClick={onStartTest}
              className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white transition hover:bg-emerald-500"
            >
              <ListChecks className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Testi Çöz</span>
            </button>
          )}
          <button
            type="button"
            onClick={toggleFullscreen}
            className="hidden sm:inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-800 bg-slate-900 text-slate-300 transition hover:bg-slate-800 hover:text-white"
            aria-label={isFullscreen ? 'Tam ekrandan çık' : 'Tam ekran'}
          >
            {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
          </button>
        </div>
      </header>

      {/* Ana 16:9 slayt sahnesi */}
      <div className="relative flex flex-1 min-h-0 items-center justify-center p-2 sm:p-4">
        {!loaded ? (
          <div className="flex flex-col items-center justify-center gap-3 text-slate-300">
            {error ? (
              <div className="max-w-md rounded-2xl border border-rose-500/40 bg-rose-500/10 p-6 text-center text-sm text-rose-200">
                <p className="font-semibold">{error}</p>
              </div>
            ) : (
              <>
                <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
                <p className="text-sm font-semibold">Slayt sunumu hazırlanıyor...</p>
              </>
            )}
          </div>
        ) : currentSlide && SlideComponent ? (
          <div className="relative w-full max-w-[1200px] max-h-full aspect-video overflow-hidden rounded-2xl border border-slate-800 bg-white shadow-[0_24px_70px_rgba(0,0,0,0.65)]">
            <SlideComponent
              slide={currentSlide}
              index={index}
              total={slides.length}
              project={loaded.project}
            />
          </div>
        ) : null}

        {tocOpen && loaded && (
          <aside className="absolute right-3 top-3 bottom-3 z-20 flex w-72 sm:w-80 flex-col overflow-hidden rounded-2xl border border-slate-700/80 bg-slate-950/95 shadow-2xl backdrop-blur-md">
            <div className="flex items-center justify-between border-b border-slate-800 px-4 py-3">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-400">
                Slayt İçindekiler ({slides.length})
              </span>
              <button
                type="button"
                onClick={() => setTocOpen(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-800 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
              {slides.map((sl, i) => {
                const active = i === index;
                return (
                  <button
                    key={sl.id}
                    type="button"
                    onClick={() => {
                      setIndex(i);
                      setTocOpen(false);
                    }}
                    className={`flex w-full items-start gap-2.5 rounded-xl px-3 py-2 text-left transition ${
                      active
                        ? 'bg-indigo-500/20 text-white border border-indigo-500/40'
                        : 'text-slate-300 hover:bg-slate-900 border border-transparent'
                    }`}
                  >
                    <span
                      className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md text-[11px] font-bold ${
                        active ? 'bg-indigo-500 text-white' : 'bg-slate-800 text-slate-400'
                      }`}
                    >
                      {i + 1}
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-bold">{sl.title}</p>
                      {sl.subtitle && <p className="truncate text-[11px] text-slate-400">{sl.subtitle}</p>}
                    </div>
                  </button>
                );
              })}
            </div>
          </aside>
        )}
      </div>

      {/* Alt gezinme ve öğretmen notu */}
      {loaded && currentSlide && (
        <footer className="shrink-0 border-t border-slate-800/80 bg-slate-950/95 px-3 py-2.5 sm:px-6">
          <div className="mx-auto flex max-w-[1200px] flex-col gap-2">
            {showNote && (currentSlide.teacherNote || currentSlide.learningObjective) && (
              <div className="flex items-start gap-2 rounded-xl border border-slate-800/80 bg-slate-900/70 px-3 py-1.5">
                <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-400" />
                <p className="text-xs text-slate-200 leading-snug line-clamp-2">
                  {currentSlide.teacherNote || currentSlide.learningObjective}
                </p>
              </div>
            )}
            <div className="flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={goPrev}
                disabled={isFirst}
                className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700 bg-slate-900 px-3.5 py-2 text-xs font-bold text-slate-200 transition hover:bg-slate-800 disabled:opacity-40 disabled:pointer-events-none"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>Önceki</span>
              </button>

              <div className="hidden sm:flex items-center gap-1.5">
                {slides.map((sl, i) => (
                  <button
                    key={sl.id}
                    type="button"
                    onClick={() => setIndex(i)}
                    aria-label={`${i + 1}. slayta git`}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-6 bg-indigo-400' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>

              {isLast && onStartTest ? (
                <button
                  type="button"
                  onClick={onStartTest}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-extrabold text-slate-950 shadow-lg transition hover:bg-emerald-400"
                >
                  <span>Kavrama Testine Geç</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={goNext}
                  disabled={isLast}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-indigo-500 px-4 py-2 text-xs font-extrabold text-white shadow-lg transition hover:bg-indigo-400 disabled:opacity-40 disabled:pointer-events-none"
                >
                  <span>Sonraki Slayt</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>
        </footer>
      )}
    </div>
  );
}
