'use client';

import React from 'react';
import {
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  Cpu,
  Database,
  HelpCircle,
  MapPin,
  Mic,
  Music,
  Pill,
  XCircle,
} from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSETS,
  CueReveal,
  ModelStage,
  PhotoCard,
  ThinkTimerPill,
  r2,
  useModelSfx,
} from './shared';

/** SAHNE 01 – Bir çöp kutusu düşünebilir mi? */
export function Scene01ProblemOpening(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'plastik mi, cam mı', fallbackProgress: 0.25 },
    { phrase: 'nasıl geliştirilebileceğini', fallbackProgress: 0.65 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'plastik mi, cam mı', 0.22, 0.58, 1.4));
  const scanT = easeOutCubic(cueProgress(props, 'nasıl geliştirilebileceğini', 0.6, 0.92, 1.2));
  const scanY = lerp(12, 86, (scanT * 1.8) % 1);
  useModelSfx(stage >= 2, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Bir çöp kutusu düşünebilir mi?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-6">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Akıllı Geri Dönüşüm</div>
            <div className="text-[18px] font-bold text-sky-700 mt-1">Atığı doğru tanıyabilir miyiz?</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Bir çöp kutusu düşünebilir mi?"
      title="Bir Çöp Kutusu Düşünebilir mi?"
      rightTag="Gerçek Hayat Problemi"
      caption={stage >= 2 ? 'Atığı doğru tanıyabilir miyiz?' : 'Bir problemimiz var!'}
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Recycling bins */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[17px] font-extrabold text-slate-900">Geri Dönüşüm Kutuları</span>
            <span className="px-3 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[13px] font-extrabold">
              Hangi Kutu?
            </span>
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-2">
            <img
              src={ASSETS.geriDonusumKutulari}
              alt="Geri dönüşüm kutuları"
              className="w-full h-full object-contain rounded-lg"
              style={{
                transform: `scale(${r2(lerp(1, 0.96, zoomT))})`,
                opacity: r2(lerp(1, 0.78, zoomT)),
              }}
            />
          </div>
        </div>

        {/* Right: PET bottle with camera zoom + digital scan frame */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-md p-4 flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[17px] font-extrabold text-slate-900">Eldeki Atık: PET Şişe</span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold">
              <HelpCircle className="w-3.5 h-3.5" />
              {stage >= 2 ? 'Taranıyor' : 'Belirsiz'}
            </span>
          </div>

          <div className="relative flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-2">
            <img
              src={ASSETS.petSise}
              alt="Plastik PET şişe"
              className="w-full h-full object-contain rounded-lg"
              style={{ transform: `scale(${r2(lerp(1, 1.12, zoomT))})` }}
            />

            {/* Digital scan frame */}
            {stage >= 1 && (
              <div
                className="absolute inset-4 rounded-xl border-2 border-sky-500 pointer-events-none"
                style={{ opacity: r2(clamp01(zoomT * 1.4)) }}
              >
                <span className="absolute -top-1 -left-1 w-4 h-4 border-t-4 border-l-4 border-sky-600 rounded-tl" />
                <span className="absolute -top-1 -right-1 w-4 h-4 border-t-4 border-r-4 border-sky-600 rounded-tr" />
                <span className="absolute -bottom-1 -left-1 w-4 h-4 border-b-4 border-l-4 border-sky-600 rounded-bl" />
                <span className="absolute -bottom-1 -right-1 w-4 h-4 border-b-4 border-r-4 border-sky-600 rounded-br" />
                {stage >= 2 && (
                  <div
                    className="absolute left-0 right-0 h-1 bg-sky-500/80 shadow-sm"
                    style={{ top: `${r2(scanY)}%` }}
                  />
                )}
              </div>
            )}
          </div>

          <CueReveal visible={stage >= 2} className="mt-2 shrink-0">
            <div className="px-3 py-2 rounded-xl bg-sky-50 border border-sky-200 text-[14px] font-bold text-sky-900 flex items-center justify-between">
              <span>Dijital Analiz Alanı</span>
              <span className="text-sky-700 font-black">Plastik / Cam / Kâğıt?</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 02 – Video başlığı */
export function Scene02VideoTitle(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'nasıl geliştirildiğini', 0.12);
  const s2 = hasReachedCue(props, 'eğitildiğini', 0.34);
  const s3 = hasReachedCue(props, 'uygulandığını', 0.56);
  const s4 = hasReachedCue(props, 'değerlendirildiğini', 0.76);
  const ringT = easeOutCubic(cueProgress(props, 'nasıl geliştirildiğini', 0.1, 0.85, 2.5));

  const nodes = [
    { id: 'dev', label: '1. Geliştir', sub: 'Veri & Etiket', active: s1, Icon: Database, color: '#0284C7', bg: '#E0F2FE' },
    { id: 'train', label: '2. Eğit', sub: 'Örüntü Öğrenme', active: s2, Icon: Cpu, color: '#2563EB', bg: '#DBEAFE' },
    { id: 'apply', label: '3. Uygula', sub: 'Robotik Tepki', active: s3, Icon: Bot, color: '#0D9488', bg: '#CCFBF1' },
    { id: 'eval', label: '4. Değerlendir', sub: 'Test & Etik', active: s4, Icon: CheckCircle2, color: '#059669', bg: '#ECFDF5' },
  ];

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Yapay Zekâ Araçları ile Model Geliştirme" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-10 py-6 rounded-2xl bg-white border-2 border-sky-300 shadow-lg text-center">
            <div className="text-[32px] font-black text-slate-900">Yapay Zekâ Araçları ile Model Geliştirme</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Yapay Zekâ Araçları ile Model Geliştirme"
      title="Yapay Zekâ Araçları ile Model Geliştirme"
      rightTag="BTY.6.5.3"
      caption="Geliştirme → Eğitim → Uygulama → Değerlendirme"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[144px] flex items-center justify-between gap-6">
        {/* Centerpiece: Scanned bottle */}
        <div className="w-[340px] h-full rounded-2xl bg-white border-2 border-sky-300 shadow-md p-4 flex flex-col min-h-0 overflow-hidden shrink-0">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="text-[16px] font-extrabold text-slate-900">Ana Örneğimiz</span>
            <span className="px-2.5 py-0.5 rounded-full bg-sky-100 text-sky-900 text-[12px] font-extrabold">
              Akıllı Çöp Kutusu
            </span>
          </div>
          <div className="relative flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-2">
            <img src={ASSETS.petSise} alt="PET şişe taraması" className="w-full h-full object-contain rounded-lg" />
            <div
              className="absolute inset-3 rounded-xl border-2 border-dashed border-sky-500 pointer-events-none"
              style={{ transform: `scale(${r2(lerp(0.94, 1.0, ringT))})` }}
            />
          </div>
        </div>

        {/* Right: 4 process pillars */}
        <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
          {nodes.map((n) => {
            const Icon = n.Icon;
            return (
              <CueReveal key={n.id} visible={n.active}>
                <div
                  className="rounded-2xl bg-white border-2 p-5 shadow-sm flex items-center gap-4"
                  style={{ borderColor: n.color }}
                >
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ backgroundColor: n.bg }}
                  >
                    <Icon className="w-7 h-7" style={{ color: n.color }} />
                  </div>
                  <div>
                    <div className="text-[22px] font-black text-slate-900">{n.label}</div>
                    <div className="text-[15px] font-semibold text-slate-600 mt-0.5">{n.sub}</div>
                  </div>
                </div>
              </CueReveal>
            );
          })}
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 03 – Yapay zekâ modeli nedir? */
export function Scene03AiModelDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const examplesHit = hasReachedCue(props, 'çok sayıda örneği', 0.25);
  const classifyHit = hasReachedCue(props, 'nesneleri ayırt etmeyi', 0.52);
  const defHit = hasReachedCue(props, 'yapay zekâ modeli denir', 0.78);
  const flowT = easeInOutCubic(cueProgress(props, 'nesneleri ayırt etmeyi', 0.45, 0.85, 1.5));
  useModelSfx(defHit, props.isPlaying, 'soft-pop', 0.16);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Yapay Zekâ Modeli" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Yapay Zekâ Modeli</div>
            <div className="text-[17px] font-bold text-sky-700 mt-1">Verilerle öğrenen mantıksal yapı</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Yapay Zekâ Modeli"
      title="Yapay Zekâ Modeli Nedir?"
      rightTag="Temel Kavram"
      caption={defHit ? 'Verilerle öğrenen mantıksal yapı' : undefined}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-center min-h-0 overflow-hidden">
        {/* Input object photos */}
        <div className="col-span-4 h-full flex flex-col justify-center gap-3 min-h-0">
          <PhotoCard
            src={ASSETS.petSise}
            alt="Plastik şişe"
            title="Örnek 1: Plastik"
            badgeText="Veri"
            imgHeightClass="h-[110px]"
          />
          <CueReveal visible={examplesHit}>
            <PhotoCard
              src={ASSETS.camSise}
              alt="Cam şişe"
              title="Örnek 2: Cam"
              badgeText="Veri"
              badgeTone="emerald"
              imgHeightClass="h-[110px]"
            />
          </CueReveal>
        </div>

        {/* Center: AI Model Core */}
        <div className="col-span-4 flex flex-col items-center justify-center gap-3">
          <div className="flex items-center gap-2 text-sky-700 font-bold text-[15px]">
            <span>Örnekler İncelenir</span>
            <ArrowRight
              className="w-5 h-5"
              style={{ transform: `translateX(${r2(lerp(-4, 6, flowT))}px)` }}
            />
          </div>

          <div
            className="w-full rounded-2xl bg-white border-2 p-6 shadow-md text-center"
            style={{ borderColor: defHit ? '#0284C7' : '#94A3B8' }}
          >
            <div className="w-16 h-16 mx-auto rounded-2xl bg-sky-100 flex items-center justify-center">
              <Cpu className="w-9 h-9 text-sky-700" />
            </div>
            <div className="mt-3 text-[24px] font-black text-slate-900">
              {defHit ? 'Yapay Zekâ Modeli' : 'Analiz Alanı'}
            </div>
            <div className="mt-1 text-[15px] font-semibold text-slate-600">
              Örüntüleri öğrenen mantıksal yapı
            </div>
          </div>
        </div>

        {/* Right: Classified outputs */}
        <div className="col-span-4 flex flex-col justify-center gap-3">
          <CueReveal visible={classifyHit}>
            <div className="rounded-2xl bg-white border-2 border-sky-300 p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[18px] font-black text-slate-900">Plastik Sınıfı</div>
                <div className="text-[14px] font-semibold text-slate-600">Ayırt edildi</div>
              </div>
              <CheckCircle2 className="w-7 h-7 text-sky-600" />
            </div>
          </CueReveal>
          <CueReveal visible={classifyHit}>
            <div className="rounded-2xl bg-white border-2 border-emerald-300 p-4 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[18px] font-black text-slate-900">Cam Sınıfı</div>
                <div className="text-[14px] font-semibold text-slate-600">Ayırt edildi</div>
              </div>
              <CheckCircle2 className="w-7 h-7 text-emerald-600" />
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 04 – Model her şeyi bilemez (before-after) */
export function Scene04ModelSpecificPurpose(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const wasteHit = hasReachedCue(props, 'hedeflenen probleme', 0.28);
  const classHit = hasReachedCue(props, 'atıkları tanımak', 0.52);
  const musicHit = hasReachedCue(props, 'müzik bestelemesini', 0.74);
  const rejectT = easeOutCubic(cueProgress(props, 'müzik bestelemesini', 0.72, 0.96, 0.9));
  useModelSfx(musicHit, props.isPlaying, 'soft-alert', 0.16);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Modelin Sınırları" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Modelin Sınırları</div>
            <div className="text-[17px] font-bold text-sky-700 mt-1">Her model belirli bir amaç için eğitilir</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Modelin Sınırları"
      title="Model Her Şeyi Bilemez"
      rightTag="Görev Sınırı"
      caption="Her modelin belirli bir amacı vardır."
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Target problem (Waste classification) */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 shadow-sm p-5 flex flex-col justify-center gap-3">
          <div className="flex items-center justify-between shrink-0">
            <span className="text-[20px] font-black text-slate-900">Eğitildiği Görev: Atık Tanıma</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[13px] font-extrabold">
              Görev Alanı
            </span>
          </div>
          <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-3 min-h-0">
            <PhotoCard src={ASSETS.petSise} alt="Plastik" title="Plastik" imgHeightClass="h-[130px]" />
            <PhotoCard src={ASSETS.camSise} alt="Cam" title="Cam" badgeTone="emerald" imgHeightClass="h-[130px]" />
            <PhotoCard src={ASSETS.kagitAtigi} alt="Kâğıt" title="Kâğıt" badgeTone="amber" imgHeightClass="h-[130px]" />
          </div>
          <CueReveal visible={wasteHit || classHit}>
            <div className="px-4 py-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-[15px] font-bold text-emerald-900 flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
              <span>Model yalnızca tanımlanan atık sınıflarını ayırt eder.</span>
            </div>
          </CueReveal>
        </div>

        {/* Right: Out of scope task (Music composition) */}
        <div
          className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-center gap-4"
          style={{
            borderColor: musicHit ? '#E11D48' : '#CBD5E1',
            opacity: musicHit ? 1 : 0.35,
            transition: 'opacity 300ms ease, border-color 300ms ease',
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">Hedef Dışı İstek: Müzik Besteleme</span>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[13px] font-extrabold">
              Görev Dışı
            </span>
          </div>

          <div className="rounded-xl bg-rose-50/70 border border-rose-200 p-6 flex items-center justify-center gap-6">
            <div
              className="w-20 h-20 rounded-2xl bg-white border-2 border-rose-300 flex items-center justify-center shadow-sm"
              style={{ transform: `translateX(${r2(lerp(-16, 0, rejectT))}px)` }}
            >
              <Music className="w-10 h-10 text-rose-600" />
            </div>
            <XCircle className="w-12 h-12 text-rose-600 shrink-0" />
          </div>

          <div className="px-4 py-2.5 rounded-xl bg-rose-50 border border-rose-200 text-[15px] font-bold text-rose-900">
            Atık modeli müzik bestelemeyi öğrenmemiştir.
          </div>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 05 – Girdi, işlem ve çıktı (process-flow) */
export function Scene05InputProcessOutput(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const inputHit = hasReachedCue(props, 'girdi alınır', 0.14);
  const typesHit = hasReachedCue(props, 'fotoğraf, ses, metin', 0.3);
  const procHit = hasReachedCue(props, 'örüntülerle karşılaştırır', 0.52);
  const outHit = hasReachedCue(props, 'çıktıdır', 0.78);
  const flowT = easeInOutCubic(cueProgress(props, 'örüntülerle karşılaştırır', 0.45, 0.85, 1.5));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Girdi, İşlem, Çıktı" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Girdi → İşlem → Çıktı</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Model Nasıl Çalışır?"
      title="Model Nasıl Çalışır?"
      rightTag="Temel Akış"
      caption="Girdi → İşlem → Çıktı"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-center min-h-0 overflow-hidden">
        {/* 1. Girdi */}
        <div className="col-span-4 h-full min-h-0 flex flex-col justify-center gap-3">
          <PhotoCard
            src={ASSETS.petSise}
            alt="Plastik şişe girdisi"
            title="1. Girdi"
            badgeText={inputHit ? 'Alındı' : 'Hazır'}
            badgeTone="blue"
            borderColor="#0284C7"
            imgHeightClass="h-[180px]"
          />
          <CueReveal visible={typesHit}>
            <div className="px-3.5 py-2 rounded-xl bg-white border border-slate-200 text-[14px] font-bold text-slate-700 text-center">
              Fotoğraf • Ses • Metin • Sensör
            </div>
          </CueReveal>
        </div>

        {/* 2. İşlem */}
        <div className="col-span-4 flex flex-col items-center justify-center gap-3">
          <CueReveal visible={procHit} className="w-full">
            <div className="rounded-2xl bg-white border-2 border-indigo-400 p-6 shadow-md text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-indigo-100 flex items-center justify-center">
                <Cpu
                  className="w-9 h-9 text-indigo-700"
                  style={{ transform: `scale(${r2(lerp(0.95, 1.08, flowT))})` }}
                />
              </div>
              <div className="mt-3 text-[22px] font-black text-slate-900">2. İşlem</div>
              <div className="mt-1 text-[15px] font-semibold text-slate-600">
                Öğrenilen örüntülerle karşılaştırma
              </div>
            </div>
          </CueReveal>
        </div>

        {/* 3. Çıktı */}
        <div className="col-span-4 flex flex-col items-center justify-center">
          <CueReveal visible={outHit} className="w-full">
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-md text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-100 flex items-center justify-center">
                <CheckCircle2 className="w-9 h-9 text-emerald-700" />
              </div>
              <div className="mt-3 text-[22px] font-black text-slate-900">3. Çıktı</div>
              <div className="mt-2 inline-block px-4 py-1.5 rounded-full bg-emerald-600 text-white text-[16px] font-black">
                PLASTİK ATIK
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 06 – Gerçek hayat problemi belirleme */
export function Scene06ProblemDefinition(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const problemHit = hasReachedCue(props, 'açık, anlaşılır', 0.35);
  const wrongHit = hasReachedCue(props, 'yanlış kutulara atılması', 0.65);
  const moveT = easeInOutCubic(cueProgress(props, 'yanlış kutulara atılması', 0.6, 0.9, 1.1));

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Önce Problemi Belirle" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Önce Problemi Belirle</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Önce Problemi Belirle"
      title="Önce Problemi Belirle"
      rightTag="1. Adım"
      caption="Problem: Atıkların yanlış ayrıştırılması"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[17px] font-extrabold text-slate-900 mb-2 shrink-0">Okul Koridoru Kutuları</div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden flex items-center justify-center p-2">
            <img
              src={ASSETS.geriDonusumKutulari}
              alt="Okul geri dönüşüm kutuları"
              className="w-full h-full object-contain rounded-lg"
            />
          </div>
        </div>

        <div className="col-span-6 flex flex-col justify-center gap-4">
          <CueReveal visible={problemHit}>
            <div className="rounded-2xl bg-white border-2 border-sky-300 p-5 shadow-sm">
              <div className="text-[19px] font-black text-slate-900">İyi Bir Problem Nasıl Olmalı?</div>
              <div className="mt-2 text-[16px] font-semibold text-slate-700">
                Açık, anlaşılır ve tek bir hedefe yönelik olmalıdır.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={wrongHit}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 shadow-sm flex items-center gap-4">
              <div
                className="w-16 h-16 rounded-xl bg-white border border-rose-200 p-1 shrink-0 flex items-center justify-center"
                style={{ transform: `translateX(${r2(lerp(-14, 0, moveT))}px)` }}
              >
                <img src={ASSETS.petSise} alt="Yanlış kutuya giden şişe" className="w-full h-full object-contain" />
              </div>
              <div>
                <div className="text-[18px] font-black text-rose-900">Yanlış Kutuya Atılan Atıklar</div>
                <div className="text-[15px] font-semibold text-rose-800 mt-0.5">
                  Hedef: Doğru ayrıştırma için akıllı sınıflandırma
                </div>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ModelStage>
  );
}

/** SAHNE 07 – Farklı problem örnekleri (one focus at a time) */
export function Scene07ProblemExamples(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'plastik, cam ve kâğıt', fallbackProgress: 0.16 },
    { phrase: 'duygu tahmini', fallbackProgress: 0.36 },
    { phrase: 'sesli komutları', fallbackProgress: 0.56 },
    { phrase: 'trafik yoğunluğunu', fallbackProgress: 0.76 },
  ]);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Yapay Zekâ Hangi Problemleri Çözebilir?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-sky-200 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Farklı Problem Örnekleri</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Yapay Zekâ Hangi Problemleri Çözebilir?"
      title="Yapay Zekâ Hangi Problemleri Çözebilir?"
      rightTag={`Örnek ${Math.min(5, Math.max(1, stage))}/5`}
      caption="Bir model, belirli bir probleme çözüm üretir."
    >
      <div className="absolute top-[134px] left-[80px] right-[80px] bottom-[144px] flex items-center justify-center">
        {stage <= 1 && (
          <div className="w-full h-full grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
            <PhotoCard src={ASSETS.petSise} alt="Plastik" title="Plastik Atık" badgeText="Geri Dönüşüm" imgHeightClass="h-[240px]" />
            <PhotoCard src={ASSETS.camSise} alt="Cam" title="Cam Atık" badgeText="Geri Dönüşüm" badgeTone="emerald" imgHeightClass="h-[240px]" />
            <PhotoCard src={ASSETS.kagitAtigi} alt="Kâğıt" title="Kâğıt Atık" badgeText="Geri Dönüşüm" badgeTone="amber" imgHeightClass="h-[240px]" />
          </div>
        )}

        {stage === 2 && (
          <div className="w-full h-full grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch max-w-[820px] min-h-0 overflow-hidden">
            <PhotoCard src={ASSETS.yuzMutlu} alt="Mutlu ifade" title="Mutlu Yüz İfadesi" badgeText="Duygu Tahmini" badgeTone="emerald" imgHeightClass="h-[250px]" />
            <PhotoCard src={ASSETS.yuzUzgun} alt="Üzgün ifade" title="Üzgün Yüz İfadesi" badgeText="Duygu Tahmini" badgeTone="amber" imgHeightClass="h-[250px]" />
          </div>
        )}

        {stage === 3 && (
          <div className="w-full max-w-[680px] rounded-3xl bg-white border-2 border-sky-300 shadow-md p-8 flex items-center gap-6">
            <div className="w-24 h-24 rounded-2xl bg-sky-100 flex items-center justify-center shrink-0">
              <Mic className="w-12 h-12 text-sky-700" />
            </div>
            <div>
              <div className="text-[26px] font-black text-slate-900">Sesli Komut Algılama</div>
              <div className="text-[17px] font-semibold text-slate-600 mt-1">
                Sesi analiz ederek cihazları çalıştırabilir.
              </div>
            </div>
          </div>
        )}

        {stage >= 4 && (
          <div className="w-full grid grid-cols-2 gap-6 max-w-[860px]">
            <div className="rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-amber-100 flex items-center justify-center shrink-0">
                <MapPin className="w-8 h-8 text-amber-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">Trafik Yoğunluğu Tahmini</div>
                <div className="text-[15px] font-semibold text-slate-600 mt-1">Rota ve süre öngörüsü</div>
              </div>
            </div>
            <div className="rounded-2xl bg-white border-2 border-emerald-300 shadow-sm p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100 flex items-center justify-center shrink-0">
                <Pill className="w-8 h-8 text-emerald-700" />
              </div>
              <div>
                <div className="text-[22px] font-black text-slate-900">İlaç Saati Hatırlatma</div>
                <div className="text-[15px] font-semibold text-slate-600 mt-1">Düzenli takip desteği</div>
              </div>
            </div>
          </div>
        )}
      </div>
    </ModelStage>
  );
}

/** SAHNE 08 – Düşün: Okulda bir problem seç (pauseAfterSec: 5) */
export function Scene08SchoolThinking(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerHit = hasReachedCue(props, 'örneğin kameraya gösterilen', 0.62);
  const rem = cueRemainingSec(props, 'örneğin kameraya gösterilen', 0.62);

  if (thumbnail) {
    return (
      <ModelStage ariaLabel="Sen Olsan Ne Yapardın?" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="px-8 py-5 rounded-2xl bg-white border-2 border-amber-300 shadow-md text-center">
            <div className="text-[28px] font-black text-slate-900">Sen Olsan Ne Yapardın?</div>
          </div>
        </div>
      </ModelStage>
    );
  }

  return (
    <ModelStage
      ariaLabel="Sen Olsan Ne Yapardın?"
      title="Sen Olsan Ne Yapardın?"
      rightTag="Düşünme Zamanı"
    >
      <div className="absolute top-[134px] left-[60px] right-[60px] bottom-[96px] flex flex-col justify-between">
        <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch flex-1 min-h-0 overflow-hidden">
          {/* Question + waste photo */}
          <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-5 flex flex-col justify-center gap-4">
            <div className="text-[21px] font-black text-slate-900 leading-snug">
              Okul kantininde çöpler yanlış kutulara atılıyor. Geliştireceğin modelin girdisi ve çıktısı ne olurdu?
            </div>
            <div className="h-[190px] shrink-0 rounded-xl bg-slate-50 border border-slate-200 p-2 flex items-center justify-center">
              <img src={ASSETS.petSise} alt="Kantin atığı" className="w-full h-full object-contain rounded-lg" />
            </div>
          </div>

          {/* Answer cards revealed ONLY after pause */}
          <div className="col-span-6 flex flex-col justify-center gap-4">
            <CueReveal visible={answerHit}>
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-5 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white border border-sky-200 flex items-center justify-center shrink-0">
                  <Camera className="w-7 h-7 text-sky-700" />
                </div>
                <div>
                  <div className="text-[19px] font-black text-sky-950">Girdi: Atık Fotoğrafı</div>
                  <div className="text-[15px] font-semibold text-sky-900 mt-0.5">
                    Kameraya gösterilen atığın görüntüsü
                  </div>
                </div>
              </div>
            </CueReveal>

            <CueReveal visible={answerHit}>
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-5 shadow-sm flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white border border-emerald-200 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-7 h-7 text-emerald-700" />
                </div>
                <div>
                  <div className="text-[19px] font-black text-emerald-950">Çıktı: Kutu Uyarısı</div>
                  <div className="text-[15px] font-semibold text-emerald-900 mt-0.5">
                    Ekranda “Plastik Atık Kutusu” uyarısı
                  </div>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        <div className="mt-4 flex justify-center shrink-0">
          <ThinkTimerPill active={!answerHit} remainingSec={rem} />
        </div>
      </div>
    </ModelStage>
  );
}
