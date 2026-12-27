'use client';

import React from 'react';
import { ArrowRight, BatteryCharging, Flame, Layers, Zap } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  buildHorizontalSpringPath,
  CueReveal,
  EnergyMeterBar,
  ME_EYEBROW,
  MekStage,
  PhotoCard,
  r2,
  useMeSfx,
} from './shared';

/** SAHNE 14 — Enerji Kaybolur mu? (spatial-transformation) */
export function MekScene14Conservation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const slideT = easeInOutCubic(cueProgress(props, 'potansiyel enerjisi azalabilir', 0.2, 0.78, 2.5));
  const showTransform = hasReachedCue(props, 'bir enerji türünden diğerine dönüşür', 0.74);

  useMeSfx(showTransform, props.isPlaying, 'correct', 0.16);

  const ballX = lerp(95, 515, slideT);
  const ballY = lerp(74, 244, slideT);
  const epRatio = lerp(0.92, 0.08, slideT);
  const ekRatio = lerp(0.08, 0.92, slideT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Enerji Kaybolur mu?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[36px] font-black text-emerald-800">E_M = E_K + E_P = Sabit</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Enerji Kaybolur mu?"
      eyebrow={ME_EYEBROW}
      title="Enerji Kaybolur mu?"
      tag="Mekanik Enerjinin Korunumu"
      caption="E_M = Sabit"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[15px] font-bold">
              Sürtünmesiz İdeal Rampa
            </span>
            <span className="text-[15px] font-bold text-slate-600">E_M(ilk) = E_M(son)</span>
          </div>
          <div className="flex-1 min-h-0 mt-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 640 285" className="w-full h-full">
              <path
                d="M 55 86 C 190 86, 260 258, 560 258"
                fill="none"
                stroke="#059669"
                strokeWidth="8"
                strokeLinecap="round"
              />
              <line x1="40" y1="266" x2="600" y2="266" stroke="#94A3B8" strokeWidth="4" />
              <circle cx={r2(ballX)} cy={r2(ballY)} r="24" fill="#0284C7" stroke="#075985" strokeWidth="3" />
              <text x="115" y="54" fill="#0369A1" fontSize="14" fontWeight="800">Başlangıç: E_P Maksimum</text>
              <text x="485" y="232" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">Alt Nokta: E_K Maksimum</text>
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
            <EnergyMeterBar label="Potansiyel Enerji (E_P)" valueRatio={epRatio} valueText={`${Math.round(epRatio * 100)}%`} color="#0284C7" />
            <EnergyMeterBar label="Kinetik Enerji (E_K)" valueRatio={ekRatio} valueText={`${Math.round(ekRatio * 100)}%`} color="#D97706" />
            <EnergyMeterBar label="Toplam Mekanik Enerji (E_M)" valueRatio={1.0} valueText="100% (Sabit)" color="#059669" />
          </div>

          <CueReveal visible={showTransform}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm text-center">
              <div className="text-[20px] font-black text-emerald-950">Enerji Kaybolmaz, Dönüşür!</div>
              <p className="text-[15px] text-slate-700 mt-1">Sürtünmesiz sistemlerde toplam mekanik enerji korunur.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 15 — Salıncakta Enerji Dönüşümü (process-flow) */
export function MekScene15Swing(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const toBottom = easeInOutCubic(cueProgress(props, 'aşağı doğru inerken', 0.48, 0.72, 1.5));
  const atBottom = hasReachedCue(props, 'En alt noktada ise hızı maksimum', 0.72);
  const atTop = hasReachedCue(props, 'en üst noktaya ulaştığında', 0.14);

  useMeSfx(atBottom, props.isPlaying, 'soft-pop', 0.15);

  // Salıncak açısı: -34 dereceden 0 (en alt) sonra +28 dereceye
  const angleDeg = atBottom
    ? lerp(0, 26, easeInOutCubic(cueProgress(props, 'kinetik enerjisi en büyük', 0.76, 0.98, 1.4)))
    : lerp(-34, 0, toBottom);
  const rad = (angleDeg * Math.PI) / 180;
  const pivotX = 240;
  const pivotY = 34;
  const ropeLen = 195;
  const bobX = Number((pivotX + ropeLen * Math.sin(rad)).toFixed(2));
  const bobY = Number((pivotY + ropeLen * Math.cos(rad)).toFixed(2));

  const ekRatio = Math.max(0.02, 1 - Math.abs(angleDeg) / 34);
  const epRatio = Math.max(0.04, Math.abs(angleDeg) / 34);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Salıncakta Enerji Dönüşümü" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-teal-800">Uç: E_P Maks | Alt: E_K Maks</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Salıncakta Enerji Dönüşümü"
      eyebrow={ME_EYEBROW}
      title="Salıncakta Enerji Dönüşümü"
      tag="Sarkaç Hareketi"
      caption="Uç nokta: EP maksimum | Alt nokta: EK maksimum"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-bold">
              İdeal Salıncak Modeli
            </span>
            <span className="text-[14px] font-bold text-slate-600">
              {atBottom ? 'Alt Nokta (v = maks)' : atTop ? 'Uç Nokta (v = 0)' : 'Salınım'}
            </span>
          </div>
          <div className="flex-1 min-h-0 mt-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 480 280" className="w-full h-full">
              {/* Yay yörüngesi */}
              <path d="M 110 185 Q 240 265 370 185" fill="none" stroke="#CBD5E1" strokeWidth="3" strokeDasharray="6 5" />
              <line x1="90" y1="34" x2="390" y2="34" stroke="#475569" strokeWidth="8" strokeLinecap="round" />
              <line x1={pivotX} y1={pivotY} x2={r2(bobX)} y2={r2(bobY)} stroke="#0F172A" strokeWidth="4" />
              <circle cx={r2(bobX)} cy={r2(bobY)} r="22" fill="#0D9488" stroke="#115E59" strokeWidth="3" />
              <text x="95" y="218" fill="#0369A1" fontSize="13" fontWeight="800">Sol Uç (v=0)</text>
              <text x="240" y="264" textAnchor="middle" fill="#B45309" fontSize="13" fontWeight="800">En Alt Nokta</text>
              <text x="385" y="218" textAnchor="end" fill="#0369A1" fontSize="13" fontWeight="800">Sağ Uç</text>
            </svg>
          </div>
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
            <EnergyMeterBar label="Potansiyel (E_P)" valueRatio={epRatio} valueText={epRatio > 0.7 ? 'Maks' : 'Azalıyor'} color="#0284C7" />
            <EnergyMeterBar label="Kinetik (E_K)" valueRatio={ekRatio} valueText={ekRatio > 0.7 ? 'Maks' : 'Sıfır/Az'} color="#D97706" />
          </div>
          <div className="rounded-2xl bg-teal-50 border border-teal-300 p-4 shadow-sm">
            <div className="text-[16px] font-black text-teal-950">İdeal Dönüşüm</div>
            <p className="text-[14px] text-slate-700 mt-1">
              Uç noktalarda anlık hız sıfırdır; alt noktada kinetik enerji en büyüktür.
            </p>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/salincak.jpg`}
            alt="Gerçek salıncak"
            label="Günlük Hayatta Salıncak"
            sublabel="Konum ve hareket enerjisi sürekli dönüşür"
            className="w-full h-full"
          />
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 16 — Newton Sarkacında Enerji Aktarımı (macro-focus) */
export function MekScene16NewtonCradle(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const dropT = easeInOutCubic(cueProgress(props, 'diğer bilyelere çarpar', 0.25, 0.55, 1.3));
  const rightSwingT = easeInOutCubic(cueProgress(props, 'karşı uçtaki bilye hareket eder', 0.52, 0.85, 1.4));

  useMeSfx(dropT > 0.85, props.isPlaying, 'soft-pop', 0.18);

  const leftAngleDeg = lerp(-34, 0, dropT);
  const rightAngleDeg = lerp(0, 32, rightSwingT);
  const leftRad = (leftAngleDeg * Math.PI) / 180;
  const rightRad = (rightAngleDeg * Math.PI) / 180;
  const rope = 155;

  const balls = [0, 1, 2, 3, 4].map((idx) => {
    const anchorX = 160 + idx * 36;
    const anchorY = 44;
    const angRad = idx === 0 ? leftRad : idx === 4 ? rightRad : 0;
    const bx = Number((anchorX + rope * Math.sin(angRad)).toFixed(2));
    const by = Number((anchorY + rope * Math.cos(angRad)).toFixed(2));
    return { anchorX, anchorY, bx, by, idx };
  });

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Newton Sarkacında Enerji Aktarımı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-sky-900">Enerji Aktarımı ve Hareket</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Newton Sarkacında Enerji Aktarımı"
      eyebrow={ME_EYEBROW}
      title="Newton Sarkacında Enerji Aktarımı"
      tag="Enerji İletimi"
      caption="Enerji aktarımı ve hareket"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              5 Bilyeli Çarpışma Düzeneği
            </span>
            <span className="text-[14px] font-bold text-slate-600">Çarpışma ile enerji aktarımı</span>
          </div>
          <div className="flex-1 min-h-0 mt-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <line x1="110" y1="44" x2="355" y2="44" stroke="#334155" strokeWidth="8" strokeLinecap="round" />
              {balls.map((b) => (
                <g key={b.idx}>
                  <line x1={b.anchorX} y1={b.anchorY} x2={r2(b.bx)} y2={r2(b.by)} stroke="#64748B" strokeWidth="2.5" />
                  <circle
                    cx={r2(b.bx)}
                    cy={r2(b.by)}
                    r="17"
                    fill={b.idx === 0 ? '#0284C7' : b.idx === 4 && rightSwingT > 0.05 ? '#D97706' : '#475569'}
                    stroke="#0F172A"
                    strokeWidth="2"
                  />
                </g>
              ))}
            </svg>
          </div>
          <div className="mt-2 text-[14px] font-semibold text-slate-600 text-center">
            Not: Gerçek çarpışmalarda ses ve ısı nedeniyle çok küçük enerji kayıpları oluşabilir.
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/newton-sarkaci.jpg`}
            alt="Newton sarkacı"
            label="Newton Sarkacı"
            sublabel="Bilyeler arasında enerji ve hareket aktarımı"
            className="w-full h-full"
          />
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 17 — Sürtünme Enerjiyi Yok Eder mi? (before-after) */
export function MekScene17FrictionLoss(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const slideT = easeInOutCubic(cueProgress(props, 'kaydıraktan aşağı kayarken', 0.22, 0.72, 2.0));
  const showHeat = hasReachedCue(props, 'ısı enerjisine dönüşür', 0.45);
  const showTotal = hasReachedCue(props, 'toplam enerjinin yok olduğu anlamına gelmez', 0.78);

  useMeSfx(showHeat, props.isPlaying, 'soft-alert', 0.14);

  const personX = lerp(120, 480, slideT);
  const personY = lerp(84, 240, slideT);
  const mechRatio = lerp(0.95, 0.62, slideT);
  const heatRatio = lerp(0.05, 0.38, slideT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Sürtünme Enerjiyi Yok Eder mi?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-rose-800">Mekanik Enerji → Isı Enerjisi</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Sürtünme Enerjiyi Yok Eder mi?"
      eyebrow={ME_EYEBROW}
      title="Sürtünme Enerjiyi Yok Eder mi?"
      tag="Sürtünmeli Sistemler"
      caption="Mekanik enerji → Isı enerjisi"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-rose-50 border border-rose-200 text-rose-900 text-[15px] font-bold">
              <Flame className="w-4 h-4 text-rose-600" />
              Sürtünmeli Kaydırak
            </span>
            <span className="text-[14px] font-bold text-slate-600">Yüzey temasında ısınma</span>
          </div>
          <div className="flex-1 min-h-0 mt-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 600 280" className="w-full h-full">
              <line x1="70" y1="95" x2="520" y2="256" stroke={showHeat ? '#E11D48' : '#64748B'} strokeWidth="10" strokeLinecap="round" />
              <circle cx={r2(personX)} cy={r2(personY - 18)} r="20" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
              {showHeat && (
                <g>
                  <rect x={r2(personX - 58)} y={r2(personY + 14)} width="116" height="28" rx="14" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
                  <text x={r2(personX)} y={r2(personY + 33)} textAnchor="middle" fill="#BE123C" fontSize="13" fontWeight="900">
                    Sürtünme + Isı
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
            <EnergyMeterBar label="Mekanik Enerji (E_M)" valueRatio={mechRatio} valueText={`${Math.round(mechRatio * 100)}%`} color="#0284C7" />
            <EnergyMeterBar label="Isı Enerjisi (Q)" valueRatio={heatRatio} valueText={`${Math.round(heatRatio * 100)}%`} color="#E11D48" />
          </div>

          <CueReveal visible={showTotal}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">Toplam Enerji Yok Olmaz!</div>
              <p className="text-[15px] text-slate-700 mt-1">
                Mekanik enerji azalır ama eksilen kısım ısı enerjisine dönüşür.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 18 — Enerji Gerçekten Kaybolmaz (data-visualization) */
export function MekScene18TotalConservation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const shiftT = easeInOutCubic(cueProgress(props, 'ısı gibi başka enerji türlerine', 0.25, 0.7, 1.8));
  const showLaw = hasReachedCue(props, 'toplam enerji yok olmaz', 0.72);

  useMeSfx(showLaw, props.isPlaying, 'correct', 0.16);

  const mechPct = Math.round(lerp(90, 58, shiftT));
  const heatPct = 100 - mechPct;

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Enerji Gerçekten Kaybolmaz" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[26px] font-black text-emerald-800">Toplam Enerji = %100 Sabit</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Enerji Gerçekten Kaybolmaz"
      eyebrow={ME_EYEBROW}
      title="Enerji Gerçekten Kaybolmaz"
      tag="Toplam Enerji Korunumu"
      caption="Mekanik enerji azalır, toplam enerji korunur."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[15px] font-bold">
              Canlı Enerji Dağılım Grafiği
            </span>
            <span className="text-[15px] font-black text-emerald-700">Toplam = %100</span>
          </div>
          <div className="flex-1 min-h-0 flex flex-col justify-center gap-4">
            <EnergyMeterBar label="Mekanik Enerji" valueRatio={mechPct / 100} valueText={`%${mechPct}`} color="#0284C7" />
            <EnergyMeterBar label="Isı Enerjisi" valueRatio={heatPct / 100} valueText={`%${heatPct}`} color="#E11D48" />
            <EnergyMeterBar label="Evrendeki Toplam Enerji" valueRatio={1} valueText="%100 (Sabit)" color="#059669" />
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 shadow-sm">
            <div className="text-[18px] font-black text-rose-950">Mekanik Enerji</div>
            <p className="text-[15px] text-slate-700 mt-1">Sürtünmeli ortamlarda korunmaz; bir kısmı ısıya dönüşür.</p>
          </div>

          <CueReveal visible={showLaw}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">Toplam Enerji</div>
              <p className="text-[15px] text-slate-700 mt-1">Evrendeki toplam enerji her zaman korunur ve yok olmaz.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 19 — Rejeneratif Frenleme (interface-simulation) */
export function MekScene19RegenerativeBraking(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const flowT = easeInOutCubic(cueProgress(props, 'elektrik enerjisine dönüştürülür', 0.35, 0.72, 1.8));
  const showBattery = hasReachedCue(props, 'bataryanın şarj edilmesinde', 0.72);

  useMeSfx(showBattery, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Frenleme ile Elektrik Üretmek" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-sky-900">Kinetik Enerji → Elektrik Enerjisi</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Frenleme ile Elektrik Üretmek"
      eyebrow={ME_EYEBROW}
      title="Frenleme ile Elektrik Üretmek"
      tag="Rejeneratif Frenleme"
      caption="Kinetik enerji → Elektrik enerjisi"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/rejeneratif-frenleme.jpg`}
            alt="Elektrikli araç rejeneratif frenleme göstergesi"
            label="Elektrikli Araç Rejeneratif Frenleme"
            sublabel="Yavaşlama sırasında geri kazanılan güç"
            className="w-full h-full"
          />
        </div>

        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[14px] font-bold">
              <BatteryCharging className="w-4 h-4 text-sky-700" />
              Enerji Geri Kazanım Akışı
            </span>
          </div>

          <div className="grid grid-cols-3 gap-3 items-center my-2">
            <div className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-center">
              <div className="text-[14px] font-extrabold text-amber-900">1. Yavaşlama</div>
              <div className="text-[16px] font-black text-slate-900 mt-1">Kinetik Enerji</div>
            </div>
            <div className="flex flex-col items-center">
              <ArrowRight className="w-7 h-7 text-sky-600" />
              <span className="text-[13px] font-bold text-sky-800 mt-1">Jeneratör</span>
            </div>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 p-3 text-center">
              <div className="text-[14px] font-extrabold text-emerald-900">2. Depolama</div>
              <div className="text-[16px] font-black text-slate-900 mt-1">Elektrik / Batarya</div>
            </div>
          </div>

          <EnergyMeterBar
            label="Batarya Doluluk Göstergesi"
            valueRatio={lerp(0.45, 0.86, flowT)}
            valueText={showBattery ? 'Şarj Ediliyor (+%41)' : 'Hazır'}
            color="#059669"
          />
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 20 — Mekanik Enerjiyi Hatırlayalım (process-flow) */
export function MekScene20Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showEp = hasReachedCue(props, 'Yer çekimi potansiyel enerjisi', 0.16);
  const showEk = hasReachedCue(props, 'Kinetik enerji hareketten kaynaklanır', 0.42);
  const showElastic = hasReachedCue(props, 'Esneklik potansiyel enerjisi ise', 0.64);
  const showSum = hasReachedCue(props, 'Mekanik enerji, kinetik ve potansiyel', 0.82);

  useMeSfx(showSum, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Mekanik Enerjiyi Hatırlayalım" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-teal-800">Konum – Hareket – Esneklik</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Mekanik Enerjiyi Hatırlayalım"
      eyebrow={ME_EYEBROW}
      title="Mekanik Enerjiyi Hatırlayalım"
      tag="Bütüncül Özet"
      caption="Konum – Hareket – Esneklik"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-between gap-3">
        <div className="flex-1 min-h-0 grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
          <CueReveal visible={showEp} dimUntilVisible className="min-h-0 flex">
            <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 p-4 shadow-sm flex flex-col justify-between">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">1. Konum</div>
              <svg viewBox="0 0 240 120" className="w-full h-[110px]">
                <line x1="20" y1="104" x2="220" y2="104" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="120" cy="40" r="20" fill="#0284C7" />
                <line x1="155" y1="40" x2="155" y2="104" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="4 4" />
              </svg>
              <div>
                <div className="text-[18px] font-black text-slate-900">Yer Çekimi E_P</div>
                <div className="text-[15px] font-bold text-sky-800">E_P = m · g · h</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showEk} dimUntilVisible className="min-h-0 flex">
            <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 p-4 shadow-sm flex flex-col justify-between">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-700">2. Hareket</div>
              <svg viewBox="0 0 240 120" className="w-full h-[110px]">
                <line x1="20" y1="90" x2="220" y2="90" stroke="#94A3B8" strokeWidth="4" />
                <circle cx="95" cy="68" r="20" fill="#D97706" />
                <line x1="122" y1="68" x2="190" y2="68" stroke="#D97706" strokeWidth="4" />
                <polygon points="200,68 184,60 184,76" fill="#D97706" />
              </svg>
              <div>
                <div className="text-[18px] font-black text-slate-900">Kinetik Enerji (E_K)</div>
                <div className="text-[15px] font-bold text-amber-800">E_K = 1/2 · m · v²</div>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showElastic} dimUntilVisible className="min-h-0 flex">
            <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-teal-200 p-4 shadow-sm flex flex-col justify-between">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-700">3. Şekil Değişimi</div>
              <svg viewBox="0 0 240 120" className="w-full h-[110px]">
                <rect x="24" y="34" width="12" height="54" rx="3" fill="#475569" />
                <path d={buildHorizontalSpringPath(36, 175, 61, 7, 14)} fill="none" stroke="#0D9488" strokeWidth="4.5" strokeLinejoin="round" />
                <rect x="175" y="42" width="26" height="38" rx="5" fill="#0D9488" />
              </svg>
              <div>
                <div className="text-[18px] font-black text-slate-900">Esneklik E_P</div>
                <div className="text-[15px] font-bold text-teal-800">Sıkışma / Gerilme</div>
              </div>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={showSum} className="shrink-0">
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 px-6 py-3 flex items-center justify-center gap-4 shadow-sm">
            <Layers className="w-6 h-6 text-teal-700" />
            <span className="text-[22px] font-black text-slate-900">Mekanik Enerji: E_M = E_K + E_P</span>
            <Zap className="w-5 h-5 text-amber-600" />
          </div>
        </CueReveal>
      </div>
    </MekStage>
  );
}
