'use client';

import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ChevronRight, GraduationCap, MonitorPlay, Music, VolumeX, X } from 'lucide-react';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { SimAudioPlayer } from '@/app/src/lib/simMusic';

type Props = {
  title: string;
  subtitle?: string;
  src: string;
  onClose: () => void;
};

type GuideStep = {
  id: string;
  prompt: string;
  takeaway?: string;
  mode?: string;
};

/**
 * Full-screen isolated modal wrapper for interactive topic simulations.
 * Tüm simülasyonlar için ortak hafif Web Audio oyun müziği ve aşamalı Öğretmen Rehberi içerir.
 */
export default function SimulationModal({ title, subtitle, src, onClose }: Props) {
  useDismissOnBack(true, onClose);
  const audioRef = useRef<SimAudioPlayer | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const [musicOn, setMusicOn] = useState(false);

  // Ortak Aşamalı Öğretmen Rehberi durumu
  const [guideSteps, setGuideSteps] = useState<GuideStep[]>([]);
  const [activeIdx, setActiveIdx] = useState(0);
  const [completedIds, setCompletedIds] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const player = new SimAudioPlayer();
    audioRef.current = player;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onMessage = (e: MessageEvent) => {
      const data = e.data as {
        type?: string;
        kind?: string;
        steps?: GuideStep[];
        stepId?: string;
      } | null;
      if (!data?.type) return;

      if (data.type === 'dt-sim-sfx' && (data.kind === 'success' || data.kind === 'snap')) {
        player.playSfx(data.kind);
      } else if (data.type === 'dt-sim-guide-init' && Array.isArray(data.steps) && data.steps.length > 0) {
        setGuideSteps(data.steps);
        setActiveIdx(0);
        setCompletedIds(new Set());
      } else if (data.type === 'dt-sim-guide-complete' && typeof data.stepId === 'string') {
        const sid = data.stepId;
        setCompletedIds((prev) => {
          if (prev.has(sid)) return prev;
          const next = new Set(prev);
          next.add(sid);
          player.playSfx('success');
          return next;
        });
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('message', onMessage);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('message', onMessage);
      player.destroy();
      audioRef.current = null;
    };
  }, [onClose]);

  const toggleMusic = () => {
    const player = audioRef.current;
    if (!player) return;
    if (musicOn) {
      player.stop();
      setMusicOn(false);
    } else {
      player.start();
      setMusicOn(true);
    }
  };

  const currentStep = guideSteps[activeIdx] ?? null;
  const currentDone = currentStep ? completedIds.has(currentStep.id) : false;
  const allDone = guideSteps.length > 0 && completedIds.size >= guideSteps.length;

  const goNextStep = () => {
    if (activeIdx >= guideSteps.length - 1) return;
    const nextIdx = activeIdx + 1;
    setActiveIdx(nextIdx);
    const nextStep = guideSteps[nextIdx];
    if (nextStep?.mode && iframeRef.current?.contentWindow) {
      iframeRef.current.contentWindow.postMessage({ type: 'dt-sim-set-mode', mode: nextStep.mode }, '*');
    }
  };

  return (
    <div
      className="fixed inset-0 z-[140] flex flex-col bg-slate-900/80 p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="flex flex-1 min-h-0 flex-col overflow-hidden bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-[clamp(12px,1.2vw,28px)] py-[clamp(8px,0.7vw,16px)]">
          <div className="flex min-w-0 items-center gap-2.5">
            <MonitorPlay className="h-[clamp(16px,1.2vw,28px)] w-[clamp(16px,1.2vw,28px)] shrink-0 text-indigo-600" aria-hidden="true" />
            <span className="truncate text-[clamp(14px,1.05vw+5px,28px)] font-black text-slate-800">{title}</span>
            {subtitle && (
              <span className="hidden sm:inline-block shrink-0 rounded-full bg-indigo-50 px-[clamp(10px,0.8vw,20px)] py-0.5 text-[clamp(11px,0.65vw+4px,20px)] font-bold text-indigo-700">
                {subtitle}
              </span>
            )}
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={toggleMusic}
              aria-pressed={musicOn}
              title="Hafif oyun müziğini aç veya kapat"
              className={`inline-flex h-[clamp(32px,2.2vw,48px)] items-center gap-1.5 rounded-full border px-[clamp(10px,0.9vw,20px)] text-[clamp(12px,0.72vw+4px,22px)] font-bold transition-colors ${
                musicOn
                  ? 'border-amber-300 bg-amber-100 text-amber-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {musicOn ? <Music className="h-[clamp(14px,0.9vw,22px)] w-[clamp(14px,0.9vw,22px)]" aria-hidden="true" /> : <VolumeX className="h-[clamp(14px,0.9vw,22px)] w-[clamp(14px,0.9vw,22px)]" aria-hidden="true" />}
              <span className="hidden sm:inline">{musicOn ? 'Müzik Açık' : 'Müzik'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="flex h-[clamp(32px,2.2vw,48px)] w-[clamp(32px,2.2vw,48px)] shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
            >
              <X className="h-[clamp(16px,1vw,24px)] w-[clamp(16px,1vw,24px)]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Ortak Aşamalı Öğretmen Rehberi Çubuğu */}
        {currentStep && (
          <div
            className={`flex shrink-0 flex-wrap items-center justify-between gap-2.5 border-b px-[clamp(12px,1.2vw,28px)] py-[clamp(8px,0.7vw,16px)] ${
              allDone
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950'
                : currentDone
                  ? 'border-emerald-200 bg-emerald-50/70 text-emerald-950'
                  : 'border-amber-200 bg-amber-50/85 text-slate-900'
            }`}
          >
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <span
                className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-[clamp(10px,0.8vw,18px)] py-1 text-[clamp(11px,0.68vw+4px,22px)] font-extrabold ${
                  currentDone ? 'bg-emerald-600 text-white' : 'bg-amber-500 text-white'
                }`}
              >
                {currentDone ? <CheckCircle2 className="h-[clamp(14px,0.9vw,22px)] w-[clamp(14px,0.9vw,22px)]" aria-hidden="true" /> : <GraduationCap className="h-[clamp(14px,0.9vw,22px)] w-[clamp(14px,0.9vw,22px)]" aria-hidden="true" />}
                Görev {activeIdx + 1}/{guideSteps.length}
              </span>
              <p className="min-w-0 text-[clamp(13.5px,0.85vw+5px,28px)] font-bold leading-snug">
                {allDone
                  ? '🎉 Tebrikler! Tüm keşif görevlerini başarıyla tamamladın.'
                  : currentDone && currentStep.takeaway
                    ? currentStep.takeaway
                    : currentStep.prompt}
              </p>
            </div>
            {currentDone && activeIdx < guideSteps.length - 1 && (
              <button
                type="button"
                onClick={goNextStep}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-600 px-[clamp(12px,1vw,22px)] py-[clamp(6px,0.55vw,12px)] text-[clamp(12.5px,0.75vw+4.5px,24px)] font-extrabold text-white shadow-sm transition hover:bg-emerald-700"
              >
                Sonraki Görev <ChevronRight className="h-[clamp(14px,0.9vw,22px)] w-[clamp(14px,0.9vw,22px)]" aria-hidden="true" />
              </button>
            )}
          </div>
        )}

        <iframe
          ref={iframeRef}
          src={src}
          title={subtitle ? `${title} — ${subtitle}` : title}
          sandbox="allow-scripts allow-same-origin allow-modals"
          className="w-full flex-1 min-h-0 border-0 bg-white"
        />
      </div>
    </div>
  );
}
