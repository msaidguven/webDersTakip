'use client';

import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  FlaskConical,
  Image as ImageIcon,
  Languages,
  Laptop,
  MessageSquare,
  Mic,
  Smartphone,
  Sparkles,
  Tablet,
  User,
  Volume2,
  Wifi,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  createAudioCueClock,
  ScanRevealBox,
  TypewriterText,
} from '../../kit';
import { clamp01, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import {
  AIG_COLORS,
  BilisimStage,
  CueReveal,
  PioneerPortraitCard,
  r2,
  useSceneSfx,
} from './shared';

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 1 – Bir Uygulama Nasıl Akıllı Olur?
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene01OpeningQuestion(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tPrompt = clock.cueTime('Bir tablete bir cümle yazdığını', 0.04);
  const tImage = clock.cueTime('istediğin resmin ekranda belirdiğini', 0.24);
  const tVoice = clock.cueTime('konuşmanı yazıya dönüştürebiliyor', 0.52);
  const tDiff = clock.cueTime('farklı görevleri yerine getirmek', 0.78);

  const pType = clock.windowProgress(tPrompt, 2.2);
  const pImage = clock.windowProgress(tImage, 1.8);
  const showVoice = hasReachedCue(props, 'konuşmanı yazıya dönüştürebiliyor', 0.50);
  const pVoice = clock.windowProgress(tVoice, 1.6);
  const showDiff = hasReachedCue(props, 'farklı görevleri yerine getirmek', 0.76);
  const pDiff = clock.windowProgress(tDiff, 1.0);

  useSceneSfx(pImage > 0.1, props.isPlaying, 'soft-pop', 0.16, 1.1);
  useSceneSfx(showVoice, props.isPlaying, 'whoosh', 0.16, 1.0);
  useSceneSfx(showDiff, props.isPlaying, 'correct', 0.15, 1.0);

  const barHeights = [22, 42, 58, 34, 64, 48, 28, 52, 38];
  const shift = easeOutCubic(pDiff) * 14;

  return (
    <BilisimStage
      ariaLabel="Bir uygulama nasıl akıllı olur? Tablet üzerinde görsel oluşturma ve ses-metin dönüşümü"
      title="Bir Uygulama Nasıl Akıllı Olur?"
      rightTag="Merak Sorusu"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.6}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4 min-h-0">
        {/* Main two-app showcase */}
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* App 1: Tablet Prompt -> Image */}
          <div
            className="col-span-7 min-h-0 flex flex-col rounded-[28px] bg-white border-4 border-slate-800 shadow-lg overflow-hidden"
            style={{ transform: `translate3d(${r2(-shift)}px, 0, 0)` }}
          >
            {/* Tablet top bar */}
            <div className="px-5 py-2.5 bg-slate-100 border-b border-slate-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400" />
                <span className="w-3 h-3 rounded-full bg-amber-400" />
                <span className="w-3 h-3 rounded-full bg-emerald-400" />
                <span className="ml-2 text-[18px] font-extrabold text-slate-700">
                  Görsel Oluşturma Uygulaması
                </span>
              </div>
              <span className="px-3 py-0.5 rounded-full bg-sky-100 text-sky-800 text-[16px] font-bold">
                Görsel oluşturma
              </span>
            </div>

            {/* Tablet interior */}
            <div className="flex-1 min-h-0 p-5 flex flex-col gap-4 bg-gradient-to-br from-sky-50/70 to-white">
              {/* Prompt bar */}
              <div className="px-4 py-3 rounded-2xl bg-white border-2 border-sky-300 shadow-sm flex items-center gap-3 shrink-0">
                <Sparkles className="w-6 h-6 text-sky-600 shrink-0" />
                <span className="text-[22px] font-bold text-slate-900">
                  <TypewriterText
                    text="Bir kedinin resmini oluştur."
                    progress={props.thumbnail ? 1 : pType}
                    minChars={6}
                    caretClassName="inline-block w-[3px] h-[22px] bg-sky-600 ml-0.5 align-middle"
                  />
                </span>
              </div>

              {/* Generated image canvas (clean schematic preview, zero clipart) */}
              <ScanRevealBox
                progress={props.thumbnail ? 1 : pImage}
                scanColor={AIG_COLORS.blue}
                className="relative flex-1 min-h-0 rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/60 overflow-hidden"
                placeholder={
                  <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-sky-800">
                    <ImageIcon className="w-14 h-14 opacity-70" />
                    <span className="text-[20px] font-bold">Görsel hazırlanıyor…</span>
                  </div>
                }
              >
                <div className="w-full h-full bg-gradient-to-br from-amber-50 via-sky-50 to-indigo-50 flex items-center justify-center gap-6 px-6">
                  <div className="w-[152px] h-[152px] rounded-3xl bg-white border-2 border-amber-300 shadow-md flex flex-col items-center justify-center gap-2 shrink-0">
                    <svg viewBox="0 0 120 120" className="w-24 h-24" aria-hidden="true">
                      <circle cx="60" cy="64" r="34" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" />
                      <polygon points="34,42 28,16 50,32" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
                      <polygon points="86,42 92,16 70,32" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
                      <circle cx="48" cy="58" r="4.5" fill="#0F172A" />
                      <circle cx="72" cy="58" r="4.5" fill="#0F172A" />
                      <polygon points="56,68 64,68 60,74" fill="#EA580C" />
                      <line x1="20" y1="68" x2="40" y2="70" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="22" y1="78" x2="40" y2="76" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="80" y1="70" x2="100" y2="68" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
                      <line x1="80" y1="76" x2="98" y2="78" stroke="#78350F" strokeWidth="2.5" strokeLinecap="round" />
                    </svg>
                    <span className="text-[16px] font-extrabold text-amber-900">Çıktı: Görsel</span>
                  </div>
                  <div className="flex flex-col gap-2">
                    <span className="inline-flex items-center gap-2 text-[20px] font-extrabold text-emerald-800">
                      <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                      Resim ekranda belirdi
                    </span>
                    <span className="text-[18px] font-semibold text-slate-600">
                      Girdi: Yazılı cümle → Çıktı: Görsel
                    </span>
                  </div>
                </div>
              </ScanRevealBox>
            </div>
          </div>

          {/* App 2: Voice -> Text */}
          <div
            className="col-span-5 min-h-0 flex flex-col"
            style={{ transform: `translate3d(${r2(shift)}px, 0, 0)` }}
          >
            <CueReveal visible={props.thumbnail || showVoice} progress={props.thumbnail ? 1 : pVoice} className="h-full min-h-0">
              <div className="h-full min-h-0 flex flex-col rounded-[28px] bg-white border-2 border-teal-300 shadow-lg overflow-hidden">
                <div className="px-5 py-2.5 bg-teal-50 border-b border-teal-200 flex items-center justify-between shrink-0">
                  <div className="flex items-center gap-2">
                    <Mic className="w-5 h-5 text-teal-700" />
                    <span className="text-[18px] font-extrabold text-teal-900">
                      Ses ve Metin Uygulaması
                    </span>
                  </div>
                  <span className="px-3 py-0.5 rounded-full bg-white border border-teal-200 text-teal-800 text-[16px] font-bold">
                    Ses ve metin
                  </span>
                </div>

                <div className="flex-1 min-h-0 p-5 flex flex-col justify-center gap-5">
                  {/* Sound wave visualizer */}
                  <div className="h-[112px] rounded-2xl bg-teal-50/70 border border-teal-200 flex items-center justify-center gap-2 px-4 shrink-0">
                    {barHeights.map((base, idx) => {
                      const wave = Math.abs(
                        Number(Math.sin(props.sceneTime * 4 + idx * 0.7).toFixed(2))
                      );
                      const h = Number((18 + base * (0.45 + 0.55 * wave)).toFixed(1));
                      return (
                        <div
                          key={idx}
                          className="w-3 rounded-full bg-teal-600"
                          style={{ height: `${h}px` }}
                        />
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-center">
                    <div className="px-4 py-1.5 rounded-full bg-slate-100 border border-slate-200 inline-flex items-center gap-2 text-[18px] font-bold text-slate-700">
                      <Volume2 className="w-5 h-5 text-teal-600" />
                      <span>Konuşma → Yazıya dönüşür</span>
                    </div>
                  </div>

                  {/* Transcribed text output */}
                  <div className="p-4 rounded-2xl bg-white border-2 border-teal-300 shadow-sm">
                    <div className="text-[16px] font-bold text-teal-700 mb-1">Metin Çıktısı</div>
                    <p className="text-[22px] font-extrabold text-slate-900">
                      “Bugün hava çok güzel.”
                    </p>
                  </div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Bottom key insight strip */}
        <CueReveal visible={props.thumbnail || showDiff} progress={props.thumbnail ? 1 : pDiff} className="shrink-0">
          <div className="px-6 py-3 rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center gap-3 shadow-sm">
            <Sparkles className="w-6 h-6 text-sky-700 shrink-0" />
            <span className="text-[21px] font-extrabold text-sky-950">
              Aynı işi yapmıyorlar: Her yapay zekâ aracı farklı bir görev için geliştirilir.
            </span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 2 – Yapay Zekâ Araçları Nedir?
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene02Definition(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const items = [
    {
      id: 'text',
      label: 'Metin',
      desc: 'Yazı oluşturma',
      phrase: 'metin',
      fallback: 0.08,
      x: 150,
      y: 120,
      color: '#0284C7',
      bg: '#E0F2FE',
      Icon: FileText,
    },
    {
      id: 'image',
      label: 'Görsel',
      desc: 'Resim üretme',
      phrase: 'görsel',
      fallback: 0.16,
      x: 1010,
      y: 120,
      color: '#7C3AED',
      bg: '#EDE9FE',
      Icon: ImageIcon,
    },
    {
      id: 'audio',
      label: 'Ses',
      desc: 'Ses işleme',
      phrase: 'ses',
      fallback: 0.24,
      x: 90,
      y: 280,
      color: '#0D9488',
      bg: '#CCFBF1',
      Icon: Mic,
    },
    {
      id: 'translate',
      label: 'Çeviri',
      desc: 'Diller arası geçiş',
      phrase: 'çeviri',
      fallback: 0.34,
      x: 1070,
      y: 280,
      color: '#D97706',
      bg: '#FEF3C7',
      Icon: Languages,
    },
    {
      id: 'data',
      label: 'Veri analizi',
      desc: 'Grafik & yorum',
      phrase: 'veri analizi',
      fallback: 0.44,
      x: 580,
      y: 350,
      color: '#059669',
      bg: '#D1FAE5',
      Icon: BarChart3,
    },
  ];

  const showDevices = hasReachedCue(
    props,
    'bilgisayar, tablet veya telefon',
    0.60
  );
  const pDevices = clock.windowProgress(
    clock.cueTime('bilgisayar, tablet veya telefon', 0.60),
    1.5
  );

  useSceneSfx(showDevices, props.isPlaying, 'soft-pop', 0.16, 1.0);

  const hubX = 640;
  const hubY = 230;
  const cardCenters: Record<string, [number, number]> = {
    text: [280, 172],
    image: [1000, 172],
    audio: [220, 326],
    translate: [1060, 326],
    data: [640, 376],
  };

  return (
    <BilisimStage
      ariaLabel="Yapay zekâ araçları nedir? Beş temel kullanım alanı ve cihaz bağlantıları"
      title="Yapay Zekâ Araçları Nedir?"
      rightTag="Temel Kavram"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[92px] flex flex-col gap-3 min-h-0">
        {/* Network Canvas */}
        <div className="relative flex-1 min-h-0 rounded-3xl bg-white/85 border-2 border-slate-200 shadow-sm overflow-hidden">
          <svg viewBox="0 0 1168 410" className="absolute inset-0 w-full h-full" aria-hidden="true">
            {items.map((item) => {
              const tStart = clock.cueTime(item.phrase, item.fallback);
              const lineP = props.thumbnail ? 1 : clock.windowProgress(tStart, 1.2);
              const [cx, cy] = cardCenters[item.id];
              return (
                <AnimatedFlowLine
                  key={item.id}
                  x1={584}
                  y1={192}
                  x2={cx - 56}
                  y2={cy - 18}
                  progress={lineP}
                  color={item.color}
                  trackColor="#CBD5E1"
                  keepDotAtEnd
                />
              );
            })}
          </svg>

          {/* Center AI Hub (always visible at t=0) */}
          <div
            className="absolute left-1/2 -translate-x-1/2 top-[130px] w-[220px] px-5 py-4 rounded-3xl bg-sky-600 text-white shadow-lg border-4 border-sky-200 flex flex-col items-center gap-1.5 z-10"
          >
            <Cpu className="w-10 h-10" />
            <span className="text-[22px] font-black tracking-tight">Yapay Zekâ</span>
            <span className="text-[16px] font-semibold text-sky-100">Dijital Yardımcılar</span>
          </div>

          {/* 5 tool nodes */}
          {items.map((item, idx) => {
            const active =
              props.thumbnail ||
              hasReachedCue(props, item.phrase, item.fallback);
            const tStart = clock.cueTime(item.phrase, item.fallback);
            const p = props.thumbnail ? 1 : clock.windowProgress(tStart, 0.9);
            const Icon = item.Icon;
            const posClass =
              idx === 0
                ? 'left-[40px] top-[34px]'
                : idx === 1
                  ? 'right-[40px] top-[34px]'
                  : idx === 2
                    ? 'left-[40px] top-[200px]'
                    : idx === 3
                      ? 'right-[40px] top-[200px]'
                      : 'left-1/2 -translate-x-1/2 bottom-[22px]';

            return (
              <div
                key={item.id}
                className={`absolute ${posClass} z-10 w-[268px]`}
                style={{
                  opacity: active ? Math.max(0.25, p) : 0.2,
                  transform: `translate3d(0, ${r2((1 - p) * 10)}px, 0)`,
                }}
              >
                <div
                  className="px-4 py-3 rounded-2xl bg-white border-2 shadow-sm flex items-center gap-3"
                  style={{ borderColor: active ? item.color : '#CBD5E1' }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: item.bg, color: item.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[20px] font-extrabold text-slate-900 leading-tight">
                      {item.label}
                    </div>
                    <div className="text-[16px] font-semibold text-slate-600 truncate">
                      {item.desc}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Devices strip */}
        <CueReveal visible={props.thumbnail || showDevices} progress={props.thumbnail ? 1 : pDevices} className="shrink-0">
          <div className="px-6 py-3 rounded-2xl bg-white border-2 border-sky-200 shadow-sm flex items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-[20px] font-extrabold text-sky-900">
              <Wifi className="w-6 h-6 text-sky-600" />
              <span>İnternet bağlantısıyla kullanılır:</span>
            </div>
            <div className="flex items-center gap-5">
              {[
                { label: 'Bilgisayar', Icon: Laptop },
                { label: 'Tablet', Icon: Tablet },
                { label: 'Telefon', Icon: Smartphone },
              ].map(({ label, Icon }) => (
                <div
                  key={label}
                  className="px-4 py-1.5 rounded-xl bg-sky-50 border border-sky-200 flex items-center gap-2 text-[19px] font-bold text-slate-900"
                >
                  <Icon className="w-5 h-5 text-sky-700" />
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 3 – Teknoloji Başka, Araç Başka!
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene03TechVsTool(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const showTool = hasReachedCue(
    props,
    'doğrudan kullandığı uygulamalar',
    0.42
  );
  const pTool = clock.windowProgress(clock.cueTime('doğrudan kullandığı uygulamalar', 0.42), 1.3);
  const focusTech = hasReachedCue(props, 'Yani teknoloji', 0.65);
  const focusTool = hasReachedCue(props, 'araç ise', 0.80);

  useSceneSfx(showTool, props.isPlaying, 'whoosh', 0.16, 1.0);
  useSceneSfx(focusTech, props.isPlaying, 'soft-pop', 0.15, 0.95);
  useSceneSfx(focusTool, props.isPlaying, 'soft-pop', 0.15, 1.15);

  const linkP = props.thumbnail
    ? 1
    : clock.windowProgress(clock.cueTime('doğrudan kullandığı uygulamalar', 0.42), 1.6);

  return (
    <BilisimStage
      ariaLabel="Teknoloji başka, araç başka: Altyapı ile uygulama karşılaştırması"
      title="Teknoloji Başka, Araç Başka!"
      rightTag="Ana Kavram Ayrımı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {/* LEFT: Technology (Infrastructure) */}
        <div
          className="col-span-5 min-h-0 flex flex-col rounded-3xl bg-white border-4 shadow-md overflow-hidden"
          style={{
            borderColor: focusTech && !focusTool ? AIG_COLORS.indigo : '#CBD5E1',
          }}
        >
          <div className="px-5 py-3 bg-blue-50 border-b border-blue-200 flex items-center justify-between shrink-0">
            <span className="text-[22px] font-black text-blue-950">Yapay Zekâ Teknolojisi</span>
            <span className="px-3 py-0.5 rounded-full bg-blue-600 text-white text-[16px] font-bold">
              Altyapı
            </span>
          </div>
          <div className="flex-1 min-h-0 p-4 flex flex-col items-center justify-center gap-3">
            <svg viewBox="0 0 380 260" className="w-full h-[250px]" aria-hidden="true">
              {/* Background grid nodes */}
              <AnimatedFlowLine x1={70} y1={60} x2={190} y2={130} progress={props.thumbnail ? 1 : clamp01(props.progress * 3)} color="#2563EB" keepDotAtEnd />
              <AnimatedFlowLine x1={70} y1={130} x2={190} y2={130} progress={props.thumbnail ? 1 : clamp01(props.progress * 2.8)} color="#2563EB" keepDotAtEnd />
              <AnimatedFlowLine x1={70} y1={200} x2={190} y2={130} progress={props.thumbnail ? 1 : clamp01(props.progress * 2.5)} color="#2563EB" keepDotAtEnd />
              <AnimatedFlowLine x1={190} y1={130} x2={310} y2={85} progress={props.thumbnail ? 1 : clamp01(props.progress * 2.3)} color="#0284C7" keepDotAtEnd />
              <AnimatedFlowLine x1={190} y1={130} x2={310} y2={175} progress={props.thumbnail ? 1 : clamp01(props.progress * 2.1)} color="#0284C7" keepDotAtEnd />

              {[
                [70, 60, 'Veri'],
                [70, 130, 'Veri'],
                [70, 200, 'Veri'],
              ].map(([x, y, lbl], i) => (
                <g key={i}>
                  <circle cx={Number(x)} cy={Number(y)} r="28" fill="#DBEAFE" stroke="#2563EB" strokeWidth="3" />
                  <text x={Number(x)} y={Number(y) + 6} textAnchor="middle" fill="#1E3A8A" fontSize="15" fontWeight="800">
                    {lbl}
                  </text>
                </g>
              ))}
              <circle cx="190" cy="130" r="40" fill="#2563EB" stroke="#93C5FD" strokeWidth="5" />
              <text x="190" y="136" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="800">
                Model
              </text>
              {[
                [310, 85, 'İşlem'],
                [310, 175, 'Yapı'],
              ].map(([x, y, lbl], i) => (
                <g key={i}>
                  <circle cx={Number(x)} cy={Number(y)} r="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
                  <text x={Number(x)} y={Number(y) + 6} textAnchor="middle" fill="#0C4A6E" fontSize="15" fontWeight="800">
                    {lbl}
                  </text>
                </g>
              ))}
            </svg>
            <p className="text-[19px] font-bold text-slate-700 text-center leading-snug">
              Sistemin arka planda nasıl çalıştığını sağlayan temel yapıdır.
            </p>
          </div>
        </div>

        {/* CENTER: Transformation Connector */}
        <div className="col-span-2 min-h-0 flex flex-col items-center justify-center gap-2">
          <div className="w-full h-[6px] rounded-full bg-slate-200 overflow-hidden">
            <div
              className="h-full bg-sky-600 rounded-full"
              style={{ width: `${Math.round(linkP * 100)}%` }}
            />
          </div>
          <div className="w-12 h-12 rounded-full bg-sky-100 border-2 border-sky-400 flex items-center justify-center text-sky-800 shadow-sm">
            <ArrowRight className="w-6 h-6" />
          </div>
          <span className="text-[16px] font-extrabold text-sky-900 text-center leading-tight">
            Altyapı üzerine kurulur
          </span>
        </div>

        {/* RIGHT: Tool (Application) */}
        <div
          className="col-span-5 min-h-0 flex flex-col rounded-3xl bg-white border-4 shadow-md overflow-hidden"
          style={{
            borderColor: focusTool ? AIG_COLORS.teal : '#CBD5E1',
            opacity: props.thumbnail || showTool ? Math.max(0.35, pTool) : 0.3,
          }}
        >
          <div className="px-5 py-3 bg-teal-50 border-b border-teal-200 flex items-center justify-between shrink-0">
            <span className="text-[22px] font-black text-teal-950">Yapay Zekâ Aracı</span>
            <span className="px-3 py-0.5 rounded-full bg-teal-600 text-white text-[16px] font-bold">
              Uygulama
            </span>
          </div>
          <div className="flex-1 min-h-0 p-5 flex flex-col justify-center gap-4">
            {/* Clean mock app UI */}
            <div className="rounded-2xl border-2 border-slate-200 bg-slate-50 p-4 flex flex-col gap-3">
              <div className="flex items-center gap-2 text-[17px] font-bold text-slate-700">
                <MessageSquare className="w-5 h-5 text-teal-600" />
                <span>Kullanıcı Arayüzü</span>
              </div>
              <div className="px-3 py-2.5 rounded-xl bg-white border border-slate-300 text-[18px] font-semibold text-slate-800">
                Metni kısaca özetle…
              </div>
              <div className="self-end px-4 py-1.5 rounded-xl bg-teal-600 text-white text-[17px] font-bold">
                Oluştur
              </div>
              <div className="px-3 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-[17px] font-bold text-emerald-900">
                Sonuç: Hazır özet metni
              </div>
            </div>
            <p className="text-[19px] font-bold text-slate-700 text-center leading-snug">
              Kullanıcının doğrudan kullanıp belirli bir işi yaptığı programdır.
            </p>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 4 – Yapay Zekâ Sistemleri Nasıl Ortaya Çıkar?
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene04SystemDevelopment(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const steps = [
    {
      id: 'data',
      num: '1',
      title: 'Veriyi seç',
      desc: 'Uygun veriler insan eliyle toplanır ve ayrılır.',
      phrase: 'verileri seçer',
      fallback: 0.16,
      color: '#0284C7',
      bg: '#E0F2FE',
      Icon: Database,
    },
    {
      id: 'design',
      num: '2',
      title: 'Modeli tasarla',
      desc: 'Verilerin işleneceği yapı oluşturulur.',
      phrase: 'modelini tasarlar',
      fallback: 0.36,
      color: '#7C3AED',
      bg: '#EDE9FE',
      Icon: Cpu,
    },
    {
      id: 'train',
      num: '3',
      title: 'Eğit',
      desc: 'Model seçilen verilerle aşamalı öğrenir.',
      phrase: 'modeli eğitir',
      fallback: 0.54,
      color: '#D97706',
      bg: '#FEF3C7',
      Icon: Sparkles,
    },
    {
      id: 'test',
      num: '4',
      title: 'Sına',
      desc: 'Sonuçlar test edilip kontrol edilir.',
      phrase: 'son olarak sınar',
      fallback: 0.72,
      color: '#059669',
      bg: '#D1FAE5',
      Icon: FlaskConical,
    },
  ];

  const showComplete = hasReachedCue(
    props,
    'sistemli çalışmaları sayesinde',
    0.84
  );
  const pComplete = clock.windowProgress(clock.cueTime('sistemli çalışmaları sayesinde', 0.84), 1.2);
  useSceneSfx(showComplete, props.isPlaying, 'correct', 0.18, 1.0);

  return (
    <BilisimStage
      ariaLabel="Yapay zekâ sistemleri nasıl ortaya çıkar? Dört aşamalı geliştirme süreci"
      title="Yapay Zekâ Sistemleri Nasıl Ortaya Çıkar?"
      rightTag="Süreç Anlatımı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[140px] left-[56px] right-[56px] bottom-[98px] flex flex-col justify-center gap-6 min-h-0">
        {/* 4-Step Pipeline */}
        <div className="grid grid-cols-4 grid-rows-[minmax(0,1fr)] gap-5 h-[310px] min-h-0">
          {steps.map((step, idx) => {
            const active =
              idx === 0 ||
              props.thumbnail ||
              hasReachedCue(props, step.phrase, step.fallback);
            const p =
              idx === 0 || props.thumbnail
                ? 1
                : clock.windowProgress(clock.cueTime(step.phrase, step.fallback), 1.0);
            const Icon = step.Icon;
            return (
              <div
                key={step.id}
                className="relative min-h-0 flex flex-col rounded-3xl bg-white border-3 shadow-md p-5 justify-between overflow-hidden"
                style={{
                  borderWidth: '3px',
                  borderColor: active ? step.color : '#CBD5E1',
                  opacity: active ? Math.max(0.4, p) : 0.28,
                  transform: `translate3d(0, ${r2((1 - p) * 14)}px, 0)`,
                }}
              >
                <div className="flex items-center justify-between">
                  <span
                    className="w-10 h-10 rounded-full text-white text-[20px] font-black flex items-center justify-center"
                    style={{ backgroundColor: step.color }}
                  >
                    {step.num}
                  </span>
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{ backgroundColor: step.bg, color: step.color }}
                  >
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div>
                  <h3 className="text-[26px] font-black text-slate-900 leading-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[18px] font-semibold text-slate-600 leading-snug">
                    {step.desc}
                  </p>
                </div>
                {/* Progress bar inside card */}
                <div className="rounded-full bg-slate-100 overflow-hidden" style={{ height: 10 }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${Math.round((active ? p : 0) * 100)}%`,
                      backgroundColor: step.color,
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Connector arrows row */}
        <div className="grid grid-cols-3 gap-5 px-28 shrink-0">
          {steps.slice(0, 3).map((step, idx) => {
            const nextStep = steps[idx + 1];
            const active =
              props.thumbnail ||
              hasReachedCue(props, nextStep.phrase, nextStep.fallback);
            return (
              <div key={step.id} className="flex items-center justify-center gap-2">
                <div
                  className="flex-1 h-1.5 rounded-full"
                  style={{ backgroundColor: active ? nextStep.color : '#CBD5E1' }}
                />
                <ArrowRight
                  className="w-6 h-6 shrink-0"
                  style={{ color: active ? nextStep.color : '#94A3B8' }}
                />
              </div>
            );
          })}
        </div>

        {/* Bottom outcome band */}
        <CueReveal visible={props.thumbnail || showComplete} progress={props.thumbnail ? 1 : pComplete} className="shrink-0">
          <div className="px-6 py-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 shadow-sm flex items-center justify-center gap-3">
            <CheckCircle2 className="w-7 h-7 text-emerald-700 shrink-0" />
            <span className="text-[22px] font-extrabold text-emerald-950">
              Sistemli insan çalışması → Yapay zekâ teknolojisi geliştirilir
            </span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 5 – Alan Turing: Makineler Düşünebilir mi? (1950)
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene05AlanTuring(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const show1950 = hasReachedCue(props, '1950 yılında', 0.32);
  const showQ = hasReachedCue(
    props,
    'makinelerin düşünüp düşünemeyeceği',
    0.45
  );
  const showGame = hasReachedCue(
    props,
    'taklit oyunu fikrini geliştirdi',
    0.62
  );
  const pGame = clock.windowProgress(clock.cueTime('taklit oyunu fikrini geliştirdi', 0.62), 1.4);

  useSceneSfx(show1950, props.isPlaying, 'soft-pop', 0.16, 1.0);
  useSceneSfx(showGame, props.isPlaying, 'tick', 0.15, 1.1);

  return (
    <BilisimStage
      ariaLabel="Alan Turing 1950: Makineler düşünebilir mi ve taklit oyunu"
      title="Alan Turing: Makineler Düşünebilir mi?"
      rightTag="1950"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4 min-h-0">
        {/* Top Main Row */}
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <div className="col-span-4 min-h-0">
            <PioneerPortraitCard
              src={videoAssetUrl('yapay-zeka-araclari-ve-gelisimi/alan-turing.jpg')}
              alt="Alan Turing tarihî portresi"
              name="Alan Turing"
              years="1950"
              role="Bilgisayar bilimi öncüsü"
              objectPosition="top"
            />
          </div>

          <div className="col-span-8 min-h-0 flex flex-col justify-center gap-4">
            {/* Core Question */}
            <div
              className="p-5 rounded-3xl bg-white border-2 border-sky-300 shadow-sm"
              style={{ opacity: props.thumbnail || showQ ? 1 : 0.9 }}
            >
              <div className="text-[16px] font-extrabold uppercase tracking-wider text-sky-700 mb-1">
                1950 Yılında Ortaya Atılan Soru
              </div>
              <p className="text-[32px] font-black text-slate-900 leading-tight">
                “Makineler düşünebilir mi?”
              </p>
            </div>

            {/* Imitation Game Simulation */}
            <CueReveal visible={props.thumbnail || showGame} progress={props.thumbnail ? 1 : pGame}>
              <div className="p-5 rounded-3xl bg-white border-2 border-teal-300 shadow-sm flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <span className="text-[22px] font-black text-teal-950">Taklit Oyunu</span>
                  <span className="px-3 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[16px] font-bold">
                    İletişim ve değerlendirme fikri
                  </span>
                </div>

                <div className="grid grid-cols-11 gap-3 items-center">
                  <div className="col-span-3 p-3 rounded-2xl bg-sky-50 border border-sky-200 flex flex-col items-center gap-1.5">
                    <User className="w-10 h-10 text-sky-700" />
                    <span className="text-[18px] font-extrabold text-slate-900">İnsan</span>
                  </div>

                  <div className="col-span-5 flex flex-col gap-2">
                    <div className="px-3 py-2 rounded-xl bg-sky-100 text-sky-950 text-[17px] font-bold self-start">
                      Soru: “En sevdiğin kitap?”
                    </div>
                    <div className="px-3 py-2 rounded-xl bg-teal-100 text-teal-950 text-[17px] font-bold self-end">
                      Yazılı cevap karşılaştırılır
                    </div>
                  </div>

                  <div className="col-span-3 p-3 rounded-2xl bg-teal-50 border border-teal-200 flex flex-col items-center gap-1.5">
                    <Cpu className="w-10 h-10 text-teal-700" />
                    <span className="text-[18px] font-extrabold text-slate-900">Bilgisayar</span>
                  </div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Horizontal Timeline */}
        <div className="shrink-0 h-[62px] px-8 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex items-center gap-6">
          <span className="text-[18px] font-extrabold text-slate-500">Tarih Çizelgesi</span>
          <div className="relative flex-1 h-2 bg-slate-200 rounded-full">
            <div
              className="absolute left-0 top-0 h-2 bg-sky-600 rounded-full"
              style={{ width: `${props.thumbnail || show1950 ? 28 : 10}%` }}
            />
            <div
              className="absolute left-[28%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow"
              style={{ backgroundColor: show1950 ? AIG_COLORS.blue : '#94A3B8' }}
            />
          </div>
          <span className="px-4 py-1 rounded-full bg-sky-100 text-sky-900 text-[20px] font-black">
            1950
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}
