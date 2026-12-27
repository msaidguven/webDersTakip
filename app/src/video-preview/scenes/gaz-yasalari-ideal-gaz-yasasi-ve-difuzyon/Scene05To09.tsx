'use client';

import React from 'react';
import { AlertTriangle, ArrowRight, Gauge, Thermometer } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  GAS_COLORS,
  GasParticleGroup,
  GasStage,
  n2,
  PhotoCard,
  r2,
  useGasSfx,
} from './shared';

/** SAHNE 05 — DÖRT TEMEL GAZ DEĞİŞKENİ (data-visualization) */
export function GasScene05FourVariables(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showP = hasReachedCue(props, 'basınçtır', 0.22);
  const showV = hasReachedCue(props, 'hacimdir', 0.42);
  const showT = hasReachedCue(props, 'sıcaklıktır', 0.62);
  const showN = hasReachedCue(props, 'madde miktarıdır', 0.80);

  useGasSfx(showP, props.isPlaying, 'soft-pop', 0.12);
  useGasSfx(showV, props.isPlaying, 'soft-pop', 0.12);
  useGasSfx(showT, props.isPlaying, 'soft-pop', 0.12);
  useGasSfx(showN, props.isPlaying, 'correct', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Dört Temel Gaz Değişkeni" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-4 gap-3">
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-500 flex items-center justify-center text-[32px] font-black text-blue-950">P</div>
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 flex items-center justify-center text-[32px] font-black text-teal-950">V</div>
          <div className="rounded-2xl bg-orange-50 border-2 border-orange-500 flex items-center justify-center text-[32px] font-black text-orange-950">T</div>
          <div className="rounded-2xl bg-purple-50 border-2 border-purple-500 flex items-center justify-center text-[32px] font-black text-purple-950">n</div>
        </div>
      </GasStage>
    );
  }

  const boxW = showV && !showT ? 420 : 340;
  const boxX = n2((480 - boxW) / 2);
  const particleCount = showN ? 15 : 9;
  const speedMul = showT ? 1.55 : 1.0;

  const cards = [
    {
      sym: 'P',
      name: 'Basınç',
      desc: 'Çeperlere çarpma etkisi',
      visible: showP,
      bg: GAS_COLORS.pressureSoft,
      border: GAS_COLORS.pressure,
      text: GAS_COLORS.pressureText,
    },
    {
      sym: 'V',
      name: 'Hacim',
      desc: 'Gazın kapladığı alan',
      visible: showV,
      bg: GAS_COLORS.volumeSoft,
      border: GAS_COLORS.volume,
      text: GAS_COLORS.volumeText,
    },
    {
      sym: 'T',
      name: 'Sıcaklık',
      desc: 'Ortalama kinetik enerji',
      visible: showT,
      bg: GAS_COLORS.temperatureSoft,
      border: GAS_COLORS.temperature,
      text: GAS_COLORS.temperatureText,
    },
    {
      sym: 'n',
      name: 'Mol Sayısı',
      desc: 'Madde miktarı',
      visible: showN,
      bg: GAS_COLORS.molesSoft,
      border: GAS_COLORS.moles,
      text: GAS_COLORS.molesText,
    },
  ];

  return (
    <GasStage
      ariaLabel="Dört Temel Gaz Değişkeni"
      eyebrow="Bölüm B • KİM.10.1.10"
      title="Dört Temel Gaz Değişkeni"
      tag="P • V • T • n"
      caption={showN ? 'Gazların durumu P, V, T ve n değişkenleriyle tanımlanır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Merkezi Gaz Sistemi */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 flex items-center justify-between px-2 pb-1">
            <span className="text-[16px] font-bold text-slate-800">Gaz Sistemi</span>
            <span className="text-[14px] font-bold text-slate-600">
              {showN ? 'n arttı' : showT ? 'T yükseldi' : showV ? 'V genişledi' : showP ? 'P: Çeper çarpışmaları' : 'Hazır sistem'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 480 370" className="w-full h-full">
              <rect
                x={boxX}
                y={30}
                width={boxW}
                height={310}
                rx={22}
                fill="#F8FAFC"
                stroke={showV ? GAS_COLORS.volume : '#0F172A'}
                strokeWidth={3.5}
              />
              <GasParticleGroup
                boxX={boxX + 4}
                boxY={34}
                boxW={boxW - 8}
                boxH={302}
                count={particleCount}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={speedMul}
                color={showT ? GAS_COLORS.temperature : showN ? GAS_COLORS.moles : GAS_COLORS.particleBlue}
                showWallHits={showP}
                showVectors={showT}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: 4 Değişken Kartı (Sıralı CueReveal) */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-3">
          {cards.map((c, idx) => (
            <CueReveal key={c.sym} visible={idx === 0 ? true : c.visible}>
              <div
                className="rounded-2xl border-2 px-5 py-3 shadow-sm flex items-center gap-4 bg-white"
                style={{
                  borderColor: c.visible ? c.border : '#E2E8F0',
                  backgroundColor: c.visible ? c.bg : '#FFFFFF',
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-[24px] font-black shrink-0 text-white"
                  style={{ backgroundColor: c.border }}
                >
                  {c.sym}
                </div>
                <div>
                  <div className="text-[20px] font-black" style={{ color: c.text }}>
                    {c.sym} = {c.name}
                  </div>
                  <div className="text-[15px] font-semibold text-slate-700">{c.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 06 — BASINÇ BİRİMLERİ (interface-simulation) */
export function GasScene06PressureUnits(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAtm = hasReachedCue(props, 'atmosferdir', 0.18);
  const showCmHg = hasReachedCue(props, 'yetmiş altı santimetre cıva', 0.42);
  const showMmHg = hasReachedCue(props, 'yedi yüz altmış milimetre cıva', 0.65);
  const showEq = hasReachedCue(props, 'aynı basınç değerini', 0.84);

  useGasSfx(showCmHg, props.isPlaying, 'tick', 0.14);
  useGasSfx(showMmHg, props.isPlaying, 'tick', 0.14);
  useGasSfx(showEq, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Basınç Birimleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-blue-500 flex items-center justify-center text-[28px] font-black text-blue-950">
          1 atm = 76 cmHg = 760 mmHg
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Basınç Birimleri"
      eyebrow="Bölüm B • Basınç (P)"
      title="Basınç Birimleri"
      tag="1 atm = 76 cmHg = 760 mmHg"
      caption={showEq ? 'Üç gösterim de aynı basınç değerini ifade eder' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Manometre Fotoğrafı */}
        <PhotoCard
          src={`${ASSET_BASE}/manometer.jpg`}
          alt="Gerçek laboratuvar manometresi"
          label="Manometre"
          sublabel="Basınç Ölçüm Cihazı"
          fit="cover"
          className="col-span-5"
        />

        {/* Sağ: Dijital Birim Dönüşüm Paneli */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-blue-600 p-5 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                <Gauge className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[14px] font-bold text-blue-800 uppercase">Atmosfer</div>
                <div className="text-[28px] font-black text-slate-900">1 atm</div>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-900 text-[15px] font-bold">
              {showAtm ? 'Standart 1 atm' : 'Referans'}
            </span>
          </div>

          <CueReveal visible={showCmHg}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-400 p-5 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[14px] font-bold text-blue-900 uppercase">Santimetre Cıva</div>
                <div className="text-[28px] font-black text-blue-950">76 cmHg</div>
              </div>
              <span className="text-[16px] font-bold text-blue-900">= 1 atm</span>
            </div>
          </CueReveal>

          <CueReveal visible={showMmHg}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-5 shadow-sm flex items-center justify-between">
              <div>
                <div className="text-[14px] font-bold text-sky-900 uppercase">Milimetre Cıva</div>
                <div className="text-[28px] font-black text-sky-950">760 mmHg</div>
              </div>
              <span className="text-[16px] font-bold text-sky-900">= 76 cmHg</span>
            </div>
          </CueReveal>

          <CueReveal visible={showEq}>
            <div className="rounded-2xl bg-blue-100 border-2 border-blue-700 text-slate-900 px-6 py-4 text-center text-[24px] font-black tracking-wide shadow-sm">
              1 atm = 76 cmHg = 760 mmHg
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 07 — KELVİN SICAKLIK DÖNÜŞÜMÜ (process-flow) */
export function GasScene07KelvinTemperature(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const warnC = hasReachedCue(props, 'santigrat dereceyle kullanamayız', 0.16);
  const showK = hasReachedCue(props, 'Kelvin birimine dönüştürmeliyiz', 0.36);
  const showAdd = hasReachedCue(props, 'iki yüz yetmiş üç ekleriz', 0.56);
  const showResult = hasReachedCue(props, 'üç yüz Kelvin olur', 0.74);
  const emphasizeK = hasReachedCue(props, 'daima Kelvin cinsinden', 0.88);

  useGasSfx(showAdd, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(showResult, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Kelvin Sıcaklık Dönüşümü" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-orange-500 flex items-center justify-center text-[28px] font-black text-orange-950">
          T(K) = t(°C) + 273
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Kelvin Sıcaklık Dönüşümü"
      eyebrow="Bölüm B • Mutlak Sıcaklık (T)"
      title="Kelvin Sıcaklık Dönüşümü"
      tag="T(K) = t(°C) + 273"
      caption={emphasizeK ? 'Gaz yasalarında sıcaklık daima Kelvin cinsinden kullanılır!' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Laboratuvar Termometresi */}
        <PhotoCard
          src={`${ASSET_BASE}/thermometer.jpg`}
          alt="Laboratuvar termometresi"
          label="Laboratuvar Termometresi"
          sublabel="Ölçek Dönüşümü"
          fit="cover"
          className="col-span-5"
        />

        {/* Sağ: Adım Adım Dönüşüm Akışı */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-4">
          <div
            className={`rounded-2xl border-2 px-5 py-4 shadow-sm flex items-center justify-between ${
              warnC ? 'bg-amber-50 border-amber-400' : 'bg-white border-slate-200'
            }`}
          >
            <div className="flex items-center gap-3">
              <Thermometer className="w-7 h-7 text-orange-600" />
              <span className="text-[24px] font-black text-slate-900">27 °C</span>
            </div>
            {warnC && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-950 text-[15px] font-bold">
                <AlertTriangle className="w-4 h-4 text-amber-700" /> Doğrudan °C kullanılmaz
              </span>
            )}
          </div>

          <CueReveal visible={showK}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-500 px-6 py-4 text-center shadow-sm">
              <div className="text-[14px] font-bold text-orange-900 uppercase">Mutlak Sıcaklık Formülü</div>
              <div className="text-[30px] font-black text-slate-900 mt-1">T(K) = t(°C) + 273</div>
            </div>
          </CueReveal>

          <CueReveal visible={showAdd}>
            <div className="rounded-2xl bg-white border-2 border-slate-300 px-6 py-4 flex items-center justify-center gap-4 shadow-sm">
              <span className="text-[26px] font-black text-slate-800">27 °C</span>
              <span className="text-[26px] font-black text-orange-600">+ 273</span>
              <ArrowRight className="w-6 h-6 text-slate-500" />
              {showResult ? (
                <span className="px-5 py-1.5 rounded-xl bg-orange-600 text-white text-[28px] font-black">
                  300 K
                </span>
              ) : (
                <span className="text-[24px] font-bold text-slate-400">? K</span>
              )}
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 08 — BOYLE YASASI: BASINÇ VE HACİM (before-after) */
export function GasScene08BoyleLaw(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fixedTn = hasReachedCue(props, 'sabit tutalım', 0.14);
  const pushT = easeInOutCubic(
    cueProgress(props, 'hacmini küçültelim', 0.25, 0.55, 2.5)
  );
  const hitFast = hasReachedCue(props, 'daha sık çarpar', 0.45);
  const pRise = hasReachedCue(props, 'basıncı yükselir', 0.58);
  const boyleShow = hasReachedCue(props, 'Boyle Yasası', 0.72);
  const f1 = hasReachedCue(props, 'P bir çarpı V bir', 0.84);
  const f2 = hasReachedCue(props, 'P iki çarpı V ikidir', 0.92);

  useGasSfx(pRise, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(f2, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Boyle Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-blue-500 flex items-center justify-center text-[30px] font-black text-blue-950">
          Boyle Yasası: P₁V₁ = P₂V₂
        </div>
      </GasStage>
    );
  }

  const pistonY = n2(lerp(80, 210, pushT));
  const chamberTop = pistonY + 18;
  const chamberH = Math.max(110, 360 - chamberTop);
  const pressureAtm = n2(lerp(1.0, 2.0, pushT));

  return (
    <GasStage
      ariaLabel="Boyle Yasası: Basınç ve Hacim"
      eyebrow="Bölüm B • KİM.10.1.10"
      title="Boyle Yasası: Basınç ve Hacim"
      tag={fixedTn ? 'T sabit • n sabit' : 'Ters Orantı'}
      caption={boyleShow ? 'Sabit T ve n koşullarında hacim azaldıkça basınç artar (P₁V₁ = P₂V₂)' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Gaz Şırıngası Fotoğrafı */}
        <PhotoCard
          src={`${ASSET_BASE}/gas-syringe.jpg`}
          alt="Pistonlu cam gaz şırıngası"
          label="Gaz Şırıngası"
          sublabel="Laboratuvar Düzeneği"
          fit="contain"
          className="col-span-4"
        />

        {/* Orta: Canlı Piston Sıkıştırma Simülasyonu */}
        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 flex items-center justify-between px-1 pb-1">
            <span
              className="px-2.5 py-0.5 rounded-full text-[14px] font-bold"
              style={{ background: GAS_COLORS.volumeSoft, color: GAS_COLORS.volumeText }}
            >
              V {pushT > 0.3 ? 'azalır' : 'başlangıç'}
            </span>
            <span
              className="px-2.5 py-0.5 rounded-full text-[14px] font-bold"
              style={{ background: GAS_COLORS.pressureSoft, color: GAS_COLORS.pressureText }}
            >
              P = {r2(pressureAtm)} atm
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 340 380" className="w-full h-full">
              <rect x={55} y={40} width={230} height={320} rx={14} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              <rect x={160} y={10} width={20} height={pistonY - 8} fill="#94A3B8" rx={4} />
              <rect x={59} y={pistonY} width={222} height={18} rx={4} fill="#334155" />
              <GasParticleGroup
                boxX={61}
                boxY={chamberTop}
                boxW={218}
                boxH={chamberH}
                count={10}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={hitFast ? 1.35 : 1.0}
                color={GAS_COLORS.pressure}
                showWallHits={hitFast || pRise}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: Durum & Formül Kartları */}
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
            <span className="text-[17px] font-bold text-slate-800">Sabitler</span>
            <span className="text-[17px] font-black text-orange-700">T sabit, n sabit</span>
          </div>

          <CueReveal visible={pRise}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm flex items-center justify-between">
              <span className="text-[20px] font-black text-teal-950">V azalır</span>
              <span className="text-[20px] font-black text-blue-900">P artar</span>
            </div>
          </CueReveal>

          <CueReveal visible={boyleShow}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-600 p-4 shadow-sm text-center">
              <div className="text-[14px] font-bold text-blue-800 uppercase">Boyle Yasası</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">
                {f1 ? 'P₁ · V₁' : 'P ∝ 1/V'}
                {f2 ? ' = P₂ · V₂' : ''}
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 09 — BOYLE YASASININ GRAFİĞİ (data-visualization) */
export function GasScene09BoyleGraph(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const axesShow = hasReachedCue(props, 'basınç ile hacim ters orantılıdır', 0.16);
  const moveT = easeInOutCubic(
    cueProgress(props, 'hacim arttıkça basınç azalır', 0.30, 0.72, 3.0)
  );
  const curveDone = hasReachedCue(props, 'eğri biçiminde', 0.65);
  const constShow = hasReachedCue(props, 'sabit tutulduğu sürece', 0.82);

  useGasSfx(curveDone, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Boyle Yasasının Grafiği" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-blue-500 flex items-center justify-center text-[28px] font-black text-blue-950">
          P–V Grafiği (Ters Orantı)
        </div>
      </GasStage>
    );
  }

  // Hyperbola: V in [1..4], P = 4 / V
  const points: string[] = [];
  const steps = 28;
  const drawSteps = Math.max(2, Math.round(steps * Math.max(0.15, moveT)));
  for (let i = 0; i <= drawSteps; i++) {
    const v = 0.8 + (i / steps) * 3.2; // 0.8 .. 4.0
    const p = 3.6 / v;
    const x = n2(110 + ((v - 0.5) / 3.8) * 430);
    const y = n2(330 - (p / 4.8) * 260);
    points.push(`${x},${y}`);
  }
  const curV = 0.8 + moveT * 3.2;
  const curP = 3.6 / curV;
  const dotX = n2(110 + ((curV - 0.5) / 3.8) * 430);
  const dotY = n2(330 - (curP / 4.8) * 260);

  return (
    <GasStage
      ariaLabel="Boyle Yasasının Grafiği"
      eyebrow="Bölüm B • Grafik Yorumu"
      title="Boyle Yasasının Grafiği"
      tag={constShow ? 'T ve n sabit' : 'P ∝ 1/V'}
      caption={curveDone ? 'Hiperbolik P–V eğrisi ters orantıyı gösterir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Canlı Çizilen P-V Grafiği */}
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 620 380" className="w-full h-full">
            {/* Eksenler */}
            <line x1={100} y1={40} x2={100} y2={335} stroke="#0F172A" strokeWidth={3} />
            <line x1={95} y1={330} x2={560} y2={330} stroke="#0F172A" strokeWidth={3} />
            <text x={80} y={48} textAnchor="end" fontSize="20" fontWeight="900" fill={GAS_COLORS.pressure}>
              Basınç (P)
            </text>
            <text x={555} y={362} textAnchor="end" fontSize="20" fontWeight="900" fill={GAS_COLORS.volume}>
              Hacim (V)
            </text>

            {/* Kılavuz çizgiler */}
            <line x1={100} y1={dotY} x2={dotX} y2={dotY} stroke={GAS_COLORS.pressure} strokeWidth={1.8} strokeDasharray="5 5" opacity={0.65} />
            <line x1={dotX} y1={dotY} x2={dotX} y2={330} stroke={GAS_COLORS.volume} strokeWidth={1.8} strokeDasharray="5 5" opacity={0.65} />

            {/* Hiperbolik eğri */}
            {axesShow && (
              <polyline
                points={points.join(' ')}
                fill="none"
                stroke={GAS_COLORS.pressure}
                strokeWidth={4.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            )}

            {/* Hareketli nokta */}
            <circle cx={dotX} cy={dotY} r={9} fill={GAS_COLORS.pressure} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>
        </div>

        {/* Sağ: Yorum Kartları */}
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-500 p-5 shadow-sm">
            <div className="text-[14px] font-bold text-blue-800 uppercase">Bağıntı</div>
            <div className="text-[28px] font-black text-slate-900 mt-1">P ∝ 1 / V</div>
          </div>
          <CueReveal visible={moveT > 0.15}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[18px] font-bold text-slate-800">
              Hacim arttıkça basınç azalır.
            </div>
          </CueReveal>
          <CueReveal visible={constShow}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-5 shadow-sm text-[18px] font-black text-orange-950">
              T ve n sabit
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}
