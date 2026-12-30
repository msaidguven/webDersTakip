'use client';

import React from 'react';
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Cpu,
  Database,
  FileText,
  Flame,
  Home,
  Image as ImageIcon,
  Languages,
  Mic,
  Monitor,
  Sparkles,
  Wind,
  Zap,
} from 'lucide-react';
import { createAudioCueClock } from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import {
  AIG_COLORS,
  BilisimStage,
  CueReveal,
  PioneerPortraitCard,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 6 – John McCarthy: Yapay Zekâ Adı Nasıl Ortaya Çıktı? (1956)
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene06JohnMcCarthy(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const show1956 = hasReachedCue(props, '1956 yılında', 0.25);
  const showDartmouth = hasReachedCue(
    props,
    'Dartmouth Konferansı',
    0.38
  );
  const showTerm = hasReachedCue(
    props,
    'yapay zekâ terimini ilk kez kullandı',
    0.58
  );
  const pDartmouth = clock.windowProgress(clock.cueTime('Dartmouth Konferansı', 0.38), 1.1);
  const pTerm = clock.windowProgress(
    clock.cueTime('yapay zekâ terimini ilk kez kullandı', 0.58),
    1.1
  );

  useSceneSfx(showDartmouth, props.isPlaying, 'soft-pop', 0.16, 1.0);
  useSceneSfx(showTerm, props.isPlaying, 'correct', 0.16, 1.05);

  return (
    <BilisimStage
      ariaLabel="John McCarthy 1956: Dartmouth Konferansı ve Yapay Zekâ terimi"
      title="John McCarthy: Yapay Zekâ Adı Nasıl Ortaya Çıktı?"
      rightTag="1956"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4 min-h-0">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Portrait */}
          <div className="col-span-4 min-h-0">
            <PioneerPortraitCard
              src={videoAssetUrl('yapay-zeka-araclari-ve-gelisimi/john-mccarthy.jpg')}
              alt="John McCarthy portresi"
              name="John McCarthy"
              years="1956"
              role="Yapay zekâ terimini ortaya atan öncü"
              objectPosition="top"
            />
          </div>

          {/* Dartmouth + Term reveal */}
          <div className="col-span-8 min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
            <CueReveal
              visible={props.thumbnail || showDartmouth}
              progress={props.thumbnail ? 1 : pDartmouth}
              className="col-span-7 min-h-0"
            >
              <div className="h-full min-h-0 flex flex-col rounded-2xl bg-white border-2 border-slate-200 shadow-sm overflow-hidden">
                <div className="px-4 py-2 bg-amber-50 border-b border-amber-200 shrink-0">
                  <span className="text-[18px] font-extrabold text-amber-950">
                    Dartmouth Konferansı (1956)
                  </span>
                </div>
                <div className="relative flex-1 min-h-0 bg-slate-100 p-2 flex items-center justify-center overflow-hidden">
                  <img
                    src={videoAssetUrl('yapay-zeka-araclari-ve-gelisimi/dartmouth-college.jpg')}
                    alt="Dartmouth College binası"
                    className="w-full h-full object-contain rounded-xl"
                  />
                </div>
                <div className="px-4 py-2 bg-white border-t border-slate-200 text-center text-[17px] font-bold text-slate-700 shrink-0">
                  Hazırlık sürecinde terim ilk kez kullanıldı
                </div>
              </div>
            </CueReveal>

            <CueReveal
              visible={props.thumbnail || showTerm}
              progress={props.thumbnail ? 1 : pTerm}
              className="col-span-5 min-h-0 flex flex-col justify-center gap-4"
            >
              <div className="p-5 rounded-3xl bg-sky-50 border-2 border-sky-300 shadow-sm flex flex-col items-center text-center gap-3">
                <span className="px-3 py-0.5 rounded-full bg-white border border-sky-200 text-sky-800 text-[16px] font-bold">
                  Yeni Kavram
                </span>
                <div className="text-[26px] font-black text-sky-950 leading-tight">
                  Artificial Intelligence
                </div>
                <ArrowRight className="w-7 h-7 text-sky-600 rotate-90" />
                <div className="text-[30px] font-black text-slate-900">Yapay Zekâ</div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Timeline 1950 -> 1956 */}
        <div className="shrink-0 h-[62px] px-8 rounded-2xl bg-white border-2 border-slate-200 shadow-sm flex items-center gap-6">
          <span className="text-[18px] font-extrabold text-slate-500">Tarih Çizelgesi</span>
          <div className="relative flex-1 h-2 bg-slate-200 rounded-full">
            <div
              className="absolute left-0 top-0 h-2 bg-sky-600 rounded-full"
              style={{ width: `${props.thumbnail || show1956 ? 60 : 28}%` }}
            />
            <div className="absolute left-[28%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-slate-500 border-2 border-white" />
            <div
              className="absolute left-[60%] top-1/2 -translate-x-1/2 -translate-y-1/2 w-5 h-5 rounded-full border-4 border-white shadow"
              style={{ backgroundColor: show1956 ? AIG_COLORS.amber : '#94A3B8' }}
            />
          </div>
          <span className="text-[18px] font-bold text-slate-500">1950</span>
          <span className="px-4 py-1 rounded-full bg-amber-100 text-amber-950 text-[20px] font-black">
            1956
          </span>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 7 – Fei-Fei Li: Bilgisayarlar Görselleri Nasıl Tanır? (ImageNet)
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene07FeiFeiLi(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const showGrid = hasReachedCue(
    props,
    'ImageNet gibi büyük görsel veri kümelerinin',
    0.26
  );
  const showVision = hasReachedCue(
    props,
    'bilgisayarların görüntüleri tanımasının',
    0.54
  );
  const showLink = hasReachedCue(props, 'önünü açtı', 0.72);
  const pGrid = clock.windowProgress(
    clock.cueTime('ImageNet gibi büyük görsel veri kümelerinin', 0.26),
    1.2
  );
  const pVision = clock.windowProgress(
    clock.cueTime('bilgisayarların görüntüleri tanımasının', 0.54),
    1.2
  );

  useSceneSfx(showGrid, props.isPlaying, 'tick', 0.15, 1.0);
  useSceneSfx(showVision, props.isPlaying, 'soft-pop', 0.16, 1.1);

  const labels = [
    { name: 'Kedi', color: '#D97706', bg: '#FEF3C7' },
    { name: 'Köpek', color: '#0284C7', bg: '#E0F2FE' },
    { name: 'Araba', color: '#7C3AED', bg: '#EDE9FE' },
    { name: 'Ağaç', color: '#059669', bg: '#D1FAE5' },
    { name: 'Kuş', color: '#0D9488', bg: '#CCFBF1' },
  ];

  return (
    <BilisimStage
      ariaLabel="Fei-Fei Li ve ImageNet görsel veri kümesi"
      title="Fei-Fei Li: Bilgisayarlar Görselleri Nasıl Tanır?"
      rightTag="Görsel Veri"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0">
          <PioneerPortraitCard
            src={videoAssetUrl('yapay-zeka-araclari-ve-gelisimi/fei-fei-li.jpg')}
            alt="Fei-Fei Li portresi"
            name="Fei-Fei Li"
            years="ImageNet"
            role="Büyük görsel veri kümeleri öncüsü"
            objectPosition="top"
          />
        </div>

        <div className="col-span-8 min-h-0 flex flex-col justify-center gap-5">
          {/* ImageNet Dataset Card */}
          <div className="p-5 rounded-3xl bg-white border-2 border-sky-200 shadow-sm flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Database className="w-7 h-7 text-sky-700" />
                <span className="text-[24px] font-black text-slate-900">
                  ImageNet — Görsel veri kümeleri
                </span>
              </div>
              <span className="px-3 py-0.5 rounded-full bg-sky-50 border border-sky-200 text-sky-800 text-[16px] font-bold">
                Uygulama değil, veri kümesi
              </span>
            </div>

            <div className="grid grid-cols-5 gap-3">
              {labels.map((item, idx) => {
                const visible = props.thumbnail || showGrid;
                const delayP = clamp01(pGrid * 1.4 - idx * 0.14);
                return (
                  <div
                    key={item.name}
                    className="p-3 rounded-2xl border-2 flex flex-col items-center justify-center gap-2 h-[112px]"
                    style={{
                      backgroundColor: item.bg,
                      borderColor: item.color,
                      opacity: visible ? Math.max(0.25, delayP) : 0.25,
                      transform: `translate3d(0, ${r2((1 - delayP) * 12)}px, 0)`,
                    }}
                  >
                    <ImageIcon className="w-8 h-8" style={{ color: item.color }} />
                    <span className="text-[19px] font-black text-slate-900">{item.name}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Recognition Output */}
          <CueReveal visible={props.thumbnail || showVision} progress={props.thumbnail ? 1 : pVision}>
            <div className="p-5 rounded-3xl bg-emerald-50 border-2 border-emerald-300 shadow-sm flex items-center justify-between gap-5">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-2xl bg-white border-2 border-emerald-300 flex items-center justify-center text-emerald-700 shrink-0">
                  <Monitor className="w-9 h-9" />
                </div>
                <div>
                  <div className="text-[22px] font-black text-emerald-950">Görüntü tanıma</div>
                  <p className="text-[18px] font-semibold text-emerald-900">
                    Bilgisayarlar nesneleri tanıma ve sınıflandırmada gelişti.
                  </p>
                </div>
              </div>
              {showLink && (
                <div className="px-4 py-2 rounded-full bg-emerald-600 text-white text-[17px] font-bold shrink-0">
                  Önünü açtı ✓
                </div>
              )}
            </div>
          </CueReveal>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 8 – Her Yapay Zekâ Aracı Her İşi Yapabilir mi?
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene08Specialization(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const rows = [
    { id: 'text', task: 'Metin yazma', tool: 'Metin aracı', phrase: 'metin oluşturmak', fallback: 0.28, color: '#0284C7', bg: '#E0F2FE', Icon: FileText },
    { id: 'image', task: 'Görsel üretme', tool: 'Görsel aracı', phrase: 'görsel hazırlamak', fallback: 0.42, color: '#7C3AED', bg: '#EDE9FE', Icon: ImageIcon },
    { id: 'audio', task: 'Ses işleme', tool: 'Ses aracı', phrase: 'ses işlemek', fallback: 0.56, color: '#0D9488', bg: '#CCFBF1', Icon: Mic },
    { id: 'data', task: 'Veri analizi', tool: 'Veri analizi aracı', phrase: 'verileri analiz etmek', fallback: 0.68, color: '#059669', bg: '#D1FAE5', Icon: BarChart3 },
    { id: 'translate', task: 'Çeviri yapma', tool: 'Çeviri aracı', phrase: 'hangi görev için tasarlandığını', fallback: 0.80, color: '#D97706', bg: '#FEF3C7', Icon: Languages },
  ];

  const showRule = hasReachedCue(
    props,
    'hangi görev için tasarlandığını',
    0.80
  );
  const pRule = clock.windowProgress(clock.cueTime('hangi görev için tasarlandığını', 0.80), 1.0);
  useSceneSfx(showRule, props.isPlaying, 'correct', 0.16, 1.0);

  return (
    <BilisimStage
      ariaLabel="Her yapay zekâ aracı her işi yapar mı? Göreve uygun araç eşleştirmesi"
      title="Her Araç Her İşi Yapar mı?"
      rightTag="Önemli Uyarı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4 min-h-0">
        <div className="px-5 py-3 rounded-2xl bg-amber-50 border-2 border-amber-300 text-center shrink-0">
          <span className="text-[22px] font-extrabold text-amber-950">
            Hayır! Her araç farklı bir görev için geliştirilir.
          </span>
        </div>

        {/* 5 matching rows */}
        <div className="flex-1 min-h-0 grid grid-cols-5 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
          {rows.map((row) => {
            const matched =
              props.thumbnail ||
              hasReachedCue(props, row.phrase, row.fallback);
            const p = props.thumbnail
              ? 1
              : clock.windowProgress(clock.cueTime(row.phrase, row.fallback), 0.9);
            const Icon = row.Icon;
            return (
              <div
                key={row.id}
                className="min-h-0 flex flex-col items-center justify-between gap-2 p-4 rounded-3xl bg-white border-2 shadow-sm"
                style={{
                  borderColor: matched ? row.color : '#CBD5E1',
                }}
              >
                <div className="w-full px-3 py-2 rounded-xl bg-slate-100 text-center text-[18px] font-bold text-slate-800">
                  {row.task}
                </div>

                <div className="flex flex-col items-center gap-1">
                  <div
                    className="w-1.5 h-8 rounded-full"
                    style={{ backgroundColor: matched ? row.color : '#E2E8F0' }}
                  />
                  <ArrowRight
                    className="w-6 h-6 rotate-90"
                    style={{ color: matched ? row.color : '#94A3B8' }}
                  />
                </div>

                <div
                  className="w-full flex-1 min-h-0 rounded-2xl border-2 p-3 flex flex-col items-center justify-center gap-2 text-center"
                  style={{
                    backgroundColor: matched ? row.bg : '#F8FAFC',
                    borderColor: matched ? row.color : '#CBD5E1',
                    opacity: matched ? Math.max(0.45, p) : 0.45,
                  }}
                >
                  <Icon className="w-9 h-9" style={{ color: row.color }} />
                  <span className="text-[18px] font-black text-slate-900 leading-tight">
                    {row.tool}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        <CueReveal visible={props.thumbnail || showRule} progress={props.thumbnail ? 1 : pRule} className="shrink-0">
          <div className="px-6 py-3 rounded-2xl bg-sky-600 text-white shadow-sm flex items-center justify-center gap-3">
            <Sparkles className="w-6 h-6 shrink-0" />
            <span className="text-[22px] font-black">Göreve uygun araç seç!</span>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 9 – Elektrik Altyapısı ve Ev Aletleri Benzetmesi
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene09Analogy(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const showHome = hasReachedCue(
    props,
    'evlerdeki cihazların çalışmasını',
    0.34
  );
  const showToaster = hasReachedCue(props, 'Tost makinesi', 0.48);
  const showVacuum = hasReachedCue(props, 'elektrikli süpürge', 0.56);
  const showTechLbl = hasReachedCue(
    props,
    'Teknoloji altyapıyı oluşturur',
    0.72
  );
  const showToolsLbl = hasReachedCue(
    props,
    'araçlar ise bu altyapıyı kullanarak',
    0.84
  );
  const pHome = clock.windowProgress(clock.cueTime('evlerdeki cihazların çalışmasını', 0.34), 1.0);

  useSceneSfx(showToaster, props.isPlaying, 'soft-pop', 0.15, 1.0);
  useSceneSfx(showToolsLbl, props.isPlaying, 'correct', 0.16, 1.0);

  return (
    <BilisimStage
      ariaLabel="Elektrik altyapısı ve ev aletleri benzetmesi"
      title="Elektrik Altyapısı ve Ev Aletleri"
      rightTag="Günlük Hayat Benzetmesi"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4 min-h-0">
        <div className="flex-1 min-h-0 grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
          {/* LEFT: Electrical Grid */}
          <div className="col-span-5 min-h-0 flex flex-col rounded-3xl bg-white border-3 border-amber-300 shadow-md overflow-hidden" style={{ borderWidth: '3px' }}>
            <div className="px-5 py-3 bg-amber-50 border-b border-amber-200 flex items-center justify-between shrink-0">
              <span className="text-[22px] font-black text-amber-950">Elektrik altyapısı</span>
              <Zap className="w-6 h-6 text-amber-600" />
            </div>
            <div className="flex-1 min-h-0 p-5 flex flex-col items-center justify-center gap-4">
              {/* Schematic power network diagram */}
              <div className="w-full flex items-center justify-around py-4 px-2 rounded-2xl bg-amber-50/70 border border-amber-200">
                <div className="flex flex-col items-center gap-1">
                  <div className="w-16 h-16 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow">
                    <Zap className="w-9 h-9" />
                  </div>
                  <span className="text-[16px] font-bold text-amber-950">Santral</span>
                </div>
                <ArrowRight className="w-7 h-7 text-amber-600" />
                <div className="flex flex-col items-center gap-1">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-400 text-amber-700 flex items-center justify-center shadow-sm">
                    <Cpu className="w-8 h-8" />
                  </div>
                  <span className="text-[16px] font-bold text-amber-950">Şebeke</span>
                </div>
                <ArrowRight className="w-7 h-7 text-amber-600" />
                <div className="flex flex-col items-center gap-1">
                  <div className="w-16 h-16 rounded-2xl bg-white border-2 border-amber-400 text-amber-700 flex items-center justify-center shadow-sm">
                    <Home className="w-8 h-8" />
                  </div>
                  <span className="text-[16px] font-bold text-amber-950">Ev</span>
                </div>
              </div>
              <p className="text-[18px] font-bold text-slate-700 text-center">
                Cihazların çalışmasını sağlayan temel sistemdir.
              </p>
            </div>
          </div>

          {/* CENTER arrow */}
          <div className="col-span-2 flex flex-col items-center justify-center gap-2">
            <div className="w-14 h-14 rounded-full bg-amber-100 border-2 border-amber-400 flex items-center justify-center text-amber-800 shadow-sm">
              <Zap className="w-7 h-7" />
            </div>
            <span className="text-[16px] font-extrabold text-amber-900 text-center">
              Enerji sağlar
            </span>
          </div>

          {/* RIGHT: Appliances */}
          <div
            className="col-span-5 min-h-0 flex flex-col rounded-3xl bg-white border-3 border-teal-300 shadow-md overflow-hidden"
            style={{
              borderWidth: '3px',
              opacity: props.thumbnail || showHome ? Math.max(0.35, pHome) : 0.3,
            }}
          >
            <div className="px-5 py-3 bg-teal-50 border-b border-teal-200 flex items-center justify-between shrink-0">
              <span className="text-[22px] font-black text-teal-950">Ev aletleri</span>
              <Home className="w-6 h-6 text-teal-700" />
            </div>
            <div className="flex-1 min-h-0 p-5 flex flex-col justify-center gap-4">
              <div
                className="p-4 rounded-2xl border-2 flex items-center gap-4"
                style={{
                  backgroundColor: props.thumbnail || showToaster ? '#FEF3C7' : '#F8FAFC',
                  borderColor: props.thumbnail || showToaster ? '#D97706' : '#CBD5E1',
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-white border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                  <Flame className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-[22px] font-black text-slate-900">Tost makinesi</div>
                  <div className="text-[17px] font-semibold text-slate-600">
                    Belirli bir iş yapan cihaz
                  </div>
                </div>
              </div>

              <div
                className="p-4 rounded-2xl border-2 flex items-center gap-4"
                style={{
                  backgroundColor: props.thumbnail || showVacuum ? '#CCFBF1' : '#F8FAFC',
                  borderColor: props.thumbnail || showVacuum ? '#0D9488' : '#CBD5E1',
                }}
              >
                <div className="w-14 h-14 rounded-xl bg-white border border-teal-200 flex items-center justify-center text-teal-700 shrink-0">
                  <Wind className="w-8 h-8" />
                </div>
                <div>
                  <div className="text-[22px] font-black text-slate-900">Elektrikli süpürge</div>
                  <div className="text-[17px] font-semibold text-slate-600">
                    Altyapıyı kullanan araç
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom AI mapping badges */}
        <div className="shrink-0 grid grid-cols-12 gap-4">
          <div className="col-span-5">
            <CueReveal visible={props.thumbnail || showTechLbl} offsetY={10}>
              <div className="px-5 py-3 rounded-2xl bg-blue-600 text-white text-center text-[21px] font-black shadow-sm">
                Yapay zekâ teknolojisi = Altyapı
              </div>
            </CueReveal>
          </div>
          <div className="col-span-2" />
          <div className="col-span-5">
            <CueReveal visible={props.thumbnail || showToolsLbl} offsetY={10}>
              <div className="px-5 py-3 rounded-2xl bg-teal-600 text-white text-center text-[21px] font-black shadow-sm">
                Yapay zekâ araçları = Uygulamalar
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </BilisimStage>
  );
}

/* ──────────────────────────────────────────────────────────────────────────
 * SAHNE 10 – Şimdi Sen Düşün: Altyapı mı, Araç mı? (Etkinlik + Bölüm 2 Geçişi)
 * ────────────────────────────────────────────────────────────────────────── */
export function Scene10ComparisonActivity(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  // First segment ends + 4s pauseBefore answer starts at "Elektrik şebekesi"
  const tAnswer = clock.cueTime('Elektrik şebekesi', 0.24);
  const answerReached = hasReachedCue(props, 'Elektrik şebekesi', 0.24);
  const showToolsAns = hasReachedCue(
    props,
    'Tost makinesi ve süpürge',
    0.38
  );
  const showTechLink = hasReachedCue(
    props,
    'teknoloji altyapıyı',
    0.54
  );
  const showToolsLink = hasReachedCue(
    props,
    'araçlar ise bu altyapıyı kullanan uygulamaları',
    0.66
  );
  const showNextQ = hasReachedCue(
    props,
    'hangi yapay zekâ aracını seçmeliyiz',
    0.78
  );
  const showNextChapter = hasReachedCue(
    props,
    'önce amacımızı belirlememiz gerekir',
    0.88
  );

  const pauseTotal = 4;
  const remaining = Math.min(pauseTotal, Math.max(0, tAnswer - props.sceneTime));

  useSceneSfx(answerReached, props.isPlaying, 'correct', 0.16, 1.0);
  useSceneSfx(showNextChapter, props.isPlaying, 'whoosh', 0.15, 1.0);

  return (
    <BilisimStage
      ariaLabel="Şimdi sen düşün: Altyapı mı, araç mı? Sonraki bölüme geçiş"
      title="Şimdi Sen Düşün!"
      rightTag="Etkinlik"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[132px] left-[56px] right-[56px] bottom-[92px] flex flex-col gap-4 min-h-0">
        {/* Timer pill */}
        <div className="flex items-center justify-between gap-4 shrink-0">
          <div className="text-[20px] font-extrabold text-slate-800">
            Hangisi altyapıyı, hangisi doğrudan kullanılan aracı temsil ediyor?
          </div>
          <ThinkTimerPill
            remainingSec={props.thumbnail ? 0 : remaining}
            totalSec={pauseTotal}
            done={props.thumbnail || answerReached}
          />
        </div>

        {/* Two big comparison cards */}
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          <div
            className="min-h-0 flex flex-col justify-between p-5 rounded-3xl bg-white border-3 shadow-md"
            style={{
              borderWidth: '3px',
              borderColor: props.thumbnail || answerReached ? AIG_COLORS.indigo : '#CBD5E1',
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                <Zap className="w-8 h-8" />
              </div>
              <div className="text-[26px] font-black text-slate-900">Elektrik şebekesi</div>
            </div>

            <CueReveal visible={props.thumbnail || answerReached} offsetY={12}>
              <div className="p-4 rounded-2xl bg-blue-50 border-2 border-blue-300 flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-blue-700 shrink-0" />
                <div>
                  <div className="text-[22px] font-black text-blue-950">
                    Elektrik şebekesi = Altyapı
                  </div>
                  {(props.thumbnail || showTechLink) && (
                    <div className="text-[18px] font-bold text-blue-800">
                      → Yapay zekâ teknolojisi
                    </div>
                  )}
                </div>
              </div>
            </CueReveal>
          </div>

          <div
            className="min-h-0 flex flex-col justify-between p-5 rounded-3xl bg-white border-3 shadow-md"
            style={{
              borderWidth: '3px',
              borderColor: props.thumbnail || showToolsAns ? AIG_COLORS.teal : '#CBD5E1',
            }}
          >
            <div className="flex items-center gap-3">
              <div className="w-14 h-14 rounded-2xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                <Flame className="w-8 h-8" />
              </div>
              <div className="text-[26px] font-black text-slate-900">Ev aletleri</div>
            </div>

            <CueReveal visible={props.thumbnail || showToolsAns} offsetY={12}>
              <div className="p-4 rounded-2xl bg-teal-50 border-2 border-teal-300 flex items-center gap-3">
                <CheckCircle2 className="w-7 h-7 text-teal-700 shrink-0" />
                <div>
                  <div className="text-[22px] font-black text-teal-950">
                    Ev aletleri = Araçlar
                  </div>
                  {(props.thumbnail || showToolsLink) && (
                    <div className="text-[18px] font-bold text-teal-800">
                      → Yapay zekâ araçları (uygulamalar)
                    </div>
                  )}
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Next Chapter Transition Banner (no closing/thank-you message!) */}
        <CueReveal visible={props.thumbnail || showNextQ || showNextChapter} offsetY={12} className="shrink-0">
          <div className="px-6 py-4 rounded-2xl bg-gradient-to-r from-sky-600 to-blue-700 text-white shadow-md flex items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="text-[16px] font-extrabold uppercase tracking-wider text-sky-100">
                {props.thumbnail || showNextChapter
                  ? 'Sonraki Bölüm · Bölüm 2 / 5 · ID: 3382'
                  : 'Yeni Soru'}
              </div>
              <div className="text-[23px] font-black leading-tight truncate">
                {props.thumbnail || showNextChapter
                  ? 'Amaca Uygun Yapay Zekâ Aracını Belirleme'
                  : 'Peki, hangi yapay zekâ aracını seçmeliyiz?'}
              </div>
            </div>
            <div className="w-12 h-12 rounded-full bg-white/20 flex items-center justify-center shrink-0">
              <ArrowRight className="w-7 h-7 text-white" />
            </div>
          </div>
        </CueReveal>
      </div>
    </BilisimStage>
  );
}
