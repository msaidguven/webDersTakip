'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Layers,
  Landmark,
  Mic,
  Palette,
  Sparkles,
  Terminal,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  createAudioCueClock,
  ScanRevealBox,
  StagePointerCursor,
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
  StudentChip,
  useSceneSfx,
} from './shared';

/** SAHNE 1 – Araç Seçiminden Kullanıma */
export function Scene01ToolToPrompt(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const selectT = clk.cueTime('uygun yapay zekâ aracını seçmeyi', 0.18);
  const boxT = clk.cueTime('istediğimiz sonucu nasıl elde edeceğiz', 0.42);
  const cursorT = clk.cueTime('ne söylememiz gerektiğini', 0.72);

  const selectP = clk.windowProgress(selectT, 1.3);
  const boxP = clk.windowProgress(boxT, 1.1);
  const showBox = props.thumbnail || hasReachedCue(props, 'istediğimiz sonucu nasıl elde edeceğiz', 0.42);
  const cursorActive = props.thumbnail || hasReachedCue(props, 'ne söylememiz gerektiğini', 0.72);
  const blinkOn = Math.floor(props.sceneTime * 2.5) % 2 === 0;

  const tools = [
    { id: 'text', label: 'Metin Aracı', icon: FileText, color: PRM_COLORS.blue, bg: PRM_COLORS.blueSoft, selected: false },
    { id: 'image', label: 'Görsel Üretim', icon: ImageIcon, color: PRM_COLORS.violet, bg: PRM_COLORS.violetSoft, selected: true },
    { id: 'audio', label: 'Ses Aracı', icon: Mic, color: PRM_COLORS.teal, bg: PRM_COLORS.tealSoft, selected: false },
  ];

  const ptrPos = clk.pointerArc({ x: 96, y: 80 }, { x: 245, y: 270 }, clamp01(selectP * 1.15), 26);

  return (
    <PromptStage
      ariaLabel="Araç Seçiminden Kullanıma"
      title="Doğru aracı seçtik. Şimdi kullanalım!"
      rightTag="Uzay Hikâyesi"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={clamp01(boxP * 0.55)}
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] bottom-[106px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-center">
          {/* Left: 3 AI Tools */}
          <div className="col-span-4 flex flex-col gap-3.5 relative">
            <div className="text-[19px] font-extrabold text-slate-700 mb-0.5">
              1. Yapay Zekâ Araçları
            </div>
            {tools.map((t) => {
              const Icon = t.icon;
              const isSel = t.selected && selectP > 0.15;
              return (
                <div
                  key={t.id}
                  className="flex items-center gap-3.5 rounded-2xl border-2 bg-white px-4 py-3.5 shadow-sm"
                  style={{
                    borderColor: isSel ? t.color : PRM_COLORS.border,
                    backgroundColor: isSel ? '#F5F3FF' : '#FFFFFF',
                    transform: isSel ? `scale(${r2(1 + selectP * 0.04)})` : 'scale(1)',
                  }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: t.bg, color: t.color }}
                  >
                    <Icon className="w-6 h-6" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="text-[20px] font-extrabold text-slate-900">{t.label}</div>
                  </div>
                  {isSel && <CheckCircle2 className="w-6 h-6 text-violet-600 shrink-0" />}
                </div>
              );
            })}
            {!props.thumbnail && selectP > 0.02 && selectP < 0.96 && (
              <StagePointerCursor x={ptrPos.x} y={ptrPos.y} clicking={selectP > 0.8} />
            )}
          </div>

          {/* Center: Selected Tool + Flow Arrow */}
          <div className="col-span-3 flex flex-col items-center justify-center gap-3">
            <StudentChip label="Öğrenci" sublabel="Uzay görseli istiyor" tone="violet" />
            <svg viewBox="0 0 180 42" className="w-[160px] h-[38px]">
              <AnimatedFlowLine
                x1={10}
                y1={21}
                x2={166}
                y2={21}
                progress={selectP}
                color={PRM_COLORS.violet}
              />
            </svg>
            <div
              className="w-full rounded-2xl border-2 bg-white p-4 flex flex-col items-center gap-2 shadow-md"
              style={{
                borderColor: PRM_COLORS.violet,
                transform: `scale(${r2(0.95 + selectP * 0.08)})`,
              }}
            >
              <div className="w-14 h-14 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
                <ImageIcon className="w-8 h-8" />
              </div>
              <div className="text-[20px] font-extrabold text-violet-900 text-center">
                Görsel Üretim Aracı
              </div>
            </div>
          </div>

          {/* Right: Empty Prompt Box opening */}
          <div className="col-span-5 h-full flex items-center">
            <CueReveal visible={showBox} progress={props.thumbnail ? 1 : boxP} className="w-full">
              <div className="rounded-3xl border-2 border-sky-400 bg-white p-5 shadow-md flex flex-col gap-4">
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-[19px] font-extrabold text-sky-900">
                    <Terminal className="w-5 h-5 text-sky-600" />
                    Komut Alanı
                  </div>
                  <span className="px-3 py-1 rounded-full text-[18px] font-bold bg-sky-100 text-sky-900">
                    2. Aşama
                  </span>
                </div>
                <div className="h-[118px] rounded-2xl border-2 border-dashed border-sky-300 bg-sky-50/70 px-4 py-3.5 flex items-start">
                  <span className="text-[21px] font-semibold text-slate-600">
                    Ne çizmesini istediğini yaz...
                  </span>
                  {cursorActive && (
                    <span
                      className="inline-block w-[3px] h-[26px] bg-sky-600 ml-1"
                      style={{ opacity: blinkOn ? 1 : 0.15 }}
                    />
                  )}
                </div>
                <div className="flex items-center justify-end gap-2">
                  <div className="px-4 py-2 rounded-xl bg-sky-600 text-white text-[18px] font-extrabold inline-flex items-center gap-2">
                    <Sparkles className="w-4 h-4" />
                    Hazır
                  </div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Bottom concise label bar */}
        <div className="flex items-center justify-center gap-4 shrink-0">
          <div className="px-5 py-2 rounded-full bg-white border-2 border-slate-200 text-[19px] font-extrabold text-slate-900 shadow-sm">
            Doğru aracı seçtik.
          </div>
          <ArrowRight className="w-6 h-6 text-sky-600 shrink-0" />
          <div
            className="px-5 py-2 rounded-full border-2 text-[19px] font-extrabold shadow-sm"
            style={{
              backgroundColor: boxP > 0.2 ? PRM_COLORS.blueSoft : '#FFFFFF',
              borderColor: boxP > 0.2 ? PRM_COLORS.blue : PRM_COLORS.border,
              color: PRM_COLORS.blueDark,
            }}
          >
            Şimdi onu kullanalım!
          </div>
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 2 – Girdi ve Çıktı Nedir? */
export function Scene02InputOutput(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const flowT = clk.cueTime('girdilere göre çıktı üretir', 0.12);
  const typesT = clk.cueTime('komut, metin, görsel veya ses', 0.30);
  const procT = clk.cueTime('bu girdiyi işler', 0.56);
  const outT = clk.cueTime('sonuca çıktı denir', 0.72);

  const flowP = clk.windowProgress(flowT, 1.4);
  const typesP = clk.windowProgress(typesT, 1.6);
  const procP = clk.windowProgress(procT, 1.2);
  const outP = clk.windowProgress(outT, 1.3);
  const hlIn = hasReachedCue(props, 'girdi bizim verdiğimiz', 0.84);
  const hlOut = hasReachedCue(props, 'çıktı ise aracın ürettiğidir', 0.91);

  const inputTypes = [
    { label: 'Komut', icon: Terminal, c: PRM_COLORS.blue },
    { label: 'Metin', icon: FileText, c: PRM_COLORS.indigo },
    { label: 'Görsel', icon: ImageIcon, c: PRM_COLORS.violet },
    { label: 'Ses', icon: Mic, c: PRM_COLORS.teal },
  ];

  return (
    <PromptStage
      ariaLabel="Girdi ve Çıktı Nedir?"
      title="Girdi ve Çıktı Nedir?"
      rightTag="Girdi → Çıktı"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={clamp01(outP * 0.4)}
    >
      <div className="absolute left-[56px] right-[56px] top-[148px] bottom-[102px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-3 items-center">
          {/* GİRDİ */}
          <div className="col-span-4 h-full flex flex-col justify-center gap-3">
            <div
              className="rounded-3xl border-2 bg-white p-4 shadow-md flex flex-col gap-3"
              style={{
                borderColor: hlIn ? PRM_COLORS.blue : PRM_COLORS.border,
                backgroundColor: hlIn ? '#F0F9FF' : '#FFFFFF',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[18px] font-extrabold">
                  GİRDİ
                </span>
                <span className="text-[18px] font-bold text-slate-600">Kullanıcı</span>
              </div>
              <div className="rounded-2xl border border-sky-200 bg-sky-50/70 px-4 py-3 text-[21px] font-extrabold text-slate-900">
                &ldquo;Bir uzay manzarası çiz.&rdquo;
              </div>
              {/* 4 Input types appearing sequentially */}
              <div className="grid grid-cols-2 gap-2">
                {inputTypes.map((it, idx) => {
                  const Icon = it.icon;
                  const localP = clamp01((typesP - idx * 0.18) / 0.35);
                  return (
                    <div
                      key={it.label}
                      className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2"
                      style={{
                        opacity: props.thumbnail ? 1 : Math.max(0.18, localP),
                        transform: `translate3d(0, ${r2((1 - (props.thumbnail ? 1 : localP)) * 8)}px, 0)`,
                      }}
                    >
                      <Icon className="w-5 h-5 shrink-0" style={{ color: it.c }} />
                      <span className="text-[18px] font-bold text-slate-800">{it.label}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Arrow 1 + AI Center + Arrow 2 */}
          <div className="col-span-4 flex flex-col items-center justify-center gap-2">
            <div className="w-full flex items-center justify-center gap-1">
              <svg viewBox="0 0 80 30" className="w-[70px] h-[28px] shrink-0">
                <AnimatedFlowLine x1={4} y1={15} x2={74} y2={15} progress={flowP} color={PRM_COLORS.blue} />
              </svg>
              <div
                className="w-[168px] h-[168px] rounded-3xl border-2 bg-white shadow-lg flex flex-col items-center justify-center gap-2 relative shrink-0"
                style={{
                  borderColor: procP > 0.1 ? PRM_COLORS.violet : PRM_COLORS.border,
                  backgroundColor: procP > 0.1 ? '#F5F3FF' : '#FFFFFF',
                }}
              >
                {procP > 0.05 && (
                  <div
                    className="absolute inset-2 rounded-2xl border-2 border-violet-300/80 pointer-events-none"
                    style={{ opacity: (0.35 + 0.5 * Math.abs(Math.sin(props.sceneTime * 3))).toFixed(2) }}
                  />
                )}
                <div className="w-16 h-16 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
                  <Cpu className="w-9 h-9" />
                </div>
                <div className="text-[20px] font-extrabold text-slate-900">Yapay Zekâ</div>
                <div className="text-[18px] font-bold text-violet-800">Veriyi işler</div>
              </div>
              <svg viewBox="0 0 80 30" className="w-[70px] h-[28px] shrink-0">
                <AnimatedFlowLine x1={4} y1={15} x2={74} y2={15} progress={outP} color={PRM_COLORS.emerald} />
              </svg>
            </div>
          </div>

          {/* ÇIKTI */}
          <div className="col-span-4 h-full flex flex-col justify-center">
            <div
              className="rounded-3xl border-2 bg-white p-4 shadow-md flex flex-col gap-3"
              style={{
                borderColor: hlOut ? PRM_COLORS.emerald : PRM_COLORS.border,
                backgroundColor: hlOut ? '#ECFDF5' : '#FFFFFF',
              }}
            >
              <div className="flex items-center justify-between">
                <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold">
                  ÇIKTI
                </span>
                <span className="text-[18px] font-bold text-slate-600">Sonuç</span>
              </div>
              <ScanRevealBox
                progress={props.thumbnail ? 1 : outP}
                scanColor={PRM_COLORS.emerald}
                className="relative h-[220px] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-100"
                placeholder={
                  <div className="absolute inset-0 flex flex-col items-center justify-center gap-2 text-slate-500">
                    <Sparkles className="w-8 h-8 text-emerald-500" />
                    <span className="text-[18px] font-bold">Çıktı bekleniyor...</span>
                  </div>
                }
              >
                <SpaceLandscapeCanvas planetP={1} starsP={1} nebula className="w-full h-full" />
              </ScanRevealBox>
            </div>
          </div>
        </div>

        {/* Bottom definition pills */}
        <div className="grid grid-cols-2 gap-6 shrink-0">
          <div
            className="rounded-2xl border-2 px-5 py-2.5 text-center text-[20px] font-extrabold shadow-sm"
            style={{
              backgroundColor: hlIn ? PRM_COLORS.blueSoft : '#FFFFFF',
              borderColor: hlIn ? PRM_COLORS.blue : PRM_COLORS.border,
              color: PRM_COLORS.blueDark,
            }}
          >
            Girdi: Araca verilen veri
          </div>
          <div
            className="rounded-2xl border-2 px-5 py-2.5 text-center text-[20px] font-extrabold shadow-sm"
            style={{
              backgroundColor: hlOut ? PRM_COLORS.emeraldSoft : '#FFFFFF',
              borderColor: hlOut ? PRM_COLORS.emerald : PRM_COLORS.border,
              color: PRM_COLORS.emeraldDark,
            }}
          >
            Çıktı: Aracın ürettiği sonuç
          </div>
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 3 – Girdi Ne Kadar İyiyse Çıktı da O Kadar İşe Yarar */
export function Scene03QualityRelation(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'tick', 0.14);
  const clk = createAudioCueClock(props);

  const boxT = clk.cueTime('verdiğimiz girdinin niteliğiyle', 0.15);
  const clearT = clk.cueTime('açıkça anlatırsak', 0.45);
  const vagueT = clk.cueTime('Belirsiz ifadeler', 0.72);
  const diffT = clk.cueTime('farklı sonuçlara yol açabilir', 0.85);

  const boxP = clk.windowProgress(boxT, 1.0);
  const clearP = clk.windowProgress(clearT, 1.3);
  const vagueP = clk.windowProgress(vagueT, 1.1);
  const diffP = clk.windowProgress(diffT, 0.9);
  const showDiff = props.thumbnail || hasReachedCue(props, 'farklı sonuçlara yol açabilir', 0.85);

  return (
    <PromptStage
      ariaLabel="Girdi Kalitesi ve Çıktı Niteliği"
      title="Girdi Ne Kadar İyiyse Çıktı da O Kadar İşe Yarar"
      rightTag="Karşılaştırma"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={clamp01(diffP * 0.4)}
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] bottom-[102px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-6 items-stretch">
          {/* Left: Belirsiz girdi */}
          <div
            className="min-h-0 rounded-3xl border-2 bg-white p-5 shadow-md flex flex-col gap-3.5"
            style={{
              borderColor: vagueP > 0.1 ? PRM_COLORS.amber : PRM_COLORS.border,
              backgroundColor: vagueP > 0.1 ? '#FFFBEB' : '#FFFFFF',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-extrabold">
                Belirsiz girdi
              </span>
              {vagueP > 0.15 && (
                <span className="inline-flex items-center gap-1.5 text-[18px] font-extrabold text-amber-800">
                  <HelpCircle className="w-5 h-5" />
                  Eksik tarif
                </span>
              )}
            </div>
            <div className="rounded-2xl border border-amber-200 bg-white px-4 py-3 text-[21px] font-extrabold text-slate-800">
              &ldquo;Bir görsel oluştur.&rdquo;
            </div>
            <div className="flex justify-center">
              <svg viewBox="0 0 30 34" className="w-[28px] h-[30px]">
                <AnimatedFlowLine x1={15} y1={2} x2={15} y2={30} progress={boxP} color={PRM_COLORS.amber} />
              </svg>
            </div>
            <div className="flex-1 min-h-0 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/70 flex flex-col items-center justify-center gap-2 p-3">
              <HelpCircle className="w-12 h-12 text-amber-600" style={{ opacity: props.thumbnail ? 1 : r2(0.45 + vagueP * 0.55) }} />
              <div className="text-[20px] font-extrabold text-amber-950 text-center">
                Beklenenden farklı sonuç olabilir
              </div>
            </div>
          </div>

          {/* Right: Net girdi */}
          <div
            className="min-h-0 rounded-3xl border-2 bg-white p-5 shadow-md flex flex-col gap-3.5"
            style={{
              borderColor: clearP > 0.1 ? PRM_COLORS.emerald : PRM_COLORS.border,
              backgroundColor: clearP > 0.1 ? '#ECFDF5' : '#FFFFFF',
            }}
          >
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[18px] font-extrabold">
                Net girdi
              </span>
              {clearP > 0.15 && (
                <span className="inline-flex items-center gap-1.5 text-[18px] font-extrabold text-emerald-800">
                  <CheckCircle2 className="w-5 h-5" />
                  Amaca uygun
                </span>
              )}
            </div>
            <div className="rounded-2xl border border-emerald-200 bg-white px-4 py-3 text-[20px] font-extrabold text-slate-900">
              &ldquo;Parlak renkli, halkalı gezegen içeren uzay manzarası.&rdquo;
            </div>
            <div className="flex justify-center">
              <svg viewBox="0 0 30 34" className="w-[28px] h-[30px]">
                <AnimatedFlowLine x1={15} y1={2} x2={15} y2={30} progress={clearP} color={PRM_COLORS.emerald} />
              </svg>
            </div>
            <div className="flex-1 min-h-0 rounded-2xl overflow-hidden border-2 border-emerald-300">
              <ScanRevealBox
                progress={props.thumbnail ? 1 : Math.max(0.3, clearP)}
                scanColor={PRM_COLORS.emerald}
                className="relative w-full h-full"
              >
                <SpaceLandscapeCanvas planetP={1} starsP={1} lightsP={0.9} nebula className="w-full h-full" />
              </ScanRevealBox>
            </div>
          </div>
        </div>

        <CueReveal visible={showDiff} progress={props.thumbnail ? 1 : diffP} className="flex justify-center shrink-0">
          <div className="px-6 py-2 rounded-full bg-sky-600 text-white text-[20px] font-extrabold shadow-sm">
            Çıktının niteliği değişir.
          </div>
        </CueReveal>
      </div>
    </PromptStage>
  );
}

/** SAHNE 4 – Komut (Prompt) Nedir? */
export function Scene04PromptDefinition(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'soft-pop', 0.14);
  const clk = createAudioCueClock(props);

  const focusT = clk.cueTime('yönlendirme metnine', 0.12);
  const badgeT = clk.cueTime('komut, yani prompt denir', 0.36);
  const traitsT = clk.cueTime('açık, net ve tanımlayıcı', 0.62);

  const typeP = clk.windowProgress(focusT, 2.2);
  const badgeP = clk.windowProgress(badgeT, 0.9);
  const traitsP = clk.windowProgress(traitsT, 1.5);
  const showBadge = props.thumbnail || hasReachedCue(props, 'komut, yani prompt denir', 0.36);

  const traits = [
    { label: 'Açık', desc: 'Ne istendiği bellidir', c: PRM_COLORS.blue, bg: PRM_COLORS.blueSoft },
    { label: 'Net', desc: 'Belirsizlik barındırmaz', c: PRM_COLORS.emerald, bg: PRM_COLORS.emeraldSoft },
    { label: 'Tanımlayıcı', desc: 'Ayrıntıları tarif eder', c: PRM_COLORS.violet, bg: PRM_COLORS.violetSoft },
  ];

  return (
    <PromptStage
      ariaLabel="Komut (Prompt) Nedir?"
      title="Komut (Prompt) Nedir?"
      rightTag="Tanım"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={clamp01(badgeP * 0.45)}
    >
      <div className="absolute left-[88px] right-[88px] top-[156px] bottom-[108px] flex flex-col items-center justify-center gap-6">
        <CueReveal visible={showBadge} progress={props.thumbnail ? 1 : badgeP}>
          <div className="px-7 py-2.5 rounded-full bg-sky-600 text-white text-[26px] font-black tracking-wide shadow-md">
            KOMUT (PROMPT)
          </div>
        </CueReveal>

        {/* Prompt Interface Window */}
        <div className="w-full max-w-[920px] rounded-3xl border-2 border-sky-400 bg-white p-6 shadow-lg flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-2.5 text-[20px] font-extrabold text-sky-900">
              <Terminal className="w-6 h-6 text-sky-600" />
              Yapay Zekâ Komut Kutusu
            </div>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[18px] font-bold">
              Yönlendirme Metni
            </span>
          </div>
          <div className="rounded-2xl border-2 border-sky-200 bg-sky-50/60 px-5 py-4 min-h-[88px] flex items-center text-[24px] font-bold text-slate-900">
            <TypewriterText
              text="Halkalı bir gezegenin yüzeyinde araştırma üssü çiz."
              progress={props.thumbnail ? 1 : Math.max(0.2, typeP)}
              minChars={10}
              caretClassName="inline-block w-[3px] h-[28px] bg-sky-600 ml-1 align-middle"
            />
          </div>
        </div>

        {/* 3 Trait Pills */}
        <div className="w-full max-w-[920px] grid grid-cols-3 gap-5">
          {traits.map((tr, i) => {
            const localP = props.thumbnail ? 1 : clamp01((traitsP - i * 0.22) / 0.4);
            return (
              <CueReveal key={tr.label} visible={localP > 0.02} progress={localP}>
                <div
                  className="rounded-2xl border-2 bg-white p-4 shadow-sm text-center flex flex-col gap-1"
                  style={{ borderColor: tr.c, backgroundColor: tr.bg }}
                >
                  <div className="text-[24px] font-black" style={{ color: tr.c }}>
                    {tr.label}
                  </div>
                  <div className="text-[18px] font-bold text-slate-800">{tr.desc}</div>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </PromptStage>
  );
}

/** SAHNE 5 – Belirsiz Komut: Şehir Çiz */
export function Scene05VagueCity(props: PreviewSceneProps) {
  useSceneSfx(!props.thumbnail, props.isPlaying, 'tick', 0.14);
  const clk = createAudioCueClock(props);

  const typeT = clk.cueTime("'Şehir çiz' yazdığımızı", 0.08);
  const imgT = clk.cueTime('bir şehir görseli oluşturabilir', 0.26);
  const highT = clk.cueTime('yüksek binalar mı', 0.45);
  const histT = clk.cueTime('tarihi yapılar mı', 0.56);
  const colT = clk.cueTime('Hangi renkleri kullanmalı', 0.68);
  const uncT = clk.cueTime('hayal ettiğimiz gibi olmayabilir', 0.82);

  const typeP = clk.windowProgress(typeT, 1.1);
  const imgP = clk.windowProgress(imgT, 1.3);
  const highP = clk.windowProgress(highT, 0.7);
  const histP = clk.windowProgress(histT, 0.7);
  const colP = clk.windowProgress(colT, 0.7);
  const uncP = clk.windowProgress(uncT, 0.8);
  const showHigh = props.thumbnail || hasReachedCue(props, 'yüksek binalar mı', 0.45);
  const showHist = props.thumbnail || hasReachedCue(props, 'tarihi yapılar mı', 0.56);
  const showCol = props.thumbnail || hasReachedCue(props, 'Hangi renkleri kullanmalı', 0.68);

  const questions = [
    { label: 'Yüksek binalar mı?', icon: Layers, p: highP, vis: showHigh },
    { label: 'Tarihi yapılar mı?', icon: Landmark, p: histP, vis: showHist },
    { label: 'Hangi renkler?', icon: Palette, p: colP, vis: showCol },
  ];

  return (
    <PromptStage
      ariaLabel="Belirsiz Komut: Şehir Çiz"
      title="Belirsiz Komut: Şehir Çiz"
      rightTag="Örnek 1"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={clamp01(imgP * 0.35)}
    >
      <div className="absolute left-[64px] right-[64px] top-[148px] bottom-[102px] grid grid-cols-12 gap-6 items-stretch">
        {/* Left: Prompt interface & missing detail questions */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-3xl border-2 border-slate-300 bg-white p-5 shadow-md flex flex-col gap-3">
            <div className="inline-flex items-center gap-2 text-[19px] font-extrabold text-slate-700">
              <Terminal className="w-5 h-5 text-sky-600" />
              Yazılan Komut
            </div>
            <div className="rounded-2xl border-2 border-amber-300 bg-amber-50 px-4 py-3 text-[28px] font-black text-slate-900">
              <TypewriterText
                text="Şehir çiz."
                progress={props.thumbnail ? 1 : Math.max(0.3, typeP)}
                minChars={3}
                caretClassName="inline-block w-[3px] h-[28px] bg-amber-600 ml-1 align-middle"
              />
            </div>
          </div>

          <div className="flex flex-col gap-2.5">
            {questions.map((q) => {
              const Icon = q.icon;
              return (
                <CueReveal key={q.label} visible={q.vis} progress={props.thumbnail ? 1 : q.p}>
                  <div className="flex items-center gap-3 rounded-2xl border-2 border-amber-300 bg-white px-4 py-3 shadow-sm">
                    <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[20px] font-extrabold text-slate-900">{q.label}</span>
                  </div>
                </CueReveal>
              );
            })}
          </div>
        </div>

        {/* Right: Generic City output */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="rounded-3xl border-2 border-slate-300 bg-white p-5 shadow-md flex flex-col gap-3">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-extrabold text-slate-900">Üretilen Genel Şehir</span>
              {uncP > 0.1 && (
                <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[18px] font-extrabold inline-flex items-center gap-1.5">
                  <HelpCircle className="w-5 h-5" />
                  Ama nasıl bir şehir?
                </span>
              )}
            </div>
            <ScanRevealBox
              progress={props.thumbnail ? 1 : Math.max(0.25, imgP)}
              scanColor={PRM_COLORS.amber}
              className="relative h-[300px] w-full rounded-2xl overflow-hidden border border-slate-200"
            >
              <CityBlockCanvas mode="generic" className="w-full h-full" />
            </ScanRevealBox>
          </div>
        </div>
      </div>
    </PromptStage>
  );
}
