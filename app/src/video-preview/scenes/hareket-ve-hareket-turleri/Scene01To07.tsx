'use client';

import React from 'react';
import { ArrowRight, Compass, MapPin, Ruler } from 'lucide-react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, CueReveal, HhtStage, PhotoCard, r2, useHhtSfx } from './shared';

const EYEBROW = '9. Sınıf • Fizik • Kuvvet ve Hareket';

/** SAHNE 01 — Hareketi Nasıl Tanımlarız? (knowledge-challenge) */
export function HhtScene01Hook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showSchool = hasReachedCue(props, 'Okul bahçesinde arkadaşını beklediğini düşün', 0.0);
  const fixedObserver = hasReachedCue(props, 'Sen duruyorsun', 0.16);
  const walkT = easeInOutCubic(cueProgress(props, 'Arkadaşın sana doğru yürüyor', 0.24, 0.72, 1.5));
  const showRefRing = hasReachedCue(props, 'karşılaştırma noktası seçmemiz gerekir', 0.74);

  useHhtSfx(walkT > 0.15, props.isPlaying, 'soft-pop', 0.14);
  useHhtSfx(showRefRing, props.isPlaying, 'correct', 0.16);

  const walkerX = lerp(820, 440, walkT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Hareketi Nasıl Tanımlarız?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <svg viewBox="0 0 960 440" className="w-full h-full">
            <rect x="40" y="320" width="880" height="12" rx="6" fill="#CBD5E1" />
            <circle cx="240" cy="210" r="24" fill="#0284C7" />
            <rect x="218" y="242" width="44" height="78" rx="12" fill="#0369A1" />
            <circle cx="620" cy="210" r="24" fill="#D97706" />
            <rect x="598" y="242" width="44" height="78" rx="12" fill="#B45309" />
            <line x1="600" y1="160" x2="360" y2="160" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
          </svg>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Hareketi Nasıl Tanımlarız?"
      eyebrow={EYEBROW}
      title="Hareketi Nasıl Tanımlarız?"
      tag="Merak Kancası"
      caption="Hareketi tanımlamak için bir referans gerekir."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              Okul Bahçesi Gözlemi
            </span>
            <span className="text-[15px] font-semibold text-slate-600">
              {showRefRing ? 'Sabit gözlemciye göre konum değişiyor' : 'Konum değişimini gözlemle'}
            </span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 900 360" className="w-full h-full">
              {/* Zemin ve okul bahçesi şeridi */}
              <rect x="30" y="275" width="840" height="14" rx="7" fill="#CBD5E1" />
              {[120, 260, 400, 540, 680, 820].map((mx) => (
                <g key={mx}>
                  <line x1={mx} y1="275" x2={mx} y2="292" stroke="#64748B" strokeWidth="2.5" />
                </g>
              ))}

              {/* Sabit gözlemci öğrenci */}
              <g opacity={showSchool ? 1 : 0.9}>
                {showRefRing && (
                  <circle
                    cx="190"
                    cy="205"
                    r="72"
                    fill="rgba(2, 132, 199, 0.10)"
                    stroke="#0284C7"
                    strokeWidth="3"
                    strokeDasharray="8 6"
                  />
                )}
                <circle cx="190" cy="145" r="22" fill="#0284C7" />
                <rect x="166" y="175" width="48" height="98" rx="14" fill="#0369A1" />
                <rect x="115" y="64" width="150" height="36" rx="18" fill="#E0F2FE" stroke="#7DD3FC" strokeWidth="2" />
                <text x="190" y="88" textAnchor="middle" fill="#0C4A6E" fontSize="16" fontWeight="800">
                  {fixedObserver ? 'Sen (Sabit)' : 'Gözlemci'}
                </text>
              </g>

              {/* Yürüyen arkadaş */}
              <g transform={`translate(${r2(walkerX)}, 0)`}>
                <circle cx="0" cy="145" r="22" fill="#D97706" />
                <rect x="-24" y="175" width="48" height="98" rx="14" fill="#B45309" />
                <rect x="-68" y="64" width="136" height="36" rx="18" fill="#FEF3C7" stroke="#FCD34D" strokeWidth="2" />
                <text x="0" y="88" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="800">
                  Arkadaşın
                </text>
              </g>

              {/* Hareket oku */}
              {walkT > 0.04 && (
                <g>
                  <line
                    x1={r2(walkerX - 42)}
                    y1="210"
                    x2={r2(walkerX - 135)}
                    y2="210"
                    stroke="#D97706"
                    strokeWidth="5"
                    strokeLinecap="round"
                  />
                  <polygon
                    points={`${r2(walkerX - 148)},210 ${r2(walkerX - 128)},199 ${r2(walkerX - 128)},221`}
                    fill="#D97706"
                  />
                </g>
              )}

              {/* Mesafe ölçümü */}
              {showRefRing && (
                <g>
                  <line x1="225" y1="312" x2={r2(walkerX - 24)} y2="312" stroke="#0F766E" strokeWidth="3.5" />
                  <rect x="295" y="297" width="190" height="30" rx="15" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
                  <text x="390" y="317" textAnchor="middle" fill="#134E4A" fontSize="15" fontWeight="800">
                    Konum değişiyor
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={fixedObserver}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">1. Gözlem</div>
              <div className="text-[20px] font-black text-slate-900 mt-1">Sen Sabitsin</div>
              <p className="text-[16px] text-slate-700 mt-1">Çevrene göre yerin değişmiyor.</p>
            </div>
          </CueReveal>

          <CueReveal visible={walkT > 0.15}>
            <div className="rounded-2xl bg-white border border-amber-200 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-700">2. Gözlem</div>
              <div className="text-[20px] font-black text-slate-900 mt-1">Arkadaşın Yaklaşıyor</div>
              <p className="text-[16px] text-slate-700 mt-1">Aranızdaki mesafe zamanla azalıyor.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showRefRing}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-teal-900 font-black text-[18px]">
                <Compass className="w-5 h-5 text-teal-700" />
                Karşılaştırma Noktası
              </div>
              <p className="text-[16px] text-teal-950 font-semibold mt-1">
                Hareketi anlamak için sabit bir dayanak noktası seçeriz.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 02 — Referans Noktası (interface-simulation) */
export function HhtScene02Referans(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const benchFixed = hasReachedCue(props, 'Sabit bir nokta seçeriz', 0.05);
  const refBadge = hasReachedCue(props, 'Referans noktası denir', 0.25);
  const walkT = easeInOutCubic(cueProgress(props, 'Bankaya göre yerinin değişip değişmediğini', 0.45, 0.92, 1.5));

  useHhtSfx(refBadge, props.isPlaying, 'soft-pop', 0.16);

  const studentX = lerp(220, 720, walkT);
  const distM = lerp(1.0, 6.0, walkT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Referans Noktası" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/reference-point.jpg`} alt="Ölçüm ölçeği" label="Referans Ölçeği" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-center">
            <div className="text-[24px] font-black text-slate-900">Referans Noktası</div>
            <div className="text-[17px] text-slate-600 mt-1">Sabit kabul edilen nokta</div>
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Referans Noktası"
      eyebrow={EYEBROW}
      title="Referans Noktası"
      tag="x = 0 m Sabit Nokta"
      caption="Referans noktası = Sabit kabul edilen nokta."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col gap-4 overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/reference-point.jpg`}
            alt="Metre ölçeği ile referans ölçümü"
            label="Ölçüm Başlangıcı (0)"
            sublabel="Uzaklıklar bu noktaya göre ölçülür"
            className="flex-1 min-h-0"
          />
          <CueReveal visible={refBadge}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[18px] font-black text-teal-950">
                <MapPin className="w-5 h-5 text-teal-700" />
                Referans Noktası
              </div>
              <p className="text-[16px] text-teal-900 font-semibold mt-1">
                Durduğu kabul edilen sabit karşılaştırma noktasıdır.
              </p>
            </div>
          </CueReveal>
        </div>

        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[15px] font-bold">
              Okul Bahçesi Bankı (x = 0 m)
            </span>
            <span className="px-3.5 py-1 rounded-full bg-slate-100 text-slate-800 text-[15px] font-bold">
              Uzaklık: {distM.toFixed(1)} m
            </span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 800 340" className="w-full h-full">
              <rect x="30" y="255" width="740" height="12" rx="6" fill="#CBD5E1" />
              {/* Sabit Bank */}
              <g opacity={benchFixed ? 1 : 0.9}>
                <rect x="75" y="185" width="110" height="16" rx="4" fill="#92400E" />
                <rect x="75" y="206" width="110" height="14" rx="4" fill="#B45309" />
                <rect x="90" y="220" width="12" height="35" fill="#475569" />
                <rect x="158" y="220" width="12" height="35" fill="#475569" />
                {refBadge && (
                  <g>
                    <circle cx="130" cy="261" r="10" fill="#0D9488" stroke="#FFFFFF" strokeWidth="3" />
                    <rect x="65" y="280" width="130" height="30" rx="15" fill="#CCFBF1" stroke="#0D9488" strokeWidth="2" />
                    <text x="130" y="300" textAnchor="middle" fill="#134E4A" fontSize="14" fontWeight="800">
                      Referans (0 m)
                    </text>
                  </g>
                )}
              </g>

              {/* Hareket eden öğrenci */}
              <g transform={`translate(${r2(studentX)}, 0)`}>
                <circle cx="0" cy="145" r="20" fill="#0284C7" />
                <rect x="-20" y="172" width="40" height="83" rx="12" fill="#0369A1" />
                <rect x="-54" y="88" width="108" height="32" rx="16" fill="#E0F2FE" stroke="#38BDF8" strokeWidth="2" />
                <text x="0" y="109" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="800">
                  Öğrenci
                </text>
              </g>

              {/* Ölçüm çizgisi */}
              <line x1="142" y1="261" x2={r2(studentX)} y2="261" stroke="#0284C7" strokeWidth="4" />
              <rect x={r2((142 + studentX) / 2 - 48)} y="222" width="96" height="28" rx="14" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2" />
              <text x={r2((142 + studentX) / 2)} y="241" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
                {distM.toFixed(1)} m
              </text>
            </svg>
          </div>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 03 — Konum (spatial-transformation) */
export function HhtScene03Konum(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const drawRight = easeOutCubic(cueProgress(props, 'Yönlü yere konum denir', 0.08, 0.45, 1.2));
  const showX = hasReachedCue(props, 'x sembolüyle gösterilir', 0.28);
  const showLeft = easeOutCubic(cueProgress(props, 'Vektörel bir büyüklüktür', 0.52, 0.85, 1.2));
  const showUnit = hasReachedCue(props, 'SI birimi metredir', 0.82);

  useHhtSfx(showX, props.isPlaying, 'soft-pop', 0.15);

  // 0 noktası x=450, 1m = 65px
  const originX = 450;
  const rightTipX = lerp(originX, originX + 4 * 65, drawRight);
  const leftTipX = lerp(originX, originX - 3 * 65, showLeft);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Konum" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[32px] font-black text-sky-800">x = +4 m / x = −3 m</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Konum"
      eyebrow={EYEBROW}
      title="Konum (x)"
      tag="Vektörel Büyüklük • SI: m"
      caption="Konum: x (m) – Yönlü büyüklük."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-sky-50 border border-sky-200 text-sky-900 text-[15px] font-bold">
              Yatay Konum Ekseni (x)
            </span>
            <span className="text-[15px] font-bold text-slate-600">0 = Referans Noktası</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 900 340" className="w-full h-full">
              {/* Eksen */}
              <line x1="70" y1="220" x2="830" y2="220" stroke="#334155" strokeWidth="4" />
              <polygon points="842,220 824,211 824,229" fill="#334155" />
              <polygon points="58,220 76,211 76,229" fill="#334155" />
              {[-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].map((tick) => {
                const tx = originX + tick * 65;
                const isZero = tick === 0;
                return (
                  <g key={tick}>
                    <line
                      x1={tx}
                      y1={isZero ? 202 : 210}
                      x2={tx}
                      y2={isZero ? 238 : 230}
                      stroke={isZero ? '#0D9488' : '#64748B'}
                      strokeWidth={isZero ? 4 : 2.5}
                    />
                    <text
                      x={tx}
                      y="262"
                      textAnchor="middle"
                      fill={isZero ? '#0F766E' : '#334155'}
                      fontSize="16"
                      fontWeight={isZero ? '900' : '700'}
                    >
                      {tick > 0 ? `+${tick}` : `${tick}`}
                    </text>
                  </g>
                );
              })}

              {/* +4 m Konum Vektörü */}
              {drawRight > 0.05 && (
                <g>
                  <line x1={originX} y1="150" x2={r2(rightTipX - 10)} y2="150" stroke="#0284C7" strokeWidth="6" strokeLinecap="round" />
                  <polygon
                    points={`${r2(rightTipX)},150 ${r2(rightTipX - 16)},140 ${r2(rightTipX - 16)},160`}
                    fill="#0284C7"
                  />
                  <circle cx={r2(rightTipX)} cy="220" r="10" fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x={r2((originX + rightTipX) / 2 - 58)} y="102" width="116" height="32" rx="16" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <text x={r2((originX + rightTipX) / 2)} y="124" textAnchor="middle" fill="#0C4A6E" fontSize="16" fontWeight="900">
                    x = +4 m
                  </text>
                </g>
              )}

              {/* -3 m Konum Vektörü */}
              {showLeft > 0.05 && (
                <g>
                  <line x1={originX} y1="100" x2={r2(leftTipX + 10)} y2="100" stroke="#D97706" strokeWidth="6" strokeLinecap="round" />
                  <polygon
                    points={`${r2(leftTipX)},100 ${r2(leftTipX + 16)},90 ${r2(leftTipX + 16)},110`}
                    fill="#D97706"
                  />
                  <circle cx={r2(leftTipX)} cy="220" r="10" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
                  <rect x={r2((originX + leftTipX) / 2 - 58)} y="52" width="116" height="32" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <text x={r2((originX + leftTipX) / 2)} y="74" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="900">
                    x = −3 m
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showX}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">Sembol</div>
              <div className="text-[28px] font-black text-slate-900 mt-1">x</div>
              <p className="text-[16px] text-slate-700 mt-1">Referansa göre yönlü yer bilgisini verir.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showLeft > 0.2}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">Vektörel Büyüklük</div>
              <p className="text-[16px] text-amber-900 mt-1">+ ve − işaretleri yönü gösterir.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showUnit}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-400 p-4 shadow-sm">
              <div className="text-[18px] font-black text-teal-950">SI Birimi: Metre (m)</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 04 — Alınan Yol (process-flow) */
export function HhtScene04AlinanYol(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const eastT = easeOutCubic(cueProgress(props, 'Önce doğuya', 0.12, 0.36, 1.0));
  const northT = easeOutCubic(cueProgress(props, 'Sonra kuzeye', 0.34, 0.60, 1.0));
  const sumShow = hasReachedCue(props, 'uzunluklarını topladığımızda', 0.56);
  const scalarShow = hasReachedCue(props, 'Skaler bir büyüklüktür', 0.78);

  useHhtSfx(sumShow, props.isPlaying, 'soft-pop', 0.16);

  const startX = 180;
  const startY = 270;
  const cornerX = 480; // +3m
  const endY = 90; // +4m
  const curX = lerp(startX, cornerX, eastT);
  const curY = northT > 0.01 ? lerp(startY, endY, northT) : startY;

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Alınan Yol" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-emerald-800">Alınan Yol = 3 m + 4 m = 7 m</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Alınan Yol"
      eyebrow={EYEBROW}
      title="Alınan Yol"
      tag="Skaler Büyüklük • SI: m"
      caption="Alınan yol = Yörüngenin toplam uzunluğu."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-900 text-[15px] font-bold">
              Okul Bahçesi Rotası
            </span>
            <span className="text-[15px] font-bold text-slate-600">Yörünge uzunlukları toplanır</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              {/* Doğu segmenti (3 m) */}
              <line x1={startX} y1={startY} x2={r2(curX)} y2={startY} stroke="#059669" strokeWidth="7" strokeLinecap="round" />
              {eastT > 0.45 && (
                <g>
                  <rect x="285" y="282" width="90" height="30" rx="15" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
                  <text x="330" y="302" textAnchor="middle" fill="#065F46" fontSize="16" fontWeight="900">
                    3 m
                  </text>
                </g>
              )}

              {/* Kuzey segmenti (4 m) */}
              {northT > 0.02 && (
                <line x1={cornerX} y1={startY} x2={cornerX} y2={r2(curY)} stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
              )}
              {northT > 0.45 && (
                <g>
                  <rect x="500" y="165" width="90" height="30" rx="15" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <text x="545" y="185" textAnchor="middle" fill="#0C4A6E" fontSize="16" fontWeight="900">
                    4 m
                  </text>
                </g>
              )}

              {/* Başlangıç ve hareket noktası */}
              <circle cx={startX} cy={startY} r="10" fill="#0F172A" />
              <text x={startX} y="302" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
                Başlangıç
              </text>
              <circle cx={r2(northT > 0.02 ? cornerX : curX)} cy={r2(curY)} r="12" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-emerald-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-700">Adım 1 & 2</div>
            <div className="text-[19px] font-black text-slate-900 mt-1">3 m Doğu + 4 m Kuzey</div>
            <p className="text-[16px] text-slate-700 mt-1">İzlenen tüm yol parçaları hesaba katılır.</p>
          </div>

          <CueReveal visible={sumShow}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Toplam Alınan Yol</div>
              <div className="text-[28px] font-black text-emerald-950 mt-1">3 m + 4 m = 7 m</div>
            </div>
          </CueReveal>

          <CueReveal visible={scalarShow}>
            <div className="rounded-2xl bg-white border border-slate-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[18px] font-black text-slate-900">
                <Ruler className="w-5 h-5 text-emerald-600" />
                Skaler Büyüklük
              </div>
              <p className="text-[16px] text-slate-700 mt-1">Yön bilgisi gerektirmez; birimi metredir.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 05 — Yer Değiştirme (before-after) */
export function HhtScene05YerDegistirme(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showEndpoints = hasReachedCue(props, 'İlk konumu ile son konumu', 0.08);
  const vecT = easeOutCubic(cueProgress(props, 'Yönlü en kısa uzaklıktır', 0.28, 0.62, 1.2));
  const showSymbol = hasReachedCue(props, 'Delta x sembolüyle gösterilir', 0.60);
  const showVectorTag = hasReachedCue(props, 'Vektörel bir büyüklüktür', 0.80);

  useHhtSfx(vecT > 0.8, props.isPlaying, 'correct', 0.16);

  const sx = 180;
  const sy = 275;
  const cx = 480;
  const ey = 85;
  const tipX = lerp(sx, cx, vecT);
  const tipY = lerp(sy, ey, vecT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Yer Değiştirme" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-amber-800">Δx = 5 m (En kısa yönlü uzaklık)</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Yer Değiştirme"
      eyebrow={EYEBROW}
      title="Yer Değiştirme (Δx)"
      tag="3-4-5 Üçgeni • Δx = 5 m"
      caption="Yer değiştirme = Son konum − İlk konum."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="flex items-center justify-between shrink-0 mb-2">
            <span className="px-3.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-amber-900 text-[15px] font-bold">
              Rota (7 m) vs. Yer Değiştirme (5 m)
            </span>
            <span className="text-[15px] font-bold text-slate-600">Yönlü en kısa doğru</span>
          </div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 760 340" className="w-full h-full">
              {/* Arka planda soluklaşan kırıklı rota */}
              <polyline
                points={`${sx},${sy} ${cx},${sy} ${cx},${ey}`}
                fill="none"
                stroke="#94A3B8"
                strokeWidth="4"
                strokeDasharray="8 6"
                opacity={vecT > 0.2 ? 0.55 : 0.9}
              />
              <text x="330" y="302" textAnchor="middle" fill="#64748B" fontSize="15" fontWeight="700">
                3 m
              </text>
              <text x="510" y="185" textAnchor="start" fill="#64748B" fontSize="15" fontWeight="700">
                4 m
              </text>

              {/* Doğrudan yer değiştirme oku */}
              {vecT > 0.04 && (
                <g>
                  <line x1={sx} y1={sy} x2={r2(tipX)} y2={r2(tipY)} stroke="#D97706" strokeWidth="7" strokeLinecap="round" />
                  {vecT > 0.85 && (
                    <polygon points={`${cx},${ey} ${cx - 18},${ey + 5} ${cx - 9},${ey + 20}`} fill="#D97706" />
                  )}
                </g>
              )}

              {showSymbol && (
                <g>
                  <rect x="255" y="135" width="125" height="36" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
                  <text x="317" y="159" textAnchor="middle" fill="#78350F" fontSize="17" fontWeight="900">
                    Δx = 5 m
                  </text>
                </g>
              )}

              {/* İlk ve Son Konum */}
              <circle cx={sx} cy={sy} r={showEndpoints ? 11 : 8} fill="#0F172A" />
              <text x={sx - 10} y={sy + 28} textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">
                İlk Konum
              </text>
              <circle cx={cx} cy={ey} r={showEndpoints ? 11 : 8} fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
              <text x={cx + 55} y={ey + 5} textAnchor="start" fill="#92400E" fontSize="14" fontWeight="800">
                Son Konum
              </text>
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-slate-600">Odak</div>
            <div className="text-[19px] font-black text-slate-900 mt-1">Nereden → Nereye?</div>
            <p className="text-[16px] text-slate-700 mt-1">İzlenen ara yola değil, iki uç arasındaki en kısa yöne bakılır.</p>
          </div>

          <CueReveal visible={showSymbol}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">Sembol</div>
              <div className="text-[26px] font-black text-amber-950 mt-1">Δx = 5 m</div>
              <p className="text-[15px] text-amber-900 mt-1">3-4-5 dik üçgeninden hipotenüs 5 m bulunur.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showVectorTag}>
            <div className="rounded-2xl bg-white border border-amber-300 p-4 shadow-sm">
              <div className="flex items-center gap-2 text-[18px] font-black text-slate-900">
                <ArrowRight className="w-5 h-5 text-amber-600" />
                Vektörel Büyüklük
              </div>
              <p className="text-[16px] text-slate-700 mt-1">Hem büyüklüğü hem yönü vardır.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 06 — Yol ve Yer Değiştirme Arasındaki Fark (data-visualization) */
export function HhtScene06YolVsYerDegistirme(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lapT = easeInOutCubic(cueProgress(props, 'başlangıç noktasına geri dönsün', 0.08, 0.48, 1.4));
  const showPathVal = hasReachedCue(props, 'Alınan yolu verir', 0.35);
  const showZeroDisp = hasReachedCue(props, 'Yer değiştirme sıfırdır', 0.56);
  const showCompare = hasReachedCue(props, 'Yalnızca ilk ve son konuma bağlıdır', 0.78);

  useHhtSfx(showZeroDisp, props.isPlaying, 'soft-alert', 0.15);

  const angle = -Math.PI / 2 + lapT * Math.PI * 2;
  const cx = 300;
  const cy = 170;
  const r = 110;
  const runnerX = Number((cx + Math.cos(angle) * r).toFixed(2));
  const runnerY = Number((cy + Math.sin(angle) * r).toFixed(2));
  const dashLen = 2 * Math.PI * r;
  const dashOffset = dashLen * (1 - lapT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Yol ve Yer Değiştirme Farkı" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/running-track.jpg`} alt="Koşu pisti" label="Tam Tur Koşu" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex flex-col justify-center">
            <div className="text-[24px] font-black text-slate-900">Yol &gt; 0 • Δx = 0</div>
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Yol ve Yer Değiştirme Farkı"
      eyebrow={EYEBROW}
      title="Yol ve Yer Değiştirme Farkı"
      tag="Tam Tur Senaryosu"
      caption="Yol sıfır olmayabilir; yer değiştirme sıfır olabilir."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col gap-4 overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/running-track.jpg`}
            alt="Atletizm koşu pisti"
            label="Koşu Parkuru"
            sublabel="Başlangıç ve bitiş aynı nokta"
            className="flex-1 min-h-0"
          />
        </div>

        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-sky-900 mb-2 shrink-0">Dairesel Pist Modeli</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 600 340" className="w-full h-full">
              <circle cx={cx} cy={cy} r={r} fill="none" stroke="#CBD5E1" strokeWidth="14" />
              <circle
                cx={cx}
                cy={cy}
                r={r}
                fill="none"
                stroke="#059669"
                strokeWidth="10"
                strokeDasharray={r2(dashLen)}
                strokeDashoffset={r2(dashOffset)}
                transform={`rotate(-90 ${cx} ${cy})`}
              />
              {/* Başlangıç/Bitiş noktası */}
              <circle cx={cx} cy={cy - r} r="10" fill="#0F172A" />
              <rect x={cx - 72} y={cy - r - 44} width="144" height="28" rx="14" fill="#FFFFFF" stroke="#0F172A" strokeWidth="2" />
              <text x={cx} y={cy - r - 25} textAnchor="middle" fill="#0F172A" fontSize="13" fontWeight="800">
                Başlangıç = Bitiş
              </text>
              {/* Koşucu */}
              <circle cx={r2(runnerX)} cy={r2(runnerY)} r="13" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            </svg>
          </div>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showPathVal}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-300 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-emerald-800">Alınan Yol</div>
              <div className="text-[24px] font-black text-emerald-950 mt-1">Pozitif (&gt; 0 m)</div>
              <p className="text-[15px] text-emerald-900 mt-1">İzlenen tüm pist uzunluğu toplanır.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showZeroDisp}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">Yer Değiştirme</div>
              <div className="text-[26px] font-black text-amber-950 mt-1">Δx = 0 m</div>
              <p className="text-[15px] text-amber-900 mt-1">Başlangıç ve bitiş konumu aynıdır.</p>
            </div>
          </CueReveal>

          <CueReveal visible={showCompare}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
              <div className="text-[17px] font-black text-slate-900">Temel Kural</div>
              <p className="text-[15px] text-slate-700 mt-1">
                Alınan yol yörüngeye; yer değiştirme yalnızca ilk ve son konuma bağlıdır.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 07 — Yer Değiştirme Formülü (macro-focus) */
export function HhtScene07YerDegistirmeFormulu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showFormula = hasReachedCue(props, 'Son konumdan ilk konumu çıkarırız', 0.1);
  const showFirst = hasReachedCue(props, 'İlk konumu 2 metre', 0.34);
  const showLast = hasReachedCue(props, 'Son konumu 8 metre', 0.54);
  const showRes = hasReachedCue(props, '6 metre bulunur', 0.72);
  const moveT = easeOutCubic(cueProgress(props, 'İlk konumu 2 metre', 0.35, 0.74, 1.4));

  useHhtSfx(showRes, props.isPlaying, 'correct', 0.16);

  // x = 0..10m mapped to 110..790 (68px/m)
  const mapX = (m: number) => 110 + m * 68;
  const curM = lerp(2, 8, moveT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Yer Değiştirme Formülü" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[34px] font-black text-teal-800">Δx = 8 − 2 = +6 m</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Yer Değiştirme Formülü"
      eyebrow={EYEBROW}
      title="Yer Değiştirme Formülü"
      tag="Δx = xson − xilk"
      caption="Δx = 8 − 2 = +6 m."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col gap-5 overflow-hidden">
        {/* Üst: Adım adım formül kartları */}
        <div className="grid grid-cols-3 gap-4 shrink-0">
          <CueReveal visible={showFormula}>
            <div className="rounded-2xl bg-white border-2 border-teal-300 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-700">Formül</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">Δx = xₛₒₙ − xᵢₗₖ</div>
            </div>
          </CueReveal>

          <CueReveal visible={showFirst}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">Yerine Koyma</div>
              <div className="text-[26px] font-black text-slate-900 mt-1">
                {showLast ? 'Δx = 8 m − 2 m' : 'xᵢₗₖ = 2 m'}
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={showRes}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-4 shadow-sm text-center">
              <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">Sonuç (Pozitif Yön)</div>
              <div className="text-[28px] font-black text-teal-950 mt-1">Δx = +6 m</div>
            </div>
          </CueReveal>
        </div>

        {/* Alt: Sayı doğrusu simülasyonu */}
        <div className="flex-1 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 900 220" className="w-full h-full">
            <line x1="70" y1="145" x2="840" y2="145" stroke="#334155" strokeWidth="4" />
            <polygon points="852,145 834,136 834,154" fill="#334155" />
            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((m) => {
              const x = mapX(m);
              return (
                <g key={m}>
                  <line x1={x} y1="135" x2={x} y2="155" stroke="#64748B" strokeWidth="2.5" />
                  <text x={x} y="182" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="700">
                    {m} m
                  </text>
                </g>
              );
            })}

            {/* İlk konum x=2m */}
            {showFirst && (
              <g>
                <circle cx={mapX(2)} cy="145" r="9" fill="#0284C7" />
                <text x={mapX(2)} y="118" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
                  xᵢₗₖ = 2 m
                </text>
              </g>
            )}

            {/* İlerleyen ok */}
            {moveT > 0.05 && (
              <g>
                <line x1={mapX(2)} y1="80" x2={r2(mapX(curM) - 10)} y2="80" stroke="#0D9488" strokeWidth="6" strokeLinecap="round" />
                <polygon
                  points={`${r2(mapX(curM))},80 ${r2(mapX(curM) - 16)},70 ${r2(mapX(curM) - 16)},90`}
                  fill="#0D9488"
                />
                <circle cx={r2(mapX(curM))} cy="145" r="10" fill="#0D9488" stroke="#FFFFFF" strokeWidth="3" />
              </g>
            )}

            {showLast && (
              <text x={mapX(8)} y="118" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="800">
                xₛₒₙ = 8 m
              </text>
            )}
          </svg>
        </div>
      </div>
    </HhtStage>
  );
}
