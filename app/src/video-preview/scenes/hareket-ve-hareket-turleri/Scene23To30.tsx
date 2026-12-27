'use client';

import React from 'react';
import { HelpCircle } from 'lucide-react';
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
  HhtStage,
  PhotoCard,
  r2,
  ThinkTimerPill,
  useHhtSfx,
} from './shared';

const EYEBROW = '9. Sınıf • Fizik • Kuvvet ve Hareket';

/** SAHNE 23 — Titreşim Hareketi (before-after) */
export function HhtScene23TitresimHareketi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showEnds = hasReachedCue(props, 'İki nokta arasında', 0.12);
  const showEq = hasReachedCue(props, 'Denge konumu çevresinde', 0.42);
  const showLabel = hasReachedCue(props, 'Titreşim hareketi denir', 0.25);

  const swingDeg = Number((Math.sin(props.progress * Math.PI * 4) * 32).toFixed(2));

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Titreşim Hareketi" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/pendulum.jpg`} alt="Sarkaç" label="Sarkaç" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center justify-center font-black text-[26px]">
            Titreşim Hareketi
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Titreşim Hareketi"
      eyebrow={EYEBROW}
      title="Titreşim Hareketi"
      tag="İleri – Geri Salınım"
      caption="Titreşim = İki konum arasında gidip gelme."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/pendulum.jpg`}
            alt="Fizik sarkacı"
            label="Sarkaç Deneyi"
            sublabel="Denge konumu çevresinde salınır"
            className="flex-1 min-h-0"
          />
        </div>

        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 420 330" className="w-full h-full">
            <rect x="110" y="24" width="200" height="10" rx="5" fill="#334155" />
            {/* Denge çizgisi */}
            <line x1="210" y1="34" x2="210" y2="275" stroke="#0D9488" strokeWidth="2.5" strokeDasharray="6 6" />
            {showEq && (
              <text x="210" y="298" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="900">
                Denge Konumu
              </text>
            )}
            {/* Salınım yayı */}
            <path d="M 105 225 Q 210 278 315 225" fill="none" stroke="#F59E0B" strokeWidth="3.5" strokeDasharray="5 5" />
            {showEnds && (
              <g>
                <circle cx="105" cy="225" r="7" fill="#D97706" />
                <circle cx="315" cy="225" r="7" fill="#D97706" />
              </g>
            )}
            {/* Sarkaç ipi ve kütlesi */}
            <g transform={`translate(210, 34) rotate(${r2(swingDeg)})`}>
              <line x1="0" y1="0" x2="0" y2="205" stroke="#0F172A" strokeWidth="3.5" />
              <circle cx="0" cy="205" r="22" fill="#D97706" stroke="#FFFFFF" strokeWidth="3" />
            </g>
          </svg>
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showEnds}>
            <div className="rounded-2xl bg-amber-50 border border-amber-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-amber-950">İki Uç Konum</div>
              <p className="text-[15px] text-amber-900 mt-1">Tekrarlı biçimde ileri ve geri gider.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showLabel}>
            <div className="rounded-2xl bg-white border-2 border-amber-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Titreşim Hareketi</div>
              <p className="text-[15px] text-slate-700 mt-1">Denge noktası çevresinde gerçekleşir.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 24 — Titreşim Hareketi Örnekleri (interface-simulation) */
export function HhtScene24TitresimOrnekleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'Metronomun kolu', 0.04);
  const s2 = hasReachedCue(props, 'Yayın ucuna asılan cisim', 0.24);
  const s3 = hasReachedCue(props, 'Salıncakta sallanan çocuk', 0.45);
  const s4 = hasReachedCue(props, 'Saz telinin titreşmesi', 0.68);
  const s5 = hasReachedCue(props, 'telefonun titreşim uyarısı', 0.78);

  const osc = Number(Math.sin(props.progress * Math.PI * 6).toFixed(3));
  const fastOsc = Number(Math.sin(props.progress * Math.PI * 16).toFixed(3));

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Titreşim Örnekleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-emerald-800">Metronom • Yay • Salıncak • Tel • Telefon</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Titreşim Örnekleri"
      eyebrow={EYEBROW}
      title="Titreşim Hareketi Örnekleri"
      tag="5 Canlı Örnek"
      caption="Titreşim hareketine beş örnek."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-5 grid-rows-[minmax(0,1fr)] gap-3.5 items-stretch overflow-hidden">
        {/* 1. Metronom */}
        <CueReveal visible={s1} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-amber-200 shadow-sm p-3 flex flex-col">
            <div className="text-[16px] font-black text-slate-900 mb-2 shrink-0">1. Metronom</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 180 220" className="w-full h-full">
                <polygon points="50,195 130,195 112,35 68,35" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
                <g transform={`translate(90, 175) rotate(${r2(osc * 26)})`}>
                  <line x1="0" y1="0" x2="0" y2="-130" stroke="#0F172A" strokeWidth="4" />
                  <rect x="-10" y="-95" width="20" height="16" rx="3" fill="#D97706" />
                </g>
              </svg>
            </div>
            <div className="text-[13px] text-slate-600 font-semibold mt-2 shrink-0">İki yana salınır</div>
          </div>
        </CueReveal>

        {/* 2. Yay ve Kütle */}
        <CueReveal visible={s2} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 shadow-sm p-3 flex flex-col">
            <div className="text-[16px] font-black text-slate-900 mb-2 shrink-0">2. Yay ve Cisim</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 180 220" className="w-full h-full">
                <rect x="40" y="20" width="100" height="10" rx="4" fill="#334155" />
                <line x1="90" y1="30" x2="90" y2={r2(115 + osc * 32)} stroke="#0284C7" strokeWidth="4" strokeDasharray="8 5" />
                <rect x="65" y={r2(115 + osc * 32)} width="50" height="36" rx="8" fill="#0284C7" />
              </svg>
            </div>
            <div className="text-[13px] text-slate-600 font-semibold mt-2 shrink-0">Yukarı-aşağı iner çıkar</div>
          </div>
        </CueReveal>

        {/* 3. Salıncak */}
        <CueReveal visible={s3} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-emerald-200 shadow-sm p-3 flex flex-col">
            <div className="text-[16px] font-black text-slate-900 mb-2 shrink-0">3. Salıncak</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 180 220" className="w-full h-full">
                <line x1="30" y1="26" x2="150" y2="26" stroke="#334155" strokeWidth="6" strokeLinecap="round" />
                <g transform={`translate(90, 26) rotate(${r2(osc * 28)})`}>
                  <line x1="-14" y1="0" x2="-14" y2="128" stroke="#475569" strokeWidth="3" />
                  <line x1="14" y1="0" x2="14" y2="128" stroke="#475569" strokeWidth="3" />
                  <rect x="-24" y="128" width="48" height="12" rx="4" fill="#059669" />
                  <circle cx="0" cy="106" r="12" fill="#047857" />
                </g>
              </svg>
            </div>
            <div className="text-[13px] text-slate-600 font-semibold mt-2 shrink-0">İleri-geri sallanır</div>
          </div>
        </CueReveal>

        {/* 4. Saz Teli */}
        <CueReveal visible={s4} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-teal-200 shadow-sm p-3 flex flex-col">
            <div className="text-[16px] font-black text-slate-900 mb-2 shrink-0">4. Saz Teli</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 180 220" className="w-full h-full">
                <circle cx="90" cy="30" r="7" fill="#334155" />
                <circle cx="90" cy="190" r="7" fill="#334155" />
                <path
                  d={`M 90 30 Q ${r2(90 + fastOsc * 28)} 110 90 190`}
                  fill="none"
                  stroke="#0D9488"
                  strokeWidth="4.5"
                />
              </svg>
            </div>
            <div className="text-[13px] text-slate-600 font-semibold mt-2 shrink-0">Hızlı tel titreşimi</div>
          </div>
        </CueReveal>

        {/* 5. Telefon Titreşimi */}
        <CueReveal visible={s5} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-rose-200 shadow-sm p-3 flex flex-col">
            <div className="text-[16px] font-black text-slate-900 mb-2 shrink-0">5. Telefon Uyarısı</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 180 220" className="w-full h-full">
                <g transform={`translate(${r2(fastOsc * 4)}, 0)`}>
                  <rect x="52" y="42" width="76" height="136" rx="14" fill="#0F172A" />
                  <rect x="60" y="56" width="60" height="106" rx="6" fill="#E0F2FE" />
                </g>
                <path d="M 32 90 Q 22 110 32 130" fill="none" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
                <path d="M 148 90 Q 158 110 148 130" fill="none" stroke="#E11D48" strokeWidth="3.5" strokeLinecap="round" />
              </svg>
            </div>
            <div className="text-[13px] text-slate-600 font-semibold mt-2 shrink-0">Küçük genlikli titreşim</div>
          </div>
        </CueReveal>
      </div>
    </HhtStage>
  );
}

/** SAHNE 25 — Üç Temel Hareket Türünün Karşılaştırılması (data-visualization) */
export function HhtScene25Karsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'Ötelemede', 0.14);
  const s2 = hasReachedCue(props, 'Dönmede', 0.36);
  const s3 = hasReachedCue(props, 'Titreşimde', 0.56);
  const unified = hasReachedCue(props, 'Birbirinden ayırmamızı sağlar', 0.78);

  const shift = lerp(40, 220, (props.progress * 1.4) % 1);
  const rot = props.progress * 420;
  const vib = Number((Math.sin(props.progress * Math.PI * 8) * 55).toFixed(2));

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Üç Hareket Türü" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-sky-800">Öteleme • Dönme • Titreşim</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Üç Hareket Türü"
      eyebrow={EYEBROW}
      title="Üç Temel Hareket Türü"
      tag={unified ? 'Karşılaştırma Özeti' : 'Ortak Özellikler'}
      caption="Öteleme / Dönme / Titreşim."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 items-stretch overflow-hidden">
        <CueReveal visible={s1} className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-300 shadow-sm p-4 flex flex-col">
            <div className="text-[20px] font-black text-sky-900 mb-2 shrink-0">Öteleme</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 300 220" className="w-full h-full">
                <line x1="35" y1="110" x2="265" y2="110" stroke="#0284C7" strokeWidth="4" strokeDasharray="8 6" />
                <rect x={r2(shift)} y="85" width="44" height="44" rx="10" fill="#0284C7" />
              </svg>
            </div>
            <div className="text-[15px] font-semibold text-slate-700 mt-2 shrink-0">
              Tüm parçalar aynı yönde yer değiştirir.
            </div>
          </div>
        </CueReveal>

        <CueReveal visible={s2} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-teal-300 shadow-sm p-4 flex flex-col">
            <div className="text-[20px] font-black text-teal-900 mb-2 shrink-0">Dönme</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 300 220" className="w-full h-full">
                <circle cx="150" cy="110" r="68" fill="none" stroke="#0D9488" strokeWidth="4" strokeDasharray="8 6" />
                <g transform={`translate(150, 110) rotate(${r2(rot)})`}>
                  <line x1="0" y1="0" x2="0" y2="-68" stroke="#0D9488" strokeWidth="5" />
                  <circle cx="0" cy="-68" r="10" fill="#0D9488" />
                </g>
                <circle cx="150" cy="110" r="7" fill="#0F172A" />
              </svg>
            </div>
            <div className="text-[15px] font-semibold text-slate-700 mt-2 shrink-0">
              Sabit eksen çevresinde çember çizer.
            </div>
          </div>
        </CueReveal>

        <CueReveal visible={s3} dimUntilVisible className="min-h-0 flex">
          <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-4 flex flex-col">
            <div className="text-[20px] font-black text-amber-900 mb-2 shrink-0">Titreşim</div>
            <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200">
              <svg viewBox="0 0 300 220" className="w-full h-full">
                <line x1="65" y1="110" x2="235" y2="110" stroke="#D97706" strokeWidth="4" strokeDasharray="6 6" />
                <circle cx="150" cy="110" r="6" fill="#0F172A" />
                <circle cx={r2(150 + vib)} cy="110" r="16" fill="#D97706" />
              </svg>
            </div>
            <div className="text-[15px] font-semibold text-slate-700 mt-2 shrink-0">
              İki nokta arasında gidip gelir.
            </div>
          </div>
        </CueReveal>
      </div>
    </HhtStage>
  );
}

/** SAHNE 26 — Bileşik Hareket (spatial-transformation) */
export function HhtScene26BilesikHareket(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showTrans = hasReachedCue(props, 'İleri doğru ilerler', 0.65);
  const showRot = hasReachedCue(props, 'Kendi ekseni etrafında döner', 0.62);
  const showBoth = hasReachedCue(props, 'hem öteleme hem dönme', 0.78);
  const rollT = easeInOutCubic(cueProgress(props, 'Bisikletin tekerleğini düşün', 0.24, 0.90, 1.5));

  const wheelX = lerp(150, 560, rollT);
  const wheelDeg = rollT * 360;

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Bileşik Hareket" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/bicycle-wheel.jpg`} alt="Bisiklet tekerleği" label="Bisiklet Tekerleği" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center justify-center font-black text-[24px]">
            Öteleme + Dönme
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Bileşik Hareket"
      eyebrow={EYEBROW}
      title="Bileşik Hareket"
      tag="Öteleme + Dönme"
      caption="Bileşik hareket = Öteleme + Dönme."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/bicycle-wheel.jpg`}
            alt="Bisiklet tekerleği"
            label="Bisiklet Tekerleği"
            sublabel="Aynı anda iki hareket yapar"
            className="flex-1 min-h-0"
          />
        </div>

        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-teal-900 mb-2 shrink-0">Yuvarlanan Tekerlek Simülasyonu</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 700 320" className="w-full h-full">
              <rect x="40" y="250" width="620" height="14" rx="6" fill="#CBD5E1" />
              {/* Öteleme oku */}
              {showTrans && (
                <g>
                  <line x1="150" y1="75" x2="540" y2="75" stroke="#0284C7" strokeWidth="5" strokeLinecap="round" />
                  <polygon points="556,75 538,65 538,85" fill="#0284C7" />
                  <text x="345" y="60" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">
                    Öteleme (İleri)
                  </text>
                </g>
              )}

              {/* Dönen ve ilerleyen tekerlek */}
              <g transform={`translate(${r2(wheelX)}, 185)`}>
                <circle cx="0" cy="0" r="64" fill="none" stroke="#0F172A" strokeWidth="8" />
                <g transform={`rotate(${r2(wheelDeg)})`}>
                  {[0, 45, 90, 135].map((a) => (
                    <line
                      key={a}
                      x1="0"
                      y1="-58"
                      x2="0"
                      y2="58"
                      stroke="#64748B"
                      strokeWidth="2.5"
                      transform={`rotate(${a})`}
                    />
                  ))}
                  <circle cx="0" cy="-54" r="9" fill="#E11D48" stroke="#FFFFFF" strokeWidth="2" />
                </g>
                <circle cx="0" cy="0" r="9" fill="#0D9488" />
              </g>
            </svg>
          </div>
        </div>

        <div className="col-span-3 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showTrans}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-sky-950">1. Öteleme</div>
              <p className="text-[15px] text-sky-900 mt-1">Tekerlek merkezi yatayda ilerler.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showRot}>
            <div className="rounded-2xl bg-teal-50 border border-teal-300 p-4 shadow-sm">
              <div className="text-[18px] font-black text-teal-950">2. Dönme</div>
              <p className="text-[15px] text-teal-900 mt-1">Jant ve lastik eksen çevresinde döner.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showBoth}>
            <div className="rounded-2xl bg-white border-2 border-teal-500 p-4 shadow-sm">
              <div className="text-[18px] font-black text-slate-900">Bileşik Hareket</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 27 — Duvar Saati: Dönme ve Titreşim (before-after) */
export function HhtScene27DuvarSaati(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showHands = hasReachedCue(props, 'akrebi ve yelkovanı', 0.14);
  const showPendulum = hasReachedCue(props, 'Sarkacı ise', 0.50);
  const showVib = hasReachedCue(props, 'Titreşim hareketi yapar', 0.80);

  const minuteDeg = props.progress * 360;
  const hourDeg = props.progress * 45;
  const swingDeg = Number((Math.sin(props.progress * Math.PI * 5) * 20).toFixed(2));

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Duvar Saati" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <PhotoCard src={`${ASSET_BASE}/analog-clock.jpg`} alt="Sarkaçlı duvar saati" label="Duvar Saati" />
          <div className="rounded-2xl bg-white border border-slate-200 p-5 flex items-center justify-center font-black text-[22px]">
            Kollar: Dönme • Sarkaç: Titreşim
          </div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Duvar Saati"
      eyebrow={EYEBROW}
      title="Duvar Saati: Dönme ve Titreşim"
      tag="Aynı Cisimde İki Hareket"
      caption="Saat kolları: Dönme / Sarkaç: Titreşim."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-4 min-h-0 flex flex-col overflow-hidden">
          <PhotoCard
            src={`${ASSET_BASE}/analog-clock.jpg`}
            alt="Sarkaçlı duvar saati"
            label="Sarkaçlı Duvar Saati"
            fit="contain"
            className="flex-1 min-h-0"
          />
        </div>

        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 260 320" className="w-full h-full">
            {/* Saat kadranı */}
            <circle cx="130" cy="95" r="72" fill="#F8FAFC" stroke="#0284C7" strokeWidth="5" />
            <g transform={`translate(130, 95) rotate(${r2(hourDeg)})`}>
              <line x1="0" y1="0" x2="0" y2="-38" stroke="#0F172A" strokeWidth="6" strokeLinecap="round" />
            </g>
            <g transform={`translate(130, 95) rotate(${r2(minuteDeg)})`}>
              <line x1="0" y1="0" x2="0" y2="-56" stroke="#0284C7" strokeWidth="4" strokeLinecap="round" />
            </g>
            <circle cx="130" cy="95" r="6" fill="#0F172A" />

            {/* Sarkaç */}
            <g transform={`translate(130, 167) rotate(${r2(swingDeg)})`}>
              <line x1="0" y1="0" x2="0" y2="112" stroke="#D97706" strokeWidth="4" />
              <circle cx="0" cy="112" r="18" fill="#D97706" stroke="#FFFFFF" strokeWidth="2.5" />
            </g>
          </svg>
        </div>

        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={showHands}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 shadow-sm">
              <div className="text-[19px] font-black text-sky-950">Akrep ve Yelkovan</div>
              <p className="text-[16px] text-sky-900 mt-1">Sabit merkez etrafında çembersel dönme hareketi yapar.</p>
            </div>
          </CueReveal>
          <CueReveal visible={showPendulum || showVib}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 shadow-sm">
              <div className="text-[19px] font-black text-amber-950">Saat Sarkacı</div>
              <p className="text-[16px] text-amber-900 mt-1">İki denge noktası arasında gidip gelerek titreşim hareketi yapar.</p>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 28 — Genel Konu Özeti (process-flow) */
export function HhtScene28GenelOzet(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const items = [
    { label: '1. Referans Noktası', desc: 'Sabit nokta', show: hasReachedCue(props, 'Referans noktası', 0.08) },
    { label: '2. Konum (x)', desc: 'Yönlü yer', show: hasReachedCue(props, 'Konum', 0.20) },
    { label: '3. Alınan Yol', desc: 'Toplam rota (skaler)', show: hasReachedCue(props, 'Alınan yol', 0.34) },
    { label: '4. Yer Değiştirme (Δx)', desc: 'En kısa yönlü mesafe', show: hasReachedCue(props, 'Yer değiştirme', 0.48) },
    { label: '5. Sürat & Hız', desc: 'Yol/t (skaler) • Δx/t (vektör)', show: hasReachedCue(props, 'Sürat alınan yolun', 0.62) },
    { label: '6. İvme (a)', desc: 'Δv / Δt hız değişimi', show: hasReachedCue(props, 'İvme', 0.76) },
    { label: '7. Hareket Türleri', desc: 'Öteleme • Dönme • Titreşim', show: hasReachedCue(props, 'Öteleme, dönme ve titreşim', 0.86) },
  ];

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Genel Konu Özeti" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[30px] font-black text-sky-800">Hareketin 7 Temel Kavramı</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Genel Konu Özeti"
      eyebrow={EYEBROW}
      title="Genel Konu Özeti"
      tag="7 Temel Kavram"
      caption="Hareketin temel kavramları."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-4 gap-4 items-stretch overflow-hidden">
        {items.map((it) => (
          <CueReveal key={it.label} visible={it.show} className="min-h-0 flex">
            <div className="w-full min-h-0 overflow-hidden rounded-2xl bg-white border border-sky-200 shadow-sm p-4 flex flex-col justify-center">
              <div className="text-[18px] font-black text-sky-950">{it.label}</div>
              <div className="text-[15px] font-semibold text-slate-700 mt-1">{it.desc}</div>
            </div>
          </CueReveal>
        ))}
      </div>
    </HhtStage>
  );
}

/** SAHNE 29 — Çözümlü Kontrol Sorusu (knowledge-challenge) */
export function HhtScene29KontrolSorusu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const eastT = easeOutCubic(cueProgress(props, 'Doğuya 30 metre', 0.10, 0.25, 0.8));
  const westT = easeOutCubic(cueProgress(props, 'Batıya 10 metre', 0.22, 0.36, 0.8));
  const showPath = hasReachedCue(props, 'Toplam 40 metredir', 0.42);
  const showDisp = hasReachedCue(props, 'Net 20 metre ilerlemiştir', 0.58);
  const showSpeed = hasReachedCue(props, '2 metre bölü saniyedir', 0.74);
  const showVel = hasReachedCue(props, '1 metre bölü saniye doğu yönündedir', 0.88);

  useHhtSfx(showVel, props.isPlaying, 'correct', 0.16);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Çözümlü Kontrol Sorusu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-emerald-800">Yol: 40 m • Δx: 20 m Doğu</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Çözümlü Kontrol Sorusu"
      eyebrow={EYEBROW}
      title="Çözümlü Kontrol Sorusu"
      tag="30 m Doğu + 10 m Batı • 20 s"
      caption="Yol: 40 m / Yer değiştirme: 20 m doğu."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[16px] font-extrabold text-slate-800 mb-2 shrink-0">
            Önce Doğu (+30 m), Sonra Batı (−10 m) • Süre: 20 s
          </div>
          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 560 300" className="w-full h-full">
              <line x1="60" y1="210" x2="500" y2="210" stroke="#334155" strokeWidth="3.5" />
              <circle cx="100" cy="210" r="8" fill="#0F172A" />
              <text x="100" y="242" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="800">0 m</text>

              {/* Doğu 30m -> x=100..460 */}
              {eastT > 0.02 && (
                <g>
                  <line x1="100" y1="150" x2={r2(lerp(100, 460, eastT))} y2="150" stroke="#059669" strokeWidth="7" strokeLinecap="round" />
                  <text x="280" y="135" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="900">+30 m Doğu →</text>
                </g>
              )}

              {/* Batı 10m -> x=460..340 */}
              {westT > 0.02 && (
                <g>
                  <line x1="460" y1="105" x2={r2(lerp(460, 340, westT))} y2="105" stroke="#D97706" strokeWidth="7" strokeLinecap="round" />
                  <text x="400" y="88" textAnchor="middle" fill="#92400E" fontSize="15" fontWeight="900">← 10 m Batı</text>
                </g>
              )}

              {/* Net 20m yer değiştirme */}
              {showDisp && (
                <g>
                  <line x1="100" y1="55" x2="340" y2="55" stroke="#0284C7" strokeWidth="7" strokeLinecap="round" />
                  <polygon points="354,55 336,45 336,65" fill="#0284C7" />
                  <text x="220" y="38" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="900">Δx = 20 m Doğu</text>
                  <circle cx="340" cy="210" r="9" fill="#0284C7" />
                  <text x="340" y="242" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">+20 m</text>
                </g>
              )}
            </svg>
          </div>
        </div>

        <div className="col-span-6 min-h-0 grid grid-cols-2 gap-3.5 items-stretch">
          <CueReveal visible={showPath} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-emerald-50 border border-emerald-300 p-4 flex flex-col justify-center">
              <div className="text-[14px] font-extrabold uppercase text-emerald-800">1. Alınan Yol</div>
              <div className="text-[24px] font-black text-emerald-950 mt-1">30 + 10 = 40 m</div>
            </div>
          </CueReveal>
          <CueReveal visible={showDisp} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-sky-50 border border-sky-300 p-4 flex flex-col justify-center">
              <div className="text-[14px] font-extrabold uppercase text-sky-800">2. Yer Değiştirme</div>
              <div className="text-[24px] font-black text-sky-950 mt-1">30 − 10 = 20 m Doğu</div>
            </div>
          </CueReveal>
          <CueReveal visible={showSpeed} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-white border border-emerald-400 p-4 flex flex-col justify-center">
              <div className="text-[14px] font-extrabold uppercase text-emerald-700">3. Ortalama Sürat</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">40 / 20 = 2 m/s</div>
            </div>
          </CueReveal>
          <CueReveal visible={showVel} className="min-h-0 flex">
            <div className="w-full rounded-2xl bg-white border-2 border-sky-500 p-4 flex flex-col justify-center">
              <div className="text-[14px] font-extrabold uppercase text-sky-700">4. Ortalama Hız</div>
              <div className="text-[24px] font-black text-sky-950 mt-1">20 / 20 = 1 m/s Doğu</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </HhtStage>
  );
}

/** SAHNE 30 — Kapanış Etkinliği: Trafik Güvenliği (knowledge-challenge) */
export function HhtScene30KapanisTrafik(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showSingle = hasReachedCue(props, 'Anlık sürat tespiti', 0.25);
  const showAvg = hasReachedCue(props, 'Ortalama sürat tespiti', 0.38);
  const showFormula = hasReachedCue(props, 'Toplam yolun toplam zamana oranıdır', 0.52);
  const showPrompt = hasReachedCue(props, 'Kendi gerekçelerinle değerlendirmeyi unutma', 0.78);
  const carT = easeInOutCubic(cueProgress(props, 'Anlık sürat tespiti', 0.15, 0.78, 1.5));
  const timerRem = cueRemainingSec(props, 'Kendi gerekçelerinle değerlendirmeyi unutma', 0.84);

  const carX = lerp(90, 620, carT);

  if (thumbnail) {
    return (
      <HhtStage ariaLabel="Trafik Güvenliği Etkinliği" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center">
          <div className="text-[28px] font-black text-sky-800">Ortalama Sürat vs. Anlık Sürat</div>
        </div>
      </HhtStage>
    );
  }

  return (
    <HhtStage
      ariaLabel="Trafik Güvenliği Etkinliği"
      eyebrow={EYEBROW}
      title="Trafik Güvenliği: Düşün ve Değerlendir"
      tag="Kapanış Etkinliği"
      caption="Trafik güvenliği için hangi ölçüm daha anlamlı?"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="text-[15px] font-extrabold text-sky-900 mb-2 shrink-0">Otoyol Ölçüm Simülasyonu</div>
          <div className="relative flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 700 320" className="w-full h-full">
              <rect x="40" y="210" width="620" height="34" rx="8" fill="#CBD5E1" />
              <line x1="70" y1="227" x2="630" y2="227" stroke="#FFFFFF" strokeWidth="4" strokeDasharray="16 14" />

              {/* 1. Ölçüm Noktası */}
              {showSingle && (
                <g>
                  <line x1="180" y1="95" x2="180" y2="210" stroke="#D97706" strokeWidth="4" strokeDasharray="6 5" />
                  <rect x="115" y="55" width="130" height="34" rx="17" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                  <text x="180" y="77" textAnchor="middle" fill="#78350F" fontSize="14" fontWeight="900">
                    1. Nokta (Anlık)
                  </text>
                </g>
              )}

              {/* 2. Ölçüm Noktası ve Koridor */}
              {showAvg && (
                <g>
                  <line x1="540" y1="95" x2="540" y2="210" stroke="#0284C7" strokeWidth="4" strokeDasharray="6 5" />
                  <rect x="475" y="55" width="130" height="34" rx="17" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
                  <text x="540" y="77" textAnchor="middle" fill="#0C4A6E" fontSize="14" fontWeight="900">
                    2. Nokta (Koridor)
                  </text>
                  <line x1="180" y1="125" x2="540" y2="125" stroke="#0284C7" strokeWidth="4" />
                  <text x="360" y="114" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">
                    Toplam Yol / Toplam Zaman
                  </text>
                </g>
              )}

              {/* Araç */}
              <g transform={`translate(${r2(carX)}, 162)`}>
                <rect x="0" y="12" width="100" height="34" rx="10" fill="#0284C7" />
                <circle cx="22" cy="48" r="10" fill="#0F172A" />
                <circle cx="78" cy="48" r="10" fill="#0F172A" />
              </g>
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-sky-300 p-4 shadow-sm">
            <div className="flex items-center gap-2 text-[15px] font-extrabold uppercase text-sky-700">
              <HelpCircle className="w-5 h-5" />
              Değerlendirme Sorusu
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-1">
              Otoyollarda ortalama sürat tespiti mi, yoksa tek noktadaki anlık sürat tespiti mi daha etkilidir?
            </div>
          </div>

          <CueReveal visible={showFormula}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm">
              <div className="text-[17px] font-black text-sky-950">Ortalama Sürat Koridoru</div>
              <p className="text-[15px] text-sky-900 mt-1">
                İki nokta arasındaki toplam yolun toplam zamana oranını ölçer.
              </p>
            </div>
          </CueReveal>

          {showPrompt && timerRem > 0.1 && (
            <div className="flex justify-center">
              <ThinkTimerPill active={true} remainingSec={timerRem} label="Değerlendir" />
            </div>
          )}
        </div>
      </div>
    </HhtStage>
  );
}
