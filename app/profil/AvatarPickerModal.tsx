'use client';

import { useEffect } from 'react';
import { Upload, X } from 'lucide-react';
import { PresetAvatarGrid, type PresetAvatarVariant } from '@/app/src/components/PresetAvatarGrid';
import r from '@/app/src/components/robotic/robotic.module.css';

interface AvatarPickerModalProps {
  open: boolean;
  currentUrl: string | null;
  variant?: PresetAvatarVariant;
  busy: boolean;
  onSelectPreset: (url: string) => void;
  onUploadClick: () => void;
  onClose: () => void;
}

export function AvatarPickerModal({
  open,
  currentUrl,
  variant = 'student',
  busy,
  onSelectPreset,
  onUploadClick,
  onClose,
}: AvatarPickerModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !busy) onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, busy, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/55 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="avatar-secici-baslik"
      onClick={() => {
        if (!busy) onClose();
      }}
    >
      <div
        className={`relative w-full max-w-md overflow-hidden p-5 sm:p-6 ${r.panel}`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between gap-3">
          <div>
            <h2 id="avatar-secici-baslik" className={`text-base font-bold uppercase text-default sm:text-lg ${r.display}`}>
              Profil Resmi Seç
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Hazır karakterlerden birini seç veya kendi fotoğrafını yükle.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={busy}
            aria-label="Kapat"
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl disabled:opacity-50 ${r.iconBtn}`}
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <PresetAvatarGrid
          selectedUrl={currentUrl}
          onSelect={onSelectPreset}
          variant={variant}
          disabled={busy}
        />

        <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--edge)] pt-4">
          <button
            type="button"
            disabled={busy}
            onClick={() => {
              onClose();
              onUploadClick();
            }}
            className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 text-xs font-semibold text-default transition-colors disabled:opacity-50 ${r.item}`}
          >
            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            Cihazdan yükle
          </button>

          <button
            type="button"
            disabled={busy}
            onClick={onClose}
            className="min-h-10 rounded-xl px-3 text-xs font-semibold text-muted-foreground transition-colors hover:text-default disabled:opacity-50"
          >
            Vazgeç
          </button>
        </div>
      </div>
    </div>
  );
}
