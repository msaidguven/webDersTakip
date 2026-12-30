'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Edit3,
  FileText,
  Layers,
  MessageSquare,
  Palette,
  Search,
  ShieldAlert,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  createAudioCueClock,
  ScanRevealBox,
  TypewriterText,
} from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CityBlockCanvas,
  CueReveal,
  PRM_COLORS,
  PromptStage,
  r2,
  SpaceLandscapeCanvas,
  useSceneSfx,
} from './shared';

/** SAHNE 6 – Net Komut: Geleceğin Şehri */
export function Scene06FutureCity(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const upgT = clk.cueTime('komutumuzu geliştirelim', 0.08);
  const twT = clk.cueTime('yüksek binalar', 0.42);
  const vhT = clk.cueTime('uçan araçlarla', 0.56);
  const clT = clk.cueTime('parlak renklerde', 0.70);
  const lnkT = clk.cueTime('daha fazla bilgi verdik', 0.84);

  const typeP = clk.windowProgress(upgT, 2.4);
  const twP = clk.windowProgress(twT, 1.3);
  const vhP = clk.windowProgress(vhT, 1.8);
  const clP = clk.windowProgress(clT, 1.2);
  const lnkP = clk.windowProgress(lnkT, 0.9);
  const showTw = props.thumbnail || hasReachedCue(props, 'yüksek binalar', 0.42);
  const showVh = props.thumbnail || hasReachedCue(props, 'uçan araçlarla', 0.56);
  const showCl = props.thumbnail || hasReachedCue(props, 'parlak renklerde', 0.70);

  return (
    <PromptStage
      ariaLabel="Net Komut: Geleceğin Şehri"
      title="Net Komut: Geleceğin Şehri"
      rightTag="Önce → Sonra"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={clamp01(clP * 0.4)}
    >
      <div className="absolute left-[56px] right-[56px] top-[146px] bottom-[102px] flex flex-col gap-3.5 justify-between">
        {/* Top upgraded prompt box */}
        <div className="rounded-2xl border-2 border-emerald-400 bg-white px-5 py-3 shadow-sm flex items-center gap-3 shrink-0">
          <Terminal className="w-6 h-6 text-emerald-600 shrink-0" />
          <div className="text-[21px] font-extrabold text-slate-900 leading-snug">
            <TypewriterText
              text="Gelecekteki şehri yüksek binalar ve uçan araçlarla parlak renklerde tasvir et."
              progress={props.thumbnail ? 1 : Math.max(0.18, typeP)}
              minChars={14}
              caretClassName="inline-block w-[3px] h-[24px] bg-emerald-600 ml-1 align-middle"
            />
          </div>
        </div>

        {/* Before / After comparison */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-4 items-stretch">
          <div className="col-span-5 min-h-0 rounded-3xl border-2 border-slate-300 bg-white p-4 shadow-sm flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-800 text-[18px] font-extrabold">
                Önce: &ldquo;Şehir çiz.&rdquo;
              </span>
            </div>
            <div className="flex-1 min-h-0 rounded-2xl overflow-hidden">
              <CityBlockCanvas mode="generic" className="w-full h-full" />
            </div>
          </div>

          <div className="col-span-1 flex items-center justify-center">
            <ArrowRight className="w-10 h-10 text-emerald-600" />
          </div>

          <div className="col-span-6 min-h-0 rounded-3xl border-2 border-emerald-400 bg-emerald-50/40 p-4 shadow-md flex flex-col gap-2.5">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold">
                Sonra: Gelecekteki şehir
              </span>
              {lnkP > 0.1 && (
                <span className="inline-flex items-center gap-1 text-[18px] font-extrabold text-emerald-800">
                  <CheckCircle2 className="w-5 h-5" />
                  3 ayrıntı eklendi
                </span>
              )}
            </div>
            <div className="flex-1 min-h-0 rounded-2xl overflow-hidden">
              <CityBlockCanvas
                mode="future"
                towerP={props.thumbnail ? 1 : Math.max(0.25, twP)}
                vehicleP={props.thumbnail ? 0.65 : vhP}
                colorP={props.thumbnail ? 1 : clP}
                className="w-full h-full"
              />
            </div>
          </div>
        </div>

        {/* Bottom 3 added details */}
        <div className="grid grid-cols-3 gap-4 shrink-0">
          {[
            { label: 'Yüksek binalar', active: showTw, c: PRM_COLORS.blue },
            { label: 'Uçan araçlar', active: showVh, c: PRM_COLORS.violet },
            { label: 'Parlak renkler', active: showCl, c: PRM_COLORS.amber },
          ].map((item) => (
            <div
              key={item.label}
              className="rounded-xl border-2 bg-white py-2 px-4 text-center text-[19px] font-extrabold shadow-sm"
              style={{
                borderColor: item.active ? item.c : PRM_COLORS.border,
                color: item.active ? item.c : PRM_COLORS.muted,
                opacity: item.active ? 1 : 0.45,
              }}
            >
              {item.label}
            </div>
          ))}
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 7 – İyi Bir Komutun Bileşenleri */
export function Scene07PromptComponents(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'tick', 0.14);
  const clk = createAudioCueClock(props);

  const topicT = clk.cueTime('konunun ne olduğunu', 0.18);
  const formatT = clk.cueTime('istediğimiz biçimi', 0.36);
  const toneT = clk.cueTime('özellikleri ve tonu', 0.54);
  const limitT = clk.cueTime('sınırlamalarımızı', 0.72);
  const mergeT = clk.cueTime('daha anlaşılır', 0.86);

  const topicP = clk.windowProgress(topicT, 0.8);
  const formatP = clk.windowProgress(formatT, 0.8);
  const toneP = clk.windowProgress(toneT, 0.8);
  const limitP = clk.windowProgress(limitT, 0.8);
  const mergeP = clk.windowProgress(mergeT, 0.9);
  const showTopic = props.thumbnail || hasReachedCue(props, 'konunun ne olduğunu', 0.18);
  const showFormat = props.thumbnail || hasReachedCue(props, 'istediğimiz biçimi', 0.36);
  const showTone = props.thumbnail || hasReachedCue(props, 'özellikleri ve tonu', 0.54);
  const showLimit = props.thumbnail || hasReachedCue(props, 'sınırlamalarımızı', 0.72);
  const showMerge = props.thumbnail || hasReachedCue(props, 'daha anlaşılır', 0.86);

  const cards = [
    {
      title: 'Konu',
      detail: 'Gelecekteki şehir',
      note: 'Örnekte mevcut',
      icon: Layers,
      c: PRM_COLORS.blue,
      bg: PRM_COLORS.blueSoft,
      p: topicP,
      vis: showTopic,
    },
    {
      title: 'İstenen biçim',
      detail: 'Tasvir et (görsel)',
      note: 'Örnekte mevcut',
      icon: FileText,
      c: PRM_COLORS.indigo,
      bg: PRM_COLORS.indigoSoft,
      p: formatP,
      vis: showFormat,
    },
    {
      title: 'Ton ve özellikler',
      detail: 'Parlak renkler',
      note: 'Genel kavram',
      icon: Palette,
      c: PRM_COLORS.violet,
      bg: PRM_COLORS.violetSoft,
      p: toneP,
      vis: showTone,
    },
    {
      title: 'Sınırlamalar',
      detail: 'Çelişkiden kaçın',
      note: 'Genel kavram',
      icon: ShieldAlert,
      c: PRM_COLORS.amber,
      bg: PRM_COLORS.amberSoft,
      p: limitP,
      vis: showLimit,
    },
  ];

  return (
    <PromptStage
      ariaLabel="İyi Bir Komutun Bileşenleri"
      title="İyi Bir Komutun Bileşenleri"
      rightTag="4 Yapı Taşı"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={clamp01(mergeP * 0.35)}
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] bottom-[102px] flex flex-col justify-between gap-4">
        {/* Source sentence highlighted by component color */}
        <div
          className="rounded-2xl border-2 bg-white px-6 py-4 shadow-md text-[22px] font-extrabold text-center leading-relaxed"
          style={{ borderColor: mergeP > 0.15 ? PRM_COLORS.emerald : PRM_COLORS.border }}
        >
          &ldquo;
          <span className="px-2 py-0.5 rounded-lg bg-sky-100 text-sky-900">Gelecekteki şehri</span>{' '}
          <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900">
            yüksek binalar ve uçan araçlarla
          </span>{' '}
          <span className="px-2 py-0.5 rounded-lg bg-violet-100 text-violet-900">parlak renklerde</span>{' '}
          <span className="px-2 py-0.5 rounded-lg bg-blue-100 text-blue-900">tasvir et.</span>
          &rdquo;
        </div>

        {/* Connector bar */}
        <svg viewBox="0 0 1152 36" className="w-full h-[36px] shrink-0">
          <AnimatedFlowLine x1={144} y1={4} x2={144} y2={32} progress={props.thumbnail ? 1 : Math.max(topicP, 0.25)} color={PRM_COLORS.blue} />
          <AnimatedFlowLine x1={432} y1={4} x2={432} y2={32} progress={props.thumbnail ? 1 : Math.max(formatP, 0.25)} color={PRM_COLORS.indigo} />
          <AnimatedFlowLine x1={720} y1={4} x2={720} y2={32} progress={props.thumbnail ? 1 : Math.max(toneP, 0.25)} color={PRM_COLORS.violet} />
          <AnimatedFlowLine x1={1008} y1={4} x2={1008} y2={32} progress={props.thumbnail ? 1 : Math.max(limitP, 0.25)} color={PRM_COLORS.amber} />
        </svg>

        {/* 4 Component Cards */}
        <div className="flex-1 min-h-0 grid grid-cols-4 gap-5 items-stretch">
          {cards.map((card) => {
            const Icon = card.icon;
            const vis = card.vis;
            return (
              <CueReveal key={card.title} visible={vis} progress={props.thumbnail ? 1 : card.p} className="min-h-0">
                <div
                  className="h-full rounded-3xl border-2 bg-white p-5 shadow-md flex flex-col justify-between gap-3"
                  style={{ borderColor: card.c }}
                >
                  <div className="flex items-center justify-between">
                    <div
                      className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: card.bg, color: card.c }}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <span
                      className="px-2.5 py-1 rounded-full text-[18px] font-bold"
                      style={{ backgroundColor: card.bg, color: card.c }}
                    >
                      {card.note === 'Örnekte mevcut' ? 'Örnek' : 'Genel'}
                    </span>
                  </div>
                  <div>
                    <div className="text-[23px] font-black text-slate-900">{card.title}</div>
                    <div className="text-[19px] font-bold text-slate-700 mt-1">{card.detail}</div>
                  </div>
                </div>
              </CueReveal>
            );
          })}
        </div>

        {/* Bottom merge pill */}
        <CueReveal visible={showMerge} progress={props.thumbnail ? 1 : mergeP} className="flex justify-center shrink-0">
          <div className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-extrabold shadow-sm inline-flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5" />
            Konu + Biçim + Ton + Sınırlamalar = Anlaşılır komut
          </div>
        </CueReveal>
      </div>
    </PromptStage>
  );
}

/** SAHNE 8 – Örnek Komut: Uzay Araştırma Üssü */
export function Scene08SpaceBaseExample(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const openT = clk.cueTime('ayrıntılı bir komut örneğine', 0.05);
  const planetT = clk.cueTime('Halkalı bir gezegenin', 0.22);
  const baseT = clk.cueTime('araştırma üssünü', 0.36);
  const domeT = clk.cueTime('cam fanuslu', 0.48);
  const lightsT = clk.cueTime('mor ve turuncu', 0.60);
  const doneT = clk.cueTime('daha iyi tarif etmiş oluyoruz', 0.85);

  const typeP = clk.windowProgress(openT, 3.0);
  const planetP = clk.windowProgress(planetT, 1.2);
  const baseP = clk.windowProgress(baseT, 1.2);
  const domeP = clk.windowProgress(domeT, 1.1);
  const lightsP = clk.windowProgress(lightsT, 1.3);
  const doneP = clk.windowProgress(doneT, 0.9);

  const tags = [
    { label: 'Halkalı gezegen', active: props.thumbnail || hasReachedCue(props, 'Halkalı bir gezegenin', 0.22), c: PRM_COLORS.blue },
    { label: 'Araştırma üssü', active: props.thumbnail || hasReachedCue(props, 'araştırma üssünü', 0.36), c: PRM_COLORS.teal },
    { label: 'Cam fanus', active: props.thumbnail || hasReachedCue(props, 'cam fanuslu', 0.48), c: PRM_COLORS.indigo },
    { label: 'Mor ve turuncu ışıklar', active: props.thumbnail || hasReachedCue(props, 'mor ve turuncu', 0.60), c: PRM_COLORS.violet },
  ];

  return (
    <PromptStage
      ariaLabel="Örnek Komut: Uzay Araştırma Üssü"
      title="Örnek Komut: Uzay Araştırma Üssü"
      rightTag="Uygulama"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={clamp01(doneP * 0.4)}
    >
      <div className="absolute left-[56px] right-[56px] top-[146px] bottom-[98px] flex flex-col gap-3.5 justify-between">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-5 items-stretch">
          {/* Left: Prompt text */}
          <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
            <div className="rounded-3xl border-2 border-violet-400 bg-white p-5 shadow-md flex flex-col gap-3">
              <div className="inline-flex items-center gap-2 text-[19px] font-extrabold text-violet-900">
                <Terminal className="w-5 h-5 text-violet-600" />
                Ayrıntılı Komut
              </div>
              <div className="rounded-2xl border border-violet-200 bg-violet-50/70 p-4 text-[21px] font-bold text-slate-900 leading-relaxed min-h-[168px]">
                <TypewriterText
                  text="Halkalı bir gezegenin yüzeyinde duran cam fanuslu bir araştırma üssünü, mor ve turuncu gökyüzü ışıkları altında detaylı olarak çiz."
                  progress={props.thumbnail ? 1 : Math.max(0.15, typeP)}
                  minChars={18}
                  caretClassName="inline-block w-[3px] h-[24px] bg-violet-600 ml-1 align-middle"
                />
              </div>
            </div>
          </div>

          {/* Right: Dark Space Focus Window */}
          <div className="col-span-7 flex flex-col min-h-0">
            <div className="flex-1 min-h-0 rounded-3xl border-2 border-slate-300 bg-white p-3.5 shadow-lg flex flex-col">
              <SpaceLandscapeCanvas
                planetP={props.thumbnail ? 1 : Math.max(0.35, planetP)}
                baseP={props.thumbnail ? 1 : baseP}
                domeP={props.thumbnail ? 1 : domeP}
                lightsP={props.thumbnail ? 1 : lightsP}
                starsP={1}
                className="w-full h-full flex-1"
              />
            </div>
          </div>
        </div>

        {/* Bottom 4 tags */}
        <div className="grid grid-cols-4 gap-3 shrink-0">
          {tags.map((t) => (
            <div
              key={t.label}
              className="rounded-xl border-2 bg-white px-3 py-2 text-center text-[18px] font-extrabold shadow-sm"
              style={{
                borderColor: t.active ? t.c : PRM_COLORS.border,
                color: t.active ? t.c : PRM_COLORS.muted,
                opacity: t.active ? 1 : 0.45,
              }}
            >
              {t.label}
            </div>
          ))}
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 9 – İlk Çıktı Her Zaman Sonuç Değildir */
export function Scene09FirstOutputNotFinal(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'tick', 0.14);
  const clk = createAudioCueClock(props);

  const firstT = clk.cueTime('ilk denemede', 0.12);
  const keepT = clk.cueTime('Hemen vazgeçmemize gerek yok', 0.36);
  const scanT = clk.cueTime('sonucu inceleyebilir', 0.56);
  const refT = clk.cueTime('yeni komutlarla düzeltebiliriz', 0.78);

  const firstP = clk.windowProgress(firstT, 0.9);
  const keepP = clk.windowProgress(keepT, 0.8);
  const scanP = clk.windowProgress(scanT, 1.5);
  const refP = clk.windowProgress(refT, 1.0);
  const showScan = props.thumbnail || hasReachedCue(props, 'sonucu inceleyebilir', 0.56);
  const showRef = props.thumbnail || hasReachedCue(props, 'yeni komutlarla düzeltebiliriz', 0.78);

  return (
    <PromptStage
      ariaLabel="İlk Çıktı Her Zaman Sonuç Değildir"
      title="İlk Çıktı Her Zaman Sonuç Değildir"
      rightTag="Süreç"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={clamp01(refP * 0.35)}
    >
      <div className="absolute left-[64px] right-[64px] top-[156px] bottom-[106px] grid grid-cols-11 gap-4 items-center">
        {/* Step 1: İlk çıktı */}
        <div className="col-span-3 h-[320px] rounded-3xl border-2 border-sky-400 bg-white p-5 shadow-md flex flex-col justify-between">
          <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[18px] font-extrabold w-fit">
            1. İlk çıktı
          </span>
          <div className="h-[150px] rounded-2xl overflow-hidden border border-slate-200 relative">
            <CityBlockCanvas mode="generic" className="w-full h-full" />
            {scanP > 0.05 && (
              <div
                className="absolute w-12 h-12 rounded-full border-4 border-amber-500 bg-amber-200/30 flex items-center justify-center shadow-md pointer-events-none"
                style={{
                  left: `${(18 + Math.sin(scanP * Math.PI) * 52).toFixed(2)}%`,
                  top: `${(28 + Math.cos(scanP * Math.PI) * 20).toFixed(2)}%`,
                }}
              >
                <Search className="w-5 h-5 text-amber-800" />
              </div>
            )}
          </div>
          <div className="text-[19px] font-extrabold text-slate-900 text-center">
            {keepP > 0.1 ? 'Ekranda tutulur' : 'İlk sonuç oluştu'}
          </div>
        </div>

        <div className="col-span-1 flex justify-center">
          <svg viewBox="0 0 60 28" className="w-full h-[28px]">
            <AnimatedFlowLine x1={4} y1={14} x2={54} y2={14} progress={props.thumbnail ? 1 : Math.max(firstP, 0.2)} color={PRM_COLORS.amber} />
          </svg>
        </div>

        {/* Step 2: İncele */}
        <CueReveal visible={showScan} progress={props.thumbnail ? 1 : scanP} className="col-span-3">
          <div className="h-[320px] rounded-3xl border-2 border-amber-400 bg-amber-50/70 p-5 shadow-md flex flex-col justify-between items-center text-center">
            <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-extrabold">
              2. İncele
            </span>
            <div className="w-20 h-20 rounded-3xl bg-white border-2 border-amber-300 text-amber-700 flex items-center justify-center shadow-sm">
              <Search className="w-10 h-10" />
            </div>
            <div className="text-[20px] font-extrabold text-slate-900">
              Eksik veya değişecek yerleri bul
            </div>
          </div>
        </CueReveal>

        <div className="col-span-1 flex justify-center">
          <svg viewBox="0 0 60 28" className="w-full h-[28px]">
            <AnimatedFlowLine x1={4} y1={14} x2={54} y2={14} progress={props.thumbnail ? 1 : refP} color={PRM_COLORS.emerald} />
          </svg>
        </div>

        {/* Step 3: Geliştir */}
        <CueReveal visible={showRef} progress={props.thumbnail ? 1 : refP} className="col-span-3">
          <div className="h-[320px] rounded-3xl border-2 border-emerald-400 bg-emerald-50/70 p-5 shadow-md flex flex-col justify-between items-center text-center">
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold">
              3. Geliştir
            </span>
            <div className="w-20 h-20 rounded-3xl bg-white border-2 border-emerald-300 text-emerald-700 flex items-center justify-center shadow-sm">
              <Edit3 className="w-10 h-10" />
            </div>
            <div className="text-[20px] font-extrabold text-emerald-950">
              Yeni düzeltme komutu yaz
            </div>
          </div>
        </CueReveal>
      </div>
    </PromptStage>
  );
}

/** SAHNE 10 – Aşamalı Geliştirme: Metni Yarıya İndir */
export function Scene10IterativeShorten(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const openT = clk.cueTime('yeni bir komut verebiliriz', 0.24);
  const typeT = clk.cueTime('Metni yarıya indir', 0.42);
  const reflowT = clk.cueTime('yeniden düzenler', 0.58);
  const doneT = clk.cueTime('aşamalı olarak geliştirebiliriz', 0.80);

  const openP = clk.windowProgress(openT, 0.8);
  const typeP = clk.windowProgress(typeT, 1.0);
  const reflowP = clk.windowProgress(reflowT, 1.6);
  const doneP = clk.windowProgress(doneT, 0.9);
  const showOpen = props.thumbnail || hasReachedCue(props, 'yeni bir komut verebiliriz', 0.24);
  const showDone = props.thumbnail || hasReachedCue(props, 'aşamalı olarak geliştirebiliriz', 0.80);

  // Real readable Turkish lines (zero bar-placeholder rectangles!)
  const lines = [
    { id: 1, text: 'Uzay üssü halkalı gezegenin yüzeyinde yer alır.', keep: true },
    { id: 2, text: 'Sabah saatlerinde gökyüzünde ince bulutlar dolaşır.', keep: false },
    { id: 3, text: 'Cam fanus, araştırmacıları dış ortamdan korur.', keep: true },
    { id: 4, text: 'İstasyonun çevresinde çeşitli küçük tepeler bulunur.', keep: false },
    { id: 5, text: 'Gökyüzü mor ve turuncu ışıklarla aydınlanır.', keep: true },
    { id: 6, text: 'Tüm koridorlarda düzenli aralıklarla tabelalar asılıdır.', keep: false },
  ];

  return (
    <PromptStage
      ariaLabel="Aşamalı Geliştirme: Metni Yarıya İndir"
      title="Aşamalı Geliştirme: Metni Yarıya İndir"
      rightTag="Düzenleme"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={clamp01(doneP * 0.4)}
    >
      <div className="absolute left-[56px] right-[56px] top-[146px] bottom-[98px] flex flex-col gap-3.5 justify-between">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-5 items-stretch">
          {/* Left: Initial 6-line text */}
          <div className="col-span-5 rounded-3xl border-2 border-slate-300 bg-white p-5 shadow-md flex flex-col gap-2.5 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-900 text-[18px] font-extrabold">
                İlk çıktı (6 cümle)
              </span>
              <MessageSquare className="w-5 h-5 text-slate-500" />
            </div>
            <div className="flex-1 min-h-0 flex flex-col justify-center gap-2">
              {lines.map((l) => {
                const fading = !l.keep && reflowP > 0.05;
                return (
                  <div
                    key={l.id}
                    className="rounded-xl px-3.5 py-2 text-[18px] font-semibold leading-snug border"
                    style={{
                      backgroundColor: fading ? '#FFE4E6' : '#F8FAFC',
                      borderColor: fading ? '#FDA4AF' : '#E2E8F0',
                      color: fading ? '#9F1239' : '#0F172A',
                      opacity: fading ? r2(Math.max(0.28, 1 - reflowP * 0.72)) : 1,
                      transform: fading ? `translate3d(${r2(reflowP * 14)}px, 0, 0)` : 'none',
                      textDecoration: fading && reflowP > 0.45 ? 'line-through' : 'none',
                    }}
                  >
                    {l.text}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Center: Refinement command */}
          <div className="col-span-2 flex flex-col items-center justify-center gap-3">
            <CueReveal visible={showOpen} progress={props.thumbnail ? 1 : openP} className="w-full">
              <div className="rounded-2xl border-2 border-sky-400 bg-sky-50 p-3.5 text-center shadow-sm flex flex-col gap-1.5">
                <Sparkles className="w-6 h-6 text-sky-600 mx-auto" />
                <div className="text-[18px] font-black text-sky-950">
                  <TypewriterText
                    text="Metni yarıya indir."
                    progress={props.thumbnail ? 1 : Math.max(0.25, typeP)}
                    minChars={5}
                    caretClassName="inline-block w-[2px] h-[18px] bg-sky-700 ml-0.5 align-middle"
                  />
                </div>
              </div>
            </CueReveal>
            <svg viewBox="0 0 120 30" className="w-full h-[30px]">
              <AnimatedFlowLine x1={8} y1={15} x2={112} y2={15} progress={props.thumbnail ? 1 : reflowP} color={PRM_COLORS.emerald} />
            </svg>
          </div>

          {/* Right: Shortened 3-line output */}
          <div className="col-span-5 rounded-3xl border-2 border-emerald-400 bg-emerald-50/40 p-5 shadow-md flex flex-col gap-2.5 min-h-0 overflow-hidden">
            <div className="flex items-center justify-between shrink-0">
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold">
                Geliştirilmiş çıktı (3 cümle)
              </span>
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
            </div>
            <div className="flex-1 min-h-0 flex flex-col justify-center gap-3">
              {lines
                .filter((l) => l.keep)
                .map((l, idx) => {
                  const localP = props.thumbnail ? 1 : clamp01((reflowP - idx * 0.16) / 0.45);
                  return (
                    <CueReveal key={l.id} visible={localP > 0.02} progress={localP}>
                      <div className="rounded-2xl border-2 border-emerald-300 bg-white px-4 py-3.5 text-[19px] font-bold text-slate-900 shadow-sm leading-snug">
                        {l.text}
                      </div>
                    </CueReveal>
                  );
                })}
            </div>
          </div>
        </div>

        <CueReveal visible={showDone} progress={props.thumbnail ? 1 : doneP} className="flex justify-center shrink-0">
          <div className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-extrabold shadow-sm">
            İstediğin sonuca ulaşana kadar aşamalı olarak geliştir!
          </div>
        </CueReveal>
      </div>
    </PromptStage>
  );
}
