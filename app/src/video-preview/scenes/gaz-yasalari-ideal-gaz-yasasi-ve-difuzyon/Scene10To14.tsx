'use client';

import React from 'react';
import { Flame, Snowflake } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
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

/** SAHNE 10 — CHARLES YASASI: HACİM VE SICAKLIK (before-after) */
export function GasScene10CharlesLaw(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fixedPn = hasReachedCue(props, 'basıncı ve madde miktarını sabit', 0.14);
  const coldEnv = hasReachedCue(props, 'soğuk bir ortama', 0.28);
  const slowDown = hasReachedCue(props, 'kinetik enerjisi de azalır', 0.42);
  const shrinkT = easeInOutCubic(
    cueProgress(props, 'hacmi küçülür', 0.48, 0.64, 2.0)
  );
  const expandT = easeInOutCubic(
    cueProgress(props, 'hacmi yeniden büyür', 0.68, 0.86, 2.2)
  );
  const charlesShow = hasReachedCue(props, 'Charles Yasası', 0.84);

  useGasSfx(coldEnv, props.isPlaying, 'soft-pop', 0.12);
  useGasSfx(charlesShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Charles Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-500 flex items-center justify-center text-[30px] font-black text-teal-950">
          Charles Yasası: V₁ / T₁ = V₂ / T₂
        </div>
      </GasStage>
    );
  }

  const balloonScale = n2(
    expandT > 0 ? lerp(0.68, 1.15, expandT) : lerp(1.0, 0.68, shrinkT)
  );
  const speedMul = expandT > 0 ? 1.45 : slowDown ? 0.55 : 1.0;

  return (
    <GasStage
      ariaLabel="Charles Yasası: Hacim ve Sıcaklık"
      eyebrow="Bölüm B • KİM.10.1.10"
      title="Charles Yasası: Hacim ve Sıcaklık"
      tag={fixedPn ? 'P sabit • n sabit' : 'Doğru Orantı'}
      caption={charlesShow ? 'Sabit P ve n koşullarında hacim, Kelvin sıcaklığıyla doğru orantılıdır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Canlı Balon & Ortam Simülasyonu */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="shrink-0 flex items-center justify-between pb-1">
            <span className="text-[16px] font-bold text-slate-800">Esnek Balon Simülasyonu</span>
            {expandT > 0.1 ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-900 text-[14px] font-bold">
                <Flame className="w-4 h-4 text-orange-600" /> Ilık Ortam (T ↑)
              </span>
            ) : coldEnv ? (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-900 text-[14px] font-bold">
                <Snowflake className="w-4 h-4 text-sky-600" /> Buzlu Su (T ↓)
              </span>
            ) : null}
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 380 340" className="w-full h-full">
              {/* Ortam kabı */}
              <rect
                x={30}
                y={220}
                width={320}
                height={100}
                rx={16}
                fill={expandT > 0.1 ? '#FFEDD5' : coldEnv ? '#E0F2FE' : '#F1F5F9'}
                stroke={expandT > 0.1 ? '#EA580C' : coldEnv ? '#0284C7' : '#CBD5E1'}
                strokeWidth={2.5}
              />
              <text
                x={190}
                y={296}
                textAnchor="middle"
                fontSize="16"
                fontWeight="800"
                fill={expandT > 0.1 ? '#9A3412' : coldEnv ? '#0369A1' : '#475569'}
              >
                {expandT > 0.1 ? 'Ilık Ortam' : coldEnv ? 'Buzlu Su' : 'Oda Sıcaklığı'}
              </text>

              {/* Esnek Balon */}
              <g transform={`translate(190, 145) scale(${balloonScale}) translate(-190, -145)`}>
                <ellipse
                  cx={190}
                  cy={140}
                  rx={88}
                  ry={96}
                  fill="#CCFBF1"
                  stroke={GAS_COLORS.volume}
                  strokeWidth={3.5}
                />
                <polygon points="182,236 198,236 190,248" fill={GAS_COLORS.volume} />
                <GasParticleGroup
                  boxX={128}
                  boxY={72}
                  boxW={124}
                  boxH={136}
                  count={8}
                  radius={6}
                  timeSec={props.sceneTime}
                  speedMul={speedMul}
                  color={GAS_COLORS.volume}
                />
              </g>
            </svg>
          </div>
        </div>

        {/* Orta: Gerçek Balon Deneyi Fotoğrafı */}
        <PhotoCard
          src={`${ASSET_BASE}/balloon.jpg`}
          alt="Düşük sıcaklıkta büzüşen ve ısındıkça genleşen esnek balonlar"
          label="Gerçek Deney"
          sublabel="Sıcaklıkla Hacim Değişimi"
          fit="cover"
          className="col-span-4"
        />

        {/* Sağ: Durum ve Formül */}
        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm text-center">
            <div className="text-[15px] font-bold text-slate-600">Sabitler</div>
            <div className="text-[20px] font-black text-blue-900 mt-1">P sabit • n sabit</div>
          </div>

          <CueReveal visible={shrinkT > 0.2}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 shadow-sm text-center">
              <div className="text-[18px] font-black text-sky-950">T ↓ → V ↓</div>
              <div className="text-[14px] font-semibold text-sky-800">Soğukta hacim küçülür</div>
            </div>
          </CueReveal>

          <CueReveal visible={charlesShow}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-600 p-4 shadow-sm text-center">
              <div className="text-[14px] font-bold text-teal-900 uppercase">Charles Yasası</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">V ∝ T</div>
              <div className="text-[20px] font-black text-teal-950 mt-1">V₁/T₁ = V₂/T₂</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 11 — CHARLES YASASININ GRAFİĞİ (data-visualization) */
export function GasScene11CharlesGraph(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const axesShow = hasReachedCue(props, 'doğru orantılıdır', 0.16);
  const moveT = easeInOutCubic(
    cueProgress(props, 'aynı yönde artar', 0.30, 0.72, 2.8)
  );
  const lineDone = hasReachedCue(props, 'orijinden geçen doğrusal', 0.65);
  const kelvinEmph = hasReachedCue(props, 'Kelvin cinsinden', 0.82);

  useGasSfx(lineDone, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Charles Yasasının Grafiği" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-500 flex items-center justify-center text-[28px] font-black text-teal-950">
          V–T(K) Grafiği (Doğru Orantı)
        </div>
      </GasStage>
    );
  }

  const endX = n2(lerp(110, 520, Math.max(0.12, moveT)));
  const endY = n2(lerp(330, 65, Math.max(0.12, moveT)));

  return (
    <GasStage
      ariaLabel="Charles Yasasının Grafiği"
      eyebrow="Bölüm B • Grafik Yorumu"
      title="Charles Yasasının Grafiği"
      tag={kelvinEmph ? 'Sıcaklık: Kelvin (K)' : 'V ∝ T'}
      caption={lineDone ? 'Orijinden geçen doğrusal V–T(K) grafiği doğru orantıyı gösterir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 620 380" className="w-full h-full">
            <line x1={110} y1={40} x2={110} y2={335} stroke="#0F172A" strokeWidth={3} />
            <line x1={105} y1={330} x2={560} y2={330} stroke="#0F172A" strokeWidth={3} />
            <text x={95} y={48} textAnchor="end" fontSize="20" fontWeight="900" fill={GAS_COLORS.volume}>
              Hacim (V)
            </text>
            <text x={555} y={362} textAnchor="end" fontSize="20" fontWeight="900" fill={GAS_COLORS.temperature}>
              Sıcaklık (K)
            </text>
            <text x={100} y={354} textAnchor="end" fontSize="16" fontWeight="800" fill="#475569">
              0 K
            </text>

            <line x1={110} y1={endY} x2={endX} y2={endY} stroke={GAS_COLORS.volume} strokeWidth={1.8} strokeDasharray="5 5" opacity={0.65} />
            <line x1={endX} y1={endY} x2={endX} y2={330} stroke={GAS_COLORS.temperature} strokeWidth={1.8} strokeDasharray="5 5" opacity={0.65} />

            {axesShow && (
              <line
                x1={110}
                y1={330}
                x2={endX}
                y2={endY}
                stroke={GAS_COLORS.volume}
                strokeWidth={4.5}
                strokeLinecap="round"
              />
            )}
            <circle cx={endX} cy={endY} r={9} fill={GAS_COLORS.volume} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-sm">
            <div className="text-[14px] font-bold text-teal-900 uppercase">Bağıntı</div>
            <div className="text-[28px] font-black text-slate-900 mt-1">V ∝ T(K)</div>
          </div>
          <CueReveal visible={moveT > 0.15}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[18px] font-bold text-slate-800">
              Doğru orantı: Sıcaklık arttıkça hacim de artar.
            </div>
          </CueReveal>
          <CueReveal visible={kelvinEmph}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-500 p-5 shadow-sm text-[18px] font-black text-orange-950">
              Sıcaklık birimi Kelvin (K) olmalıdır!
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 12 — GAY-LUSSAC YASASI (macro-focus) */
export function GasScene12GayLussacLaw(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rigidShow = hasReachedCue(props, 'sabit hacimli kapalı bir kaba', 0.14);
  const heatT = easeOutCubic(
    cueProgress(props, 'ısıttığımızda', 0.28, 0.72, 2.8)
  );
  const ekUp = hasReachedCue(props, 'kinetik enerjisi artar', 0.42);
  const hitMore = hasReachedCue(props, 'daha sık çarpar', 0.56);
  const pUp = hasReachedCue(props, 'basınç yükselir', 0.72);
  const glShow = hasReachedCue(props, 'Gay-Lussac Yasası', 0.85);

  useGasSfx(pUp, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(glShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Gay-Lussac Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-orange-500 flex items-center justify-center text-[30px] font-black text-orange-950">
          Gay-Lussac Yasası: P₁ / T₁ = P₂ / T₂
        </div>
      </GasStage>
    );
  }

  const speedMul = n2(lerp(0.85, 1.95, heatT));
  const pVal = n2(lerp(1.0, 2.2, heatT));

  return (
    <GasStage
      ariaLabel="Gay-Lussac Yasası"
      eyebrow="Bölüm B • KİM.10.1.10"
      title="Gay-Lussac Yasası"
      tag={rigidShow ? 'V sabit • n sabit' : 'Basınç ve Sıcaklık'}
      caption={glShow ? 'Sabit hacimde sıcaklık arttıkça basınç da doğru orantılı artar (P₁/T₁ = P₂/T₂)' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Sabit Hacimli Rijit Kap + Isıtıcı */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="shrink-0 flex items-center justify-between pb-1">
            <span className="text-[16px] font-bold text-slate-800">Sabit Hacimli Kapalı Kap</span>
            <span
              className="px-3 py-0.5 rounded-full text-[15px] font-black"
              style={{ background: GAS_COLORS.pressureSoft, color: GAS_COLORS.pressureText }}
            >
              P = {r2(pVal)} atm
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 560 360" className="w-full h-full">
              {/* Kalın çelik/rijit duvarlar */}
              <rect x={110} y={30} width={340} height={250} rx={18} fill="#F8FAFC" stroke="#334155" strokeWidth={8} />
              <GasParticleGroup
                boxX={116}
                boxY={36}
                boxW={328}
                boxH={238}
                count={11}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={speedMul}
                color={heatT > 0.25 ? GAS_COLORS.temperature : GAS_COLORS.particleBlue}
                showVectors={ekUp}
                showWallHits={hitMore || pUp}
              />
              {/* Isı kaynağı */}
              {heatT > 0.05 && (
                <g opacity={n2(Math.min(1, heatT * 1.4))}>
                  <rect x={170} y={295} width={220} height={18} rx={9} fill="#F97316" />
                  <text x={280} y={342} textAnchor="middle" fontSize="18" fontWeight="900" fill="#9A3412">
                    Isıtma (T ↑)
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Sağ: Durum & Formül */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm flex items-center justify-between">
            <span className="text-[18px] font-bold text-slate-800">Sabitler</span>
            <span className="text-[18px] font-black text-teal-800">V sabit • n sabit</span>
          </div>

          <CueReveal visible={pUp}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-500 p-5 shadow-sm flex items-center justify-between">
              <span className="text-[20px] font-black text-orange-950">T artar</span>
              <span className="text-[20px] font-black text-blue-900">P artar</span>
            </div>
          </CueReveal>

          <CueReveal visible={glShow}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-600 p-5 shadow-sm text-center">
              <div className="text-[14px] font-bold text-blue-800 uppercase">Gay-Lussac Yasası</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">P ∝ T</div>
              <div className="text-[24px] font-black text-blue-950 mt-1">P₁ / T₁ = P₂ / T₂</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 13 — AVOGADRO YASASI (spatial-transformation) */
export function GasScene13AvogadroLaw(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fixedTp = hasReachedCue(props, 'sıcaklık ve basıncı sabit', 0.14);
  const addT = easeOutCubic(
    cueProgress(props, 'yeni tanecikler eklediğimizi', 0.28, 0.55, 2.0)
  );
  const volUpT = easeInOutCubic(
    cueProgress(props, 'hacim büyür', 0.48, 0.72, 2.0)
  );
  const graphShow = hasReachedCue(props, 'mol sayısıyla doğru orantılıdır', 0.70);
  const avoShow = hasReachedCue(props, 'Avogadro Yasası', 0.85);

  useGasSfx(addT > 0.2, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(avoShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Avogadro Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-purple-500 flex items-center justify-center text-[30px] font-black text-purple-950">
          Avogadro Yasası: V₁ / n₁ = V₂ / n₂
        </div>
      </GasStage>
    );
  }

  const pistonY = n2(lerp(185, 72, volUpT));
  const chamberTop = pistonY + 18;
  const chamberH = Math.max(120, 355 - chamberTop);
  const count = Math.round(lerp(6, 14, addT));

  return (
    <GasStage
      ariaLabel="Avogadro Yasası"
      eyebrow="Bölüm B • KİM.10.1.10"
      title="Avogadro Yasası"
      tag={fixedTp ? 'T sabit • P sabit' : 'Hacim ve Mol'}
      caption={avoShow ? 'Sabit T ve P koşullarında hacim, mol sayısıyla doğru orantılıdır (V₁/n₁ = V₂/n₂)' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Pistonlu Mol Kabı */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="shrink-0 flex items-center justify-between pb-1">
            <span className="text-[16px] font-bold text-slate-800">Esnek Pistonlu Kap</span>
            <span
              className="px-3 py-0.5 rounded-full text-[14px] font-bold"
              style={{ background: GAS_COLORS.molesSoft, color: GAS_COLORS.molesText }}
            >
              n: {count} tanecik
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 480 370" className="w-full h-full">
              <rect x={100} y={40} width={280} height={320} rx={16} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              <rect x={228} y={10} width={24} height={pistonY - 8} fill="#94A3B8" rx={4} />
              <rect x={104} y={pistonY} width={272} height={18} rx={4} fill="#334155" />
              <GasParticleGroup
                boxX={106}
                boxY={chamberTop}
                boxW={268}
                boxH={chamberH}
                count={count}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={1.05}
                color={GAS_COLORS.moles}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: V-n Grafiği ve Formül */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm flex items-center justify-between">
            <span className="text-[17px] font-bold text-slate-800">Sabitler</span>
            <span className="text-[18px] font-black text-orange-800">T sabit • P sabit</span>
          </div>

          <CueReveal visible={graphShow}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm h-[140px]">
              <svg viewBox="0 0 360 110" className="w-full h-full">
                <line x1={50} y1={14} x2={50} y2={92} stroke="#0F172A" strokeWidth={2.5} />
                <line x1={46} y1={90} x2={320} y2={90} stroke="#0F172A" strokeWidth={2.5} />
                <text x={42} y={24} textAnchor="end" fontSize="14" fontWeight="900" fill={GAS_COLORS.volume}>V</text>
                <text x={320} y={106} textAnchor="end" fontSize="14" fontWeight="900" fill={GAS_COLORS.moles}>n (mol)</text>
                <line x1={50} y1={90} x2={290} y2={20} stroke={GAS_COLORS.moles} strokeWidth={4} strokeLinecap="round" />
              </svg>
            </div>
          </CueReveal>

          <CueReveal visible={avoShow}>
            <div className="rounded-2xl bg-purple-50 border-2 border-purple-600 p-4 shadow-sm text-center">
              <div className="text-[14px] font-bold text-purple-900 uppercase">Avogadro Yasası</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">V ∝ n • V₁ / n₁ = V₂ / n₂</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 14 — DÖRT GAZ YASASININ KARŞILAŞTIRILMASI (process-flow) */
export function GasScene14LawsComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sBoyle = hasReachedCue(props, "Boyle Yasası'nda", 0.22);
  const sCharles = hasReachedCue(props, "Charles Yasası'nda", 0.44);
  const sGay = hasReachedCue(props, "Gay-Lussac Yasası'nda", 0.66);
  const sAvogadro = hasReachedCue(props, "Avogadro Yasası'nda", 0.84);

  useGasSfx(sBoyle, props.isPlaying, 'tick', 0.12);
  useGasSfx(sCharles, props.isPlaying, 'tick', 0.12);
  useGasSfx(sGay, props.isPlaying, 'tick', 0.12);
  useGasSfx(sAvogadro, props.isPlaying, 'correct', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Dört Gaz Yasasının Karşılaştırılması" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-3">
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-400 flex items-center justify-center text-[22px] font-black text-blue-950">Boyle: P ∝ 1/V</div>
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 flex items-center justify-center text-[22px] font-black text-teal-950">Charles: V ∝ T</div>
          <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 flex items-center justify-center text-[22px] font-black text-orange-950">Gay-Lussac: P ∝ T</div>
          <div className="rounded-2xl bg-purple-50 border-2 border-purple-400 flex items-center justify-center text-[22px] font-black text-purple-950">Avogadro: V ∝ n</div>
        </div>
      </GasStage>
    );
  }

  const laws = [
    {
      name: 'Boyle Yasası',
      formula: 'P ∝ 1/V',
      fixed: 'Sabit: T, n',
      active: sBoyle,
      border: GAS_COLORS.pressure,
      bg: GAS_COLORS.pressureSoft,
      text: GAS_COLORS.pressureText,
      kind: 'boyle' as const,
    },
    {
      name: 'Charles Yasası',
      formula: 'V ∝ T',
      fixed: 'Sabit: P, n',
      active: sCharles,
      border: GAS_COLORS.volume,
      bg: GAS_COLORS.volumeSoft,
      text: GAS_COLORS.volumeText,
      kind: 'charles' as const,
    },
    {
      name: 'Gay-Lussac Yasası',
      formula: 'P ∝ T',
      fixed: 'Sabit: V, n',
      active: sGay,
      border: GAS_COLORS.temperature,
      bg: GAS_COLORS.temperatureSoft,
      text: GAS_COLORS.temperatureText,
      kind: 'gay' as const,
    },
    {
      name: 'Avogadro Yasası',
      formula: 'V ∝ n',
      fixed: 'Sabit: T, P',
      active: sAvogadro,
      border: GAS_COLORS.moles,
      bg: GAS_COLORS.molesSoft,
      text: GAS_COLORS.molesText,
      kind: 'avogadro' as const,
    },
  ];

  return (
    <GasStage
      ariaLabel="Dört Gaz Yasasının Karşılaştırılması"
      eyebrow="Bölüm B • Sentez"
      title="Dört Gaz Yasasının Karşılaştırılması"
      tag="Değişkenler & Sabitler"
      caption={sAvogadro ? 'Her yasa iki değişken arasındaki ilişkiyi diğer ikisi sabitken inceler' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)] gap-5 items-stretch">
        {laws.map((law, idx) => (
          <CueReveal key={law.name} visible={idx === 0 || law.active} className="min-h-0 flex">
            <div
              className="w-full min-h-0 overflow-hidden rounded-2xl border-2 p-4 shadow-sm flex items-center gap-4 bg-white"
              style={{
                borderColor: law.active ? law.border : '#E2E8F0',
                backgroundColor: law.active ? law.bg : '#FFFFFF',
              }}
            >
              {/* Canlı mikro simülasyon */}
              <div className="w-[150px] h-[140px] shrink-0 rounded-xl bg-white border border-slate-200 p-1">
                <svg viewBox="0 0 150 140" className="w-full h-full">
                  <rect x={16} y={14} width={118} height={112} rx={10} fill="#F8FAFC" stroke={law.border} strokeWidth={2.5} />
                  <GasParticleGroup
                    boxX={20}
                    boxY={18}
                    boxW={110}
                    boxH={104}
                    count={law.kind === 'avogadro' && law.active ? 10 : 6}
                    radius={5}
                    timeSec={props.sceneTime}
                    speedMul={law.kind === 'gay' && law.active ? 1.65 : 1.0}
                    color={law.border}
                    showWallHits={law.kind === 'boyle' || law.kind === 'gay'}
                  />
                </svg>
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-[22px] font-black" style={{ color: law.text }}>
                  {law.name}
                </div>
                <div className="text-[28px] font-black text-slate-900 mt-1">{law.formula}</div>
                <div className="inline-block mt-2 px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-[15px] font-bold text-slate-700">
                  {law.fixed}
                </div>
              </div>
            </div>
          </CueReveal>
        ))}
      </div>
    </GasStage>
  );
}
