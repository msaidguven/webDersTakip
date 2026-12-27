'use client';

import React from 'react';
import { ArrowDown, Box, Flame, Gauge, Layers } from 'lucide-react';
import { cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CueReveal,
  GAS_COLORS,
  GasParticleGroup,
  GasStage,
  n2,
  useGasSfx,
} from './shared';

/** SAHNE 15 — GAZ YASALARININ BİRLEŞMESİ (spatial-transformation) */
export function GasScene15IdealDerivation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showBoyle = hasReachedCue(props, 'Boyle Yasası', 0.22);
  const showCharles = hasReachedCue(props, 'Charles Yasası', 0.44);
  const showAvogadro = hasReachedCue(props, 'Avogadro Yasası', 0.64);
  const showIdeal = hasReachedCue(props, 'ideal gaz eşitliğine ulaşırız', 0.82);

  useGasSfx(showBoyle, props.isPlaying, 'tick', 0.12);
  useGasSfx(showCharles, props.isPlaying, 'tick', 0.12);
  useGasSfx(showAvogadro, props.isPlaying, 'tick', 0.12);
  useGasSfx(showIdeal, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Gaz Yasalarının Birleşmesi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-600 flex items-center justify-center text-[36px] font-black text-slate-900">
          P · V = n · R · T
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Gaz Yasalarının Birleşmesi"
      eyebrow="Bölüm C • KİM.10.1.10"
      title="Gaz Yasalarının Birleşmesi"
      tag="Ortak Model"
      caption={showIdeal ? 'Boyle, Charles ve Avogadro yasaları birleşerek ideal gaz eşitliğini oluşturur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col items-center justify-center gap-6">
        {/* Üst: 3 Bağıntı Kartı */}
        <div className="w-full grid grid-cols-3 gap-6">
          <div
            className={`rounded-2xl border-2 p-5 text-center shadow-sm transition-all duration-300 ${
              showBoyle ? 'bg-blue-50 border-blue-500' : 'bg-white border-slate-200'
            }`}
          >
            <div className="text-[16px] font-bold text-blue-900">Boyle Yasası</div>
            <div className="text-[30px] font-black text-slate-900 mt-1">V ∝ 1 / P</div>
            <div className="text-[14px] font-semibold text-slate-600 mt-1">T ve n sabit</div>
          </div>

          <CueReveal visible={showCharles}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 text-center shadow-sm">
              <div className="text-[16px] font-bold text-teal-900">Charles Yasası</div>
              <div className="text-[30px] font-black text-slate-900 mt-1">V ∝ T</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">P ve n sabit</div>
            </div>
          </CueReveal>

          <CueReveal visible={showAvogadro}>
            <div className="rounded-2xl bg-purple-50 border-2 border-purple-500 p-5 text-center shadow-sm">
              <div className="text-[16px] font-bold text-purple-900">Avogadro Yasası</div>
              <div className="text-[30px] font-black text-slate-900 mt-1">V ∝ n</div>
              <div className="text-[14px] font-semibold text-slate-600 mt-1">T ve P sabit</div>
            </div>
          </CueReveal>
        </div>

        {/* Birleşme Oku + Sonuç Formülü */}
        <CueReveal visible={showIdeal} className="w-full flex flex-col items-center gap-4">
          <div className="flex items-center gap-3 text-slate-700 font-bold text-[18px]">
            <ArrowDown className="w-6 h-6 text-slate-900" />
            <span>Orantı sabiti R ile birleşir</span>
            <ArrowDown className="w-6 h-6 text-slate-900" />
          </div>
          <div className="px-14 py-6 rounded-3xl bg-white text-slate-900 shadow-md border-4 border-teal-600 text-center">
            <div className="text-[15px] font-bold uppercase tracking-widest text-teal-800">
              İdeal Gaz Eşitliği
            </div>
            <div className="text-[48px] font-black tracking-wide mt-1 text-slate-900">P · V = n · R · T</div>
          </div>
        </CueReveal>
      </div>
    </GasStage>
  );
}

/** SAHNE 16 — İDEAL GAZ MODELİNİN ANLAMI (macro-focus) */
export function GasScene16IdealGasModel(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zeroVol = hasReachedCue(props, 'hacimleri ihmal edilir', 0.24);
  const zeroForce = hasReachedCue(props, 'çekim kuvveti bulunmadığı', 0.44);
  const realShow = hasReachedCue(props, 'Gerçek gazlarda', 0.62);
  const weakForce = hasReachedCue(props, 'zayıf etkileşimler', 0.78);

  useGasSfx(realShow, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="İdeal Gaz Modelinin Anlamı" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-500 flex items-center justify-center text-[24px] font-black text-sky-950">İdeal Gaz (Kuramsal)</div>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 flex items-center justify-center text-[24px] font-black text-amber-950">Gerçek Gaz</div>
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="İdeal Gaz Modelinin Anlamı"
      eyebrow="Bölüm C • Kuramsal Model"
      title="İdeal Gaz Modelinin Anlamı"
      tag="İdeal Gaz vs Gerçek Gaz"
      caption={weakForce ? 'İdeal gaz, tanecik hacmini ve çekim kuvvetlerini ihmal eden kuramsal yaklaşımdır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: İdeal Gaz Modeli (t=0 görünür) */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-500 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[22px] font-black text-sky-950">İdeal Gaz (Kuramsal Model)</span>
            <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-[14px] font-bold">
              Yaklaşım
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x={16} y={10} width={428} height={230} rx={16} fill="#F0F9FF" stroke="#0284C7" strokeWidth={2.5} />
              <GasParticleGroup
                boxX={20}
                boxY={14}
                boxW={420}
                boxH={222}
                count={10}
                radius={zeroVol ? 4 : 6}
                timeSec={props.sceneTime}
                speedMul={1.1}
                color={GAS_COLORS.particleSky}
              />
            </svg>
          </div>
          <div className="shrink-0 grid grid-cols-2 gap-2">
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-[15px] font-bold text-sky-950 text-center">
              {zeroVol ? 'Tanecik hacmi ≈ 0' : 'Noktasal tanecikler'}
            </div>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-3 py-2 text-[15px] font-bold text-sky-950 text-center">
              {zeroForce ? 'Çekim kuvveti = 0' : 'Bağımsız hareket'}
            </div>
          </div>
        </div>

        {/* Sağ: Gerçek Gaz Modeli */}
        <CueReveal visible={realShow} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-500 shadow-sm p-4 flex flex-col gap-3">
            <div className="shrink-0 flex items-center justify-between">
              <span className="text-[22px] font-black text-amber-950">Gerçek Gaz</span>
              <span className="px-3 py-1 rounded-full bg-amber-50 text-amber-900 text-[14px] font-bold">
                Doğadaki Gazlar
              </span>
            </div>
            <div className="flex-1 min-h-0">
              <svg viewBox="0 0 460 250" className="w-full h-full">
                <rect x={16} y={10} width={428} height={230} rx={16} fill="#FFFBEB" stroke="#D97706" strokeWidth={2.5} />
                {weakForce && (
                  <g stroke="#F59E0B" strokeWidth={2} strokeDasharray="5 5" opacity={0.85}>
                    <line x1={120} y1={85} x2={185} y2={115} />
                    <line x1={260} y1={145} x2={330} y2={100} />
                    <line x1={190} y1={185} x2={255} y2={155} />
                  </g>
                )}
                <GasParticleGroup
                  boxX={20}
                  boxY={14}
                  boxW={420}
                  boxH={222}
                  count={8}
                  radius={12}
                  timeSec={props.sceneTime}
                  speedMul={0.95}
                  color={GAS_COLORS.amber}
                />
              </svg>
            </div>
            <div className="shrink-0 grid grid-cols-2 gap-2">
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[15px] font-bold text-amber-950 text-center">
                Sonlu tanecik hacmi
              </div>
              <div className="rounded-xl bg-amber-50 border border-amber-200 px-3 py-2 text-[15px] font-bold text-amber-950 text-center">
                {weakForce ? 'Zayıf etkileşimler var' : 'Çekim kuvveti var'}
              </div>
            </div>
          </div>
        </CueReveal>
      </div>
    </GasStage>
  );
}

/** SAHNE 17 — İDEAL GAZ DENKLEMİ VE DEĞİŞKENLERİ (interface-simulation) */
export function GasScene17IdealGasEquation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const hP = hasReachedCue(props, 'P, gazın', 0.22);
  const hV = hasReachedCue(props, 'V, gazın', 0.38);
  const hN = hasReachedCue(props, 'n, mol cinsinden', 0.54);
  const hT = hasReachedCue(props, 'T, Kelvin cinsinden', 0.68);
  const hR = hasReachedCue(props, 'R ise ideal gaz sabitidir', 0.82);

  useGasSfx(hP, props.isPlaying, 'tick', 0.11);
  useGasSfx(hR, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="İdeal Gaz Denklemi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-slate-800 flex items-center justify-center text-[38px] font-black text-slate-900">
          P · V = n · R · T
        </div>
      </GasStage>
    );
  }

  const activePulse = n2(easeOutCubic(cueProgress(props, 'tek bir matematiksel ifadede', 0.05, 0.22, 1.5)));

  const items = [
    {
      sym: 'P',
      label: 'Basınç (atm)',
      tool: 'Manometre',
      visible: hP,
      active: hP && !hV,
      color: GAS_COLORS.pressure,
      bg: GAS_COLORS.pressureSoft,
      text: GAS_COLORS.pressureText,
      icon: <Gauge className="w-5 h-5" />,
    },
    {
      sym: 'V',
      label: 'Hacim (L)',
      tool: 'Litre kabı',
      visible: hV,
      active: hV && !hN,
      color: GAS_COLORS.volume,
      bg: GAS_COLORS.volumeSoft,
      text: GAS_COLORS.volumeText,
      icon: <Box className="w-5 h-5" />,
    },
    {
      sym: 'n',
      label: 'Mol sayısı (mol)',
      tool: 'Madde miktarı',
      visible: hN,
      active: hN && !hT,
      color: GAS_COLORS.moles,
      bg: GAS_COLORS.molesSoft,
      text: GAS_COLORS.molesText,
      icon: <Layers className="w-5 h-5" />,
    },
    {
      sym: 'T',
      label: 'Sıcaklık (K)',
      tool: 'Kelvin termometresi',
      visible: hT,
      active: hT && !hR,
      color: GAS_COLORS.temperature,
      bg: GAS_COLORS.temperatureSoft,
      text: GAS_COLORS.temperatureText,
      icon: <Flame className="w-5 h-5" />,
    },
    {
      sym: 'R',
      label: 'İdeal gaz sabiti',
      tool: 'Orantı sabiti',
      visible: hR,
      active: hR,
      color: GAS_COLORS.formulaNavy,
      bg: '#F1F5F9',
      text: '#0F172A',
      icon: null,
    },
  ];

  return (
    <GasStage
      ariaLabel="İdeal Gaz Denklemi ve Değişkenleri"
      eyebrow="Bölüm C • KİM.10.1.10"
      title="İdeal Gaz Denklemi ve Değişkenleri"
      tag="P · V = n · R · T"
      caption={hR ? 'Basınç (atm), Hacim (L), Mol (n) ve Kelvin Sıcaklığı (T) tek denklemde buluşur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-center gap-6">
        {/* Merkez Büyük Denklem */}
        <div
          className="rounded-3xl bg-white border-2 border-slate-300 shadow-sm py-5 px-8 flex items-center justify-center gap-5"
          style={{ transform: `scale(${n2(0.98 + 0.02 * activePulse)})` }}
        >
          <span
            className="px-5 py-2 rounded-2xl text-[46px] font-black transition-all"
            style={{
              backgroundColor: hP ? GAS_COLORS.pressureSoft : 'transparent',
              color: GAS_COLORS.pressure,
            }}
          >
            P
          </span>
          <span className="text-[40px] font-black text-slate-400">·</span>
          <span
            className="px-5 py-2 rounded-2xl text-[46px] font-black transition-all"
            style={{
              backgroundColor: hV ? GAS_COLORS.volumeSoft : 'transparent',
              color: GAS_COLORS.volume,
            }}
          >
            V
          </span>
          <span className="text-[42px] font-black text-slate-900">=</span>
          <span
            className="px-5 py-2 rounded-2xl text-[46px] font-black transition-all"
            style={{
              backgroundColor: hN ? GAS_COLORS.molesSoft : 'transparent',
              color: GAS_COLORS.moles,
            }}
          >
            n
          </span>
          <span className="text-[40px] font-black text-slate-400">·</span>
          <span
            className="px-5 py-2 rounded-2xl text-[46px] font-black transition-all"
            style={{
              backgroundColor: hR ? '#E2E8F0' : 'transparent',
              color: GAS_COLORS.formulaNavy,
            }}
          >
            R
          </span>
          <span className="text-[40px] font-black text-slate-400">·</span>
          <span
            className="px-5 py-2 rounded-2xl text-[46px] font-black transition-all"
            style={{
              backgroundColor: hT ? GAS_COLORS.temperatureSoft : 'transparent',
              color: GAS_COLORS.temperature,
            }}
          >
            T
          </span>
        </div>

        {/* Alt: 5 Değişken Açıklama Kartı */}
        <div className="grid grid-cols-5 gap-3.5">
          {items.map((item, idx) => (
            <CueReveal key={item.sym} visible={idx === 0 ? true : item.visible}>
              <div
                className="rounded-2xl border-2 p-4 shadow-sm flex flex-col items-center text-center gap-2 bg-white"
                style={{
                  borderColor: item.visible ? item.color : '#E2E8F0',
                  backgroundColor: item.visible ? item.bg : '#FFFFFF',
                }}
              >
                <div
                  className="w-11 h-11 rounded-xl text-white text-[22px] font-black flex items-center justify-center"
                  style={{ backgroundColor: item.color }}
                >
                  {item.sym}
                </div>
                <div className="text-[17px] font-black" style={{ color: item.text }}>
                  {item.label}
                </div>
                <div className="text-[13px] font-bold text-slate-600">{item.tool}</div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </GasStage>
  );
}
