'use client';

// Alt Navigasyon Barı İçi Sabit Medya Ses Kontrolü:
// Kartların içine girip sayfa düzenini bozmaz; her ekranda aynı sabit noktada durur.
import { Pause, Play, RotateCcw } from 'lucide-react';
import s from './v3.module.css';

export type VoiceStatus = 'idle' | 'playing' | 'paused';

export type VoiceControlsProps = {
  status: VoiceStatus;
  onPause: () => void;
  onResume: () => void;
  onReplay: () => void;
  replayLabel?: string;
  rate?: number;
  onCycleRate?: () => void;
};

export function VoiceControls({
  status,
  onPause,
  onResume,
  onReplay,
  replayLabel = 'Başla',
  rate = 1,
  onCycleRate,
}: VoiceControlsProps) {
  return (
    <div className={s.hudVoiceDock} role="group" aria-label="Seslendirme kontrolü">
      {status === 'playing' && (
        <button
          type="button"
          onClick={onPause}
          className={`${s.hudVoiceMainBtn} ${s.hudVoicePause}`}
          aria-label="Seslendirmeyi duraklat"
          title="Duraklat (Boşluk)"
        >
          <Pause className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
          <span className={s.hudVoiceLabel}>Durdur</span>
        </button>
      )}

      {status === 'paused' && (
        <button
          type="button"
          onClick={onResume}
          className={`${s.hudVoiceMainBtn} ${s.hudVoiceResume}`}
          aria-label="Seslendirmeye devam et"
          title="Devam Et (Boşluk)"
        >
          <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
          <span className={s.hudVoiceLabel}>Devam</span>
        </button>
      )}

      {status === 'idle' ? (
        <button
          type="button"
          onClick={onReplay}
          className={`${s.hudVoiceMainBtn} ${s.hudVoiceIdle}`}
          aria-label={replayLabel}
          title={`${replayLabel} (Boşluk)`}
        >
          <Play className="h-3.5 w-3.5 fill-current shrink-0" aria-hidden="true" />
          <span className={s.hudVoiceLabel}>{replayLabel}</span>
        </button>
      ) : (
        <button
          type="button"
          onClick={onReplay}
          className={s.hudVoiceReplayBtn}
          aria-label="Baştan dinle"
          title="Baştan Dinle"
        >
          <RotateCcw className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </button>
      )}

      {onCycleRate && (
        <button
          type="button"
          onClick={onCycleRate}
          className={`${s.hudVoiceRateBtn} ${rate !== 1 ? s.hudVoiceRateActive : ''}`}
          aria-label={`Konuşma hızı ${rate}x, değiştirmek için tıkla`}
          title="Konuşma hızını değiştir (1x / 1.25x / 1.5x)"
        >
          {rate}x
        </button>
      )}
    </div>
  );
}
