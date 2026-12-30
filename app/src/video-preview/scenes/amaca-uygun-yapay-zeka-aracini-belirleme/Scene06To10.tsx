'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  FileText,
  Image as ImageIcon,
  Languages,
  Music,
  Orbit,
  Volume2,
  XCircle,
} from 'lucide-react';
import { AnimatedFlowLine, createAudioCueClock } from '../../kit';
import { clamp01, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ATS_COLORS,
  BilisimStage,
  CueReveal,
  r2,
  StudentBadge,
  useSceneSfx,
} from './shared';

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 06 – Çeviri Araçları ve Kontrol
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene06TranslationControl(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tFlow = clock.cueTime('başka bir dile aktarır', 0.16);

  const pFlow = props.thumbnail ? 1 : clock.windowProgress(tFlow, 1.3);
  const showWarn = props.thumbnail || hasReachedCue(props, 'her çeviri sonucu doğru olmayabilir', 0.36);
  const showIdiom = props.thumbnail || hasReachedCue(props, 'deyimlerin anlamı', 0.58);
  const showCheck = props.thumbnail || hasReachedCue(props, 'çevirileri kontrol etmeliyiz', 0.80);

  useSceneSfx(showWarn && !props.thumbnail, props.isPlaying, 'soft-pop', 0.14, 0.9);
  useSceneSfx(showCheck && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  return (
    <BilisimStage
      ariaLabel="Çeviri aracında metin aktarımı ve deyimlerde kontrol uyarısı"
      title="Çeviri Araçları ve Kontrol"
      rightTag="Deyimlere Dikkat"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.35}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-5 min-h-0">
        {/* Top translation pipeline */}
        <div className="grid grid-cols-12 gap-5 items-center shrink-0">
          <div className="col-span-4 rounded-3xl bg-white border-2 border-sky-300 shadow-md p-5">
            <div className="text-[17px] font-bold text-sky-700 mb-1.5">Kaynak Dil (İngilizce)</div>
            <div className="text-[26px] font-extrabold text-slate-900">“A piece of cake!”</div>
            <div className="text-[18px] font-semibold text-slate-600 mt-1">Deyim içeren ifade</div>
          </div>

          <div className="col-span-4 flex flex-col items-center gap-2">
            <div className="w-16 h-16 rounded-2xl bg-sky-100 border-2 border-sky-300 text-sky-700 flex items-center justify-center shadow-sm">
              <Languages className="w-9 h-9" />
            </div>
            <svg className="w-full h-10" viewBox="0 0 280 40">
              <AnimatedFlowLine x1={12} y1={20} x2={268} y2={20} progress={pFlow} color={ATS_COLORS.blue} strokeWidth={4} />
            </svg>
            <div className="text-[18px] font-extrabold text-slate-700">Çeviri Aracı</div>
          </div>

          <div className="col-span-4 rounded-3xl bg-white border-2 shadow-md p-5" style={{ borderColor: showWarn ? ATS_COLORS.amber : '#CBD5E1' }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[17px] font-bold text-amber-800">Hedef Dil (Türkçe)</span>
              {showWarn && <AlertTriangle className="w-6 h-6 text-amber-600" />}
            </div>
            <div className="text-[25px] font-extrabold text-slate-900">
              {showWarn ? '“Bir parça kek!” ?' : 'Çevriliyor...'}
            </div>
            <div className="text-[18px] font-semibold text-amber-800 mt-1">
              {showWarn ? 'Kelime anlamı hatalı olabilir!' : 'Anlam kontrol edilecek'}
            </div>
          </div>
        </div>

        {/* Idiom comparison */}
        <CueReveal visible={showIdiom} className="flex-1 min-h-0 grid grid-cols-2 gap-6 items-stretch">
          <div className="rounded-3xl bg-rose-50 border-2 border-rose-300 p-6 flex flex-col justify-center gap-2">
            <div className="flex items-center gap-2.5 text-rose-800">
              <XCircle className="w-7 h-7" />
              <span className="text-[21px] font-extrabold">Kelime Kelime Çeviri</span>
            </div>
            <div className="text-[28px] font-black text-slate-900">“Bir parça kek”</div>
            <p className="text-[19px] font-semibold text-slate-700">
              Cümlede gerçek anlamı yansıtmaz.
            </p>
          </div>

          <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-300 p-6 flex flex-col justify-center gap-2">
            <div className="flex items-center gap-2.5 text-emerald-800">
              <CheckCircle2 className="w-7 h-7" />
              <span className="text-[21px] font-extrabold">Anlatılmak İstenen Anlam</span>
            </div>
            <div className="text-[28px] font-black text-slate-900">“Çok kolay!”</div>
            <p className="text-[19px] font-semibold text-slate-700">
              İngilizcede bir işin kolay olduğunu anlatan deyimdir.
            </p>
          </div>
        </CueReveal>

        {/* Bottom warning bar */}
        <CueReveal visible={showCheck} className="shrink-0">
          <div className="px-6 py-3 rounded-2xl bg-amber-100 border-2 border-amber-400 flex items-center justify-center gap-3">
            <AlertTriangle className="w-6 h-6 text-amber-800 shrink-0" />
            <span className="text-[21px] font-extrabold text-amber-950">
              Deyimleri ve önemli çevirileri mutlaka kontrol et!
            </span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 07 – Seslendirme ve Müzik Araçları
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene07VoiceoverAndMusic(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tTts = clock.cueTime('yazılı metinleri sese dönüştürür', 0.14);
  const tMusic = clock.cueTime('melodi ve şarkı taslakları', 0.68);

  const pTts = props.thumbnail ? 1 : clock.windowProgress(tTts, 1.4);
  const showListen = props.thumbnail || hasReachedCue(props, 'bir metni dinleyebiliriz', 0.40);
  const showMusic = props.thumbnail || hasReachedCue(props, 'melodi ve şarkı taslakları', 0.68);
  const pMusic = props.thumbnail ? 1 : clock.windowProgress(tMusic, 1.5);

  useSceneSfx(showMusic && !props.thumbnail, props.isPlaying, 'soft-pop', 0.14, 1.1);

  const notes = [
    { x: 60, y: 120 },
    { x: 135, y: 92 },
    { x: 210, y: 108 },
    { x: 285, y: 74 },
    { x: 360, y: 88 },
  ];

  return (
    <BilisimStage
      ariaLabel="Seslendirme araçlarının yazıyı sese, müzik araçlarının notaları melodiye dönüştürmesi"
      title="Seslendirme ve Müzik Araçları"
      rightTag="Ses & Melodi"
      thumbnail={props.thumbnail}
      cameraPreset="pan-right"
      cameraProgress={props.progress * 0.4}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-7 min-h-0">
        {/* Left: Voiceover (TTS) */}
        <div className="min-h-0 rounded-3xl bg-white border-2 border-rose-300 shadow-md p-6 flex flex-col justify-between gap-5 overflow-hidden">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-rose-100 text-rose-700 flex items-center justify-center">
              <Volume2 className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[24px] font-extrabold text-slate-900">Seslendirme Araçları</div>
              <div className="text-[18px] font-semibold text-rose-700">Yazıyı sese dönüştürür</div>
            </div>
          </div>

          <div className="rounded-2xl bg-rose-50 border-2 border-rose-200 p-5">
            <div className="text-[22px] font-bold text-slate-900 leading-relaxed">
              “Güneş, Dünya’mıza ısı ve ışık verir.”
            </div>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-2xl bg-slate-50 border-2 border-slate-200 p-5">
            <div className="flex items-end gap-1.5 h-16 flex-1">
              {[24, 52, 38, 64, 44, 58, 30, 62, 46, 36, 54, 40].map((h, i) => {
                const s = Number(Math.abs(Math.sin(props.sceneTime * 4.5 + i * 0.7)).toFixed(2));
                const amp = props.thumbnail ? 0.8 : 0.35 + 0.65 * s;
                return (
                  <div
                    key={i}
                    className="flex-1 rounded-full bg-rose-500"
                    style={{ height: `${Math.round(h * (pTts > 0.05 ? amp : 0.25)) + 6}px` }}
                  />
                );
              })}
            </div>
            <div
              className="w-16 h-16 rounded-2xl border-2 flex items-center justify-center shrink-0"
              style={{
                backgroundColor: showListen ? ATS_COLORS.roseSoft : '#FFFFFF',
                borderColor: showListen ? ATS_COLORS.rose : '#CBD5E1',
                color: showListen ? ATS_COLORS.roseDark : '#64748B',
              }}
            >
              <Volume2 className="w-9 h-9" />
            </div>
          </div>
        </div>

        {/* Right: Music generation */}
        <div className="min-h-0 rounded-3xl bg-white border-2 border-violet-300 shadow-md p-6 flex flex-col justify-between gap-5 overflow-hidden">
          <div className="flex items-center gap-3 shrink-0">
            <div className="w-12 h-12 rounded-2xl bg-violet-100 text-violet-700 flex items-center justify-center">
              <Music className="w-7 h-7" />
            </div>
            <div>
              <div className="text-[24px] font-extrabold text-slate-900">Müzik Araçları</div>
              <div className="text-[18px] font-semibold text-violet-700">Melodi ve şarkı taslakları</div>
            </div>
          </div>

          <CueReveal visible={showMusic} className="flex-1 min-h-0 flex flex-col justify-center gap-4">
            <div className="rounded-2xl bg-violet-50 border-2 border-violet-200 p-4">
              <svg className="w-full h-[180px]" viewBox="0 0 420 180">
                {[52, 76, 100, 124, 148].map((y) => (
                  <line key={y} x1="16" y1={y} x2="404" y2={y} stroke="#C4B5FD" strokeWidth="2" />
                ))}
                <polyline
                  points={notes.map((n) => `${n.x},${n.y}`).join(' ')}
                  fill="none"
                  stroke="#7C3AED"
                  strokeWidth="4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeDasharray="360"
                  strokeDashoffset={r2(360 * (1 - pMusic))}
                />
                {notes.map((n, i) => {
                  const local = clamp01((pMusic - i * 0.14) / 0.35);
                  return (
                    <g key={i} opacity={local}>
                      <circle cx={n.x} cy={n.y} r="10" fill="#6D28D9" />
                      <line x1={n.x + 9} y1={n.y} x2={n.x + 9} y2={n.y - 36} stroke="#6D28D9" strokeWidth="3.5" />
                    </g>
                  );
                })}
              </svg>
            </div>
            <div className="text-[20px] font-extrabold text-violet-900 text-center">
              Notalar birleşerek melodi taslağı oluşturur.
            </div>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 08 – Veri Analizi Araçları
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene08DataAnalysis(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tScan = clock.cueTime('sayısal verileri inceleyerek', 0.12);
  const tChart = clock.cueTime('grafiklerle görebiliriz', 0.78);

  const pScan = props.thumbnail ? 1 : clock.windowProgress(tScan, 1.5);
  const showRel = props.thumbnail || hasReachedCue(props, 'aralarındaki ilişkileri', 0.36);
  const showPeak = props.thumbnail || hasReachedCue(props, 'dikkat çekici sonuçları', 0.56);
  const pChart = props.thumbnail ? 1 : clock.windowProgress(tChart, 1.2);
  const barGrow = props.thumbnail ? 1 : Math.max(pScan * 0.65, pChart);

  useSceneSfx(showPeak && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  const rows = [
    { label: 'Pzt', value: 18 },
    { label: 'Sal', value: 26 },
    { label: 'Çar', value: 42 },
    { label: 'Per', value: 30 },
  ];

  const maxVal = 48;

  return (
    <BilisimStage
      ariaLabel="Veri tablosunun analiz edilerek sütun grafiğine ve ilişki çizgisine dönüşmesi"
      title="Veri Analizi Araçları"
      rightTag="Tablo → Grafik"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.4}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0">
        {/* Left: Data table */}
        <div className="col-span-5 min-h-0 rounded-3xl bg-white border-2 border-emerald-300 shadow-md p-6 flex flex-col justify-between gap-4 overflow-hidden">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div className="text-[22px] font-extrabold text-slate-900">Okuma Etkinliği Verisi</div>
            </div>

            <div className="rounded-2xl border-2 border-slate-200 overflow-hidden">
              <div className="grid grid-cols-2 bg-slate-100 px-4 py-2.5 text-[18px] font-extrabold text-slate-700 border-b border-slate-200">
                <span>Gün</span>
                <span className="text-right">Sayfa</span>
              </div>
              {rows.map((row) => {
                const isPeak = row.value === 42 && showPeak;
                return (
                  <div
                    key={row.label}
                    className="grid grid-cols-2 px-4 py-3 text-[20px] font-bold border-b last:border-b-0 border-slate-200"
                    style={{
                      backgroundColor: isPeak ? ATS_COLORS.amberSoft : '#FFFFFF',
                      color: isPeak ? ATS_COLORS.amberDark : '#0F172A',
                    }}
                  >
                    <span>{row.label}</span>
                    <span className="text-right font-black">{row.value}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-[19px] font-extrabold text-emerald-900">
            Sayıları incele, ilişkileri ortaya çıkar.
          </div>
        </div>

        {/* Right: Animated bar chart */}
        <div className="col-span-7 min-h-0 rounded-3xl bg-white border-2 border-slate-200 shadow-md p-6 flex flex-col justify-between gap-3 overflow-hidden">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[22px] font-extrabold text-slate-900">Sütun Grafiği Analizi</span>
            {showPeak && (
              <span className="px-3.5 py-1 rounded-full bg-amber-100 border border-amber-300 text-[17px] font-extrabold text-amber-900">
                En yoğun: Çarşamba (42)
              </span>
            )}
          </div>

          <div className="flex-1 min-h-0">
            <svg className="w-full h-full" viewBox="0 0 560 320">
              {/* Grid lines */}
              {[60, 120, 180, 240].map((y) => (
                <line key={y} x1="46" y1={y} x2="532" y2={y} stroke="#E2E8F0" strokeWidth="2" />
              ))}
              <line x1="46" y1="264" x2="532" y2="264" stroke="#64748B" strokeWidth="3" />

              {/* Bars */}
              {rows.map((row, idx) => {
                const bx = 86 + idx * 116;
                const fullH = Math.round((row.value / maxVal) * 210);
                const curH = Math.round(fullH * easeOutCubic(barGrow));
                const by = 264 - curH;
                const isPeak = row.value === 42 && showPeak;
                return (
                  <g key={row.label}>
                    <rect
                      x={bx}
                      y={by}
                      width="66"
                      height={curH}
                      rx="12"
                      fill={isPeak ? '#D97706' : '#0D9488'}
                    />
                    <text x={bx + 33} y={Math.max(28, by - 12)} textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="800">
                      {row.value}
                    </text>
                    <text x={bx + 33} y="294" textAnchor="middle" fill="#334155" fontSize="20" fontWeight="700">
                      {row.label}
                    </text>
                  </g>
                );
              })}

              {/* Relationship trend line */}
              {showRel && (
                <polyline
                  points={rows
                    .map((row, idx) => {
                      const cx = 119 + idx * 116;
                      const cy = 264 - Math.round((row.value / maxVal) * 210 * easeOutCubic(barGrow));
                      return `${cx},${cy}`;
                    })
                    .join(' ')}
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="4"
                  strokeDasharray="10 6"
                />
              )}
            </svg>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 09 – Önce İhtiyacını Belirle
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene09DefineNeedFirst(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tSplit = clock.cueTime('ihtiyacımızı doğru belirlemektir', 0.25);

  const pSplit = props.thumbnail ? 1 : clock.windowProgress(tSplit, 1.3);
  const showRandom = props.thumbnail || hasReachedCue(props, 'araç seçmek doğru değildir', 0.52);
  const showMatch = props.thumbnail || hasReachedCue(props, 'göreve uygun olmalıdır', 0.78);

  useSceneSfx(showMatch && !props.thumbnail, props.isPlaying, 'correct', 0.14, 1.0);

  return (
    <BilisimStage
      ariaLabel="Proje görev kartının bilgi edinmek ve afiş tasarlamak olarak iki ihtiyaca ayrılması"
      title="Önce İhtiyacını Belirle"
      rightTag="İlk Adım"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-out"
      cameraProgress={props.progress * 0.35}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-5 min-h-0">
        {/* Top node: Student + Project card */}
        <div className="flex items-center justify-center gap-6 shrink-0">
          <StudentBadge label="Öğrenci" sublabel="Proje hazırlığı" tone="blue" />
          <div className="rounded-3xl bg-white border-2 border-sky-400 shadow-md px-7 py-4 flex items-center gap-3">
            <span className="text-[24px] font-extrabold text-slate-900">Görev Kartı:</span>
            <span className="px-4 py-1 rounded-full bg-sky-100 text-[20px] font-extrabold text-sky-900">
              Ne yapmak istiyorum?
            </span>
          </div>
        </div>

        {/* Connector SVG */}
        <div className="h-[58px] shrink-0">
          <svg className="w-full h-full" viewBox="0 0 1168 58">
            <AnimatedFlowLine x1={584} y1={0} x2={290} y2={58} progress={pSplit} color={ATS_COLORS.teal} strokeWidth={4} />
            <AnimatedFlowLine x1={584} y1={0} x2={878} y2={58} progress={pSplit} color={ATS_COLORS.violet} strokeWidth={4} />
          </svg>
        </div>

        {/* Two paths */}
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-7 items-stretch">
          <CueReveal visible={pSplit > 0.05 || Boolean(props.thumbnail)} className="min-h-0">
            <div className="h-full rounded-3xl bg-white border-2 border-teal-300 shadow-md p-6 flex flex-col justify-center gap-4">
              <div className="text-[23px] font-extrabold text-teal-900">İhtiyaç 1: Bilgi edinmek</div>
              <div className="flex items-center gap-4 rounded-2xl bg-teal-50 border-2 border-teal-200 p-4">
                <FileText className="w-10 h-10 text-teal-700 shrink-0" />
                <div>
                  <div className="text-[22px] font-extrabold text-slate-900">Metin Aracı</div>
                  <div className="text-[18px] font-semibold text-slate-600">Açıklama & özet üretir</div>
                </div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={pSplit > 0.25 || Boolean(props.thumbnail)} className="min-h-0">
            <div className="h-full rounded-3xl bg-white border-2 border-violet-300 shadow-md p-6 flex flex-col justify-center gap-4">
              <div className="text-[23px] font-extrabold text-violet-900">İhtiyaç 2: Afiş tasarlamak</div>
              <div className="flex items-center gap-4 rounded-2xl bg-violet-50 border-2 border-violet-200 p-4">
                <ImageIcon className="w-10 h-10 text-violet-700 shrink-0" />
                <div>
                  <div className="text-[22px] font-extrabold text-slate-900">Görsel Aracı</div>
                  <div className="text-[18px] font-semibold text-slate-600">Dijital resim oluşturur</div>
                </div>
              </div>
            </div>
          </CueReveal>
        </div>

        {/* Bottom warning / rule */}
        <div className="shrink-0 flex items-center justify-center gap-4">
          {showRandom && !showMatch && (
            <div className="px-6 py-3 rounded-2xl bg-rose-50 border-2 border-rose-300 text-[20px] font-extrabold text-rose-900 flex items-center gap-2.5">
              <XCircle className="w-6 h-6" />
              <span>Rastgele araç seçimi doğru değildir!</span>
            </div>
          )}
          {showMatch && (
            <div className="px-6 py-3 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-[20px] font-extrabold text-emerald-900 flex items-center gap-2.5">
              <CheckCircle2 className="w-6 h-6" />
              <span>İhtiyaca uygun araç = Başarılı çalışma</span>
            </div>
          )}
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 10 – Aynı Konu, Farklı Araç (Güneş Sistemi)
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene10SameTopicDifferentTool(props: PreviewSceneProps) {
  const showLeft = props.thumbnail || hasReachedCue(props, 'Güneş Sistemi hakkında bilgi edinmek', 0.14);
  const showLeftTool = props.thumbnail || hasReachedCue(props, 'metin aracını seçmelidir', 0.30);
  const showRight = props.thumbnail || hasReachedCue(props, 'afiş tasarlamak isteyen', 0.50);
  const showRightTool = props.thumbnail || hasReachedCue(props, 'görsel üretici kullanmalıdır', 0.64);
  const showBand = props.thumbnail || hasReachedCue(props, 'ihtiyaç farklı olduğu için', 0.80);

  useSceneSfx(showLeftTool && !props.thumbnail, props.isPlaying, 'soft-pop', 0.13, 1.0);
  useSceneSfx(showRightTool && !props.thumbnail, props.isPlaying, 'soft-pop', 0.13, 1.15);

  const angle = props.thumbnail ? 0.6 : props.sceneTime * 1.1;
  const cxOffset = Number((Math.cos(angle) * 44).toFixed(2));
  const cyOffset = Number((Math.sin(angle) * 44).toFixed(2));
  const px = r2(70 + cxOffset);
  const py = r2(70 + cyOffset);

  return (
    <BilisimStage
      ariaLabel="Güneş Sistemi konusunda bilgi edinmek için metin aracı, afiş hazırlamak için görsel aracı"
      title="Aynı Konu, Farklı Araç"
      rightTag="Örnek: Güneş Sistemi"
      thumbnail={props.thumbnail}
      cameraPreset="zoom-in"
      cameraProgress={props.progress * 0.35}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-5 min-h-0">
        {/* 3-column comparison: Left student | Center Solar System | Right student */}
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
          {/* Left: Info -> Text tool */}
          <div className="col-span-4 min-h-0 rounded-3xl bg-white border-2 border-teal-300 shadow-md p-5 flex flex-col justify-between gap-3">
            <StudentBadge label="1. Öğrenci" sublabel="Bilgi edinmek istiyor" tone="teal" size="sm" />
            <CueReveal visible={showLeft}>
              <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4 text-[19px] font-bold text-slate-900">
                “Güneş Sistemi hakkında bilgi edinmek istiyorum.”
              </div>
            </CueReveal>
            <CueReveal visible={showLeftTool}>
              <div className="rounded-2xl bg-white border-2 border-teal-400 p-4 flex items-center gap-3 shadow-sm">
                <FileText className="w-9 h-9 text-teal-700 shrink-0" />
                <div>
                  <div className="text-[20px] font-extrabold text-teal-950">Metin Aracı</div>
                  <div className="text-[17px] font-semibold text-slate-600">Bilgilendirici yazı üretir</div>
                </div>
              </div>
            </CueReveal>
          </div>

          {/* Center: Solar System emblem (hero at t=0) */}
          <div className="col-span-4 min-h-0 rounded-3xl bg-white border-2 border-sky-300 shadow-md p-5 flex flex-col items-center justify-center gap-3">
            <div
              className="w-[140px] h-[140px] rounded-full flex items-center justify-center shadow-inner"
              style={{ background: 'radial-gradient(circle, #1E3A8A 0%, #0F172A 100%)' }}
            >
              <svg className="w-[140px] h-[140px]" viewBox="0 0 140 140">
                <circle cx="70" cy="70" r="44" fill="none" stroke="#38BDF8" strokeWidth="2" strokeDasharray="5 5" opacity="0.7" />
                <circle cx="70" cy="70" r="18" fill="#FBBF24" />
                <circle cx={px} cy={py} r="8" fill="#38BDF8" />
              </svg>
            </div>
            <div className="text-[25px] font-black text-slate-900 flex items-center gap-2">
              <Orbit className="w-6 h-6 text-sky-600" />
              <span>Güneş Sistemi</span>
            </div>
            <div className="px-3.5 py-1 rounded-full bg-sky-100 text-[17px] font-extrabold text-sky-900">
              Aynı konu, 2 farklı ihtiyaç
            </div>
          </div>

          {/* Right: Poster -> Image tool */}
          <div className="col-span-4 min-h-0 rounded-3xl bg-white border-2 border-violet-300 shadow-md p-5 flex flex-col justify-between gap-3">
            <StudentBadge label="2. Öğrenci" sublabel="Afiş hazırlamak istiyor" tone="violet" size="sm" />
            <CueReveal visible={showRight}>
              <div className="rounded-2xl bg-violet-50 border border-violet-200 p-4 text-[19px] font-bold text-slate-900">
                “Güneş Sistemi hakkında afiş tasarlamak istiyorum.”
              </div>
            </CueReveal>
            <CueReveal visible={showRightTool}>
              <div className="rounded-2xl bg-white border-2 border-violet-400 p-4 flex items-center gap-3 shadow-sm">
                <ImageIcon className="w-9 h-9 text-violet-700 shrink-0" />
                <div>
                  <div className="text-[20px] font-extrabold text-violet-950">Görsel Üretici</div>
                  <div className="text-[17px] font-semibold text-slate-600">Renkli afiş taslağı üretir</div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        <CueReveal visible={showBand} className="shrink-0">
          <div className="px-6 py-3 rounded-2xl bg-sky-50 border-2 border-sky-300 flex items-center justify-center gap-3">
            <ArrowRight className="w-6 h-6 text-sky-700" />
            <span className="text-[22px] font-extrabold text-sky-950">
              İhtiyaç değişirse, seçilen araç da değişir!
            </span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}
