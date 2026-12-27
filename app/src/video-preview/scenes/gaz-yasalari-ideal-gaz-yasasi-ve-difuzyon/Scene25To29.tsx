'use client';

import React from 'react';
import { BellRing, CheckCircle2, HelpCircle, ShieldCheck } from 'lucide-react';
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
  ASSET_BASE,
  CueReveal,
  GAS_COLORS,
  GasParticleGroup,
  GasStage,
  n2,
  PhotoCard,
  ThinkTimerPill,
  useGasSfx,
} from './shared';

/** SAHNE 25 — KONUNUN BÜYÜK ÖZETİ (process-flow) */
export function GasScene25Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const sKmt = hasReachedCue(props, 'Kinetik moleküler teori', 0.16);
  const sLaws = hasReachedCue(props, 'Boyle, Charles, Gay-Lussac ve Avogadro', 0.34);
  const sIdeal = hasReachedCue(props, 'ideal gaz eşitliği', 0.52);
  const sDiff = hasReachedCue(props, 'Difüzyon gazların birbirine yayılması', 0.68);
  const sEff = hasReachedCue(props, 'efüzyon ise küçük bir delikten', 0.78);
  const sGraham = hasReachedCue(props, "Graham Yasası'na göre", 0.88);

  useGasSfx(sIdeal, props.isPlaying, 'soft-pop', 0.13);
  useGasSfx(sGraham, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Konunun Büyük Özeti" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-slate-800 flex items-center justify-center text-[30px] font-black text-slate-900">
          Konunun Büyük Özeti
        </div>
      </GasStage>
    );
  }

  const cards = [
    { title: 'Kinetik Moleküler Teori', desc: 'Sürekli ve rastgele tanecik hareketi', visible: sKmt, color: '#0D9488' },
    { title: 'Dört Gaz Yasası', desc: 'Boyle, Charles, Gay-Lussac, Avogadro', visible: sLaws, color: '#1D4ED8' },
    { title: 'İdeal Gaz Eşitliği', desc: 'P · V = n · R · T', visible: sIdeal, color: '#0F172A' },
    { title: 'Difüzyon', desc: 'Gazların birbiri içinde yayılması', visible: sDiff, color: '#F97316' },
    { title: 'Efüzyon', desc: 'Küçük delikten dış ortama çıkış', visible: sEff, color: '#0D9488' },
    { title: 'Graham Yasası', desc: 'Hafif gazlar daha hızlı yayılır', visible: sGraham, color: '#7C3AED' },
  ];

  return (
    <GasStage
      ariaLabel="Konunun Büyük Özeti"
      eyebrow="Bölüm E • Bütüncül Sentez"
      title="Konunun Büyük Özeti"
      tag="6 Ana Kavram"
      caption={sGraham ? 'Mikroskobik hareketten gaz yasalarına ve difüzyona uzanan bütünleşik model' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Merkezi Tanecik Simülasyonu */}
        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 text-[16px] font-bold text-slate-800 text-center pb-1">
            Moleküler Temel
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 320 340" className="w-full h-full">
              <rect x={16} y={14} width={288} height={312} rx={20} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              <GasParticleGroup
                boxX={22}
                boxY={20}
                boxW={276}
                boxH={300}
                count={11}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={1.15}
                color={GAS_COLORS.particleBlue}
                altColor={GAS_COLORS.particlePurple}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: 6 Özet Kartı */}
        <div className="col-span-8 min-h-0 grid grid-cols-2 grid-rows-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] gap-3.5 items-stretch">
          {cards.map((c, idx) => (
            <CueReveal key={c.title} visible={idx === 0 || c.visible} className="min-h-0 flex">
              <div
                className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 p-4 shadow-sm flex flex-col justify-center"
                style={{ borderColor: c.visible ? c.color : '#E2E8F0' }}
              >
                <div className="text-[19px] font-black" style={{ color: c.color }}>
                  {c.title}
                </div>
                <div className="text-[15px] font-bold text-slate-700 mt-1">{c.desc}</div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 26 — ÇÖZÜMLÜ KONTROL SORUSU: BOYLE YASASI (knowledge-challenge) */
export function GasScene26QuizBoyle(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gP1 = hasReachedCue(props, 'basıncı iki atmosfer', 0.14);
  const gV1 = hasReachedCue(props, 'hacmi dört litre', 0.25);
  const gV2 = hasReachedCue(props, 'iki litreye düşürülürse', 0.35);
  const timerActive = hasReachedCue(props, 'kaç atmosfer olur', 0.42);
  const revealFormula = hasReachedCue(props, "Boyle Yasası'na göre", 0.57);
  const revealSub = hasReachedCue(props, 'iki çarpı dört', 0.74);
  const revealAns = hasReachedCue(props, 'dört atmosfer', 0.93);
  const timerRem = cueRemainingSec(props, "Boyle Yasası'na göre", 0.57);

  useGasSfx(revealAns, props.isPlaying, 'correct', 0.17);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Kontrol Sorusu: Boyle Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-blue-500 flex items-center justify-center text-[26px] font-black text-blue-950">
          Kontrol Sorusu: Boyle Yasası
        </div>
      </GasStage>
    );
  }

  const compressT = easeInOutCubic(cueProgress(props, 'Boyle', 0.56, 0.85));
  const pistonY = n2(lerp(75, 195, compressT));
  const chamberTop = pistonY + 16;
  const chamberH = Math.max(100, 320 - chamberTop);

  return (
    <GasStage
      ariaLabel="Çözümlü Kontrol Sorusu: Boyle Yasası"
      eyebrow="Bölüm E • Kontrol Sorusu 1"
      title="Çözümlü Kontrol Sorusu: Boyle Yasası"
      tag="T sabit"
      caption={revealAns ? 'Hacim yarıya indiğinde basınç iki katına çıkar: P₂ = 4 atm' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Soru & Adım Adım Çözüm */}
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-blue-800 font-bold text-[15px]">
              <HelpCircle className="w-5 h-5" /> Soru
            </div>
            <p className="mt-1 text-[19px] font-extrabold text-slate-900 leading-snug">
              Sıcaklığı sabit tutulan bir gazın basıncı 2 atm, hacmi 4 L olsun. Gazın hacmi 2 L&apos;ye
              düşürülürse yeni basıncı kaç atm olur?
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {gP1 && <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-950 text-[15px] font-black">P₁ = 2 atm</span>}
              {gV1 && <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-950 text-[15px] font-black">V₁ = 4 L</span>}
              {gV2 && <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-950 text-[15px] font-black">V₂ = 2 L</span>}
            </div>
          </div>

          {timerActive && !revealFormula && (
            <div className="flex justify-center py-2">
              <ThinkTimerPill active remainingSec={timerRem} />
            </div>
          )}

          <CueReveal visible={revealFormula}>
            <div className="rounded-2xl bg-blue-50 border-2 border-blue-500 p-4 shadow-sm flex flex-col gap-2">
              <div className="text-[22px] font-black text-slate-900">P₁ · V₁ = P₂ · V₂</div>
              {revealSub && (
                <div className="text-[21px] font-bold text-blue-950">2 · 4 = P₂ · 2</div>
              )}
              {revealAns && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-[22px] font-black self-start">
                  <CheckCircle2 className="w-6 h-6" /> P₂ = 4 atm
                </div>
              )}
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Piston Simülasyonu */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 flex items-center justify-between px-2 pb-1">
            <span className="text-[15px] font-bold text-slate-800">
              {revealAns ? 'V₂ = 2 L • P₂ = 4 atm' : 'V₁ = 4 L • P₁ = 2 atm'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 360 340" className="w-full h-full">
              <rect x={70} y={30} width={220} height={295} rx={14} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              <rect x={170} y={8} width={20} height={pistonY - 6} fill="#94A3B8" rx={4} />
              <rect x={74} y={pistonY} width={212} height={16} rx={4} fill="#334155" />
              <GasParticleGroup
                boxX={76}
                boxY={chamberTop}
                boxW={208}
                boxH={chamberH}
                count={10}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={compressT > 0.3 ? 1.35 : 1.0}
                color={GAS_COLORS.pressure}
                showWallHits={revealAns}
              />
            </svg>
          </div>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 27 — ÇÖZÜMLÜ KONTROL SORUSU: CHARLES YASASI (knowledge-challenge) */
export function GasScene27QuizCharles(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gT1 = hasReachedCue(props, 'üç yüz Kelvin', 0.14);
  const gV1 = hasReachedCue(props, 'iki litredir', 0.24);
  const gT2 = hasReachedCue(props, "altı yüz Kelvin'e", 0.34);
  const timerActive = hasReachedCue(props, 'hacim kaç litre olur', 0.44);
  const revealFormula = hasReachedCue(props, "Charles Yasası'na göre", 0.60);
  const revealSub = hasReachedCue(props, 'yeni hacim', 0.74);
  const revealAns = hasReachedCue(props, 'dört litre', 0.94);
  const timerRem = cueRemainingSec(props, "Charles Yasası'na göre", 0.60);

  useGasSfx(revealAns, props.isPlaying, 'correct', 0.17);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Kontrol Sorusu: Charles Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-500 flex items-center justify-center text-[26px] font-black text-teal-950">
          Kontrol Sorusu: Charles Yasası
        </div>
      </GasStage>
    );
  }

  const expandT = easeInOutCubic(cueProgress(props, 'Charles', 0.60, 0.86));
  const pistonY = n2(lerp(185, 70, expandT));
  const chamberTop = pistonY + 16;
  const chamberH = Math.max(110, 320 - chamberTop);

  return (
    <GasStage
      ariaLabel="Çözümlü Kontrol Sorusu: Charles Yasası"
      eyebrow="Bölüm E • Kontrol Sorusu 2"
      title="Çözümlü Kontrol Sorusu: Charles Yasası"
      tag="P sabit"
      caption={revealAns ? 'Kelvin sıcaklığı iki katına çıktığında hacim de iki katına çıkar: V₂ = 4 L' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Soru ve Çözüm */}
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-[15px]">
              <HelpCircle className="w-5 h-5" /> Soru
            </div>
            <p className="mt-1 text-[19px] font-extrabold text-slate-900 leading-snug">
              Bir gazın sıcaklığı 300 K iken hacmi 2 L&apos;dir. Sıcaklık 600 K&apos;e çıkarılırsa,
              basınç sabitken hacim kaç litre olur?
            </p>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {gT1 && <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-950 text-[15px] font-black">T₁ = 300 K</span>}
              {gV1 && <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-950 text-[15px] font-black">V₁ = 2 L</span>}
              {gT2 && <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-950 text-[15px] font-black">T₂ = 600 K</span>}
            </div>
          </div>

          {timerActive && !revealFormula && (
            <div className="flex justify-center py-2">
              <ThinkTimerPill active remainingSec={timerRem} />
            </div>
          )}

          <CueReveal visible={revealFormula}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm flex flex-col gap-2">
              <div className="text-[22px] font-black text-slate-900">V₁ / T₁ = V₂ / T₂</div>
              {revealSub && (
                <div className="text-[21px] font-bold text-teal-950">2 / 300 = V₂ / 600</div>
              )}
              {revealAns && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-[22px] font-black self-start">
                  <CheckCircle2 className="w-6 h-6" /> V₂ = 4 L
                </div>
              )}
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Genleşen Kap Simülasyonu */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="shrink-0 flex items-center justify-between px-2 pb-1">
            <span className="text-[15px] font-bold text-slate-800">
              {revealAns ? 'T₂ = 600 K • V₂ = 4 L' : 'T₁ = 300 K • V₁ = 2 L'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 360 340" className="w-full h-full">
              <rect x={70} y={30} width={220} height={295} rx={14} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              <rect x={170} y={8} width={20} height={pistonY - 6} fill="#94A3B8" rx={4} />
              <rect x={74} y={pistonY} width={212} height={16} rx={4} fill="#334155" />
              <GasParticleGroup
                boxX={76}
                boxY={chamberTop}
                boxW={208}
                boxH={chamberH}
                count={9}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={expandT > 0.3 ? 1.55 : 0.95}
                color={GAS_COLORS.volume}
              />
            </svg>
          </div>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 28 — ÇÖZÜMLÜ KONTROL SORUSU: GRAHAM YASASI (knowledge-challenge) */
export function GasScene28QuizGraham(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const gMass = hasReachedCue(props, 'mol kütlesi diğerinin dört katı', 0.22);
  const timerActive = hasReachedCue(props, 'daha hızlı yayılır', 0.43);
  const revealFormula = hasReachedCue(props, "Graham Yasası'na göre", 0.58);
  const revealHalf = hasReachedCue(props, 'hızı diğerinin yarısıdır', 0.72);
  const revealAns = hasReachedCue(props, 'iki kat hızlı', 0.94);
  const timerRem = cueRemainingSec(props, "Graham Yasası'na göre", 0.58);

  useGasSfx(revealAns, props.isPlaying, 'correct', 0.17);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Kontrol Sorusu: Graham Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-purple-500 flex items-center justify-center text-[26px] font-black text-purple-950">
          Kontrol Sorusu: Graham Yasası
        </div>
      </GasStage>
    );
  }

  const raceT = easeOutCubic(cueProgress(props, 'Graham', 0.58, 0.92));
  const heavyX = n2(lerp(60, 220, raceT));
  const lightX = n2(lerp(60, 380, raceT));

  return (
    <GasStage
      ariaLabel="Çözümlü Kontrol Sorusu: Graham Yasası"
      eyebrow="Bölüm E • Kontrol Sorusu 3"
      title="Çözümlü Kontrol Sorusu: Graham Yasası"
      tag="M₁ = 4M₂"
      caption={revealAns ? 'M₁ = 4M₂ ise v₁ = v₂ / 2; yani hafif gaz 2 kat hızlı yayılır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Soru & Çözüm */}
        <div className="col-span-6 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-purple-800 font-bold text-[15px]">
              <HelpCircle className="w-5 h-5" /> Soru
            </div>
            <p className="mt-1 text-[19px] font-extrabold text-slate-900 leading-snug">
              Aynı sıcaklıkta iki gazdan birinin mol kütlesi diğerinin 4 katıdır. Mol kütlesi küçük
              olan gaz mı, büyük olan gaz mı daha hızlı yayılır?
            </p>
            {gMass && (
              <div className="mt-2.5 inline-block px-3 py-1 rounded-full bg-purple-50 text-purple-950 text-[15px] font-black">
                M₁ = 4 M₂
              </div>
            )}
          </div>

          {timerActive && !revealFormula && (
            <div className="flex justify-center py-2">
              <ThinkTimerPill active remainingSec={timerRem} />
            </div>
          )}

          <CueReveal visible={revealFormula}>
            <div className="rounded-2xl bg-purple-50 border-2 border-purple-500 p-4 shadow-sm flex flex-col gap-2">
              <div className="text-[22px] font-black text-slate-900">v ∝ 1 / √M</div>
              {revealHalf && (
                <div className="text-[19px] font-bold text-purple-950">v₁ = v₂ / √4 = v₂ / 2</div>
              )}
              {revealAns && (
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-xl bg-emerald-600 text-white text-[20px] font-black self-start">
                  <CheckCircle2 className="w-5 h-5" /> Hafif gaz 2 kat hızlı yayılır
                </div>
              )}
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Hız Karşılaştırma Pisti */}
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col justify-center">
          <svg viewBox="0 0 440 240" className="w-full h-full">
            <rect x={24} y={28} width={392} height={64} rx={32} fill="#FAF5FF" stroke={GAS_COLORS.moles} strokeWidth={2.5} />
            <text x={36} y={20} fontSize="15" fontWeight="900" fill="#5B21B6">
              Ağır Gaz (M₁ = 4M₂) → {revealHalf ? 'Hız = v / 2' : 'Yavaş'}
            </text>
            <circle cx={heavyX} cy={60} r={16} fill={GAS_COLORS.moles} stroke="#FFFFFF" strokeWidth={2} />

            <rect x={24} y={142} width={392} height={64} rx={32} fill="#F0F9FF" stroke={GAS_COLORS.particleSky} strokeWidth={2.5} />
            <text x={36} y={134} fontSize="15" fontWeight="900" fill="#0369A1">
              Hafif Gaz (M₂) → {revealAns ? '2 Kat Hızlı!' : 'Hızlı'}
            </text>
            <circle cx={lightX} cy={174} r={11} fill={GAS_COLORS.particleSky} stroke="#FFFFFF" strokeWidth={2} />
          </svg>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 29 — KAPANIŞ ETKİNLİĞİ: GAZ GÜVENLİĞİ VE BİLİMSEL DÜŞÜNME (knowledge-challenge) */
export function GasScene29SafetyThinking(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const noOdor = hasReachedCue(props, 'uyarıcı bir koku eklenmeseydi', 0.14);
  const timerActive = hasReachedCue(props, 'hangi alternatif yöntemler', 0.40);
  const revealMotion = hasReachedCue(props, 'gaz taneciklerinin sürekli hareket etmesi', 0.59);
  const revealSensor = hasReachedCue(props, 'Gaz sensörleri', 0.72);
  const revealAlert = hasReachedCue(props, 'uyarı verebilir', 0.82);
  const timerRem = cueRemainingSec(props, 'gaz taneciklerinin sürekli hareket etmesi', 0.59);

  useGasSfx(revealAlert, props.isPlaying, 'correct', 0.17);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Gaz Güvenliği ve Bilimsel Düşünme" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-500 flex items-center justify-center text-[26px] font-black text-teal-950">
          Gaz Güvenliği ve Bilimsel Düşünme
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Kapanış Etkinliği: Gaz Güvenliği ve Bilimsel Düşünme"
      eyebrow="Bölüm E • Kapanış Etkinliği"
      title="Gaz Güvenliği ve Bilimsel Düşünme"
      tag="Kinetik Teori → Sensörler"
      caption={revealAlert ? 'Gaz sensörleri, taneciklerin difüzyonla sensöre ulaşması sayesinde erken uyarı verir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Düşünme Sorusu + İç Mekân Gaz Sensörü Simülasyonu */}
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-teal-800 font-bold text-[15px]">
              <ShieldCheck className="w-5 h-5" /> Bilimsel Düşünme Sorusu
            </div>
            <p className="mt-1 text-[18px] font-extrabold text-slate-900 leading-snug">
              Doğal gaza koku eklenmeseydi tesislerde ve evlerde gaz güvenliğini sağlamak için
              hangi alternatif yöntemler geliştirilebilirdi?
            </p>
            {noOdor && !revealMotion && (
              <div className="mt-2 inline-block px-3 py-1 rounded-full bg-slate-100 text-slate-700 text-[14px] font-bold">
                Kokusuz gaz senaryosu
              </div>
            )}
          </div>

          {timerActive && !revealMotion && (
            <div className="flex justify-center py-2">
              <ThinkTimerPill active remainingSec={timerRem} label="Düşünme Süresi" />
            </div>
          )}

          {/* İç mekân sensör simülasyonu */}
          <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-3">
            <svg viewBox="0 0 540 210" className="w-full h-full">
              <rect x={14} y={12} width={512} height={186} rx={16} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2.5} />
              <GasParticleGroup
                boxX={22}
                boxY={20}
                boxW={496}
                boxH={170}
                count={10}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={revealMotion ? 1.25 : 0.9}
                color={GAS_COLORS.particleSky}
              />
              {/* Duvar sensörü */}
              {revealSensor && (
                <g>
                  <rect x={420} y={32} width={84} height={54} rx={10} fill="#0F172A" />
                  <circle
                    cx={462}
                    cy={59}
                    r={10}
                    fill={revealAlert ? '#10B981' : '#F59E0B'}
                  />
                  <text x={462} y={104} textAnchor="middle" fontSize="13" fontWeight="800" fill="#0F172A">
                    Gaz Sensörü
                  </text>
                </g>
              )}
            </svg>
          </div>

          {revealAlert && (
            <div className="rounded-xl bg-emerald-50 border-2 border-emerald-500 px-4 py-2.5 flex items-center gap-2.5 text-emerald-950 font-black text-[17px]">
              <BellRing className="w-5 h-5 text-emerald-700 shrink-0" />
              Gaz sensörleri difüzyonla ulaşan tanecikleri algılayarak erken uyarı verir.
            </div>
          )}
        </div>

        {/* Sağ: Gerçek Gaz Dedektörü */}
        <PhotoCard
          src={`${ASSET_BASE}/gas-detector.jpg`}
          alt="Gerçek gaz algılama cihazı"
          label="Gaz Algılama Cihazı"
          sublabel="Kinetik Teori Uygulaması"
          fit="cover"
          className="col-span-5"
        />
      </div>
    </GasStage>
  );
}
