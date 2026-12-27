'use client';

import React from 'react';
import { ArrowRight, Gauge, Plane, ShieldCheck, Zap } from 'lucide-react';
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
  EnergyMeterBar,
  ME_EYEBROW,
  MekStage,
  PhotoCard,
  r2,
  ThinkTimerPill,
  useMeSfx,
} from './shared';

/** SAHNE 08 — Hareketin Enerjisi (spatial-transformation) */
export function MekScene08KineticDef(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'yuvarlanan bir top', 0.16, 0.72, 2.2));
  const showVars = hasReachedCue(props, 'kütlesi ve hızı', 0.52);
  const showFormula = hasReachedCue(props, 'matematiksel modelle hesaplanır', 0.76);

  useMeSfx(moveT > 0.15, props.isPlaying, 'whoosh', 0.14);
  useMeSfx(showFormula, props.isPlaying, 'correct', 0.16);

  const ballX = lerp(95, 535, moveT);
  const arrowLen = lerp(35, 130, moveT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Hareketin Enerjisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[34px] font-black text-teal-800">E_K = 1/2 · m · v²</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Hareketin Enerjisi"
      eyebrow={ME_EYEBROW}
      title="Hareketin Enerjisi"
      tag="Kinetik Enerji"
      caption="Kinetik Enerji = Hareket Enerjisi"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
              Öteleme Hareketi
            </span>
            <span className="text-[15px] font-bold text-slate-600">Hız arttıkça E_K büyür</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 660 320" className="w-full h-full">
              <rect x="30" y="246" width="600" height="14" rx="7" fill="#94A3B8" />
              {[100, 200, 300, 400, 500, 600].map((mx) => (
                <line key={mx} x1={mx} y1="246" x2={mx} y2="264" stroke="#64748B" strokeWidth="2" />
              ))}
              {/* Küre */}
              <circle cx={r2(ballX)} cy="216" r="28" fill="#0D9488" stroke="#115E59" strokeWidth="3" />
              {/* Hız vektörü */}
              <line
                x1={r2(ballX + 34)}
                y1="216"
                x2={r2(ballX + 34 + arrowLen)}
                y2="216"
                stroke="#D97706"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <polygon
                points={`${r2(ballX + 46 + arrowLen)},216 ${r2(ballX + 28 + arrowLen)},205 ${r2(ballX + 28 + arrowLen)},227`}
                fill="#D97706"
              />
              <text x={r2(ballX + 34 + arrowLen / 2)} y="196" textAnchor="middle" fill="#B45309" fontSize="16" fontWeight="900">
                v
              </text>
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <EnergyMeterBar
              label="Kinetik Enerji (E_K)"
              valueRatio={lerp(0.1, 0.92, moveT)}
              valueText={moveT > 0.5 ? 'Artıyor' : 'Hareket Başlıyor'}
              color="#0D9488"
            />
          </div>

          <CueReveal visible={showVars}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">İki Temel Büyüklük</div>
              <p className="text-[15px] text-slate-700 mt-1">
                Cismin kütlesi (m) ve hızı (v) kinetik enerjinin değerini belirler.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={showFormula}>
            <div className="rounded-2xl bg-white border-2 border-teal-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-700">Öteleme Kinetik Enerjisi</div>
              <div className="text-[32px] font-black text-slate-900 mt-1">E_K = 1/2 · m · v²</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 09 — Kütle Artarsa Ne Olur? (before-after) */
export function MekScene09KineticMass(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const moveT = easeInOutCubic(cueProgress(props, 'Aynı hızla hareket eden iki cismi', 0.1, 0.72, 2.0));
  const showLargerMass = hasReachedCue(props, 'kütlesi daha büyük olanın', 0.42);
  const showProportional = hasReachedCue(props, 'kütlesiyle doğru orantılıdır', 0.74);

  useMeSfx(showProportional, props.isPlaying, 'correct', 0.16);

  const posX = lerp(90, 480, moveT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Kütle Artarsa Ne Olur?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-sky-800">Kütle 2 kat → Enerji 2 kat</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Kütle Artarsa Ne Olur?"
      eyebrow={ME_EYEBROW}
      title="Kütle Artarsa Ne Olur?"
      tag="Kütle – Kinetik Enerji"
      caption="Kütle 2 kat → Enerji 2 kat"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              Eşit Hız (v) Kulvarları
            </span>
            <span className="text-[15px] font-bold text-slate-600">v₁ = v₂ = v</span>
          </div>
          <div className="flex-1 min-h-0 flex items-center">
            <svg viewBox="0 0 640 280" className="w-full h-full">
              {/* Üst kulvar: m */}
              <line x1="40" y1="108" x2="600" y2="108" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx={r2(posX)} cy="86" r="20" fill="#0284C7" stroke="#075985" strokeWidth="2.5" />
              <text x={r2(posX)} y="92" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="900">m</text>
              <line x1={r2(posX + 26)} y1="86" x2={r2(posX + 95)} y2="86" stroke="#D97706" strokeWidth="4" />
              <polygon points={`${r2(posX + 105)},86 ${r2(posX + 90)},78 ${r2(posX + 90)},94`} fill="#D97706" />
              <text x={r2(posX + 62)} y="72" textAnchor="middle" fill="#B45309" fontSize="14" fontWeight="900">v</text>

              {/* Alt kulvar: 2m */}
              <line x1="40" y1="234" x2="600" y2="234" stroke="#CBD5E1" strokeWidth="6" />
              <circle cx={r2(posX)} cy="204" r="28" fill="#0D9488" stroke="#115E59" strokeWidth="2.5" />
              <text x={r2(posX)} y="210" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">2m</text>
              <line x1={r2(posX + 34)} y1="204" x2={r2(posX + 103)} y2="204" stroke="#D97706" strokeWidth="4" />
              <polygon points={`${r2(posX + 113)},204 ${r2(posX + 98)},196 ${r2(posX + 98)},212`} fill="#D97706" />
              <text x={r2(posX + 70)} y="190" textAnchor="middle" fill="#B45309" fontSize="14" fontWeight="900">v</text>
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm space-y-3">
            <EnergyMeterBar label="1. Küre (Kütle = m)" valueRatio={0.44} valueText="E_K" color="#0284C7" />
            <EnergyMeterBar
              label="2. Küre (Kütle = 2m)"
              valueRatio={showLargerMass ? 0.88 : 0.44}
              valueText={showLargerMass ? '2 · E_K' : 'E_K'}
              color="#0D9488"
            />
          </div>

          <CueReveal visible={showProportional}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 shadow-sm">
              <div className="text-[19px] font-black text-teal-950">Doğru Orantılı İlişki</div>
              <p className="text-[15px] text-slate-700 mt-1">
                Hız sabitken kütle iki katına çıkarsa kinetik enerji de iki katına çıkar.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 10 — Hız Neden Daha Önemli? (data-visualization) */
export function MekScene10KineticVelocity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showDoubleV = hasReachedCue(props, 'hızı iki katına çıkarsa', 0.4);
  const askHalfV = hasReachedCue(props, 'hız yarıya düşerse ne olur', 0.62);
  const showHalfAnswer = hasReachedCue(props, 'dörtte birine iner', 0.84);

  const pauseRem =
    askHalfV && !showHalfAnswer ? Math.max(0, 2 - (props.sceneTime - props.durationSec * 0.66)) : 0;

  useMeSfx(showDoubleV, props.isPlaying, 'soft-pop', 0.14);
  useMeSfx(showHalfAnswer, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Hız Neden Daha Önemli?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-amber-800">v → E | 2v → 4E | v/2 → E/4</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Hız Neden Daha Önemli?"
      eyebrow={ME_EYEBROW}
      title="Hız Neden Daha Önemli?"
      tag="Hızın Karesi (v²)"
      caption="Hız 2 kat → Enerji 4 kat | Hız 1/2 → Enerji 1/4"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Durum 1: v -> E */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 shadow-sm p-5 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[14px] font-extrabold">
              1. Durum • Referans
            </span>
            <h3 className="text-[26px] font-black text-slate-900 mt-2">Hız = v</h3>
          </div>
          <div className="my-3 rounded-xl bg-slate-50 border border-slate-200 p-4 flex items-center justify-center">
            <div className="flex items-center gap-2 text-sky-700 font-black text-[22px]">
              <span>Araç</span>
              <ArrowRight className="w-7 h-7" />
              <span>v</span>
            </div>
          </div>
          <EnergyMeterBar label="Kinetik Enerji" valueRatio={0.25} valueText="1 · E" color="#0284C7" />
        </div>

        {/* Durum 2: 2v -> 4E */}
        <CueReveal visible={showDoubleV} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-300 shadow-sm p-5 flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[14px] font-extrabold">
                2. Durum • Hız 2 Katı
              </span>
              <h3 className="text-[26px] font-black text-slate-900 mt-2">Hız = 2v</h3>
            </div>
            <div className="my-3 rounded-xl bg-amber-50/60 border border-amber-200 p-4 text-center">
              <div className="text-[20px] font-black text-amber-900">(2v)² = 4 · v²</div>
            </div>
            <EnergyMeterBar label="Kinetik Enerji" valueRatio={1.0} valueText="4 · E" color="#D97706" />
          </div>
        </CueReveal>

        {/* Durum 3: v/2 -> E/4 */}
        <CueReveal visible={askHalfV} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-teal-300 shadow-sm p-5 flex flex-col justify-between">
            <div>
              <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-extrabold">
                3. Durum • Hız Yarısı
              </span>
              <h3 className="text-[26px] font-black text-slate-900 mt-2">Hız = v / 2</h3>
            </div>
            <div className="my-2 flex flex-col items-center justify-center min-h-[76px]">
              {showHalfAnswer ? (
                <div className="w-full rounded-xl bg-teal-50 border border-teal-300 p-3 text-center">
                  <div className="text-[20px] font-black text-teal-900">(1/2)² = 1/4</div>
                </div>
              ) : (
                <ThinkTimerPill active={askHalfV} remainingSec={Math.max(0, pauseRem)} label="Hesapla" />
              )}
            </div>
            <EnergyMeterBar
              label="Kinetik Enerji"
              valueRatio={showHalfAnswer ? 0.08 : 0.02}
              valueText={showHalfAnswer ? 'E / 4' : '?'}
              color="#0D9488"
            />
          </div>
        </CueReveal>
      </div>
    </MekStage>
  );
}

/** SAHNE 11 — Aynı Anda İki Enerji (knowledge-challenge) */
export function MekScene11CombinedEnergy(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showEp = hasReachedCue(props, 'yer çekimi potansiyel enerjisi vardır', 0.36);
  const showEk = hasReachedCue(props, 'kinetik enerji taşır', 0.62);
  const showEm = hasReachedCue(props, 'mekanik enerjisini oluşturur', 0.8);

  useMeSfx(showEp, props.isPlaying, 'soft-pop', 0.14);
  useMeSfx(showEk, props.isPlaying, 'soft-pop', 0.14);
  useMeSfx(showEm, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Aynı Anda İki Enerji" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-sky-900">Konum + Hareket = Mekanik Enerji</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Aynı Anda İki Enerji"
      eyebrow={ME_EYEBROW}
      title="Aynı Anda İki Enerji"
      tag="Günlük Hayat Örneği"
      caption="Konum + Hareket = Mekanik Enerji"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/yolcu-ucagi.jpg`}
            alt="Gökyüzünde uçan yolcu uçağı"
            label="Gökyüzünde İlerleyen Yolcu Uçağı"
            sublabel="Hem yerden yüksekte hem de yüksek hızla hareket hâlinde"
            className="w-full h-full"
          />
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={showEp} dimUntilVisible>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-sky-800 font-black text-[18px]">
                <Plane className="w-5 h-5 text-sky-600" />
                Yerden Yüksekte → E_P
              </div>
              <p className="text-[15px] text-slate-700 mt-1">Konumundan dolayı yer çekimi potansiyel enerjisi taşır.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showEk}>
            <div className="rounded-2xl bg-white border border-amber-200 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-amber-800 font-black text-[18px]">
                <Gauge className="w-5 h-5 text-amber-600" />
                İleri Hareket → E_K
              </div>
              <p className="text-[15px] text-slate-700 mt-1">Hızından dolayı kinetik enerjiye sahiptir.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showEm}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm text-center">
              <div className="text-[15px] font-extrabold uppercase tracking-wider text-teal-800">Birleşik Mekanik Enerji</div>
              <div className="text-[28px] font-black text-slate-900 mt-1">E_M = E_P + E_K</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 12 — İş ve Enerji Arasındaki Bağ (process-flow) */
export function MekScene12WorkKinetic(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pushT = easeInOutCubic(cueProgress(props, 'net kuvvet iş yaptığında', 0.14, 0.62, 2.0));
  const showDiff = hasReachedCue(props, 'son kinetik enerjisi ile ilk kinetik enerjisi', 0.45);
  const showFormula = hasReachedCue(props, 'iş-kinetik enerji ilkesi denir', 0.74);

  useMeSfx(showFormula, props.isPlaying, 'correct', 0.16);

  const boxX = lerp(95, 455, pushT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="İş ve Enerji Arasındaki Bağ" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-teal-800">W_net = ΔE_K</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="İş ve Enerji Arasındaki Bağ"
      eyebrow={ME_EYEBROW}
      title="İş ve Enerji Arasındaki Bağ"
      tag="İş – Kinetik Enerji İlkesi"
      caption="Net İş = Kinetik Enerji Değişimi"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
              Yatay Düzlemde Net Kuvvet (F_net)
            </span>
            <span className="text-[15px] font-bold text-slate-600">Δx yolu boyunca hızlanma</span>
          </div>
          <div className="relative flex-1 min-h-0 mt-2 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 640 270" className="w-full h-full">
              <rect x="30" y="210" width="580" height="12" rx="6" fill="#94A3B8" />
              {/* İlk konum izi */}
              <rect x="95" y="148" width="64" height="60" rx="10" fill="none" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="127" y="242" textAnchor="middle" fill="#64748B" fontSize="14" fontWeight="700">E_K(ilk)</text>

              {/* Hareketli cisim */}
              <rect x={r2(boxX)} y="148" width="64" height="60" rx="10" fill="#0D9488" stroke="#115E59" strokeWidth="3" />
              <text x={r2(boxX + 32)} y="184" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">m</text>

              {/* F_net oku */}
              <line x1={r2(boxX - 68)} y1="178" x2={r2(boxX - 10)} y2="178" stroke="#E11D48" strokeWidth="5" strokeLinecap="round" />
              <polygon points={`${r2(boxX - 2)},178 ${r2(boxX - 16)},170 ${r2(boxX - 16)},186`} fill="#E11D48" />
              <text x={r2(boxX - 42)} y="162" textAnchor="middle" fill="#BE123C" fontSize="15" fontWeight="900">F_net</text>
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
            <EnergyMeterBar label="İlk Kinetik Enerji" valueRatio={0.28} valueText="E_K(ilk)" color="#64748B" />
            <EnergyMeterBar
              label="Son Kinetik Enerji"
              valueRatio={showDiff ? 0.88 : lerp(0.28, 0.88, pushT)}
              valueText="E_K(son)"
              color="#0D9488"
            />
          </div>

          <CueReveal visible={showFormula}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm text-center">
              <div className="flex items-center justify-center gap-2 text-teal-800 text-[14px] font-extrabold uppercase tracking-wider">
                <Zap className="w-4 h-4" /> İş – Kinetik Enerji İlkesi
              </div>
              <div className="text-[24px] font-black text-slate-900 mt-1">
                W_net = ΔE_K = E_K(son) - E_K(ilk)
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}

/** SAHNE 13 — Emniyet Kemeri Neden Önemli? (interface-simulation) */
export function MekScene13Seatbelt(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stopT = easeOutCubic(cueProgress(props, 'durma süresini ve mesafesini artırmaya', 0.25, 0.65, 1.8));
  const showForceCompare = hasReachedCue(props, 'darbe kuvveti azaltılabilir', 0.6);

  useMeSfx(showForceCompare, props.isPlaying, 'correct', 0.16);

  const noBeltX = lerp(90, 210, stopT);
  const beltX = lerp(90, 385, stopT);

  if (thumbnail) {
    return (
      <MekStage ariaLabel="Emniyet Kemeri Neden Önemli?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[26px] font-black text-sky-900">Uzun Durma Mesafesi → Az Darbe Kuvveti</div>
        </div>
      </MekStage>
    );
  }

  return (
    <MekStage
      ariaLabel="Emniyet Kemeri Neden Önemli?"
      eyebrow={ME_EYEBROW}
      title="Emniyet Kemeri Neden Önemli?"
      tag="İş – Enerji Uygulaması"
      caption="Daha uzun durma mesafesi → Daha az darbe kuvveti"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Dikey emniyet kemeri fotoğrafı */}
        <div className="col-span-4 min-h-0 flex">
          <PhotoCard
            src={`${ASSET_BASE}/emniyet-kemeri.jpg`}
            alt="Otomobil emniyet kemeri ve bağlantı mekanizması"
            label="Otomobil Emniyet Kemeri"
            sublabel="Durma süresini ve mesafesini artırır"
            fit="contain"
            className="w-full h-full"
          />
        </div>

        {/* Sağ: Şematik iki senaryo simülasyonu */}
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between shrink-0">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[14px] font-bold">
              <ShieldCheck className="w-4 h-4 text-sky-700" />
              Şematik Durma Mesafesi ve Kuvvet Analizi
            </span>
            <span className="text-[14px] font-bold text-slate-600">ΔE_K = F_ort · Δx</span>
          </div>

          <div className="my-2 rounded-xl bg-slate-50 border border-slate-200 p-2">
            <svg viewBox="0 0 640 215" className="w-full h-[205px]">
              {/* Kemersiz */}
              <text x="36" y="34" fill="#BE123C" fontSize="15" fontWeight="900">Kemersiz (Kısa Durma Mesafesi)</text>
              <line x1="36" y1="78" x2="480" y2="78" stroke="#CBD5E1" strokeWidth="5" />
              <rect x={r2(noBeltX)} y="46" width="54" height="30" rx="6" fill="#E11D48" />
              <rect x="485" y="42" width="120" height="36" rx="8" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
              <text x="545" y="65" textAnchor="middle" fill="#BE123C" fontSize="14" fontWeight="900">Yüksek Kuvvet</text>

              {/* Kemerli */}
              <text x="36" y="136" fill="#047857" fontSize="15" fontWeight="900">Emniyet Kemerli (Uzun Mesafe ve Süre)</text>
              <line x1="36" y1="180" x2="480" y2="180" stroke="#CBD5E1" strokeWidth="5" />
              <rect x={r2(beltX)} y="148" width="54" height="30" rx="6" fill="#059669" />
              <rect x="485" y="144" width="120" height="36" rx="8" fill="#ECFDF5" stroke="#6EE7B7" strokeWidth="2" />
              <text x="545" y="167" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="900">Azalan Kuvvet</text>
            </svg>
          </div>

          <CueReveal visible={showForceCompare}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-[15px] font-bold text-emerald-950">
              Aynı kinetik enerji değişimi daha uzun durma süresi ve mesafesine yayıldığında ortalama darbe kuvveti azalır.
            </div>
          </CueReveal>
        </div>
      </div>
    </MekStage>
  );
}
