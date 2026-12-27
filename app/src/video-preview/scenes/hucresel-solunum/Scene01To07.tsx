'use client';

import React from 'react';
import {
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
  BIO_COLORS,
  BioStage,
  CarbonChain,
  CueReveal,
  FlowArrow,
  MitochondrionVector,
  MoleculePill,
  r2,
} from './shared';

/** SAHNE 01 — ENERJİ NEREDEN GELİYOR? */
export function HsScene01EnerjiNeredenGeliyor(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const zoomT = easeInOutCubic(cueProgress(props, 'yediğimiz besinler', 0.25, 0.55, 1.8));
  const mitoT = easeOutCubic(cueProgress(props, 'hücrenin kullanabileceği', 0.48, 0.72, 1.4));
  const atpT = easeOutBack(cueProgress(props, 'hücresel solunumda', 0.72, 0.94, 1.2));
  const showBanner = hasReachedCue(props, 'hücresel solunumda', 0.72);

  if (thumbnail) {
    return (
      <BioStage ariaLabel="Hücresel Solunum açılış" thumbnail>
        <div className="absolute inset-0 flex items-center justify-center p-8">
          <img
            src={videoAssetUrl('hucresel-solunum/eukaryotic-cell.jpg')}
            alt="Ökaryot hücre"
            className="w-full h-full object-contain rounded-2xl"
          />
        </div>
      </BioStage>
    );
  }

  const cellScale = r2(lerp(1, 1.28, zoomT));

  return (
    <BioStage
      ariaLabel="Hücresel Solunum giriş sahnesi"
      eyebrow="10. Sınıf · Biyoloji · Enerji"
      title="HÜCRESEL SOLUNUM"
      rightTag="Besinlerden ATP'ye enerji dönüşümü"
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-center min-h-0 overflow-hidden">
        {/* Sol: Gerçek Ökaryot Hücre Mikroskop Görüntüsü + Yakınlaşma */}
        <div className="col-span-6 h-full min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 flex flex-col overflow-hidden">
          <div className="flex items-center justify-between mb-2 shrink-0">
            <span className="px-3 py-1 rounded-full bg-teal-100 text-teal-900 text-[13px] font-extrabold">
              Ökaryot Hücre (Floresan Mikroskop)
            </span>
            <span className="text-[13px] font-bold text-slate-500">Kırmızı: Mitokondriler</span>
          </div>
          <div className="w-full flex-1 min-h-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
            <img
              src={videoAssetUrl('hucresel-solunum/eukaryotic-cell.jpg')}
              alt="Ökaryot hücre floresan mikroskop görüntüsü"
              className="w-full h-full object-contain transition-transform duration-300"
              style={{ transform: `scale(${cellScale})` }}
            />
          </div>
        </div>

        {/* Sağ: Mitokondri Yakınlaşması ve ATP Enerji Dönüşümü */}
        <div className="col-span-6 h-full min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
            <div className="text-[18px] font-extrabold text-slate-900 mb-2">
              Besinler hücrenin kullanabileceği enerjiye nasıl dönüşür?
            </div>
            <svg viewBox="0 0 540 220" className="w-full h-[210px]">
              <MitochondrionVector cx={270} cy={112} scale={r2(lerp(0.88, 1.0, mitoT))} highlightMatrix={mitoT > 0.3} />
              {atpT > 0.05 && (
                <>
                  <MoleculePill cx={r2(lerp(270, 95, atpT))} cy={r2(lerp(112, 42, atpT))} text="ATP" bg="#D1FAE5" border="#059669" width={82} height={32} opacity={atpT} />
                  <MoleculePill cx={r2(lerp(270, 445, atpT))} cy={r2(lerp(112, 44, atpT))} text="ATP" bg="#D1FAE5" border="#059669" width={82} height={32} opacity={atpT} />
                  <MoleculePill cx={r2(lerp(270, 440, atpT))} cy={r2(lerp(112, 180, atpT))} text="ATP" bg="#D1FAE5" border="#059669" width={82} height={32} opacity={atpT} />
                </>
              )}
            </svg>
          </div>

          <CueReveal visible={showBanner}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 px-5 py-3 shadow-sm">
              <div className="text-[19px] font-black text-teal-950">
                Cevap: Hücresel Solunum
              </div>
              <div className="text-[15px] font-semibold text-teal-800">
                Organik besinlerdeki kimyasal bağ enerjisi ATP&apos;ye aktarılır.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 02 — OKSİJENLİ SOLUNUMUN GENEL MODELİ */
export function HsScene02OksijenliSolunumGenelModel(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'glikoliz', 0.52);
  const s2 = hasReachedCue(props, 'Krebs döngüsü', 0.68);
  const s3 = hasReachedCue(props, 'elektron taşıma sistemidir', 0.84);

  const a1 = easeOutCubic(cueProgress(props, 'üç ana evreden', 0.25, 0.5, 1.0));
  const a2 = easeOutCubic(cueProgress(props, 'glikoliz', 0.5, 0.68, 0.8));
  const a3 = easeOutCubic(cueProgress(props, 'Krebs döngüsü', 0.66, 0.84, 0.8));

  return (
    <BioStage
      ariaLabel="Oksijenli solunumun genel modeli"
      title="Oksijenli Solunumun Genel Modeli"
      rightTag="3 Temel Evre"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 1120 340" className="w-full h-full">
            {/* Girenler */}
            <g transform="translate(120, 170)">
              <rect x="-95" y="-85" width="190" height="170" rx="20" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.5" />
              <text x="0" y="-50" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="800">GİRENLER</text>
              <MoleculePill cx={0} cy={-8} text="Glikoz (C₆H₁₂O₆)" bg="#CCFBF1" border="#0D9488" width={166} height={36} />
              <MoleculePill cx={0} cy={44} text="6 O₂" bg="#E0F2FE" border="#0284C7" width={110} height={36} />
            </g>

            <FlowArrow x1={222} y1={170} x2={298} y2={170} t={Math.max(0.35, a1)} color={BIO_COLORS.teal} />

            {/* 1. Glikoliz */}
            <g transform="translate(410, 170)" opacity={s1 ? 1 : 0.25}>
              <rect x="-105" y="-75" width="210" height="150" rx="20" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
              <text x="0" y="-36" textAnchor="middle" fill="#047857" fontSize="14" fontWeight="800">1. EVRE</text>
              <text x="0" y="-4" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="900">Glikoliz</text>
              <text x="0" y="32" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">Sitoplazma</text>
            </g>

            <FlowArrow x1={522} y1={170} x2={582} y2={170} t={a2} color={BIO_COLORS.sky} />

            {/* 2. Krebs Döngüsü */}
            <g transform="translate(695, 170)" opacity={s2 ? 1 : 0.2}>
              <rect x="-105" y="-75" width="210" height="150" rx="20" fill="#EFF6FF" stroke="#0284C7" strokeWidth="3" />
              <text x="0" y="-36" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="800">2. EVRE</text>
              <text x="0" y="-4" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Krebs Döngüsü</text>
              <text x="0" y="32" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">Mitokondri Matriksi</text>
            </g>

            <FlowArrow x1={807} y1={170} x2={867} y2={170} t={a3} color={BIO_COLORS.amber} />

            {/* 3. ETS */}
            <g transform="translate(980, 170)" opacity={s3 ? 1 : 0.2}>
              <rect x="-105" y="-75" width="210" height="150" rx="20" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
              <text x="0" y="-36" textAnchor="middle" fill="#B45309" fontSize="14" fontWeight="800">3. EVRE</text>
              <text x="0" y="-4" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="900">ETS</text>
              <text x="0" y="32" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">Krista Zarı</text>
            </g>
          </svg>
        </div>

        {/* Tepkime Denklemi (Girenler baştan, ürünler ETS ile açılır) */}
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm px-6 py-4 flex items-center justify-center gap-3 text-[22px] font-black text-slate-900 shrink-0">
          <span className="px-3 py-1 rounded-lg bg-teal-50 text-teal-900 border border-teal-200">
            C₆H₁₂O₆ + 6O₂
          </span>
          <span className="text-slate-400">→</span>
          <span
            className={`px-3 py-1 rounded-lg border transition-opacity duration-500 ${
              s3 ? 'opacity-100 bg-emerald-50 text-emerald-900 border-emerald-300' : 'opacity-25 bg-slate-100 text-slate-500 border-slate-200'
            }`}
          >
            6CO₂ + 6H₂O + ATP + ısı
          </span>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 03 — GLİKOLİZ: GLİKOZUN PARÇALANMASI */
export function HsScene03GlikolizParcalanma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const splitT = easeInOutCubic(cueProgress(props, 'üç karbonlu piruvat', 0.42, 0.72, 1.4));
  const showCommon = hasReachedCue(props, 'tüm canlılarda ortak', 0.74);

  const offset = r2(lerp(0, 175, splitT));

  return (
    <BioStage
      ariaLabel="Glikolizde glikozun parçalanması"
      title="Glikoliz: Glikozun Parçalanması"
      rightTag="Sitoplazma"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 relative overflow-hidden">
          <svg viewBox="0 0 1120 350" className="w-full h-full">
            {/* Hücre zarı ve sitoplazma arka planı */}
            <rect x="20" y="15" width="1080" height="320" rx="28" fill="#F0FDFA" stroke="#0D9488" strokeWidth="4" strokeDasharray="12 6" />
            <text x="54" y="52" fill="#0F766E" fontSize="16" fontWeight="800">HÜCRE SİTOPLAZMASI</text>

            {/* Başlangıç 6C Glikoz -> bölünme */}
            {splitT < 0.25 && (
              <CarbonChain
                cx={560}
                cy={165}
                count={6}
                color={BIO_COLORS.teal}
                label="6C Glikoz"
                sublabel="Altı karbonlu molekül"
                spacing={36}
                radius={16}
                opacity={r2(1 - splitT * 3)}
              />
            )}

            {/* Bölünen iki adet 3C Piruvat */}
            {splitT >= 0.1 && (
              <>
                <CarbonChain
                  cx={560 - offset}
                  cy={165}
                  count={3}
                  color={BIO_COLORS.sky}
                  label="3C Piruvat"
                  spacing={34}
                  radius={15}
                  opacity={r2(Math.min(1, splitT * 1.4))}
                />
                <CarbonChain
                  cx={560 + offset}
                  cy={165}
                  count={3}
                  color={BIO_COLORS.sky}
                  label="3C Piruvat"
                  spacing={34}
                  radius={15}
                  opacity={r2(Math.min(1, splitT * 1.4))}
                />
              </>
            )}

            {/* Vurgu bandı */}
            <g transform="translate(560, 290)">
              <rect x="-195" y="-22" width="390" height="44" rx="22" fill="#0F172A" />
              <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
                6C Glikoz → 2 × 3C Piruvat
              </text>
            </g>
          </svg>
        </div>

        <CueReveal visible={showCommon}>
          <div className="rounded-2xl bg-teal-50 border border-teal-300 px-6 py-3 text-center text-[18px] font-extrabold text-teal-950">
            Bu evre tüm canlılarda (prokaryot ve ökaryot) sitoplazmada ortak olarak gerçekleşir.
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 04 — GLİKOLİZDE ATP HARCANMASI */
export function HsScene04GlikolizAtpHarcanmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const spendT = easeInOutCubic(cueProgress(props, 'başlangıçta iki ATP', 0.28, 0.65, 1.4));
  const investDone = hasReachedCue(props, 'enerji yatırımı yapar', 0.68);

  return (
    <BioStage
      ariaLabel="Glikolizde ATP harcanması"
      title="Glikolizde ATP Harcanması"
      rightTag="Enerji Yatırımı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 350" className="w-full h-full">
            {/* Glikoz */}
            <CarbonChain cx={560} cy={175} count={6} color={BIO_COLORS.teal} label="6C Glikoz (Aktifleştirilir)" spacing={36} radius={16} />

            {/* Sol ve sağdan gelen 2 ATP -> ADP */}
            <MoleculePill
              cx={r2(lerp(240, 410, spendT))}
              cy={105}
              text={spendT > 0.72 ? 'ADP + P' : 'ATP'}
              bg={spendT > 0.72 ? '#F1F5F9' : '#FEF3C7'}
              border={spendT > 0.72 ? '#64748B' : '#D97706'}
              width={118}
              height={38}
            />
            <MoleculePill
              cx={r2(lerp(880, 710, spendT))}
              cy={105}
              text={spendT > 0.72 ? 'ADP + P' : 'ATP'}
              bg={spendT > 0.72 ? '#F1F5F9' : '#FEF3C7'}
              border={spendT > 0.72 ? '#64748B' : '#D97706'}
              width={118}
              height={38}
            />

            <FlowArrow x1={320} y1={130} x2={445} y2={160} t={spendT} color={BIO_COLORS.amber} />
            <FlowArrow x1={800} y1={130} x2={675} y2={160} t={spendT} color={BIO_COLORS.amber} />

            <g transform="translate(560, 290)">
              <rect x="-150" y="-22" width="300" height="44" rx="22" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
              <text x="0" y="6" textAnchor="middle" fill="#92400E" fontSize="19" fontWeight="900">
                2 ATP HARCANIR
              </text>
            </g>
          </svg>
        </div>

        <CueReveal visible={investDone}>
          <div className="rounded-2xl bg-amber-50 border border-amber-300 px-6 py-3 text-center text-[18px] font-extrabold text-amber-950">
            Hücre, tepkimenin başlayabilmesi için önce 2 ATP enerji yatırımı yapar.
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 05 — GLİKOLİZDE ATP KAZANCI */
export function HsScene05GlikolizAtpKazanci(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showGross = hasReachedCue(props, 'dört ATP sentezlenir', 0.15);
  const showSpent = hasReachedCue(props, 'iki ATP harcanmıştı', 0.45);
  const showNet = hasReachedCue(props, 'net ATP kazancı ikidir', 0.72);

  return (
    <BioStage
      ariaLabel="Glikolizde net ATP kazancı"
      title="Glikolizde ATP Kazancı"
      rightTag="Brüt vs Net"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 gap-6 items-center">
        {/* 1. Brüt 4 ATP */}
        <div className="rounded-2xl bg-white/95 border-2 border-emerald-400 shadow-sm p-6 flex flex-col items-center gap-4">
          <div className="text-[15px] font-extrabold uppercase tracking-wider text-emerald-700">Brüt Üretim</div>
          <div className="grid grid-cols-2 gap-3">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className={`px-4 py-2 rounded-xl bg-emerald-100 border border-emerald-400 text-[18px] font-black text-emerald-950 transition-all duration-300 ${
                  showGross ? 'opacity-100 scale-100' : 'opacity-25 scale-95'
                }`}
              >
                ATP
              </div>
            ))}
          </div>
          <div className="text-[22px] font-black text-slate-900">4 ATP üretilir</div>
        </div>

        {/* 2. Harcanan 2 ATP */}
        <CueReveal visible={showSpent}>
          <div className="rounded-2xl bg-white/95 border-2 border-amber-400 shadow-sm p-6 flex flex-col items-center gap-4">
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-amber-700">Başlangıç Yatırımı</div>
            <div className="flex gap-3">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="px-4 py-2 rounded-xl bg-amber-100 border border-amber-400 text-[18px] font-black text-amber-950 line-through"
                >
                  ATP
                </div>
              ))}
            </div>
            <div className="text-[22px] font-black text-slate-900">− 2 ATP harcanır</div>
          </div>
        </CueReveal>

        {/* 3. Net 2 ATP */}
        <CueReveal visible={showNet}>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-600 shadow-md p-6 flex flex-col items-center gap-4">
            <div className="text-[15px] font-extrabold uppercase tracking-wider text-emerald-800">Sonuç</div>
            <div className="flex gap-3">
              {[1, 2].map((i) => (
                <div
                  key={i}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 text-[20px] font-black text-white shadow-sm"
                >
                  ATP
                </div>
              ))}
            </div>
            <div className="text-[22px] font-black text-emerald-950">NET KAZANÇ: 2 ATP</div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 06 — GLİKOLİZDE NADH OLUŞUMU */
export function HsScene06GlikolizNadhOlusumu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const transferT = easeInOutCubic(cueProgress(props, 'elektron ve hidrojen alarak', 0.35, 0.72, 1.4));
  const moveT = easeOutCubic(cueProgress(props, 'sonraki aşamalarda', 0.72, 0.98, 1.0));

  const isReduced = transferT > 0.65;
  const carrierX = r2(lerp(640, 920, moveT));

  return (
    <BioStage
      ariaLabel="Glikolizde NADH oluşumu"
      title="Glikolizde NADH Oluşumu"
      rightTag="Elektron Taşıyıcı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Sol: Elektron ve H+ kaynağı */}
          <g transform="translate(180, 190)">
            <rect x="-110" y="-65" width="220" height="130" rx="20" fill="#F0FDFA" stroke="#0D9488" strokeWidth="2.5" />
            <text x="0" y="-15" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Glikoliz Tepkimeleri</text>
            <text x="0" y="20" textAnchor="middle" fill="#0F766E" fontSize="16" fontWeight="700">4e⁻ + 4H⁺ açığa çıkar</text>
          </g>

          <FlowArrow x1={300} y1={190} x2={520} y2={190} t={transferT} color={BIO_COLORS.sky} />

          {/* Orta -> Sağ: 2 NAD+ -> 2 NADH */}
          <g transform={`translate(${carrierX}, 190)`}>
            <rect
              x="-115"
              y="-65"
              width="230"
              height="130"
              rx="22"
              fill={isReduced ? '#E0F2FE' : '#F8FAFC'}
              stroke={isReduced ? '#0284C7' : '#94A3B8'}
              strokeWidth="3"
            />
            <text x="0" y="-10" textAnchor="middle" fill="#0F172A" fontSize="26" fontWeight="900">
              {isReduced ? '2 NADH' : '2 NAD⁺'}
            </text>
            <text x="0" y="26" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="700">
              {isReduced ? 'İndirgendi · Enerji Yüklü' : 'Elektron Alıcı Koenzim'}
            </text>
          </g>

          {moveT > 0.1 && (
            <FlowArrow x1={765} y1={190} x2={1055} y2={190} t={moveT} color={BIO_COLORS.emerald} dashed />
          )}

          <g transform="translate(560, 330)">
            <rect x="-240" y="-22" width="480" height="44" rx="22" fill="#0F172A" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
              2 NAD⁺ + 4e⁻ + 4H⁺ → 2 NADH + 2H⁺
            </text>
          </g>
        </svg>
      </div>
    </BioStage>
  );
}

/** SAHNE 07 — PİRUVAT OKSİDASYONU */
export function HsScene07PiruvatOksidasyonu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const enterT = easeInOutCubic(cueProgress(props, 'mitokondri matrisine geçer', 0.18, 0.45, 1.2));
  const co2T = easeOutCubic(cueProgress(props, 'bir karbondioksit ayrılır', 0.46, 0.72, 1.1));
  const acetylT = easeOutBack(cueProgress(props, 'Asetil koenzim A oluşturur', 0.72, 0.96, 1.0));

  const pyrX = r2(lerp(130, 440, enterT));

  return (
    <BioStage
      ariaLabel="Piruvat oksidasyonu"
      title="Piruvat Oksidasyonu"
      rightTag="Mitokondri Matriksi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Sağ yarı: Mitokondri matriksi bölgesi */}
          <rect x="310" y="25" width="780" height="270" rx="34" fill="#FFFBEB" stroke="#D97706" strokeWidth="3.5" />
          <text x="345" y="62" fill="#B45309" fontSize="16" fontWeight="800">MİTOKONDRİ MATRİKSİ</text>

          {/* Giren 3C Piruvat */}
          {co2T < 0.35 && (
            <CarbonChain cx={pyrX} cy={175} count={3} color={BIO_COLORS.sky} label="3C Piruvat" spacing={32} radius={14} />
          )}

          {/* Ayrılan CO2 ve kalan 2C */}
          {co2T >= 0.25 && (
            <>
              <CarbonChain cx={540} cy={175} count={2} color={BIO_COLORS.teal} label={acetylT > 0.4 ? '2C Asetil-CoA' : '2C Grup'} spacing={34} radius={14} />
              <MoleculePill
                cx={r2(lerp(560, 680, co2T))}
                cy={r2(lerp(165, 85, co2T))}
                text="CO₂ ↑"
                bg="#FEE2E2"
                border="#DC2626"
                width={96}
                height={34}
                opacity={co2T}
              />
            </>
          )}

          {/* Koenzim A bağlanması */}
          {acetylT > 0.1 && (
            <>
              <MoleculePill
                cx={r2(lerp(880, 685, acetylT))}
                cy={175}
                text="Koenzim A"
                bg="#D1FAE5"
                border="#059669"
                width={130}
                height={38}
                opacity={acetylT}
              />
              <MoleculePill
                cx={940}
                cy={175}
                text="Asetil-CoA (2C)"
                bg="#CCFBF1"
                border="#0D9488"
                width={175}
                height={44}
                opacity={acetylT}
              />
            </>
          )}

          <g transform="translate(560, 336)">
            <rect x="-220" y="-22" width="440" height="44" rx="22" fill="#0F172A" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
              3C Piruvat → 2C Asetil-CoA + CO₂
            </text>
          </g>
        </svg>
      </div>
    </BioStage>
  );
}
