'use client';

import React from 'react';
import {
  AlarmClock,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Headphones,
  Image as ImageIcon,
  Languages,
  Lightbulb,
  Mic,
  Music,
  Play,
  Sparkles,
  Volume2,
  Wand2,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  createAudioCueClock,
  TypewriterText,
} from '../../kit';
import { clamp01, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ATS_COLORS,
  BilisimStage,
  CueReveal,
  GeometricNaturePoster,
  r2,
  StudentBadge,
  useSceneSfx,
} from './shared';

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 01 – Her İş İçin Aynı Araç mı?
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene01ToolboxIntro(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tOpen = clock.cueTime('Bir önceki bölümde', 0.04);
  const tIcons = clock.cueTime('farklı alanlarda kullanıldığını', 0.25);
  const tSplit = clock.cueTime('her araç aynı işi yapmaz', 0.80);

  const pOpen = clock.windowProgress(tOpen, 1.0);
  const showIcons = props.thumbnail || hasReachedCue(props, 'farklı alanlarda kullanıldığını', 0.25);
  const pIcons = props.thumbnail ? 1 : clock.windowProgress(tIcons, 1.2);
  const showQuestion = props.thumbnail || hasReachedCue(props, 'hangi yapay zekâ aracını seçmeliyiz', 0.56);
  const showSplit = props.thumbnail || hasReachedCue(props, 'her araç aynı işi yapmaz', 0.80);
  const pSplit = props.thumbnail ? 1 : clock.windowProgress(tSplit, 0.9);

  useSceneSfx(showIcons && !props.thumbnail, props.isPlaying, 'soft-pop', 0.14, 1.05);
  useSceneSfx(showQuestion && !props.thumbnail, props.isPlaying, 'whoosh', 0.14, 1.0);

  const tools = [
    { id: 'text', label: 'Metin', role: 'Yazı & özet', Icon: FileText, color: ATS_COLORS.blueDark, bg: ATS_COLORS.blueSoft, border: '#7DD3FC' },
    { id: 'img', label: 'Görsel', role: 'Resim üretimi', Icon: ImageIcon, color: ATS_COLORS.violetDark, bg: ATS_COLORS.violetSoft, border: '#C4B5FD' },
    { id: 'voice', label: 'Ses', role: 'Komut & konuşma', Icon: Mic, color: ATS_COLORS.tealDark, bg: ATS_COLORS.tealSoft, border: '#5EEAD4' },
    { id: 'data', label: 'Veri', role: 'Tablo & grafik', Icon: BarChart3, color: ATS_COLORS.amberDark, bg: ATS_COLORS.amberSoft, border: '#FCD34D' },
  ];

  const spread = easeOutCubic(pSplit) * 10;

  return (
    <BilisimStage
      ariaLabel="Dijital araç kutusundan çıkan yapay zekâ simgeleri ve her iş için aynı araç mı sorusu"
      title="Her İş İçin Aynı Araç mı?"
      rightTag="Bölüm 2 • Giriş"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.5}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-5 min-h-0">
        {/* Top bar: student + central toolbox */}
        <div className="flex items-center justify-between gap-4 shrink-0">
          <StudentBadge label="Öğrenci" sublabel="Yeni okul görevi hazır" tone="blue" />
          <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-white border-2 border-sky-300 shadow-sm">
            <Sparkles className="w-6 h-6 text-sky-600 shrink-0" />
            <span className="text-[20px] font-extrabold text-slate-900">
              Yapay Zekâ Araç Kutusu
            </span>
          </div>
        </div>

        {/* Center showcase: Toolbox & emerging tool cards */}
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center">
          {/* Hero toolbox card (always opacity: 1 at t=0) */}
          <div className="col-span-5 h-full min-h-0 rounded-3xl bg-white border-2 border-sky-300 shadow-md p-6 flex flex-col items-center justify-center gap-4">
            <div
              className="w-24 h-24 rounded-3xl bg-sky-100 border-2 border-sky-300 flex items-center justify-center shadow-inner"
              style={{ transform: `scale(${r2(0.95 + 0.05 * pOpen)})` }}
            >
              <Wand2 className="w-12 h-12 text-sky-700" />
            </div>
            <div className="text-center">
              <div className="text-[26px] font-extrabold text-slate-900">Önceki Bölümden</div>
              <p className="text-[19px] font-semibold text-slate-600 mt-1.5 leading-snug">
                Farklı alanlarda çalışan birçok yapay zekâ aracı tanıdık.
              </p>
            </div>
          </div>

          {/* 4 emerging tools */}
          <div className="col-span-7 h-full min-h-0 grid grid-cols-2 gap-4 content-center">
            {tools.map((tool, i) => {
              const Icon = tool.Icon;
              const localP = props.thumbnail ? 1 : clamp01((pIcons - i * 0.14) / 0.5);
              const shiftX = (i % 2 === 0 ? -1 : 1) * spread;
              return (
                <CueReveal
                  key={tool.id}
                  visible={showIcons}
                  progress={localP}
                  offsetY={16}
                  style={{ transform: `translate3d(${r2(shiftX)}px, ${r2((1 - localP) * 16)}px, 0)` }}
                >
                  <div
                    className="rounded-2xl bg-white border-2 p-5 shadow-sm flex items-center gap-4"
                    style={{ borderColor: tool.border }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                      style={{ backgroundColor: tool.bg, color: tool.color }}
                    >
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[23px] font-extrabold text-slate-900">{tool.label}</div>
                      <div className="text-[18px] font-semibold text-slate-600">{tool.role}</div>
                    </div>
                  </div>
                </CueReveal>
              );
            })}
          </div>
        </div>

        {/* Bottom question banner */}
        <CueReveal visible={showQuestion} className="shrink-0">
          <div className="px-6 py-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 shadow-sm flex items-center justify-between gap-4">
            <span className="text-[22px] font-extrabold text-amber-950">
              Peki, her iş için aynı araç kullanılabilir mi?
            </span>
            <span className="px-4 py-1.5 rounded-full bg-white border border-amber-300 text-[18px] font-extrabold text-amber-900 shrink-0">
              {showSplit ? 'Hayır! İhtiyaca göre seçmeliyiz.' : 'Birlikte inceleyelim'}
            </span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 02 – Farklı Görevler, Farklı Araçlar (8 Kollu Ağ)
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene02ToolTaxonomy(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tExpand = clock.cueTime('farklı türlere ayrılır', 0.14);
  const pExpand = props.thumbnail ? 1 : clock.windowProgress(tExpand, 1.4);

  const cVoice = props.thumbnail || hasReachedCue(props, 'Konuşmak', 0.38);
  const cRec = props.thumbnail || hasReachedCue(props, 'içerik keşfetmek', 0.48);
  const cText = props.thumbnail || hasReachedCue(props, 'yazı yazmak', 0.58);
  const cImg = props.thumbnail || hasReachedCue(props, 'resim oluşturmak', 0.68);
  const cData = props.thumbnail || hasReachedCue(props, 'verileri incelemek', 0.80);

  useSceneSfx(pExpand > 0.1 && !props.thumbnail, props.isPlaying, 'soft-pop', 0.14, 1.0);

  const nodes = [
    { id: 'voice', label: 'Ses', x: 165, y: 120, Icon: Mic, active: cVoice, color: ATS_COLORS.blueDark, bg: ATS_COLORS.blueSoft },
    { id: 'rec', label: 'Öneri', x: 165, y: 240, Icon: Sparkles, active: cRec, color: ATS_COLORS.indigo, bg: ATS_COLORS.indigoSoft },
    { id: 'text', label: 'Metin', x: 165, y: 360, Icon: FileText, active: cText, color: ATS_COLORS.tealDark, bg: ATS_COLORS.tealSoft },
    { id: 'img', label: 'Görsel', x: 420, y: 405, Icon: ImageIcon, active: cImg, color: ATS_COLORS.violetDark, bg: ATS_COLORS.violetSoft },
    { id: 'trans', label: 'Çeviri', x: 748, y: 405, Icon: Languages, active: pExpand > 0.85, color: ATS_COLORS.amberDark, bg: ATS_COLORS.amberSoft },
    { id: 'tts', label: 'Seslendirme', x: 1003, y: 360, Icon: Volume2, active: pExpand > 0.85, color: ATS_COLORS.roseDark, bg: ATS_COLORS.roseSoft },
    { id: 'music', label: 'Müzik', x: 1003, y: 240, Icon: Music, active: pExpand > 0.85, color: ATS_COLORS.violetDark, bg: ATS_COLORS.violetSoft },
    { id: 'data', label: 'Veri analizi', x: 1003, y: 120, Icon: BarChart3, active: cData, color: ATS_COLORS.emeraldDark, bg: ATS_COLORS.emeraldSoft },
  ];

  const cx = 584;
  const cy = 225;

  return (
    <BilisimStage
      ariaLabel="Merkez yapay zekâ simgesinden sekiz kola ayrılan araç türleri ağı"
      title="Farklı Görevler, Farklı Araçlar"
      rightTag="8 Araç Türü"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={props.progress * 0.4}
    >
      <div className="absolute top-[130px] left-[56px] right-[56px] bottom-[90px]">
        {/* Radial SVG connections */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1168 500">
          {nodes.map((node, i) => {
            const segP = props.thumbnail ? 1 : clamp01((pExpand - i * 0.06) / 0.5);
            return (
              <AnimatedFlowLine
                key={node.id}
                x1={cx}
                y1={cy}
                x2={node.x}
                y2={node.y}
                progress={segP}
                color={node.active ? node.color : '#64748B'}
                trackColor="#CBD5E1"
                strokeWidth={node.active ? 4 : 2.5}
              />
            );
          })}
        </svg>

        {/* Center AI node (crisp at t=0) */}
        <div
          className="absolute w-[178px] h-[178px] rounded-full bg-white border-4 border-sky-500 shadow-lg flex flex-col items-center justify-center text-center"
          style={{ left: `${cx - 89}px`, top: `${cy - 89}px` }}
        >
          <Wand2 className="w-12 h-12 text-sky-600 mb-1" />
          <div className="text-[22px] font-extrabold text-slate-900 leading-tight">
            Yapay Zekâ
          </div>
          <div className="text-[17px] font-bold text-sky-700">Araç Ailesi</div>
        </div>

        {/* 8 tool nodes */}
        {nodes.map((node) => {
          const Icon = node.Icon;
          return (
            <div
              key={node.id}
              className="absolute w-[210px] h-[68px] -ml-[105px] -mt-[34px] rounded-2xl bg-white border-2 shadow-sm px-4 flex items-center gap-3"
              style={{
                left: `${node.x}px`,
                top: `${node.y}px`,
                borderColor: node.active ? node.color : '#CBD5E1',
                boxShadow: node.active ? `0 8px 20px -8px ${node.color}55` : undefined,
              }}
            >
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: node.bg, color: node.color }}
              >
                <Icon className="w-6 h-6" />
              </div>
              <span className="text-[20px] font-extrabold text-slate-900 truncate">
                {node.label}
              </span>
            </div>
          );
        })}
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 03 – Sesli Asistanlar ve Öneri Sistemleri
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene03VoiceAndRecommendation(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tWave = clock.cueTime('konuşarak verdiğimiz komutları', 0.14);

  const pWave = props.thumbnail ? 1 : clock.windowProgress(tWave, 1.4);
  const showAlarm = props.thumbnail || hasReachedCue(props, 'alarm kurmasını', 0.36);
  const showHist = props.thumbnail || hasReachedCue(props, 'izlediğimiz veya dinlediğimiz içeriklerden', 0.62);
  const showRec = props.thumbnail || hasReachedCue(props, 'yeni içerikler önerir', 0.80);

  useSceneSfx(showAlarm && !props.thumbnail, props.isPlaying, 'tick', 0.14, 1.1);
  useSceneSfx(showRec && !props.thumbnail, props.isPlaying, 'soft-pop', 0.14, 1.0);

  const waveBars = [20, 46, 62, 34, 68, 48, 28, 56, 38];
  const historyItems = ['Akustik Gitar', 'Bilim Podcast', 'Film Müziği'];
  const recItems = ['Sakin Piyano Listesi', 'Genç Bilim Sohbeti'];

  return (
    <BilisimStage
      ariaLabel="Sesli asistanın alarm kurması ve öneri sisteminin yeni içerik önermesi"
      title="Sesli Asistanlar ve Öneri Sistemleri"
      rightTag="2 Araç Türü"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={props.progress * 0.4}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-7 min-h-0">
        {/* Left: Voice assistant (always crisp at t=0) */}
        <div className="min-h-0 rounded-3xl bg-white border-2 border-sky-300 shadow-md p-6 flex flex-col gap-5 overflow-hidden">
          <div className="flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-sky-100 text-sky-700 flex items-center justify-center">
                <Mic className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[24px] font-extrabold text-slate-900">Sesli Asistan</div>
                <div className="text-[18px] font-semibold text-sky-700">Konuşarak komut ver</div>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex items-center justify-between gap-4 shrink-0">
            <span className="text-[20px] font-bold text-slate-900">
              “Yarın 07:30 için alarm kur.”
            </span>
            <div className="flex items-end gap-1 h-10 shrink-0">
              {waveBars.map((h, i) => {
                const s = Number(Math.abs(Math.sin(props.sceneTime * 4 + i * 0.8)).toFixed(2));
                const anim = props.thumbnail ? 0.75 : 0.35 + 0.65 * s;
                const scale = pWave > 0.05 ? anim : 0.25;
                return (
                  <div
                    key={i}
                    className="w-1.5 rounded-full bg-sky-500"
                    style={{ height: `${Math.round((h / 68) * 38 * scale) + 6}px` }}
                  />
                );
              })}
            </div>
          </div>

          <div className="flex-1 min-h-0 rounded-2xl bg-slate-50 border-2 border-slate-200 p-5 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center border-2"
                style={{
                  backgroundColor: showAlarm ? ATS_COLORS.emeraldSoft : '#FFFFFF',
                  borderColor: showAlarm ? ATS_COLORS.emerald : '#CBD5E1',
                  color: showAlarm ? ATS_COLORS.emeraldDark : '#64748B',
                }}
              >
                <AlarmClock className="w-9 h-9" />
              </div>
              <div>
                <div className="text-[36px] font-black text-slate-900 tracking-tight">07:30</div>
                <div className="text-[18px] font-bold text-slate-600">
                  {showAlarm ? 'Alarm kuruldu ✓' : 'Komut bekleniyor...'}
                </div>
              </div>
            </div>
            <div
              className="w-16 h-9 rounded-full p-1 flex items-center"
              style={{
                backgroundColor: showAlarm ? ATS_COLORS.emerald : '#CBD5E1',
                justifyContent: showAlarm ? 'flex-end' : 'flex-start',
              }}
            >
              <div className="w-7 h-7 rounded-full bg-white shadow" />
            </div>
          </div>
        </div>

        {/* Right: Recommendation system */}
        <div className="min-h-0 rounded-3xl bg-white border-2 border-indigo-300 shadow-md p-6 flex flex-col gap-5 overflow-hidden">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-indigo-100 text-indigo-700 flex items-center justify-center">
              <Headphones className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[24px] font-extrabold text-slate-900">Öneri Sistemi</div>
              <div className="text-[18px] font-semibold text-indigo-700">Tercihlere göre önerir</div>
            </div>
          </div>

          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 shrink-0">
            <div className="text-[18px] font-bold text-slate-600 mb-3">Daha önce dinlediklerin</div>
            <div className="flex flex-wrap gap-2.5">
              {historyItems.map((item) => (
                <div
                  key={item}
                  className="px-3.5 py-2 rounded-xl bg-white border-2 border-indigo-200 text-[18px] font-extrabold text-slate-800 flex items-center gap-2"
                >
                  <Play className="w-4 h-4 text-indigo-600 fill-indigo-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <CueReveal visible={showHist || showRec} className="flex-1 min-h-0 flex flex-col justify-center gap-3">
            <div className="text-[18px] font-extrabold text-indigo-800 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              <span>{showRec ? 'Senin için yeni öneriler' : 'Tercihler analiz ediliyor...'}</span>
            </div>
            <div className="grid grid-cols-1 gap-3">
              {recItems.map((rec, i) => (
                <CueReveal key={rec} visible={showRec} offsetY={12}>
                  <div className="rounded-2xl bg-indigo-50 border-2 border-indigo-300 px-4 py-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-9 h-9 rounded-xl bg-white border border-indigo-200 flex items-center justify-center text-[18px] font-black text-indigo-700">
                        {i + 1}
                      </span>
                      <span className="text-[20px] font-extrabold text-slate-900">{rec}</span>
                    </div>
                    <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />
                  </div>
                </CueReveal>
              ))}
            </div>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 04 – Metin Üreticiler
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene04TextGenerators(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tWrite = clock.cueTime('yazı yazmak', 0.14);

  const pWrite = props.thumbnail ? 1 : clock.windowProgress(tWrite, 1.8);
  const showSum = props.thumbnail || hasReachedCue(props, 'özetlemek', 0.30);
  const showIdea = props.thumbnail || hasReachedCue(props, 'yeni fikirler geliştirmek', 0.44);
  const showPara = props.thumbnail || hasReachedCue(props, 'bilgilendirici bir paragraf', 0.72);

  useSceneSfx(showSum && !props.thumbnail, props.isPlaying, 'soft-pop', 0.14, 1.0);
  useSceneSfx(showIdea && !props.thumbnail, props.isPlaying, 'tick', 0.14, 1.1);

  const fullText =
    'Geri dönüşüm; kâğıt, cam ve plastik atıkların yeniden işlenerek ham maddeye dönüştürülmesidir. Böylece doğal kaynaklar korunur ve çevre kirliliği azalır.';
  const shortText = 'Kısa özet: Atıkların geri kazanılması doğayı korur.';

  return (
    <BilisimStage
      ariaLabel="Metin üreticilerin yazı yazma, özet çıkarma ve fikir geliştirme işlevleri"
      title="Metin Üreticiler"
      rightTag="Yazı • Özet • Fikir"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.4}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-5 min-h-0">
        {/* Main digital document */}
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6">
          <div className="col-span-8 min-h-0 rounded-3xl bg-white border-2 border-teal-300 shadow-md overflow-hidden flex flex-col">
            <div className="px-5 py-3 bg-teal-50 border-b border-teal-200 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5">
                <FileText className="w-6 h-6 text-teal-700" />
                <span className="text-[20px] font-extrabold text-teal-950">Bilgilendirici Belge</span>
              </div>
              <span className="px-3 py-1 rounded-full bg-white border border-teal-200 text-[16px] font-bold text-teal-800">
                {showPara ? 'Düzenli paragraf ✓' : showSum ? 'Özetleniyor...' : 'Yazılıyor...'}
              </span>
            </div>

            <div className="flex-1 min-h-0 p-6 flex flex-col justify-center gap-5">
              <div
                className="rounded-2xl p-5 border-2"
                style={{
                  backgroundColor: showPara ? ATS_COLORS.emeraldSoft : '#F8FAFC',
                  borderColor: showPara ? ATS_COLORS.emerald : '#CBD5E1',
                }}
              >
                <p className="text-[23px] font-semibold text-slate-900 leading-relaxed">
                  <TypewriterText
                    text={fullText}
                    progress={pWrite}
                    minChars={18}
                    caretClassName="inline-block w-[3px] h-[22px] bg-teal-600 ml-0.5 align-middle"
                  />
                </p>
              </div>

              <CueReveal visible={showSum}>
                <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 px-5 py-3.5 flex items-center gap-3">
                  <ArrowRight className="w-6 h-6 text-amber-700 shrink-0" />
                  <span className="text-[21px] font-extrabold text-amber-950">{shortText}</span>
                </div>
              </CueReveal>
            </div>
          </div>

          {/* Right column: Idea bubbles */}
          <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
            <div className="flex items-center gap-2.5 text-[21px] font-extrabold text-slate-900">
              <Lightbulb className="w-6 h-6 text-amber-600" />
              <span>Fikir Balonları</span>
            </div>
            {[
              'Okulda pil toplama kutusu',
              'Su tasarrufu afiş sloganı',
              'Kâğıt ayrıştırma yarışı',
            ].map((idea, idx) => (
              <CueReveal key={idea} visible={showIdea} offsetY={12}>
                <div className="rounded-2xl bg-white border-2 border-sky-200 px-4 py-3.5 shadow-sm flex items-center gap-3">
                  <span className="w-8 h-8 rounded-full bg-sky-100 text-sky-800 text-[18px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-[19px] font-bold text-slate-800 leading-snug">{idea}</span>
                </div>
              </CueReveal>
            ))}
          </div>
        </div>

        {/* Bottom 3 function pills */}
        <div className="grid grid-cols-3 gap-4 shrink-0">
          {[
            { label: 'Yazı yazma', active: true, color: ATS_COLORS.tealDark, bg: ATS_COLORS.tealSoft },
            { label: 'Özet çıkarma', active: showSum, color: ATS_COLORS.amberDark, bg: ATS_COLORS.amberSoft },
            { label: 'Fikir geliştirme', active: showIdea, color: ATS_COLORS.blueDark, bg: ATS_COLORS.blueSoft },
          ].map((pill) => (
            <div
              key={pill.label}
              className="rounded-2xl border-2 px-5 py-3 text-center text-[20px] font-extrabold"
              style={{
                backgroundColor: pill.active ? pill.bg : '#FFFFFF',
                borderColor: pill.active ? pill.color : '#CBD5E1',
                color: pill.active ? pill.color : '#475569',
              }}
            >
              {pill.label}
            </div>
          ))}
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 05 – Görsel Üreticiler
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene05ImageGenerators(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tPrompt = clock.cueTime('yazıyla tarif ettiğimiz fikirleri', 0.08);
  const tCanvas = clock.cueTime('dijital resimlere dönüştürür', 0.28);
  const tTrees = clock.cueTime('yeşil ağaçların', 0.50);
  const tRiver = clock.cueTime('bir nehrin', 0.64);

  const pPrompt = props.thumbnail ? 1 : clock.windowProgress(tPrompt, 2.0);
  const pSky = props.thumbnail ? 1 : clock.windowProgress(tCanvas, 1.4);
  const pTrees = props.thumbnail ? 1 : clock.windowProgress(tTrees, 1.3);
  const pRiver = props.thumbnail ? 1 : clock.windowProgress(tRiver, 1.3);
  const showDone = props.thumbnail || hasReachedCue(props, 'bir görsel oluşturabilir', 0.84);

  useSceneSfx(pTrees > 0.1 && !props.thumbnail, props.isPlaying, 'soft-pop', 0.13, 1.0);
  useSceneSfx(showDone && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  return (
    <BilisimStage
      ariaLabel="Yazılı tarifin aşamalı olarak dijital doğa manzarasına dönüşmesi"
      title="Görsel Üreticiler"
      rightTag="Metinden Görsele"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={props.progress * 0.45}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0">
        {/* Left: Written prompt card */}
        <div className="col-span-5 min-h-0 rounded-3xl bg-white border-2 border-violet-300 shadow-md p-6 flex flex-col justify-between gap-4 overflow-hidden">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
                <Wand2 className="w-7 h-7" />
              </div>
              <div>
                <div className="text-[23px] font-extrabold text-slate-900">Yazılı Tarif</div>
                <div className="text-[18px] font-semibold text-violet-700">Yazıyla tarif et</div>
              </div>
            </div>

            <div className="rounded-2xl bg-violet-50 border-2 border-violet-200 p-5">
              <p className="text-[22px] font-bold text-slate-900 leading-relaxed">
                “
                <TypewriterText
                  text="Yeşil ağaçların bulunduğu, ortasından nehir geçen bir doğa manzarası."
                  progress={pPrompt}
                  minChars={10}
                  caretClassName="inline-block w-[3px] h-[22px] bg-violet-600 ml-0.5 align-middle"
                />
                ”
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {[
              { label: '1. Dağ & gökyüzü', on: pSky > 0.1 },
              { label: '2. Yeşil ağaçlar', on: pTrees > 0.1 },
              { label: '3. Nehir', on: pRiver > 0.1 },
            ].map((step) => (
              <span
                key={step.label}
                className="px-3.5 py-2 rounded-xl border-2 text-[18px] font-extrabold"
                style={{
                  backgroundColor: step.on ? ATS_COLORS.emeraldSoft : '#F8FAFC',
                  borderColor: step.on ? ATS_COLORS.emerald : '#CBD5E1',
                  color: step.on ? ATS_COLORS.emeraldDark : '#475569',
                }}
              >
                {step.label}
              </span>
            ))}
          </div>
        </div>

        {/* Right: Progressive geometric nature canvas */}
        <div className="col-span-7 min-h-0 rounded-3xl bg-white border-2 border-slate-200 shadow-md p-4 flex flex-col gap-3 overflow-hidden">
          <div className="flex items-center justify-between px-1 shrink-0">
            <div className="flex items-center gap-2 text-[20px] font-extrabold text-slate-900">
              <ImageIcon className="w-6 h-6 text-violet-600" />
              <span>Dijital Resim Tuvali</span>
            </div>
            <span className="px-3.5 py-1 rounded-full text-[16px] font-extrabold border"
              style={{
                backgroundColor: showDone ? ATS_COLORS.emeraldSoft : ATS_COLORS.violetSoft,
                borderColor: showDone ? ATS_COLORS.emerald : '#C4B5FD',
                color: showDone ? ATS_COLORS.emeraldDark : ATS_COLORS.violetDark,
              }}
            >
              {showDone ? 'Görsel oluşturuldu ✓' : 'Katmanlar çiziliyor'}
            </span>
          </div>

          <div className="flex-1 min-h-0">
            <GeometricNaturePoster
              skyP={pSky}
              treeP={pTrees}
              riverP={pRiver}
              title={showDone ? 'Doğa Manzarası' : undefined}
            />
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}
