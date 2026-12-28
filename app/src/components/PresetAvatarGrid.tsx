'use client';

import { Check } from 'lucide-react';
import {
  PRESET_AVATARS,
  TEACHER_PRESET_AVATARS,
} from '@/app/src/lib/presetAvatars';

export type PresetAvatarVariant = 'student' | 'teacher';

interface PresetAvatarGridProps {
  selectedUrl: string | null;
  onSelect: (url: string) => void;
  variant?: PresetAvatarVariant;
  disabled?: boolean;
  compact?: boolean;
}

export function PresetAvatarGrid({
  selectedUrl,
  onSelect,
  variant = 'student',
  disabled = false,
  compact = false,
}: PresetAvatarGridProps) {
  const isTeacher = variant === 'teacher';
  const avatars = isTeacher ? TEACHER_PRESET_AVATARS : PRESET_AVATARS;

  return (
    <div
      className={compact ? 'grid grid-cols-4 gap-2 sm:grid-cols-6' : 'grid grid-cols-3 gap-3 sm:grid-cols-4'}
      role="group"
      aria-label={isTeacher ? 'Hazır öğretmen profil resimleri' : 'Hazır profil resimleri'}
    >
      {avatars.map((avatar) => {
        const selected = selectedUrl === avatar.url;
        return (
          <button
            key={avatar.id}
            type="button"
            disabled={disabled}
            onClick={() => onSelect(avatar.url)}
            aria-label={avatar.label}
            aria-pressed={selected}
            className={`group relative aspect-square w-full rounded-full p-0.5 transition-all focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500 disabled:opacity-60 ${
              selected
                ? 'ring-2 ring-indigo-500 ring-offset-2 ring-offset-surface'
                : 'ring-1 ring-default/70 hover:scale-[1.04] hover:ring-indigo-500/60'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={avatar.url}
              alt={avatar.label}
              className="h-full w-full rounded-full object-cover"
              loading="eager"
              decoding="async"
            />
            {selected && (
              <span
                className={`absolute bottom-0 right-0 grid place-items-center rounded-full bg-indigo-500 text-white shadow-sm ${
                  compact ? 'h-4 w-4' : 'h-5 w-5'
                }`}
                aria-hidden="true"
              >
                <Check className={compact ? 'h-2.5 w-2.5 stroke-[3]' : 'h-3 w-3 stroke-[3]'} />
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}
