'use client';

import React from 'react';
import {
  clamp01,
  cueProgress,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import {
  CarbonChain,
  CinematicCameraLayer,
  DeterministicReveal,
  FEM_COLORS,
  FemPhotoCard,
  FemStage,
  FlowArrow,
  MoleculePill,
  ParallaxDepthLayer,
  r2,
  SceneRevealMask,
} from './shared';

/** SAHNE 01 — MERAK KANCASI */
export function FemScene01MerakKancasi(props: PreviewSceneProps) {
  const { thumbnail, progress } = props;
  const bubbleT = cueProgress(props, 'oksijen olmasa bile', 0.28, 0.92, 2.2);
  const answerCue = cueProgress(props, 'fermantasyonda', 0.62, 0.95, 0.9);

  const bubbles = [
    { cx: 120, r: 16, base: 330, speed: 1.0 },
    { cx: 210, r: 12, base: 345, speed: 1.25 },
    { cx: 295, r: 18, base: 335, speed: 0.9 },
    { cx: 380, r: 13, base: 350, speed: 1.15 },
    { cx: 165, r: 10, base: 355, speed: 1.35 },
  ];

  return (
    <FemStage
      ariaLabel="Fermantasyon ve Enerji-Metabolizma merak kancası"
      title="Fermantasyon ve Enerji-Metabolizma"
      rightTag="15. Hafta · Enerji"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 flex flex-col">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[16px] font-extrabold">
              Günlük Yaşam Gizemi
            </span>
            <span className="text-[16px] font-bold text-slate-600">Gözenekli Hamur</span>
          </div>
          <div className="relative flex-1 min-h-0 rounded-xl overflow-hidden bg-slate-100">
            <CinematicCameraLayer
              progress={progress}
              preset="zoom-in"
              zoomFrom={1.0}
              zoomTo={1.08}
            >
              <img
                src={videoAssetUrl('fermantasyon-ve-enerji-metabolizma-iliskisi/bread-dough.jpg')}
                alt="Kabaran ekmek hamurları"
                className="w-full h-full object-contain rounded-lg"
              />
            </CinematicCameraLayer>
          </div>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <ParallaxDepthLayer depth={0.3} progress={progress} travelX={10} travelY={6}>
            <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
              <div className="text-[22px] font-black text-slate-900 mb-2">
                Oksijen olmadan enerji nasıl üretilir?
              </div>
              <svg viewBox="0 0 500 220" className="w-full h-[200px]">
                <rect x="16" y="12" width="468" height="196" rx="20" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="2.5" />
                <text x="250" y="42" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="900">
                  Kapalı Kapta Maya Hücreleri
                </text>
                {bubbles.map((b, i) => {
                  const travel = clamp01(bubbleT * b.speed);
                  const cy = r2(lerp(134, 72 + (i % 2) * 14, travel));
                  return (
                    <g key={i} opacity={r2(Math.max(0.45, travel))}>
                      <circle cx={b.cx} cy={cy} r={b.r} fill="#CCFBF1" stroke="#0D9488" strokeWidth="2.5" />
                      <text x={b.cx} y={cy + 4} textAnchor="middle" fill="#0F766E" fontSize="11" fontWeight="900">
                        CO₂
                      </text>
                    </g>
                  );
                })}
                <rect x="44" y="160" width="412" height="32" rx="16" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
                <text x="250" y="182" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="800">
                  Şeker + Maya → Gaz Çıkışı + ATP
                </text>
              </svg>
            </div>
          </ParallaxDepthLayer>

          <DeterministicReveal t={answerCue}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 px-6 py-4 text-center shadow-sm">
              <div className="text-[20px] font-black text-teal-950">
                Cevap: Fermantasyon ve Enerji Dengesi
              </div>
            </div>
          </DeterministicReveal>
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 02 — FERMANTASYONUN TEMEL MANTIĞI */
export function FemScene02FermantasyonMantigi(props: PreviewSceneProps) {
  const { thumbnail, progress } = props;
  const noEts = hasReachedCue(props, 'elektron taşıma sistemi çalışamaz', 0.14);
  const transferT = easeInOutCubic(cueProgress(props, 'NADH molekülünü yükseltger', 0.35, 0.72, 1.4));
  const regenT = cueProgress(props, 'NAD artı yeniden oluşur', 0.68, 0.96, 1.0);

  return (
    <FemStage
      ariaLabel="Fermantasyonun temel mantığı"
      title="Fermantasyonun Temel Mantığı"
      rightTag="Sitoplazma · ETS Yok"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 overflow-hidden">
          <CinematicCameraLayer progress={progress} preset="pan-right" zoomFrom={1.0} zoomTo={1.03} panXFrom={10} panXTo={-10}>
            <svg viewBox="0 0 1120 330" className="w-full h-full">
              <rect x="20" y="16" width="1080" height="298" rx="28" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
              <text x="54" y="54" fill="#92400E" fontSize="19" fontWeight="900">
                SİTOPLAZMA {noEts ? '· ETS ÇALIŞMAZ (O₂ YOK)' : ''}
              </text>

              <MoleculePill cx={190} cy={145} text="Glikoz → 2 Piruvat" bg="#CCFBF1" border="#0D9488" width={235} height={52} fontSize={20} />
              <FlowArrow x1={314} y1={145} x2={446} y2={145} t={Math.max(0.4, transferT)} color={FEM_COLORS.amber} strokeWidth={4.5} />

              <MoleculePill cx={560} cy={145} text="NADH (e⁻ + H⁺)" bg="#E0F2FE" border="#0284C7" width={215} height={52} fontSize={20} />
              <FlowArrow x1={674} y1={145} x2={796} y2={145} t={transferT} color={FEM_COLORS.sky} strokeWidth={4.5} />

              <MoleculePill cx={925} cy={145} text="Organik Son Ürün" bg="#FEF3C7" border="#D97706" width={230} height={52} fontSize={20} />

              {/* NAD+ regeneration loop */}
              <path
                d="M 560 180 C 560 262, 190 262, 190 180"
                fill="none"
                stroke={regenT > 0.2 ? '#059669' : '#CBD5E1'}
                strokeWidth="4.5"
                strokeDasharray="10 7"
              />
              <MoleculePill
                cx={375}
                cy={258}
                text="NAD⁺ Yenilenir → Glikoliz Sürer"
                bg={regenT > 0.2 ? '#D1FAE5' : '#F1F5F9'}
                border={regenT > 0.2 ? '#059669' : '#94A3B8'}
                width={390}
                height={46}
                fontSize={19}
              />

              {/* Net 2 ATP badge */}
              <MoleculePill
                cx={925}
                cy={258}
                text="Net Kazanç: 2 ATP"
                bg="#ECFDF5"
                border="#059669"
                width={230}
                height={46}
                fontSize={19}
                opacity={Math.max(0.35, transferT)}
              />
            </svg>
          </CinematicCameraLayer>
        </div>

        <DeterministicReveal t={regenT}>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-3.5 text-center text-[21px] font-black text-amber-950 shrink-0">
            TEMEL AMAÇ: NAD⁺ YENİLEYEREK GLİKOLİZİ SÜRDÜRMEK
          </div>
        </DeterministicReveal>
      </div>
    </FemStage>
  );
}

/** SAHNE 03 — ETİL ALKOL FERMANTASYONU MEKANİZMASI */
export function FemScene03EtilAlkolMekanizma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const co2T = easeOutCubic(cueProgress(props, 'bir karbondioksit gazı ayrılır', 0.25, 0.58, 1.2));
  const acetT = cueProgress(props, 'asetaldehit oluşur', 0.45, 0.72, 0.8);
  const ethT = easeOutBack(cueProgress(props, 'etil alkole dönüştürür', 0.68, 0.96, 1.1));

  return (
    <FemStage
      ariaLabel="Etil alkol fermantasyonu mekanizması"
      title="Etil Alkol Fermantasyonu"
      rightTag="Maya Mantarı & Karbon Akışı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <div className="col-span-4 min-h-0 overflow-hidden">
          <FemPhotoCard
            src="yeast-microscopy.jpg"
            alt="Maya mantarı faz kontrast mikroskop görüntüsü"
            label="Maya Mantarı (100x)"
            sublabel="Saccharomyces cerevisiae"
            accentColor={FEM_COLORS.amber}
            imgHeightClass="h-[310px]"
            className="h-full"
          />
        </div>

        <div className="col-span-8 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 overflow-hidden">
          <SceneRevealMask progress={Math.max(0.55, props.progress * 1.4)} mode="wipe-right" className="w-full h-full">
            <svg viewBox="0 0 740 420" className="w-full h-full">
              <CarbonChain cx={115} cy={185} count={3} color={FEM_COLORS.sky} label="3C Piruvat" spacing={32} radius={15} />
              <FlowArrow x1={180} y1={185} x2={280} y2={185} t={Math.max(0.35, co2T)} color={FEM_COLORS.amber} />

              <MoleculePill
                cx={230}
                cy={r2(lerp(165, 76, co2T))}
                text="CO₂ ↑"
                bg="#FFE4E6"
                border="#E11D48"
                width={108}
                height={40}
                fontSize={19}
                opacity={co2T}
              />

              <g opacity={r2(Math.max(0.28, acetT))}>
                <CarbonChain cx={375} cy={185} count={2} color={FEM_COLORS.amber} label="2C Asetaldehit" spacing={34} radius={15} />
              </g>

              <FlowArrow x1={445} y1={185} x2={545} y2={185} t={ethT} color={FEM_COLORS.emerald} />
              <MoleculePill
                cx={495}
                cy={96}
                text="NADH → NAD⁺"
                bg="#E0F2FE"
                border="#0284C7"
                width={175}
                height={38}
                fontSize={18}
                opacity={ethT}
              />

              <g opacity={r2(Math.max(0.25, ethT))}>
                <CarbonChain cx={635} cy={185} count={2} color={FEM_COLORS.emerald} label="2C Etil Alkol" spacing={34} radius={15} />
              </g>

              <g transform="translate(370, 355)">
                <rect x="-335" y="-26" width="670" height="52" rx="26" fill="#0F172A" />
                <text x="0" y="7" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
                  3C PİRUVAT → 2C ASETALDEHİT + CO₂ → 2C ETİL ALKOL
                </text>
              </g>
            </svg>
          </SceneRevealMask>
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 04 — ETİL ALKOL FERMANTASYONU ÖRNEKLER */
export function FemScene04EtilAlkolOrnekler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const seedT = cueProgress(props, 'bitki tohumları', 0.34, 0.56, 0.7);
  const breadT = cueProgress(props, 'Ekmek hamurundaki', 0.66, 0.88, 0.7);

  return (
    <FemStage
      ariaLabel="Etil alkol fermantasyonu örnekleri"
      title="Etil Alkol Fermantasyonu: Örnekler"
      rightTag="Canlılar ve Günlük Hayat"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <div className="min-h-0 h-full">
          <FemPhotoCard
            src="yeast-sem.jpg"
            alt="Maya mantarı elektron mikroskobu görüntüsü"
            label="Maya Mantarları"
            sublabel="Tomurcuklanan hücreler CO₂ gazı üretir."
            accentColor={FEM_COLORS.amber}
            imgHeightClass="h-[250px]"
            className="h-full"
          />
        </div>

        <DeterministicReveal t={seedT} className="min-h-0 h-full">
          <FemPhotoCard
            src="plant-seed.jpg"
            alt="Çimlenen bitki tohumları"
            label="Bitki Tohumları"
            sublabel="Toprakta O₂ azalınca geçici olarak yapar."
            accentColor={FEM_COLORS.emerald}
            imgHeightClass="h-[250px]"
            className="h-full"
          />
        </DeterministicReveal>

        <DeterministicReveal t={breadT} className="min-h-0 h-full">
          <FemPhotoCard
            src="bread-dough.jpg"
            alt="Kabaran ekmek hamurları"
            label="Ekmek Hamuru"
            sublabel="Biriken CO₂ gözenek ve kabarma sağlar."
            accentColor={FEM_COLORS.sky}
            imgHeightClass="h-[250px]"
            className="h-full"
          />
        </DeterministicReveal>
      </div>
    </FemStage>
  );
}

/** SAHNE 05 — FERMANTASYON DENEYİ DÜZENEĞİ (BİY.10.1.9) */
export function FemScene05DeneyDuzenegi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ctrlT = cueProgress(props, 'Kontrol şişesine', 0.36, 0.56, 0.7);
  const inflateT = easeOutCubic(cueProgress(props, 'balon karbondioksit gazıyla hızla şişerken', 0.58, 0.96, 1.8));

  const expRx = r2(lerp(22, 66, inflateT));
  const expRy = r2(lerp(28, 82, inflateT));
  const expCy = r2(lerp(132, 78, inflateT));

  return (
    <FemStage
      ariaLabel="Fermantasyon deneyi tasarımı"
      title="Fermantasyon Deneyi Tasarımı"
      rightTag="BİY.10.1.9 · Kontrol Grubu"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Deney Grubu */}
        <div className="col-span-6 min-h-0 rounded-2xl bg-white/95 border-2 border-teal-500 shadow-sm p-4 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[16px] font-extrabold">
              Deney Grubu
            </span>
            <span className="text-[16px] font-bold text-teal-800">Ilık Su + Maya + Şeker</span>
          </div>
          <svg viewBox="0 0 480 340" className="w-full flex-1 min-h-0">
            {/* Balloon inflating */}
            <ellipse cx="240" cy={expCy} rx={expRx} ry={expRy} fill="#5EEAD4" stroke="#0F766E" strokeWidth="3.5" />
            {inflateT > 0.25 && (
              <text x="240" y={expCy + 6} textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">
                CO₂
              </text>
            )}
            {/* Flask */}
            <path
              d="M 216 156 L 264 156 L 264 196 L 330 302 Q 338 318 318 318 L 162 318 Q 142 318 150 302 L 216 196 Z"
              fill="#F8FAFC"
              stroke="#334155"
              strokeWidth="4"
              strokeLinejoin="round"
            />
            {/* Liquid inside */}
            <path
              d="M 188 242 L 292 242 L 326 298 Q 332 312 315 312 L 165 312 Q 148 312 154 298 Z"
              fill="#FEF3C7"
              stroke="#D97706"
              strokeWidth="2"
            />
            {/* Bubbles rising */}
            {[205, 232, 260, 278].map((bx, idx) => {
              const by = r2(lerp(296, 198, clamp01(inflateT * (0.9 + idx * 0.12))));
              return (
                <circle
                  key={bx}
                  cx={bx}
                  cy={by}
                  r={6 + (idx % 2) * 2}
                  fill="#0D9488"
                  opacity={r2(Math.max(0.25, inflateT))}
                />
              );
            })}
            <text x="240" y="286" textAnchor="middle" fill="#92400E" fontSize="18" fontWeight="900">
              Maya + Şeker
            </text>
          </svg>
        </div>

        {/* Kontrol Grubu */}
        <DeterministicReveal t={Math.max(0.35, ctrlT)} className="col-span-6 min-h-0 h-full">
          <div className="h-full rounded-2xl bg-white/95 border border-slate-300 shadow-sm p-4 flex flex-col overflow-hidden">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="px-3 py-1 rounded-full bg-slate-200 text-slate-900 text-[16px] font-extrabold">
                Kontrol Grubu
              </span>
              <span className="text-[16px] font-bold text-slate-600">Ilık Su + Maya (Şeker Yok)</span>
            </div>
            <svg viewBox="0 0 480 340" className="w-full flex-1 min-h-0">
              {/* Deflated balloon */}
              <ellipse cx="240" cy="144" rx="20" ry="18" fill="#CBD5E1" stroke="#64748B" strokeWidth="3" />
              <text x="240" y="102" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="800">
                Gaz Çıkışı Yok
              </text>
              {/* Flask */}
              <path
                d="M 216 156 L 264 156 L 264 196 L 330 302 Q 338 318 318 318 L 162 318 Q 142 318 150 302 L 216 196 Z"
                fill="#F8FAFC"
                stroke="#334155"
                strokeWidth="4"
                strokeLinejoin="round"
              />
              {/* Liquid */}
              <path
                d="M 188 242 L 292 242 L 326 298 Q 332 312 315 312 L 165 312 Q 148 312 154 298 Z"
                fill="#E0F2FE"
                stroke="#0284C7"
                strokeWidth="2"
              />
              <text x="240" y="286" textAnchor="middle" fill="#0C4A6E" fontSize="18" fontWeight="900">
                Yalnızca Maya
              </text>
            </svg>
          </div>
        </DeterministicReveal>
      </div>
    </FemStage>
  );
}

/** SAHNE 06 — DENEY DEĞİŞKENLERİ */
export function FemScene06DeneyDegiskenleri(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const depT = cueProgress(props, 'bağımlı değişkendir', 0.36, 0.58, 0.7);
  const ctrlT = cueProgress(props, 'kontrollü değişkenlerdir', 0.68, 0.92, 0.7);

  return (
    <FemStage
      ariaLabel="Deney değişkenleri"
      title="Deney Değişkenlerini Belirleyelim"
      rightTag="Bilimsel Yöntem"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5">
          {/* Bağımsız */}
          <div className="rounded-2xl bg-white/95 border-2 border-violet-500 shadow-sm p-6 flex flex-col gap-3 min-h-0 overflow-hidden">
            <span className="self-start px-3.5 py-1 rounded-full bg-violet-100 text-violet-900 text-[16px] font-extrabold">
              Bağımsız Değişken
            </span>
            <div className="text-[28px] font-black text-slate-900">Şeker Varlığı</div>
            <div className="text-[19px] font-semibold text-slate-700 leading-snug">
              Deneyde araştırmacının bilinçli olarak değiştirdiği etkendir.
            </div>
          </div>

          {/* Bağımlı */}
          <DeterministicReveal t={depT} className="min-h-0 h-full">
            <div className="h-full rounded-2xl bg-white/95 border-2 border-teal-500 shadow-sm p-6 flex flex-col gap-3 overflow-hidden">
              <span className="self-start px-3.5 py-1 rounded-full bg-teal-100 text-teal-900 text-[16px] font-extrabold">
                Bağımlı Değişken
              </span>
              <div className="text-[28px] font-black text-slate-900">CO₂ &amp; Balon Hacmi</div>
              <div className="text-[19px] font-semibold text-slate-700 leading-snug">
                Bağımsız değişkene bağlı olarak ölçülen sonuçtur.
              </div>
            </div>
          </DeterministicReveal>

          {/* Kontrollü */}
          <DeterministicReveal t={ctrlT} className="min-h-0 h-full">
            <div className="h-full rounded-2xl bg-white/95 border-2 border-amber-500 shadow-sm p-6 flex flex-col gap-3 overflow-hidden">
              <span className="self-start px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[16px] font-extrabold">
                Kontrollü Değişken
              </span>
              <div className="text-[28px] font-black text-slate-900">Sabit Koşullar</div>
              <div className="text-[19px] font-semibold text-slate-700 leading-snug">
                Sıcaklık, su miktarı ve maya miktarı her iki kapta eşittir.
              </div>
            </div>
          </DeterministicReveal>
        </div>

        <svg viewBox="0 0 1120 90" className="w-full h-[80px]">
          <MoleculePill cx={185} cy={45} text="Değiştirilen: Şeker" bg="#EDE9FE" border="#7C3AED" width={260} height={46} />
          <FlowArrow x1={325} y1={45} x2={420} y2={45} t={Math.max(0.35, depT)} color={FEM_COLORS.violet} />
          <MoleculePill cx={560} cy={45} text="Ölçülen: Balon Hacmi" bg="#CCFBF1" border="#0D9488" width={265} height={46} opacity={Math.max(0.3, depT)} />
          <FlowArrow x1={700} y1={45} x2={795} y2={45} t={ctrlT} color={FEM_COLORS.amber} />
          <MoleculePill cx={935} cy={45} text="Eşit: Isı · Su · Maya" bg="#FEF3C7" border="#D97706" width={260} height={46} opacity={Math.max(0.3, ctrlT)} />
        </svg>
      </div>
    </FemStage>
  );
}
