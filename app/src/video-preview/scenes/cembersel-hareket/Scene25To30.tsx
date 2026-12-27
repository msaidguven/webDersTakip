'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  hasReachedCue,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  FormulaBadge,
  OrbitBody,
  PHYS_COLORS,
  PhotoCard,
  PhysicsStage,
  ThinkTimerPill,
  TopDownCar,
  VectorArrow,
  arcPath,
  circlePoint,
} from './shared';

/** SAHNE 25: Yatay Viraj ve Sürtünme */
export function Scene25YatayVirajSurtunme(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 240;
  const cy = 280;
  const radius = 190;

  const showCenter = hasReachedCue(props, 'merkeze doğru bir kuvvet gerekir', 0.25);
  const showFriction = hasReachedCue(props, 'sürtünme sağlar', 0.48);
  const showEqual = hasReachedCue(props, 'merkezcil kuvvete eşittir', 0.70);
  const showKmg = hasReachedCue(props, 'k çarpı m çarpı g', 0.85);

  // Car moving along a curved road arc (-145 deg to -35 deg)
  const t = (sceneTime * 0.32) % 1;
  const angle = ((-145 + t * 110) * Math.PI) / 180;
  const carPos = circlePoint(cx, cy, radius, angle);
  const carDeg = ((angle + Math.PI / 2) * 180) / Math.PI;
  const fEnd = circlePoint(carPos.x, carPos.y, -90, angle);

  return (
    <PhysicsStage
      ariaLabel="Yatay virajda otomobili yörüngede tutan sürtünme kuvveti"
      title="Yatay Viraj ve Sürtünme"
      tag="fₛ = Fₘ"
      caption="Sürtünme = Merkezcil kuvvet"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch min-h-0 overflow-hidden">
        {/* Left: Real curved road photo + schematic curve */}
        <div className="col-span-4 h-full min-h-0 overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/curved-road.jpg`}
            alt="Gerçek virajlı yol fotoğrafı"
            label="Gerçek Yatay Viraj"
            sublabel="Aracı yolda tutan kuvvet sürtünmedir"
            className="h-full"
          />
        </div>

        {/* Center: Top-down animated curve */}
        <div className="col-span-4 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 480 420" className="w-full h-full">
            {/* Road arc */}
            <path
              d={arcPath(cx, cy, radius, (-160 * Math.PI) / 180, (-20 * Math.PI) / 180)}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={46}
              strokeLinecap="round"
            />
            <path
              d={arcPath(cx, cy, radius, (-160 * Math.PI) / 180, (-20 * Math.PI) / 180)}
              fill="none"
              stroke="#64748B"
              strokeWidth={2}
              strokeDasharray="10 8"
            />

            {showCenter && (
              <g>
                <line
                  x1={cx}
                  y1={cy}
                  x2={carPos.x}
                  y2={carPos.y}
                  stroke={PHYS_COLORS.radius}
                  strokeWidth={2.5}
                  strokeDasharray="5 4"
                />
                <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
                <text x={cx} y={cy + 24} textAnchor="middle" fill={PHYS_COLORS.muted} fontSize="15" fontWeight="800">
                  Viraj Merkezi
                </text>
              </g>
            )}

            <TopDownCar x={carPos.x} y={carPos.y} angleDeg={carDeg} color="#0F172A" />

            {showFriction && (
              <VectorArrow
                x1={carPos.x}
                y1={carPos.y}
                x2={fEnd.x}
                y2={fEnd.y}
                color={PHYS_COLORS.force}
                strokeWidth={4.5}
                label="fₛ"
                labelDx={22}
                labelDy={-8}
              />
            )}
          </svg>
        </div>

        {/* Right: Equations */}
        <div className="col-span-4 flex flex-col justify-center gap-3.5">
          <CueReveal visible={showEqual}>
            <FormulaBadge
              formula="fₛ = Fₘ"
              accent={PHYS_COLORS.force}
              bg={PHYS_COLORS.forceSoft}
              border={PHYS_COLORS.force}
              sublabel="Güvenli dönüş sınırında"
            />
          </CueReveal>

          <CueReveal visible={showKmg}>
            <FormulaBadge
              formula="k · m · g = mv² / r"
              accent={PHYS_COLORS.text}
              bg="#FFFFFF"
              border={PHYS_COLORS.velocity}
              sublabel="fₛ = k · N = k · m · g"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 26: Güvenli Viraj Sürati ve Çözümlü Örnek (3 Zemin) */
export function Scene26GuvenliVirajOrnek(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const showCancel = hasReachedCue(props, 'Kütleler sadeleştiğinde', 0.18);
  const showRoot = hasReachedCue(props, 'kareköküdür', 0.30);
  const showAsphalt = hasReachedCue(props, 'sıfır virgül sekizdir', 0.50);
  const showGravel = hasReachedCue(props, 'sıfır virgül dörttür', 0.68);
  const showIce = hasReachedCue(props, 'sıfır virgül bire düştüğünde', 0.85);

  return (
    <PhysicsStage
      ariaLabel="Güvenli viraj sürati formülü ve üç farklı yol zemini karşılaştırması"
      title="Güvenli Viraj Sürati"
      tag="r = 50 m • g = 10 m/s²"
      caption="vₘₐₓ = √(k · g · r)"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col gap-4 min-h-0 overflow-hidden">
        {/* Top derivation bar (always visible at t=0) */}
        <div className="rounded-2xl bg-white border border-slate-200 px-6 py-3.5 shadow-sm flex items-center justify-between shrink-0">
          <div className="text-[22px] font-black text-slate-900">
            k · <span className={showCancel ? 'line-through text-rose-500' : ''}>m</span> · g ={' '}
            <span className={showCancel ? 'line-through text-rose-500' : ''}>m</span> · v² / r
          </div>
          <CueReveal visible={showCancel}>
            <div className="px-4 py-1 rounded-xl bg-amber-50 border border-amber-300 text-[16px] font-extrabold text-amber-900">
              Kütleden (m) bağımsız!
            </div>
          </CueReveal>
          <CueReveal visible={showRoot}>
            <div className="px-5 py-1.5 rounded-xl bg-blue-600 text-white text-[22px] font-black">
              vₘₐₓ = √(k · g · r)
            </div>
          </CueReveal>
        </div>

        {/* Bottom 3 road surfaces revealed sequentially with real Wikimedia photos */}
        <div className="flex-1 grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-4 items-stretch min-h-0 overflow-hidden">
          <CueReveal visible={showAsphalt} className="h-full min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/dry-asphalt.jpg`}
              alt="Kuru asfalt yol yüzeyi"
              label="Kuru Asfalt (k = 0,8)"
              sublabel="v = √(0,8 × 10 × 50) = 20 m/s"
              className="h-full border-emerald-400"
            />
          </CueReveal>

          <CueReveal visible={showGravel} className="h-full min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/gravel-road.jpg`}
              alt="Çakıllı yol yüzeyi"
              label="Çakıllı Yol (k = 0,4)"
              sublabel="v = √(0,4 × 10 × 50) ≈ 14,14 m/s"
              className="h-full border-amber-400"
            />
          </CueReveal>

          <CueReveal visible={showIce} className="h-full min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/icy-road.jpg`}
              alt="Buzlu kış yolu"
              label="Buzlu Yol (k = 0,1)"
              sublabel="v = √(0,1 × 10 × 50) ≈ 7,07 m/s"
              className="h-full border-rose-400"
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SAHNE 27: Konu Özeti ve Kapanış Etkinliği */
export function Scene27OzetVeKapanis(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 220;
  const cy = 215;
  const radius = 135;

  const showVel = hasReachedCue(props, 'Çizgisel hız yörüngeye teğettir', 0.20);
  const showAccelForce = hasReachedCue(props, 'Merkezcil ivme ve merkezcil kuvvet', 0.36);
  const showQuestion = hasReachedCue(props, 'daha kalıcıdır', 0.65);
  const showAnswer = hasReachedCue(props, 'araç kütlesi güvenli viraj süratini belirlemez', 0.85);
  const remainSec = Math.ceil(cueRemainingSec(props, 'araç kütlesi güvenli viraj süratini belirlemez', 0.85));
  const showTimer = showQuestion && !showAnswer && remainSec > 0;

  const angle = -Math.PI / 2 + sceneTime * 0.9;
  const dot = circlePoint(cx, cy, radius, angle);
  const vEnd = circlePoint(dot.x, dot.y, 76, angle + Math.PI / 2);
  const fEnd = circlePoint(dot.x, dot.y, -76, angle);

  return (
    <PhysicsStage
      ariaLabel="Çembersel hareket konu özeti ve viraj güvenliği değerlendirme sorusu"
      title="Konu Özeti ve Değerlendirme"
      tag="Sentez"
      caption="Çembersel hareketi artık açıklayabilirsin!"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-center min-h-0 overflow-hidden">
        {/* Left: All-in-one animated synthesis diagram */}
        <div className="col-span-5 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 440 430" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <VectorArrow x1={cx} y1={cy} x2={dot.x} y2={dot.y} color={PHYS_COLORS.radius} strokeWidth={3.5} label="r" labelDx={14} labelDy={-10} />
            {showVel && (
              <VectorArrow x1={dot.x} y1={dot.y} x2={vEnd.x} y2={vEnd.y} color={PHYS_COLORS.velocity} strokeWidth={4} label="v⃗" labelDx={14} labelDy={-12} />
            )}
            {showAccelForce && (
              <VectorArrow x1={dot.x} y1={dot.y} x2={fEnd.x} y2={fEnd.y} color={PHYS_COLORS.force} strokeWidth={4.5} label="Fₘ, aₘ" labelDx={-28} labelDy={14} />
            )}
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.text} />
          </svg>
        </div>

        {/* Right: Summary chips + Closing challenge + ThinkTimer + Answer */}
        <div className="col-span-7 flex flex-col justify-center gap-3 min-h-0">
          <div className="grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-xl bg-white border border-slate-200 p-2.5">
              <div className="text-[16px] font-black text-blue-700">T · f = 1</div>
              <div className="text-[13px] font-semibold text-slate-600">v = ω · r</div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2.5">
              <div className="text-[16px] font-black text-orange-700">a = v² / r</div>
              <div className="text-[13px] font-semibold text-slate-600">Fₘ = mv² / r</div>
            </div>
            <div className="rounded-xl bg-white border border-slate-200 p-2.5">
              <div className="text-[16px] font-black text-rose-700">Tᴅ &gt; Tᵦ &gt; Tₐ</div>
              <div className="text-[13px] font-semibold text-slate-600">vₘₐₓ = √(kgr)</div>
            </div>
          </div>

          <CueReveal visible={showQuestion}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[13px] font-extrabold uppercase tracking-wider text-amber-900">
                Mühendislik Kararı
              </div>
              <div className="text-[18px] font-extrabold text-slate-900 mt-0.5 leading-snug">
                Viraj kazalarını azaltmak için araç kütlesini sınırlamak mı, yoksa yarıçapı büyütüp sürtünmeyi artırmak mı daha kalıcıdır?
              </div>
            </div>
          </CueReveal>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill secondsLeft={remainSec} progress={1 - clamp01(remainSec / 5)} />
            </div>
          )}

          <CueReveal visible={showAnswer}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-emerald-950">
                Yarıçapı (r) genişletmek ve sürtünmeyi (k) artırmak kalıcıdır!
              </div>
              <div className="text-[15px] font-bold text-slate-700 mt-0.5">
                vₘₐₓ = √(k · g · r) bağıntısı kütleden (m) bağımsızdır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SORU 1: Periyot ve Frekans (4 s'de 8 tam tur) */
export function Scene28Soru1(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 230;
  const cy = 220;
  const radius = 140;

  const showQuestion = hasReachedCue(props, 'frekansı ve periyodu kaçtır', 0.25);
  const showStep1 = hasReachedCue(props, 'Toplam tur sayısı sekiz', 0.44);
  const showStep2 = hasReachedCue(props, 'Frekans saniyedeki tur sayısı', 0.62);
  const showStep3 = hasReachedCue(props, 'sıfır virgül beş saniye', 0.80);

  const remainSec = Math.ceil(cueRemainingSec(props, 'Toplam tur sayısı sekiz', 0.44));
  const showTimer = showQuestion && !showStep1 && remainSec > 0;

  const turnProg = cueProgress(props, 'dört saniyede', 0.05, 0.40, 3.0);
  const currentTurn = Math.min(8, Math.max(1, Math.floor(turnProg * 8 + 0.2)));
  const angle = -Math.PI / 2 + sceneTime * 3.2;
  const dot = circlePoint(cx, cy, radius, angle);

  return (
    <PhysicsStage
      ariaLabel="Kontrol sorusu 1: 4 saniyede 8 tam tur atan cismin frekansı ve periyodu"
      title="Kontrol Sorusu 1: Periyot ve Frekans"
      tag="4 s → 8 Tam Tur"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[104px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 460 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={6} />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <text x={cx} y={cy - 12} textAnchor="middle" fill={PHYS_COLORS.muted} fontSize="16" fontWeight="800">
              Tur Sayacı
            </text>
            <text x={cx} y={cy + 28} textAnchor="middle" fill={PHYS_COLORS.angular} fontSize="38" fontWeight="900">
              {showStep1 ? '8 Tur / 4 s' : `${currentTurn} Tur`}
            </text>
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.angular} />
          </svg>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border-2 border-blue-200 p-4 shadow-sm">
            <div className="text-[19px] font-extrabold text-slate-900">
              Bir cisim 4 saniyede 8 tam tur atmaktadır. Cismin frekansı (f) ve periyodu (T) kaçtır?
            </div>
          </div>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill secondsLeft={remainSec} progress={1 - clamp01(remainSec / 4)} />
            </div>
          )}

          <CueReveal visible={showStep1}>
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-[18px] font-bold text-slate-800">
              1. Verilenler: n = 8 tur, t = 4 s
            </div>
          </CueReveal>

          <CueReveal visible={showStep2}>
            <FormulaBadge
              formula="f = 8 / 4 = 2 Hz"
              accent={PHYS_COLORS.angular}
              bg={PHYS_COLORS.angularSoft}
              border={PHYS_COLORS.angular}
            />
          </CueReveal>

          <CueReveal visible={showStep3}>
            <FormulaBadge
              formula="T = 1 / f = 1 / 2 = 0,5 s"
              accent={PHYS_COLORS.velocity}
              bg={PHYS_COLORS.velocitySoft}
              border={PHYS_COLORS.velocity}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SORU 2: Merkezcil İvme (r = 2 m, v = 6 m/s) */
export function Scene29Soru2(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 230;
  const cy = 220;
  const radius = 140;

  const showStep1 = hasReachedCue(props, 'Çözüm için merkezcil ivme formülümüz', 0.50);
  const showStep2 = hasReachedCue(props, 'Değerleri yerleştirirsek', 0.68);
  const showStep3 = hasReachedCue(props, 'Sonuç on sekiz', 0.85);

  const remainSec = Math.ceil(cueRemainingSec(props, 'Çözüm için merkezcil ivme formülümüz', 0.50));
  const showTimer = !showStep1 && remainSec > 0 && remainSec <= 4.5;

  const angle = -Math.PI / 2 + sceneTime * 1.2;
  const dot = circlePoint(cx, cy, radius, angle);
  const vEnd = circlePoint(dot.x, dot.y, 78, angle + Math.PI / 2);
  const aEnd = circlePoint(dot.x, dot.y, -80, angle);

  return (
    <PhysicsStage
      ariaLabel="Kontrol sorusu 2: Merkezcil ivme hesaplama"
      title="Kontrol Sorusu 2: Merkezcil İvme"
      tag="r = 2 m • v = 6 m/s"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[104px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 460 440" className="w-full h-full">
            <circle cx={cx} cy={cy} r={radius} fill="none" stroke="#CBD5E1" strokeWidth={5} />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <line x1={cx} y1={cy} x2={dot.x} y2={dot.y} stroke={PHYS_COLORS.radius} strokeWidth={3} strokeDasharray="5 4" />
            <VectorArrow x1={dot.x} y1={dot.y} x2={vEnd.x} y2={vEnd.y} color={PHYS_COLORS.velocity} strokeWidth={4} label="v = 6 m/s" labelDx={28} labelDy={-12} />
            <VectorArrow x1={dot.x} y1={dot.y} x2={aEnd.x} y2={aEnd.y} color={PHYS_COLORS.accel} strokeWidth={4.5} label="aₘ = ?" labelDx={-24} labelDy={14} />
            <OrbitBody x={dot.x} y={dot.y} radius={12} color={PHYS_COLORS.text} />
          </svg>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border-2 border-orange-200 p-4 shadow-sm">
            <div className="text-[19px] font-extrabold text-slate-900">
              Yarıçapı 2 m olan yörüngede 6 m/s çizgisel süratle dönen cismin merkezcil ivmesi kaç m/s²’dir?
            </div>
          </div>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill secondsLeft={remainSec} progress={1 - clamp01(remainSec / 4)} />
            </div>
          )}

          <CueReveal visible={showStep1}>
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-[20px] font-black text-slate-900">
              1. Formül: a = v² / r
            </div>
          </CueReveal>

          <CueReveal visible={showStep2}>
            <div className="rounded-xl bg-orange-50 border border-orange-200 px-4 py-2.5 text-[20px] font-black text-orange-900">
              2. Yerleştir: a = 6² / 2 = 36 / 2
            </div>
          </CueReveal>

          <CueReveal visible={showStep3}>
            <FormulaBadge
              formula="a = 18 m/s²"
              accent={PHYS_COLORS.accel}
              bg={PHYS_COLORS.accelSoft}
              border={PHYS_COLORS.accel}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}

/** SORU 3: Güvenli Viraj Sürati (k=0,5, g=10, r=40) */
export function Scene30Soru3(props: PreviewSceneProps) {
  const { sceneTime, thumbnail } = props;
  const cx = 230;
  const cy = 270;
  const radius = 175;

  const showStep1 = hasReachedCue(props, 'Çözüm için güvenli viraj sürati', 0.50);
  const showStep2 = hasReachedCue(props, 'Değerleri yerleştirince', 0.68);
  const showStep3 = hasReachedCue(props, 'Çarpım iki yüz yapar', 0.84);

  const remainSec = Math.ceil(cueRemainingSec(props, 'Çözüm için güvenli viraj sürati', 0.50));
  const showTimer = !showStep1 && remainSec > 0 && remainSec <= 4.5;

  const t = (sceneTime * 0.35) % 1;
  const angle = ((-145 + t * 110) * Math.PI) / 180;
  const carPos = circlePoint(cx, cy, radius, angle);
  const carDeg = ((angle + Math.PI / 2) * 180) / Math.PI;
  const fEnd = circlePoint(carPos.x, carPos.y, -75, angle);

  return (
    <PhysicsStage
      ariaLabel="Kontrol sorusu 3: Güvenli viraj sürati hesaplama"
      title="Kontrol Sorusu 3: Güvenli Viraj Sürati"
      tag="k = 0,5 • g = 10 • r = 40 m"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[104px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        <div className="col-span-5 h-full rounded-2xl bg-white border border-slate-200 shadow-sm flex items-center justify-center overflow-hidden">
          <svg viewBox="0 0 460 440" className="w-full h-full">
            <path
              d={arcPath(cx, cy, radius, (-160 * Math.PI) / 180, (-20 * Math.PI) / 180)}
              fill="none"
              stroke="#CBD5E1"
              strokeWidth={44}
              strokeLinecap="round"
            />
            <line x1={cx} y1={cy} x2={carPos.x} y2={carPos.y} stroke={PHYS_COLORS.radius} strokeWidth={2.5} strokeDasharray="5 4" />
            <circle cx={cx} cy={cy} r={6} fill={PHYS_COLORS.text} />
            <text x={cx} y={cy + 26} textAnchor="middle" fill={PHYS_COLORS.radius} fontSize="16" fontWeight="900">
              r = 40 m • k = 0,5
            </text>
            <TopDownCar x={carPos.x} y={carPos.y} angleDeg={carDeg} color="#0F172A" />
            <VectorArrow x1={carPos.x} y1={carPos.y} x2={fEnd.x} y2={fEnd.y} color={PHYS_COLORS.force} strokeWidth={4} label="fₛ" labelDx={20} labelDy={-8} />
          </svg>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border-2 border-emerald-200 p-4 shadow-sm">
            <div className="text-[19px] font-extrabold text-slate-900">
              k = 0,5, g = 10 m/s² ve r = 40 m ise maksimum güvenli sürat kaç m/s olur?
            </div>
          </div>

          {showTimer && (
            <div className="flex justify-center">
              <ThinkTimerPill secondsLeft={remainSec} progress={1 - clamp01(remainSec / 4)} />
            </div>
          )}

          <CueReveal visible={showStep1}>
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-4 py-2.5 text-[20px] font-black text-slate-900">
              1. Formül: v = √(k · g · r)
            </div>
          </CueReveal>

          <CueReveal visible={showStep2}>
            <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-2.5 text-[20px] font-black text-blue-900">
              2. Yerleştir: v = √(0,5 × 10 × 40) = √200
            </div>
          </CueReveal>

          <CueReveal visible={showStep3}>
            <FormulaBadge
              formula="v ≈ 14,14 m/s"
              accent={PHYS_COLORS.radius}
              bg={PHYS_COLORS.radiusSoft}
              border={PHYS_COLORS.radius}
            />
          </CueReveal>
        </div>
      </div>
    </PhysicsStage>
  );
}
