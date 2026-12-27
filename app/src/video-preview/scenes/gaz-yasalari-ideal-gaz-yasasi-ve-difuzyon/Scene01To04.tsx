'use client';

import React from 'react';
import { ArrowDown, ArrowUp, Sparkles, Thermometer } from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  GAS_COLORS,
  GasParticleGroup,
  GasStage,
  n2,
  ThinkTimerPill,
  useGasSfx,
} from './shared';

/** SAHNE 01 — GAZLARIN GÖRÜNMEYEN DÜNYASI (macro-focus, Hibrit Açılış) */
export function GasScene01Intro(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const speedUp = hasReachedCue(props, 'sürekli hareket eden', 0.34);
  const independentShow = hasReachedCue(props, 'birbirinden bağımsız', 0.48);
  const kmtShow = hasReachedCue(props, 'kinetik moleküler teoriyle açıklıyoruz', 0.65);
  const zoomT = easeInOutCubic(
    cueProgress(props, 'gazların görünmeyen dünyasını', 0.78, 0.98, 2.2)
  );
  const timerRem = cueRemainingSec(props, 'Aslında bu kabın içinde', 0.30);
  const showTimer = !kmtShow && timerRem > 0 && timerRem <= 1.8;

  useGasSfx(kmtShow, props.isPlaying, 'whoosh', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Gazların Görünmeyen Dünyası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-400 flex flex-col items-center justify-center gap-3 p-6">
          <span className="text-[28px] font-black text-slate-900 text-center">
            Gaz Yasaları ve Difüzyon
          </span>
          <span className="text-[18px] font-bold text-teal-800">
            Kinetik Moleküler Teori
          </span>
        </div>
      </GasStage>
    );
  }

  const camScale = n2(lerp(1, 1.38, zoomT));
  const speedMul = speedUp ? 1.55 : 1.05;

  return (
    <GasStage
      ariaLabel="Gazların Görünmeyen Dünyası"
      // İlk 5 saniyede (kmtShow öncesi) konu adı / kazanım gösterilmez; önce merak uyandırılır
      eyebrow={kmtShow ? '10. Sınıf • Kimya • Etkileşim' : undefined}
      title={kmtShow ? 'GAZ YASALARI VE DİFÜZYON' : undefined}
      tag={kmtShow ? 'Kinetik Moleküler Teori' : undefined}
      caption={kmtShow ? 'Kinetik Moleküler Teori: Gazların görünmeyen dünyası' : undefined}
    >
      <div
        className={`absolute left-[56px] right-[56px] ${
          kmtShow ? 'top-[134px] bottom-[144px]' : 'top-[54px] bottom-[144px]'
        } min-h-0 overflow-hidden flex flex-col items-center justify-center gap-4 transition-all duration-500`}
      >
        {/* Merak Kancası Sorusu (t=0 görünür) */}
        <div className="shrink-0 flex items-center gap-4">
          <div className="px-6 py-2.5 rounded-full bg-white border-2 border-teal-500 shadow-sm text-[26px] font-black text-slate-900">
            Bir gazın içinde neler oluyor?
          </div>
          {showTimer && <ThinkTimerPill active remainingSec={timerRem} label="Düşün" />}
        </div>

        {/* Büyük Şeffaf Cam Kap + Kamera Yakınlaşması */}
        <div className="relative flex-1 min-h-0 w-full max-w-[920px] rounded-3xl bg-white/95 border-2 border-slate-300 shadow-md overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 880 420" className="w-full h-full">
            <defs>
              <linearGradient id="glassVesselGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <g
              transform={`translate(440, 210) scale(${camScale}) translate(-440, -210)`}
            >
              {/* Cam Kap */}
              <rect
                x={120}
                y={36}
                width={640}
                height={348}
                rx={28}
                fill="url(#glassVesselGrad)"
                stroke="#0F172A"
                strokeWidth={3.5}
              />
              {/* Cam yansıması */}
              <line x1={142} y1={58} x2={142} y2={360} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.75} />

              {/* Sürekli, rastgele ve bağımsız hareket eden gaz tanecikleri */}
              <GasParticleGroup
                boxX={124}
                boxY={40}
                boxW={632}
                boxH={340}
                count={15}
                radius={9}
                timeSec={props.sceneTime}
                speedMul={speedMul}
                color={GAS_COLORS.particleBlue}
                altColor={GAS_COLORS.particlePurple}
                showVectors={independentShow}
                showWallHits={speedUp}
              />
            </g>
          </svg>

          {/* Kinetik Moleküler Teori bandı */}
          {kmtShow && (
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-5 py-2 rounded-full bg-teal-50 border-2 border-teal-500 text-teal-950 text-[18px] font-extrabold shadow-sm flex items-center gap-2 whitespace-nowrap">
              <Sparkles className="w-5 h-5 text-teal-700" />
              Kinetik Moleküler Teori
            </div>
          )}
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 02 — GAZLARIN GENEL ÖZELLİKLERİ (spatial-transformation) */
export function GasScene02GeneralProperties(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const compressT = easeInOutCubic(
    cueProgress(props, 'gazları sıkıştırabiliriz', 0.22, 0.40, 2.2)
  );
  const expandT = easeInOutCubic(
    cueProgress(props, 'genleşerek', 0.42, 0.60, 2.2)
  );
  const mixT = easeOutCubic(
    cueProgress(props, 'homojen karışabilir', 0.62, 0.80, 2.0)
  );
  const pressureShow = hasReachedCue(props, 'basınç uygular', 0.80);

  useGasSfx(hasReachedCue(props, 'gazları sıkıştırabiliriz', 0.22), props.isPlaying, 'soft-pop', 0.13);
  useGasSfx(pressureShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Gazların Genel Özellikleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-400 flex items-center justify-center text-[28px] font-black text-slate-900">
          Gazların Genel Özellikleri
        </div>
      </GasStage>
    );
  }

  // Piston y konumu: 85 (geniş) -> 215 (sıkışmış) -> 75 (genleşmiş)
  const pistonY = n2(
    expandT > 0 ? lerp(215, 75, expandT) : lerp(85, 215, compressT)
  );
  const chamberTop = pistonY + 18;
  const chamberH = Math.max(120, 380 - chamberTop);

  const propsList = [
    { label: 'Sıkıştırılabilir', active: compressT > 0.1, color: 'bg-sky-50 border-sky-400 text-sky-950' },
    { label: 'Genleşebilir', active: expandT > 0.1, color: 'bg-teal-50 border-teal-400 text-teal-950' },
    { label: 'Kabın şeklini alır', active: expandT > 0.2, color: 'bg-indigo-50 border-indigo-400 text-indigo-950' },
    { label: 'Homojen karışır', active: mixT > 0.1, color: 'bg-purple-50 border-purple-400 text-purple-950' },
    { label: 'Her yöne basınç uygular', active: pressureShow, color: 'bg-blue-50 border-blue-500 text-blue-950' },
  ];

  return (
    <GasStage
      ariaLabel="Gazların Genel Özellikleri"
      eyebrow="Bölüm A • KİM.10.1.9"
      title="Gazların Genel Özellikleri"
      tag="Fiziksel Davranış"
      caption={pressureShow ? 'Gazlar sıkıştırılabilir, genleşebilir, homojen karışır ve her yöne basınç uygular' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Pistonlu Kap Simülasyonu */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 flex items-center justify-between px-2 pb-1">
            <span className="text-[16px] font-bold text-slate-800">
              {pressureShow
                ? 'Tüm Çeperlere Basınç'
                : mixT > 0.1
                  ? 'İki Farklı Gaz Homojen Karışıyor'
                  : expandT > 0.1
                    ? 'Piston Yukarı: Genleşme'
                    : compressT > 0.1
                      ? 'Piston Aşağı: Sıkıştırma'
                      : 'Düzensiz Gaz Tanecikleri'}
            </span>
            <span
              className="px-3 py-0.5 rounded-full text-[14px] font-bold"
              style={{ background: GAS_COLORS.volumeSoft, color: GAS_COLORS.volumeText }}
            >
              {compressT > 0.1 && expandT === 0 ? 'Hacim ↓' : expandT > 0.1 ? 'Hacim ↑' : 'Serbest Hâl'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 600 410" className="w-full h-full">
              {/* Dış silindir */}
              <rect x={120} y={40} width={360} height={344} rx={16} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
              {/* Hareketli Piston */}
              <rect x={288} y={10} width={24} height={pistonY - 8} fill="#94A3B8" rx={4} />
              <rect x={124} y={pistonY} width={352} height={18} rx={4} fill="#475569" />

              {/* Gaz Tanecikleri */}
              <GasParticleGroup
                boxX={126}
                boxY={chamberTop}
                boxW={348}
                boxH={chamberH}
                count={14}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={compressT > 0.1 && expandT === 0 ? 1.35 : 1.0}
                color={GAS_COLORS.particleBlue}
                altColor={mixT > 0.1 ? GAS_COLORS.diffusionOrange : GAS_COLORS.particleSky}
                showWallHits={pressureShow}
              />

              {/* Çeper basınç okları */}
              {pressureShow && (
                <g stroke={GAS_COLORS.pressure} strokeWidth={3} fill="none">
                  <line x1={124} y1={220} x2={92} y2={220} />
                  <polygon points="88,220 98,214 98,226" fill={GAS_COLORS.pressure} />
                  <line x1={476} y1={220} x2={508} y2={220} />
                  <polygon points="512,220 502,214 502,226" fill={GAS_COLORS.pressure} />
                  <line x1={300} y1={384} x2={300} y2={404} />
                  <polygon points="300,408 294,398 306,398" fill={GAS_COLORS.pressure} />
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Sağ: Sıralı Özellik Kartları */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3">
          {propsList.map((item, idx) => (
            <CueReveal key={item.label} visible={idx === 0 || item.active}>
              <div
                className={`rounded-2xl border-2 px-5 py-3.5 shadow-sm transition-colors duration-300 flex items-center justify-between ${
                  item.active ? item.color : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <span className="text-[19px] font-extrabold">{item.label}</span>
                <span className="text-[14px] font-bold opacity-80">0{idx + 1}</span>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 03 — KİNETİK MOLEKÜLER TEORİNİN TEMEL İLKELERİ (process-flow) */
export function GasScene03KmtPrinciples(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const p1 = hasReachedCue(props, 'kendi hacimleri', 0.16);
  const p2 = hasReachedCue(props, 'sürekli, rastgele ve doğrusal hareket eder', 0.34);
  const p3 = hasReachedCue(props, 'çekme ve itme kuvvetleri ihmal edilir', 0.52);
  const p4 = hasReachedCue(props, 'çarpışmaları esnektir', 0.68);
  const p5 = hasReachedCue(props, 'yalnızca mutlak sıcaklığa bağlıdır', 0.84);

  useGasSfx(p4, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(p5, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Kinetik Moleküler Teori İlkeleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-400 flex items-center justify-center text-[26px] font-black text-slate-900">
          Kinetik Moleküler Teori (5 Kabul)
        </div>
      </GasStage>
    );
  }

  const radius = p1 && !p5 ? 4.5 : 7.5;
  const speedMul = p5 ? 1.75 : p2 ? 1.15 : 0.85;

  const principles = [
    { label: 'Tanecik hacmi ihmal edilir', active: p1 },
    { label: 'Sürekli ve rastgele hareket', active: p2 },
    { label: 'Etkileşim kuvvetleri ihmal edilir', active: p3 },
    { label: 'Esnek çarpışmalar', active: p4 },
    { label: 'Ortalama kinetik enerji ∝ T', active: p5 },
  ];

  return (
    <GasStage
      ariaLabel="Kinetik Moleküler Teorinin Temel İlkeleri"
      eyebrow="Bölüm A • KİM.10.1.9"
      title="Kinetik Moleküler Teorinin Temel İlkeleri"
      tag="5 Temel Kabul"
      caption={p5 ? 'Beş kabul gazların ideal davranışını açıklar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Merkezi Moleküler Simülasyon */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 flex items-center justify-between px-2 pb-1">
            <span className="text-[16px] font-bold text-slate-800">Moleküler Simülasyon</span>
            {p5 ? (
              <span
                className="inline-flex items-center gap-1.5 px-3 py-0.5 rounded-full text-[14px] font-bold"
                style={{ background: GAS_COLORS.temperatureSoft, color: GAS_COLORS.temperatureText }}
              >
                <Thermometer className="w-4 h-4" /> Sıcaklık ↑ Hız ↑
              </span>
            ) : p3 ? (
              <span className="px-3 py-0.5 rounded-full bg-slate-100 text-slate-800 text-[14px] font-bold">
                Çekme / İtme = 0
              </span>
            ) : null}
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 500 380" className="w-full h-full">
              <rect x={24} y={20} width={452} height={340} rx={20} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              <GasParticleGroup
                boxX={28}
                boxY={24}
                boxW={444}
                boxH={332}
                count={10}
                radius={radius}
                timeSec={props.sceneTime}
                speedMul={speedMul}
                color={p5 ? GAS_COLORS.temperature : GAS_COLORS.particleBlue}
                altColor={GAS_COLORS.particlePurple}
                showVectors={p2}
                showWallHits={p4}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: 5 Kabul Sıralı Listesi */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-2.5">
          {principles.map((item, idx) => (
            <CueReveal key={item.label} visible={idx === 0 || item.active}>
              <div
                className={`rounded-xl border-2 px-4 py-3 flex items-center gap-3 shadow-sm transition-colors duration-300 ${
                  item.active
                    ? 'bg-teal-50 border-teal-500 text-teal-950'
                    : 'bg-white border-slate-200 text-slate-900'
                }`}
              >
                <span className="w-8 h-8 rounded-full bg-teal-600 text-white text-[16px] font-black flex items-center justify-center shrink-0">
                  {idx + 1}
                </span>
                <span className="text-[18px] font-extrabold">{item.label}</span>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 04 — AYNI SICAKLIK, AYNI ORTALAMA KİNETİK ENERJİ (before-after) */
export function GasScene04EqualKineticEnergy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const equalEk = hasReachedCue(props, 'ortalama kinetik enerjileri eşittir', 0.35);
  const diffSpeed = hasReachedCue(props, 'hızları aynı olmak zorunda değildir', 0.58);
  const lightFast = hasReachedCue(props, 'daha hafif tanecikler', 0.78);

  useGasSfx(equalEk, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(lightFast, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Aynı Sıcaklık Aynı Ortalama Kinetik Enerji" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-white border-2 border-purple-400 flex items-center justify-center text-[24px] font-black text-purple-950">
            Ağır Gaz (Yavaş)
          </div>
          <div className="rounded-2xl bg-white border-2 border-sky-400 flex items-center justify-center text-[24px] font-black text-sky-950">
            Hafif Gaz (Hızlı)
          </div>
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Aynı Sıcaklık, Aynı Ortalama Kinetik Enerji"
      eyebrow="Bölüm A • KİM.10.1.9"
      title="Aynı Sıcaklık, Aynı Ortalama Kinetik Enerji"
      tag="T₁ = T₂ → Ek₁ = Ek₂"
      caption={lightFast ? 'Aynı sıcaklıkta ortalama kinetik enerjiler eşit, hafif tanecikler daha hızlıdır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Ağır Gaz Kabı */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-purple-300 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-purple-950">Ağır Gaz Tanecikleri</span>
            <span
              className="px-3 py-1 rounded-full text-[15px] font-bold"
              style={{ background: GAS_COLORS.temperatureSoft, color: GAS_COLORS.temperatureText }}
            >
              T = 300 K
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 480 280" className="w-full h-full">
              <rect x={20} y={12} width={440} height={256} rx={18} fill="#FAF5FF" stroke={GAS_COLORS.moles} strokeWidth={2.5} />
              <GasParticleGroup
                boxX={24}
                boxY={16}
                boxW={432}
                boxH={248}
                count={8}
                radius={13}
                timeSec={props.sceneTime}
                speedMul={0.65}
                color={GAS_COLORS.moles}
                showVectors={diffSpeed}
              />
            </svg>
          </div>
          <div className="shrink-0 flex items-center justify-between px-2 pt-1 border-t border-slate-100">
            <span className="text-[16px] font-bold text-slate-800">
              {equalEk ? 'Ortalama Ek: Eşit' : 'Aynı sıcaklıkta'}
            </span>
            <span className="inline-flex items-center gap-1 text-[16px] font-extrabold text-purple-800">
              <ArrowDown className="w-4 h-4" /> Daha yavaş
            </span>
          </div>
        </div>

        {/* Sağ: Hafif Gaz Kabı */}
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-4 flex flex-col gap-2 transition-opacity duration-300 ${
            lightFast || diffSpeed || equalEk ? 'opacity-100' : 'opacity-85'
          }`}
        >
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-sky-950">Hafif Gaz Tanecikleri</span>
            <span
              className="px-3 py-1 rounded-full text-[15px] font-bold"
              style={{ background: GAS_COLORS.temperatureSoft, color: GAS_COLORS.temperatureText }}
            >
              T = 300 K
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 480 280" className="w-full h-full">
              <rect x={20} y={12} width={440} height={256} rx={18} fill="#F0F9FF" stroke={GAS_COLORS.particleSky} strokeWidth={2.5} />
              <GasParticleGroup
                boxX={24}
                boxY={16}
                boxW={432}
                boxH={248}
                count={8}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={lightFast ? 1.75 : 1.55}
                color={GAS_COLORS.particleSky}
                showVectors={diffSpeed}
              />
            </svg>
          </div>
          <div className="shrink-0 flex items-center justify-between px-2 pt-1 border-t border-slate-100">
            <span className="text-[16px] font-bold text-slate-800">
              {equalEk ? 'Ortalama Ek: Eşit' : 'Aynı sıcaklıkta'}
            </span>
            <span className="inline-flex items-center gap-1 text-[16px] font-extrabold text-sky-800">
              <ArrowUp className="w-4 h-4" /> {lightFast ? 'Daha hızlı!' : 'Farklı hız'}
            </span>
          </div>
        </div>
      </div>
    </GasStage>
  );
}
