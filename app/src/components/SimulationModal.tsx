'use client';

import { useEffect, useRef, useState } from 'react';
import { MonitorPlay, Music, VolumeX, X } from 'lucide-react';
import { useDismissOnBack } from '@/app/src/hooks/useDismissOnBack';
import { SimAudioPlayer } from '@/app/src/lib/simMusic';

type Props = {
  title: string;
  subtitle?: string;
  src: string;
  onClose: () => void;
};

/**
 * Full-screen isolated modal wrapper for interactive topic simulations.
 * Tüm simülasyonlar için ortak hafif Web Audio oyun müziği kontrolü içerir.
 */
export default function SimulationModal({ title, subtitle, src, onClose }: Props) {
  useDismissOnBack(true, onClose);
  const audioRef = useRef<SimAudioPlayer | null>(null);
  const [musicOn, setMusicOn] = useState(false);

  useEffect(() => {
    const player = new SimAudioPlayer();
    audioRef.current = player;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const onMessage = (e: MessageEvent) => {
      const data = e.data as { type?: string; kind?: string } | null;
      if (data?.type === 'dt-sim-sfx' && (data.kind === 'success' || data.kind === 'snap')) {
        player.playSfx(data.kind);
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

  return (
    <div
      className="fixed inset-0 z-[140] flex flex-col bg-slate-900/80 p-0 sm:p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div className="flex flex-1 min-h-0 flex-col overflow-hidden bg-white shadow-2xl sm:rounded-2xl">
        <div className="flex shrink-0 items-center justify-between gap-2 border-b border-slate-200 bg-white px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2">
            <MonitorPlay className="h-4 w-4 shrink-0 text-indigo-600" aria-hidden="true" />
            <span className="truncate text-sm font-black text-slate-800">{title}</span>
            {subtitle && (
              <span className="hidden sm:inline-block shrink-0 rounded-full bg-indigo-50 px-2.5 py-0.5 text-[0.6875rem] font-bold text-indigo-700">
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
              className={`inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-bold transition-colors ${
                musicOn
                  ? 'border-amber-300 bg-amber-100 text-amber-900'
                  : 'border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {musicOn ? <Music className="h-3.5 w-3.5" aria-hidden="true" /> : <VolumeX className="h-3.5 w-3.5" aria-hidden="true" />}
              <span className="hidden sm:inline">{musicOn ? 'Müzik Açık' : 'Müzik'}</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Kapat"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-slate-200"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <iframe
          src={src}
          title={subtitle ? `${title} — ${subtitle}` : title}
          sandbox="allow-scripts allow-same-origin allow-modals"
          className="w-full flex-1 min-h-0 border-0 bg-white"
        />
      </div>
    </div>
  );
}
