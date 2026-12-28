'use client';

import React, { useEffect, useRef } from 'react';
import {
  LayoutGrid,
  Minus,
  MonitorPlay,
  MousePointerClick,
  Plus,
  Sparkles,
  Type,
  Image as ImageIcon,
  Palette,
  SlidersHorizontal,
} from 'lucide-react';
import { StagePointerCursor, VideoStageFrame } from '../../kit';
import { playSceneTransitionSfx, playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { clamp01, easeOutCubic } from '../../timeline';
import { videoAssetUrl } from '../../videoAssetUrl';

export const SP_COLORS = {
  surface: '#FFFFFF',
  surfaceSoft: '#F8FAFC',
  border: '#CBD5E1',
  borderLight: '#E2E8F0',
  text: '#0F172A',
  muted: '#475569',
  accent: '#0284C7',
  accentDark: '#0369A1',
  accentSoft: '#E0F2FE',
  indigo: '#4F46E5',
  indigoSoft: '#EEF2FF',
  success: '#059669',
  successSoft: '#ECFDF5',
  warning: '#D97706',
  warningSoft: '#FFFBEB',
  error: '#E11D48',
  errorSoft: '#FFF1F2',
  dark: '#0F172A',
} as const;

export function asset(name: string): string {
  return videoAssetUrl(`sunum-programlarina-giris/${name}`);
}

export function r2(n: number): string {
  return n.toFixed(2);
}

/** Deterministic SFX trigger for key visual events during active playback. */
export function useSceneSfx(
  active: boolean,
  isPlaying: boolean,
  kind: ShortEventSfxKind | 'whoosh',
  volume = 0.2,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (!active) {
      firedRef.current = false;
      return;
    }
    if (isPlaying && !firedRef.current) {
      firedRef.current = true;
      if (kind === 'whoosh') {
        playSceneTransitionSfx('slide-left', volume);
      } else {
        playShortEventSfx(kind, volume, pitchMul);
      }
    }
  }, [active, isPlaying, kind, volume, pitchMul]);
}

/**
 * Shared 1280x720 stage using VideoStageFrame (bilisim theme).
 * Header sits in y: 40..112, main stage strictly in y: 128..574,
 * optional caption at y=590, and y >= 635 reserved for subtitles.
 */
export function PresentationStage({
  ariaLabel,
  title,
  tag,
  caption,
  thumbnail = false,
  children,
}: {
  ariaLabel: string;
  title?: string;
  tag?: string;
  caption?: string;
  thumbnail?: boolean;
  children: React.ReactNode;
}) {
  return (
    <VideoStageFrame theme="bilisim" ariaLabel={ariaLabel} thumbnail={thumbnail} caption={caption}>
      {!thumbnail && title && (
        <div
          className="absolute left-[56px] right-[56px] z-20 flex items-center justify-between pointer-events-none"
          style={{ top: 44, height: 64 }}
        >
          <h2
            className="font-black tracking-tight leading-tight truncate"
            style={{ fontSize: 38, color: SP_COLORS.text }}
          >
            {title}
          </h2>
          {tag && (
            <div
              className="px-4 py-1.5 rounded-full bg-white/95 border shadow-sm font-bold shrink-0"
              style={{
                fontSize: 17,
                color: SP_COLORS.accentDark,
                borderColor: SP_COLORS.border,
              }}
            >
              {tag}
            </div>
          )}
        </div>
      )}
      {children}
    </VideoStageFrame>
  );
}

/** Monotonic cue-synced reveal wrapper without flicker. */
export function CueReveal({
  visible,
  children,
  className = '',
  offsetY = 14,
}: {
  visible: boolean;
  children: React.ReactNode;
  className?: string;
  offsetY?: number;
}) {
  return (
    <div
      className={className}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible ? 'translateY(0px)' : `translateY(${offsetY}px)`,
        transition: 'opacity 360ms ease-out, transform 360ms ease-out',
      }}
    >
      {children}
    </div>
  );
}

/** 3-2-1 thinking timer pill safely positioned above subtitle zone. */
export function ThinkTimerPill({
  y = 588,
  label = 'Düşünelim',
  secondsTotal = 3,
  progress,
}: {
  y?: number;
  label?: string;
  secondsTotal?: number;
  progress: number;
}) {
  const p = clamp01(progress);
  const remaining = Math.max(1, Math.ceil(secondsTotal * (1 - p)));
  return (
    <div
      className="absolute left-1/2 -translate-x-1/2 z-20 flex items-center gap-3 px-4 rounded-full shadow-md border border-slate-700"
      style={{
        top: y - 24,
        height: 48,
        backgroundColor: SP_COLORS.dark,
      }}
    >
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center font-black text-white"
        style={{ backgroundColor: SP_COLORS.warning, fontSize: 18 }}
      >
        {remaining}
      </div>
      <span className="font-bold text-white whitespace-nowrap" style={{ fontSize: 18 }}>
        {label}
      </span>
      <div className="w-16 h-2 rounded-full bg-slate-700 overflow-hidden">
        <div
          className="h-full rounded-full"
          style={{
            width: `${Math.max(8, Math.round((1 - p) * 100))}%`,
            backgroundColor: SP_COLORS.warning,
          }}
        />
      </div>
    </div>
  );
}

export type AppRegion = 'none' | 'ribbon' | 'slides' | 'workspace' | 'notes' | 'status';

/**
 * Realistic, clean presentation software interface simulation.
 * Supports highlighting individual regions, active ribbon tab, speaker notes,
 * zoom slider, and pointer cursor without fake placeholder bars.
 */
export function PresentationAppMockup({
  activeTab = 'Giriş',
  highlightRegion = 'none',
  activeSlideIndex = 0,
  slideCount = 3,
  showNotes = true,
  notesText = 'Dünya üzerindeki yaşam koşullarını vurgula.',
  zoomPercent = 100,
  pointerPos,
  pointerClicking = false,
  slideContent,
  thumbnailSlides,
  showRibbonTools = false,
  themeAccent = SP_COLORS.accent,
}: {
  activeTab?: 'Giriş' | 'Ekle' | 'Tasarım' | 'Animasyonlar';
  highlightRegion?: AppRegion;
  activeSlideIndex?: number;
  slideCount?: number;
  showNotes?: boolean;
  notesText?: string;
  zoomPercent?: number;
  pointerPos?: { x: number; y: number };
  pointerClicking?: boolean;
  slideContent: React.ReactNode;
  thumbnailSlides?: Array<{ title: string; color?: string }>;
  showRibbonTools?: boolean;
  themeAccent?: string;
}) {
  const tabs: Array<'Giriş' | 'Ekle' | 'Tasarım' | 'Animasyonlar'> = [
    'Giriş',
    'Ekle',
    'Tasarım',
    'Animasyonlar',
  ];

  const thumbs = thumbnailSlides ?? [
    { title: '1. Güneş Sistemi', color: '#E0F2FE' },
    { title: '2. Gezegenler', color: '#EEF2FF' },
    { title: '3. Dünya', color: '#ECFDF5' },
  ];

  const ringStyle = (region: AppRegion): React.CSSProperties =>
    highlightRegion === region
      ? {
          outline: `3px solid ${themeAccent}`,
          outlineOffset: '-2px',
          backgroundColor: 'rgba(2, 132, 199, 0.06)',
        }
      : {};

  return (
    <div className="relative w-full h-full rounded-2xl bg-white border border-slate-300 shadow-lg overflow-hidden flex flex-col">
      {/* Window Title Bar */}
      <div className="h-9 px-4 bg-slate-100 border-b border-slate-200 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-400" />
          <span className="w-3 h-3 rounded-full bg-amber-400" />
          <span className="w-3 h-3 rounded-full bg-emerald-400" />
          <span className="ml-2 text-[14px] font-bold text-slate-700">
            Gunes_Sistemi_Sunumu.pptx
          </span>
        </div>
        <div className="text-[13px] font-semibold text-slate-500">Sunum Programı</div>
      </div>

      {/* Menu Ribbon */}
      <div
        className="border-b border-slate-200 bg-white px-4 py-2 shrink-0 transition-all"
        style={ringStyle('ribbon')}
      >
        <div className="flex items-center gap-2">
          {tabs.map((tab) => {
            const isActive = tab === activeTab;
            return (
              <div
                key={tab}
                className="px-3.5 py-1 rounded-lg text-[15px] font-bold transition-colors"
                style={{
                  backgroundColor: isActive ? SP_COLORS.accentSoft : 'transparent',
                  color: isActive ? SP_COLORS.accentDark : SP_COLORS.muted,
                  border: isActive ? `1.5px solid ${SP_COLORS.accent}` : '1.5px solid transparent',
                }}
              >
                {tab}
              </div>
            );
          })}
          {highlightRegion === 'ribbon' && (
            <span className="ml-auto px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              Menü Şeridi
            </span>
          )}
        </div>

        {showRibbonTools && (
          <div className="mt-2 pt-2 border-t border-slate-100 flex items-center gap-3 text-[13px] font-bold text-slate-700">
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200">
              <Type className="w-4 h-4 text-sky-700" />
              <span>Metin Kutusu</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200">
              <ImageIcon className="w-4 h-4 text-emerald-700" />
              <span>Görsel Ekle</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200">
              <Palette className="w-4 h-4 text-indigo-700" />
              <span>Tema Seç</span>
            </div>
            <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 border border-slate-200">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span>Efektler</span>
            </div>
          </div>
        )}
      </div>

      {/* Main Split: Left Slide Panel + Center Workspace */}
      <div className="flex-1 min-h-0 flex overflow-hidden">
        {/* Left Slide Panel */}
        <div
          className="w-[196px] shrink-0 bg-slate-50 border-r border-slate-200 p-2.5 flex flex-col gap-2 overflow-hidden transition-all"
          style={ringStyle('slides')}
        >
          <div className="flex items-center justify-between px-1">
            <span className="text-[12px] font-extrabold uppercase tracking-wider text-slate-600">
              Slayt Paneli
            </span>
            <span className="text-[12px] font-bold text-slate-500">{thumbs.length}</span>
          </div>
          {thumbs.slice(0, 3).map((t, idx) => {
            const isSel = idx === activeSlideIndex;
            return (
              <div
                key={t.title}
                className="rounded-lg border p-2 bg-white flex flex-col gap-1 transition-all"
                style={{
                  borderColor: isSel ? themeAccent : '#CBD5E1',
                  borderWidth: isSel ? 2 : 1,
                  backgroundColor: t.color || '#FFFFFF',
                }}
              >
                <div className="text-[11px] font-extrabold text-slate-500">Slayt {idx + 1}</div>
                <div className="text-[13px] font-bold text-slate-900 truncate">{t.title}</div>
              </div>
            );
          })}
        </div>

        {/* Center Workspace + Optional Notes */}
        <div className="flex-1 min-w-0 flex flex-col overflow-hidden bg-slate-100/70">
          <div
            className="flex-1 min-h-0 p-4 flex items-center justify-center overflow-hidden transition-all"
            style={ringStyle('workspace')}
          >
            <div className="w-full h-full rounded-xl bg-white border border-slate-200 shadow-sm overflow-hidden">
              {slideContent}
            </div>
          </div>

          {showNotes && (
            <div
              className="h-[58px] shrink-0 bg-white border-t border-slate-200 px-4 py-1.5 flex flex-col justify-center transition-all"
              style={ringStyle('notes')}
            >
              <div className="text-[11px] font-extrabold uppercase tracking-wider text-slate-500">
                Konuşmacı Notları
              </div>
              <div className="text-[14px] font-semibold text-slate-800 truncate">{notesText}</div>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Status Bar */}
      <div
        className="h-8 px-4 bg-slate-100 border-t border-slate-200 flex items-center justify-between shrink-0 text-[13px] font-bold text-slate-700 transition-all"
        style={ringStyle('status')}
      >
        <div className="flex items-center gap-3">
          <span>
            Slayt {activeSlideIndex + 1} / {slideCount}
          </span>
          {highlightRegion === 'status' && (
            <span className="px-2 py-0.5 rounded bg-sky-100 text-sky-900 text-[12px] font-extrabold">
              Durum Çubuğu
            </span>
          )}
        </div>
        <div className="flex items-center gap-3">
          <LayoutGrid className="w-4 h-4 text-slate-600" />
          <MonitorPlay className="w-4 h-4 text-slate-600" />
          <div className="flex items-center gap-1.5">
            <Minus className="w-3.5 h-3.5 text-slate-500" />
            <div className="w-20 h-1.5 rounded-full bg-slate-300 relative overflow-hidden">
              <div
                className="h-full rounded-full bg-sky-600"
                style={{ width: `${Math.min(100, Math.max(20, (zoomPercent / 150) * 100))}%` }}
              />
            </div>
            <Plus className="w-3.5 h-3.5 text-slate-500" />
            <span className="ml-1 text-[12px] font-extrabold text-slate-700">%{zoomPercent}</span>
          </div>
        </div>
      </div>

      {/* Optional Animated Pointer */}
      {pointerPos && (
        <StagePointerCursor
          x={pointerPos.x}
          y={pointerPos.y}
          clicking={pointerClicking}
        />
      )}
    </div>
  );
}

export function smoothStep(t: number): number {
  return easeOutCubic(clamp01(t));
}

export { MousePointerClick, SlidersHorizontal };
