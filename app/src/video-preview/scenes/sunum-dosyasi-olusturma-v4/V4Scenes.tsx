'use client';
import { videoAssetUrl } from '@/app/src/video-preview/videoAssetUrl';

import React, { useEffect, useRef } from 'react';
import { Check, FileText, FolderCheck, Presentation, ShieldCheck, Sparkles, MonitorPlay } from 'lucide-react';
import { playShortEventSfx, type ShortEventSfxKind } from '../../sfx';
import { cueProgress, cueStage, easeOutBack, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';

function useCueSfx(
  active: boolean,
  isPlaying: boolean,
  sceneTime: number,
  kind: ShortEventSfxKind,
  volume = 0.32,
  pitchMul = 1
) {
  const firedRef = useRef(false);
  useEffect(() => {
    if (sceneTime < 0.2) firedRef.current = false;
    if (active && isPlaying && !firedRef.current) {
      firedRef.current = true;
      playShortEventSfx(kind, volume, pitchMul);
    }
  }, [active, isPlaying, sceneTime, kind, volume, pitchMul]);
}

function useStageSfx(stage: number, isPlaying: boolean, sceneTime: number, volume = 0.28) {
  const lastRef = useRef(0);
  useEffect(() => {
    if (sceneTime < 0.2) lastRef.current = 0;
    if (!isPlaying) return;
    if (stage > lastRef.current) {
      lastRef.current = stage;
      playShortEventSfx('pop', volume, 1 + Math.max(0, stage - 1) * 0.09);
    }
  }, [stage, isPlaying, sceneTime, volume]);
}

/**
 * V4 Scene 01 — Gerçek illüstrasyonlu sınıf + Ken Burns kamera + canlı karmaşa/donma
 */
export function V4Scene01Kanca(props: PreviewSceneProps) {
  const { progress, sceneTime, isPlaying, thumbnail } = props;
  const hitDur = hasReachedCue(props, 'Dur', 0.42);
  const hitNext = hasReachedCue(props, 'sıfırdan profesyonel', 0.78);

  useCueSfx(hitDur && !thumbnail, isPlaying, sceneTime, 'impact', 0.45);
  useCueSfx(hitNext && !thumbnail, isPlaying, sceneTime, 'pop', 0.32, 1.15);

  const camScale = thumbnail ? 1 : Number((1.02 + progress * 0.06).toFixed(4));
  const camX = thumbnail ? 0 : Number((-progress * 1.4).toFixed(2));
  const wobbleX = hitDur || thumbnail ? 0 : Number((Math.sin(sceneTime * 5.2) * 5).toFixed(2));
  const wobbleY = hitDur || thumbnail ? 0 : Number((Math.cos(sceneTime * 4.4) * 3.5).toFixed(2));
  const freezePop = hitDur
    ? easeOutBack(cueProgress(props, 'Dur', 0.42, 0.54, 0.42))
    : 0;

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-900 select-none">
      {/* Unified Ken Burns camera layer so the smartboard overlay stays glued to the board */}
      <div
        className="relative h-full w-full will-change-transform"
        style={{
          transform: `scale(${camScale}) translateX(${camX}%)`,
        }}
      >
        {/* Real AI-generated illustrated classroom backdrop */}
        <img
          src={videoAssetUrl('sunum-v4/scene01-classroom.webp')}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover"
        />

        {/* Floating bad slide aligned EXACTLY inside the blank smartboard screen */}
        <div
          className="absolute left-[19.4%] top-[17.7%] h-[44.4%] w-[44.3%] overflow-hidden rounded-lg border-[3px] border-rose-500/90 bg-gradient-to-br from-yellow-200 via-pink-200 to-lime-200 p-[2.2%] shadow-inner"
          style={{
            transform: hitDur ? 'scale(0.99)' : 'scale(1)',
            transition: 'transform 220ms ease-out',
          }}
        >
          {/* Chaotic clashing elements */}
          <div
            className="absolute left-[5%] top-[9%] -rotate-6 rounded-xl bg-rose-600 px-3 py-1 text-[1.9vw] font-black tracking-tight text-white shadow-md"
            style={{ transform: `translate(${wobbleX}px, ${wobbleY}px) rotate(-6deg)` }}
          >
            ÇEVRE KİRLİLİĞİ!!!
          </div>
          <div
            className="absolute right-[4%] top-[27%] rotate-3 rounded-lg bg-fuchsia-600 px-2.5 py-1 text-[0.9vw] font-bold text-yellow-200 shadow"
            style={{ transform: `translate(${-wobbleX * 0.7}px, ${wobbleY}px) rotate(3deg)` }}
          >
            çok uzun küçük okunmaz yazı...
          </div>
          <div className="absolute bottom-[20%] left-[5%] w-[60%] rounded-lg border-2 border-cyan-500 bg-white/80 p-2 text-[0.76vw] font-semibold leading-snug text-slate-800">
            Çöp atmayalım, geri dönüşüm yapalım, suları kirletmeyelim, havayı koruyalım, ağaç dikelim...
          </div>
          <div
            className="absolute bottom-[13%] right-[5%] rounded-full border-2 border-amber-800 bg-amber-400 px-2.5 py-1 text-[1.05vw] font-black text-slate-950 shadow-lg"
            style={{ transform: `translate(${wobbleX * 1.1}px, ${-wobbleY}px) rotate(-8deg)` }}
          >
            ⚡ EFEKT!
          </div>

          {/* Clean dark freeze scrim when narration hits "Dur!" */}
          {hitDur && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/76 p-3 text-center backdrop-blur-[3px]">
              <div
                className="flex flex-col items-center gap-2"
                style={{ transform: `scale(${0.75 + freezePop * 0.25})` }}
              >
                <span className="rounded-full bg-amber-400 px-4 py-1 text-[0.95vw] font-black uppercase tracking-wider text-slate-950 shadow">
                  DUR!
                </span>
                <h2 className="text-[1.9vw] font-black leading-tight text-white drop-shadow">
                  Bu karışıklığı nasıl düzeltiriz?
                </h2>
                {hitNext && (
                  <div className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-sky-500 px-3.5 py-1 text-[0.92vw] font-extrabold text-white shadow-lg">
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>Gel, sıfırdan yapalım!</span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtle atmospheric vignette for legibility */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/30 via-transparent to-slate-950/10" />

      {/* Top clean eyebrow */}
      {!thumbnail && (
        <div className="absolute left-[4.5%] top-[5%] z-10 inline-flex items-center gap-2 rounded-full border border-white/40 bg-slate-950/70 px-4 py-1.5 text-[1.05vw] font-bold text-white shadow-lg backdrop-blur-md">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
          <span>5. Sınıf • Bilişim Teknolojileri</span>
        </div>
      )}
    </div>
  );
}

/**
 * V4 Scene 02 — Gerçek illüstrasyonlu stüdyo + cam karşılaştırma kartları
 */
export function V4Scene02SunumVsDosya(props: PreviewSceneProps) {
  const { progress, sceneTime, isPlaying, thumbnail } = props;
  const hitSunum = hasReachedCue(props, 'sunum denir', 0.34);
  const hitDosya = hasReachedCue(props, 'sunum dosyası', 0.62);

  useCueSfx(hitSunum && !thumbnail, isPlaying, sceneTime, 'pop', 0.3, 1.0);
  useCueSfx(hitDosya && !thumbnail, isPlaying, sceneTime, 'pop', 0.32, 1.2);

  const camScale = thumbnail ? 1 : Number((1.03 + progress * 0.04).toFixed(4));
  const camX = thumbnail ? 0 : Number((1.2 - progress * 2.4).toFixed(2));
  const sunumPop = thumbnail ? 1 : easeOutBack(cueProgress(props, 'sunum denir', 0.32, 0.48, 0.45));
  const dosyaPop = thumbnail ? 1 : easeOutBack(cueProgress(props, 'sunum dosyası', 0.6, 0.76, 0.45));

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-900 select-none">
      <img
        src={videoAssetUrl('sunum-v4/scene02-split-studio.webp')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{
          transform: `scale(${camScale}) translateX(${camX}%)`,
        }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-slate-950/45 via-slate-950/15 to-slate-950/55" />

      {/* Title */}
      {!thumbnail && (
        <div className="absolute inset-x-0 top-[7%] text-center">
          <span className="inline-block rounded-full border border-white/30 bg-slate-950/55 px-4 py-1 text-[1vw] font-bold uppercase tracking-widest text-sky-200 backdrop-blur-md">
            Temel Kavram Ayrımı
          </span>
          <h2 className="mt-2 text-[2.8vw] font-black tracking-tight text-white drop-shadow-[0_4px_16px_rgba(0,0,0,0.45)]">
            Sunum mu, Sunum Dosyası mı?
          </h2>
        </div>
      )}

      {/* Two elevated glass cards floating with depth */}
      <div className="absolute inset-x-[6%] top-[28%] grid grid-cols-2 gap-[4%]">
        {/* Left: SUNUM */}
        <div
          className={`flex flex-col items-start rounded-3xl border-2 p-[7%] shadow-[0_24px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl transition-colors duration-300 ${
            hitSunum ? 'border-amber-300 bg-white/92' : 'border-white/50 bg-white/82'
          }`}
          style={{
            transform: `scale(${Number((0.94 + (hitSunum ? sunumPop * 0.06 : 0)).toFixed(3))})`,
          }}
        >
          <div className="flex w-full items-center justify-between">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg">
              <Presentation className="h-6 w-6" />
            </span>
            {hitSunum && (
              <span className="inline-flex items-center gap-1 rounded-full bg-sky-600 px-3 py-1 text-[0.9vw] font-black text-white shadow">
                <Check className="h-3.5 w-3.5" /> ANLATIM
              </span>
            )}
          </div>
          <h3 className="mt-5 text-[2.3vw] font-black text-slate-900">SUNUM</h3>
          <p className="mt-1 text-[1.25vw] font-semibold leading-snug text-slate-600">
            Slaytlar, görseller ve konuşmayla yapılan <span className="font-black text-sky-700">canlı anlatım süreci</span>.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['Konuşma', 'Slayt', 'İzleyici'].map((tag) => (
              <span key={tag} className="rounded-full bg-sky-100 px-3 py-1 text-[0.95vw] font-bold text-sky-800">
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Right: SUNUM DOSYASI */}
        <div
          className={`flex flex-col items-start rounded-3xl border-2 p-[7%] shadow-[0_24px_60px_rgba(15,23,42,0.35)] backdrop-blur-xl transition-colors duration-300 ${
            hitDosya ? 'border-teal-400 bg-white/94' : 'border-white/50 bg-white/82'
          }`}
          style={{
            transform: `scale(${Number((0.94 + (hitDosya ? dosyaPop * 0.06 : 0)).toFixed(3))})`,
          }}
        >
          <div className="flex w-full items-center justify-between">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-teal-500 to-emerald-600 text-white shadow-lg">
              <FileText className="h-6 w-6" />
            </span>
            {hitDosya && (
              <span className="inline-flex items-center gap-1 rounded-full bg-teal-600 px-3 py-1 text-[0.9vw] font-black text-white shadow">
                <Check className="h-3.5 w-3.5" /> .PPTX
              </span>
            )}
          </div>
          <h3 className="mt-5 text-[2.3vw] font-black text-slate-900">SUNUM DOSYASI</h3>
          <p className="mt-1 text-[1.25vw] font-semibold leading-snug text-slate-600">
            Bilgisayarda saklanan ve paylaşılabilen <span className="font-black text-teal-700">kayıtlı dijital dosya</span>.
          </p>
          <div className="mt-5 flex flex-wrap gap-2">
            {['.PPTX', '.ODP', 'Kaydet & Paylaş'].map((tag) => (
              <span key={tag} className="rounded-full bg-teal-100 px-3 py-1 text-[0.95vw] font-bold text-teal-800">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom punchy takeaway pill */}
      {!thumbnail && (
        <div className="absolute inset-x-0 bottom-[10%] flex justify-center">
          <div className="inline-flex items-center gap-3 rounded-full border border-white/25 bg-slate-950/75 px-6 py-2.5 text-[1.25vw] font-bold text-white shadow-xl backdrop-blur-md">
            <MonitorPlay className="h-5 w-5 text-sky-400" />
            <span>Biri canlı anlatım</span>
            <span className="text-slate-500">•</span>
            <FolderCheck className="h-5 w-5 text-teal-400" />
            <span>Diğeri kayıtlı dosya</span>
          </div>
        </div>
      )}
    </div>
  );
}

/**
 * V4 Scene 03 — İllüstrasyonlu çalışma alanı + canlı inşa edilen sunum uygulaması + gerçek eco illüstrasyon!
 */
export function V4Scene03CanliAtolye(props: PreviewSceneProps) {
  const { progress, sceneTime, isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'beş temel bölümü', fallbackProgress: 0.2 },
    { phrase: 'Uyumlu bir tema', fallbackProgress: 0.4 },
    { phrase: 'Görseli köşeden', fallbackProgress: 0.6 },
    { phrase: 'kaynakçayı ekleyip', fallbackProgress: 0.8 },
  ]);

  const activeStage = thumbnail ? 4 : stage;
  useStageSfx(activeStage, isPlaying && !thumbnail, sceneTime, 0.26);
  useCueSfx(activeStage >= 4 && !thumbnail, isPlaying, sceneTime, 'victory', 0.34);

  const camScale = thumbnail ? 1 : Number((1.01 + progress * 0.04).toFixed(4));
  const artPop = thumbnail
    ? 1
    : easeOutBack(cueProgress(props, 'Görseli köşeden', 0.58, 0.74, 0.55));
  const saveProgress = thumbnail
    ? 1
    : activeStage >= 4
      ? easeOutCubic(cueProgress(props, 'kaynakçayı ekleyip', 0.78, 0.96, 0.85))
      : 0;

  const pct = activeStage >= 4 ? Math.round(78 + saveProgress * 22) : Math.min(76, (activeStage + 1) * 19);
  const slides = ['Başlık', 'Giriş', 'Gelişme', 'Özet', 'Kaynakça'];

  return (
    <div className="relative h-full w-full overflow-hidden bg-slate-100 select-none">
      {/* Illustrated workspace backdrop with friendly student on bottom-left */}
      <img
        src={videoAssetUrl('sunum-v4/scene03-workshop-bg.webp')}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover will-change-transform"
        style={{ transform: `scale(${camScale})` }}
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-l from-slate-900/12 via-transparent to-transparent" />

      {/* Header floating cleanly top-right */}
      {!thumbnail && (
        <div className="absolute left-[27%] right-[4%] top-[4.5%] flex items-center justify-between">
          <div>
            <h2 className="text-[2.2vw] font-black tracking-tight text-slate-900 drop-shadow-[0_1px_0_rgba(255,255,255,0.85)]">
              Adım Adım Canlı Sunum
            </h2>
          </div>
          <div className="flex items-center gap-1.5">
            {['Plan', 'Bölüm', 'Tema', 'Görsel', 'Yedek'].map((lbl, idx) => {
              const done = activeStage >= idx;
              return (
                <span
                  key={lbl}
                  className={`rounded-full px-3 py-1 text-[0.88vw] font-extrabold transition-colors duration-200 ${
                    done
                      ? 'bg-teal-600 text-white shadow'
                      : 'bg-white/75 text-slate-500 backdrop-blur'
                  }`}
                >
                  {done ? `✓ ${lbl}` : lbl}
                </span>
              );
            })}
          </div>
        </div>
      )}

      {/* Real glass/elevated presentation app window */}
      <div className="absolute bottom-[9%] left-[27%] right-[4%] top-[14%] flex flex-col overflow-hidden rounded-3xl border border-slate-300/90 bg-white/95 shadow-[0_28px_70px_rgba(15,23,42,0.22)] backdrop-blur-xl">
        {/* Title bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-slate-100/90 px-4 py-2">
          <div className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full bg-rose-400" />
            <span className="h-3 w-3 rounded-full bg-amber-400" />
            <span className="h-3 w-3 rounded-full bg-emerald-400" />
          </div>
          <span className="text-[0.95vw] font-bold text-slate-700">Cevre_Bilinci_Sunumu.pptx</span>
          <span className="rounded-md bg-sky-600 px-2 py-0.5 text-[0.78vw] font-extrabold text-white">
            {activeStage <= 1 ? 'Giriş' : activeStage === 2 ? 'Tasarım' : activeStage === 3 ? 'Ekle' : 'Dosya'}
          </span>
        </div>

        {/* Body: Left mini slide rail + Live slide canvas */}
        <div className="flex min-h-0 flex-1">
          {/* Slide rail */}
          <div className="flex w-[19%] flex-col gap-2 border-r border-slate-200 bg-slate-50 p-2.5">
            {slides.map((s, idx) => {
              const ready = activeStage >= 1;
              const selected = idx === 2 || (activeStage === 0 && idx === 0);
              return (
                <div
                  key={s}
                  className={`flex flex-1 flex-col justify-center rounded-lg border px-2 transition-all duration-300 ${
                    selected
                      ? 'border-sky-500 bg-white shadow-sm ring-2 ring-sky-200'
                      : ready
                        ? 'border-slate-200 bg-white'
                        : 'border-dashed border-slate-300 bg-slate-100/60'
                  }`}
                >
                  <div className={`mb-1 h-1.5 w-full rounded-full ${activeStage >= 2 ? 'bg-gradient-to-r from-sky-500 to-teal-500' : ready ? 'bg-slate-300' : 'bg-slate-200'}`} />
                  <span className="truncate text-[0.82vw] font-bold text-slate-700">
                    {idx + 1}. {s}
                  </span>
                </div>
              );
            })}
          </div>

          {/* Main live slide canvas */}
          <div className="relative flex flex-1 flex-col justify-between p-[3.5%]">
            <div
              className={`relative flex flex-1 flex-col overflow-hidden rounded-2xl border-2 transition-all duration-300 ${
                activeStage >= 2 ? 'border-sky-400 bg-white shadow-md' : 'border-dashed border-slate-300 bg-slate-50'
              }`}
            >
              {/* Theme header bar */}
              <div
                className={`px-5 py-3 transition-all duration-300 ${
                  activeStage >= 2
                    ? 'bg-gradient-to-r from-sky-600 to-teal-500 text-white'
                    : 'bg-slate-200/70 text-slate-500'
                }`}
              >
                <div className="text-[1.75vw] font-black tracking-tight">
                  {activeStage >= 2 ? 'Temiz Bir Çevre İçin' : 'Taslak Başlık Alanı'}
                </div>
              </div>

              {/* Content area: bullet lines + REAL AI Eco Illustration with 1:1 crop handles! */}
              <div className="flex flex-1 items-center gap-[4%] p-[4%]">
                <div className="flex flex-1 flex-col gap-3">
                  {[
                    { text: '5 Bölüm: düzenli ve net akış', done: activeStage >= 1 },
                    { text: 'Yüksek kontrastlı okunaklı yazı', done: activeStage >= 2 },
                    { text: 'Ölçülü, dikkat dağıtmayan efekt', done: activeStage >= 3 },
                  ].map((row) => (
                    <div key={row.text} className="flex items-center gap-2.5">
                      <span
                        className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-black text-white ${
                          row.done ? 'bg-teal-500' : 'bg-slate-300'
                        }`}
                      >
                        {row.done ? '✓' : '•'}
                      </span>
                      <span className="text-[1.2vw] font-bold text-slate-800">{row.text}</span>
                    </div>
                  ))}
                </div>

                {/* Real generated eco-slide artwork with interactive corner resize handles */}
                <div
                  className="relative aspect-square w-[34%] shrink-0"
                  style={{
                    transform: `scale(${Number((activeStage >= 3 ? 0.72 + artPop * 0.28 : 0.85).toFixed(3))})`,
                    opacity: activeStage >= 3 ? 1 : 0.28,
                    transition: 'opacity 250ms ease',
                  }}
                >
                  <svg
                    viewBox="0 0 240 240"
                    className="h-full w-full rounded-xl shadow-lg ring-2 ring-teal-500"
                    aria-label="Temiz çevre illüstrasyonu"
                  >
                    <defs>
                      <linearGradient id="ecoSkyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                        <stop offset="0%" stopColor="#38BDF8" />
                        <stop offset="65%" stopColor="#BAE6FD" />
                        <stop offset="100%" stopColor="#ECFDF5" />
                      </linearGradient>
                      <linearGradient id="ecoGlobeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#34D399" />
                        <stop offset="55%" stopColor="#10B981" />
                        <stop offset="100%" stopColor="#047857" />
                      </linearGradient>
                    </defs>
                    <rect width="240" height="240" fill="url(#ecoSkyGrad)" />
                    {/* Sun & soft rays */}
                    <circle cx="190" cy="48" r="24" fill="#FDE047" />
                    <circle cx="190" cy="48" r="36" fill="#FDE047" opacity="0.28" />
                    {/* Soft clouds */}
                    <g fill="#FFFFFF" opacity="0.92">
                      <ellipse cx="62" cy="54" rx="28" ry="12" />
                      <circle cx="50" cy="48" r="13" />
                      <circle cx="68" cy="44" r="15" />
                      <ellipse cx="144" cy="86" rx="22" ry="9" />
                      <circle cx="136" cy="80" r="10" />
                    </g>
                    {/* Winding clean river behind hill */}
                    <circle cx="120" cy="216" r="118" fill="url(#ecoGlobeGrad)" />
                    <path d="M98,108 Q128,154 92,190 T132,240 L166,240 Q126,188 152,148 Q138,116 122,102 Z" fill="#38BDF8" opacity="0.88" />
                    {/* Stylized pine trees */}
                    <g fill="#065F46">
                      <polygon points="56,118 42,148 70,148" />
                      <polygon points="56,102 45,128 67,128" />
                      <polygon points="84,108 72,136 96,136" />
                    </g>
                    {/* Sleek white wind turbine */}
                    <g transform="translate(174, 118)">
                      <rect x="-2.5" y="0" width="5" height="44" fill="#F8FAFC" />
                      <g fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1">
                        <path d="M0,0 L-4,-28 L4,-18 Z" />
                        <path d="M0,0 L26,12 L14,16 Z" />
                        <path d="M0,0 L-22,14 L-12,4 Z" />
                        <circle r="4" fill="#0EA5E9" stroke="#FFFFFF" />
                      </g>
                    </g>
                  </svg>
                  {activeStage >= 3 && (
                    <>
                      <span className="absolute -left-1.5 -top-1.5 h-3.5 w-3.5 rounded-sm border-2 border-sky-600 bg-white shadow" />
                      <span className="absolute -right-1.5 -top-1.5 h-3.5 w-3.5 rounded-sm border-2 border-sky-600 bg-white shadow" />
                      <span className="absolute -bottom-1.5 -left-1.5 h-3.5 w-3.5 rounded-sm border-2 border-sky-600 bg-white shadow" />
                      <span className="absolute -bottom-1.5 -right-1.5 h-3.5 w-3.5 rounded-sm border-2 border-sky-600 bg-white shadow" />
                      <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 rounded-full bg-teal-600 px-2.5 py-0.5 text-[0.78vw] font-black text-white shadow">
                        1:1 Oran
                      </span>
                    </>
                  )}
                </div>
              </div>

              {/* Footer bibliography bar */}
              <div
                className={`flex items-center gap-2 border-t px-4 py-1.5 text-[0.88vw] font-bold transition-colors ${
                  activeStage >= 4
                    ? 'border-teal-200 bg-teal-50 text-teal-800'
                    : 'border-slate-200 bg-slate-50 text-slate-400'
                }`}
              >
                <ShieldCheck className="h-4 w-4 shrink-0" />
                <span>
                  {activeStage >= 4
                    ? 'Kaynakça eklendi • Değerlendirme ölçütleri onaylandı'
                    : 'Kaynakça ve değerlendirme alanı'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom live save/backup progress bar */}
        <div
          className={`flex items-center gap-4 border-t px-4 py-2.5 transition-colors duration-300 ${
            activeStage >= 4 ? 'border-emerald-200 bg-emerald-50' : 'border-slate-200 bg-slate-100'
          }`}
        >
          <span className={`text-[0.95vw] font-black ${activeStage >= 4 ? 'text-emerald-700' : 'text-slate-700'}`}>
            {activeStage >= 4 ? '✓ Kaydedildi ve Yedeklendi (.PPTX)' : 'Çalışma İlerlemesi'}
          </span>
          <div className="h-2.5 flex-1 overflow-hidden rounded-full bg-slate-300/80">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                activeStage >= 4 ? 'bg-emerald-500' : 'bg-sky-500'
              }`}
              style={{ width: `${pct}%` }}
            />
          </div>
          <span className="w-12 text-right font-mono text-[0.95vw] font-black text-slate-800">%{pct}</span>
        </div>
      </div>
    </div>
  );
}
