'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CinematicCameraLayer,
  DeterministicReveal,
  FEM_COLORS,
  FemPhotoCard,
  FemStage,
  FlowArrow,
  MoleculePill,
  ParallaxDepthLayer,
  r2,
} from './shared';

/** SAHNE 13 — ATP – ADP DÖNGÜSÜ */
export function FemScene13AtpAdpDongusu(props: PreviewSceneProps) {
  const { thumbnail, progress } = props;
  const phosT = easeInOutCubic(cueProgress(props, 'fosfat eklenerek ATP', 0.25, 0.65, 1.4));
  const dephosT = easeInOutCubic(cueProgress(props, 'ATP hidroliz edildiğinde', 0.62, 0.96, 1.2));

  return (
    <FemStage
      ariaLabel="ATP ADP döngüsü"
      title="Besinlerden ATP Enerjisine"
      rightTag="Fosforilasyon ↔ Defosforilasyon"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 overflow-hidden">
        <CinematicCameraLayer progress={progress} preset="perspective-shift" zoomFrom={1.0} zoomTo={1.03}>
          <svg viewBox="0 0 1120 390" className="w-full h-full">
            {/* Left input: Food energy */}
            <MoleculePill cx={155} cy={195} text="Besin Enerjisi" bg="#FEF3C7" border="#D97706" width={200} height={54} fontSize={20} />
            <FlowArrow x1={262} y1={195} x2={360} y2={132} t={Math.max(0.35, phosT)} color={FEM_COLORS.amber} />

            {/* Top: ATP */}
            <g transform="translate(560, 100)">
              <rect x="-150" y="-44" width="300" height="88" rx="44" fill="#CCFBF1" stroke="#0D9488" strokeWidth="4" />
              <text x="0" y="-2" textAnchor="middle" fill="#0F172A" fontSize="30" fontWeight="900">ATP</text>
              <text x="0" y="24" textAnchor="middle" fill="#0F766E" fontSize="17" fontWeight="800">3 Fosfat · Yüksek Enerji</text>
            </g>

            {/* Bottom: ADP + Pi */}
            <g transform="translate(560, 290)">
              <rect x="-155" y="-44" width="310" height="88" rx="44" fill="#E0F2FE" stroke="#0284C7" strokeWidth="4" />
              <text x="0" y="-2" textAnchor="middle" fill="#0F172A" fontSize="28" fontWeight="900">ADP + Pi</text>
              <text x="0" y="24" textAnchor="middle" fill="#0369A1" fontSize="17" fontWeight="800">2 Fosfat + Serbest Fosfat</text>
            </g>

            {/* Left curved arrow up: Fosforilasyon */}
            <path
              d="M 405 268 C 340 220, 340 165, 405 120"
              fill="none"
              stroke={phosT > 0.2 ? '#059669' : '#CBD5E1'}
              strokeWidth="5"
            />
            <MoleculePill cx={322} cy={195} text="Fosforilasyon" bg="#D1FAE5" border="#059669" width={175} height={38} fontSize={17} opacity={Math.max(0.35, phosT)} />

            {/* Right curved arrow down: Defosforilasyon */}
            <path
              d="M 715 120 C 780 165, 780 220, 715 268"
              fill="none"
              stroke={dephosT > 0.2 ? '#E11D48' : '#CBD5E1'}
              strokeWidth="5"
            />
            <MoleculePill cx={798} cy={195} text="Defosforilasyon" bg="#FFE4E6" border="#E11D48" width={190} height={38} fontSize={17} opacity={Math.max(0.35, dephosT)} />

            {/* Right output: Metabolic work */}
            <FlowArrow x1={760} y1={132} x2={860} y2={195} t={dephosT} color={FEM_COLORS.rose} />
            <MoleculePill cx={965} cy={195} text="Metabolik İşler" bg="#EDE9FE" border="#7C3AED" width={205} height={54} fontSize={20} opacity={Math.max(0.3, dephosT)} />
          </svg>
        </CinematicCameraLayer>
      </div>
    </FemStage>
  );
}

/** SAHNE 14 — BESİN GRUPLARININ ENERJİ DEĞERLERİ */
export function FemScene14BesinlerinEnerjiIcerigi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const carbBar = easeOutCubic(cueProgress(props, 'karbonhidrat yaklaşık dört', 0.14, 0.42, 0.9));
  const fatT = cueProgress(props, 'Yağlar ise bol hidrojen', 0.42, 0.72, 0.9);
  const protT = cueProgress(props, 'Proteinler de dört', 0.72, 0.95, 0.9);

  return (
    <FemStage
      ariaLabel="Besin gruplarının enerji değerleri"
      title="Besin Gruplarının Enerji Değerleri"
      rightTag="Gram Başına kcal"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <div className="min-h-0 h-full">
          <FemPhotoCard
            src="carbs-food.jpg"
            alt="Karbonhidrat kaynakları"
            label="Karbonhidratlar"
            sublabel="İlk sırada kullanılan temel enerji kaynağı."
            accentColor={FEM_COLORS.teal}
            imgHeightClass="h-[210px]"
            className="h-full"
          >
            <div className="mt-auto pt-3 shrink-0">
              <div className="flex justify-between text-[18px] font-black text-slate-900 mb-1">
                <span>Enerji</span>
                <span className="text-teal-700">~4 kcal/g</span>
              </div>
              <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-teal-600 rounded-full" style={{ width: `${Math.round(44 * Math.max(0.3, carbBar))}%` }} />
              </div>
            </div>
          </FemPhotoCard>
        </div>

        <DeterministicReveal t={fatT} className="min-h-0 h-full">
          <FemPhotoCard
            src="fats-food.jpg"
            alt="Yağ kaynakları"
            label="Yağlar"
            sublabel="Bol hidrojen bağıyla en yüksek enerji."
            accentColor={FEM_COLORS.amber}
            imgHeightClass="h-[210px]"
            className="h-full"
          >
            <div className="mt-auto pt-3 shrink-0">
              <div className="flex justify-between text-[18px] font-black text-slate-900 mb-1">
                <span>Enerji</span>
                <span className="text-amber-700">~9 kcal/g</span>
              </div>
              <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-amber-500 rounded-full" style={{ width: `${Math.round(100 * Math.max(0.25, fatT))}%` }} />
              </div>
            </div>
          </FemPhotoCard>
        </DeterministicReveal>

        <DeterministicReveal t={protT} className="min-h-0 h-full">
          <FemPhotoCard
            src="proteins-food.jpg"
            alt="Protein kaynakları"
            label="Proteinler"
            sublabel="Öncelikle yapı ve onarım için kullanılır."
            accentColor={FEM_COLORS.rose}
            imgHeightClass="h-[210px]"
            className="h-full"
          >
            <div className="mt-auto pt-3 shrink-0">
              <div className="flex justify-between text-[18px] font-black text-slate-900 mb-1">
                <span>Enerji</span>
                <span className="text-rose-700">~4 kcal/g</span>
              </div>
              <div className="w-full h-4 rounded-full bg-slate-200 overflow-hidden">
                <div className="h-full bg-rose-500 rounded-full" style={{ width: `${Math.round(44 * Math.max(0.25, protT))}%` }} />
              </div>
            </div>
          </FemPhotoCard>
        </DeterministicReveal>
      </div>
    </FemStage>
  );
}

/** SAHNE 15 — ANABOLİZMA VE KATABOLİZMA DENGESİ */
export function FemScene15AnabolizmaKatabolizma(props: PreviewSceneProps) {
  const { thumbnail, progress } = props;
  const bridgeT = easeInOutCubic(cueProgress(props, 'ATP enerjisi açığa çıkarır', 0.3, 0.65, 1.2));
  const anaT = cueProgress(props, 'Anabolizma ise', 0.58, 0.92, 1.0);

  return (
    <FemStage
      ariaLabel="Anabolizma ve katabolizma dengesi"
      title="Anabolizma ve Katabolizma Dengesi"
      rightTag="Metabolizma = Yapım + Yıkım"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex items-center justify-center">
        <ParallaxDepthLayer depth={0.25} progress={progress} className="w-full h-full">
          <svg viewBox="0 0 1120 390" className="w-full h-full">
            {/* Left: Catabolism */}
            <rect x="40" y="55" width="330" height="280" rx="28" fill="#FEF3C7" stroke="#D97706" strokeWidth="3.5" />
            <text x="205" y="102" textAnchor="middle" fill="#92400E" fontSize="26" fontWeight="900">
              KATABOLİZMA
            </text>
            <text x="205" y="132" textAnchor="middle" fill="#78350F" fontSize="19" fontWeight="700">
              Yıkım Tepkimeleri
            </text>
            <MoleculePill cx={205} cy={195} text="Hücresel Solunum" bg="#FFFFFF" border="#D97706" width={245} height={44} fontSize={18} />
            <MoleculePill cx={205} cy={258} text="Fermantasyon" bg="#FFFFFF" border="#D97706" width={245} height={44} fontSize={18} />

            {/* Bridge: ATP */}
            <FlowArrow x1={380} y1={195} x2={480} y2={195} t={Math.max(0.35, bridgeT)} color={FEM_COLORS.emerald} strokeWidth={5} />
            <g transform="translate(560, 195)">
              <circle cx="0" cy="0" r="64" fill="#059669" stroke="#FFFFFF" strokeWidth="5" />
              <text x="0" y="8" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="900">ATP</text>
            </g>
            <FlowArrow x1={636} y1={195} x2={740} y2={195} t={Math.max(0.25, anaT)} color={FEM_COLORS.sky} strokeWidth={5} />

            {/* Right: Anabolism */}
            <g opacity={r2(Math.max(0.28, anaT))}>
              <rect x="750" y="55" width="330" height="280" rx="28" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3.5" />
              <text x="915" y="102" textAnchor="middle" fill="#0C4A6E" fontSize="26" fontWeight="900">
                ANABOLİZMA
              </text>
              <text x="915" y="132" textAnchor="middle" fill="#075985" fontSize="19" fontWeight="700">
                Yapım &amp; Onarım
              </text>
              <MoleculePill cx={915} cy={195} text="Protein Sentezi" bg="#FFFFFF" border="#0284C7" width={245} height={44} fontSize={18} />
              <MoleculePill cx={915} cy={258} text="Büyüme ve Onarım" bg="#FFFFFF" border="#0284C7" width={245} height={44} fontSize={18} />
            </g>
          </svg>
        </ParallaxDepthLayer>
      </div>
    </FemStage>
  );
}

/** SAHNE 16 — ATP HÜCREDE NERELERDE HARCANIR? */
export function FemScene16AtpKullanimAlanlari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = cueProgress(props, 'kas kasılmasını', 0.16, 0.34, 0.7);
  const s2 = cueProgress(props, 'sinirsel iletimi', 0.36, 0.54, 0.7);
  const s3 = cueProgress(props, 'aktif taşımayı', 0.54, 0.72, 0.7);
  const s4 = cueProgress(props, 'biyosentez tepkimelerini', 0.72, 0.90, 0.7);

  const stations = [
    { x: 220, y: 100, label: 'Kas Kasılması', sub: 'Hareket ve güç', color: '#E11D48', bg: '#FFE4E6', t: Math.max(0.45, s1) },
    { x: 900, y: 100, label: 'Sinirsel İletim', sub: 'Düşünme ve tepki', color: '#7C3AED', bg: '#EDE9FE', t: s2 },
    { x: 220, y: 310, label: 'Aktif Taşıma', sub: 'Zardan madde geçişi', color: '#0284C7', bg: '#E0F2FE', t: s3 },
    { x: 900, y: 310, label: 'Biyosentez & Onarım', sub: 'Yapım tepkimeleri', color: '#059669', bg: '#D1FAE5', t: s4 },
  ];

  return (
    <FemStage
      ariaLabel="ATP kullanım alanları"
      title="ATP Hücrede Nerelerde Harcanır?"
      rightTag="Yaşamsal Faaliyetler"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 410" className="w-full h-full">
          {/* Lines from center to stations */}
          {stations.map((st) => (
            <FlowArrow
              key={st.label}
              x1={560}
              y1={205}
              x2={st.x + (st.x < 560 ? 140 : -140)}
              y2={st.y}
              t={st.t}
              color={st.color}
              strokeWidth={4.5}
            />
          ))}

          {/* Center ATP Hub */}
          <g transform="translate(560, 205)">
            <circle cx="0" cy="0" r="68" fill="#0D9488" stroke="#FFFFFF" strokeWidth="6" />
            <text x="0" y="4" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">ATP</text>
            <text x="0" y="29" textAnchor="middle" fill="#CCFBF1" fontSize="15" fontWeight="800">Enerji Kaynağı</text>
          </g>

          {/* 4 stations */}
          {stations.map((st) => (
            <g key={st.label} transform={`translate(${st.x}, ${st.y})`} opacity={r2(Math.max(0.22, st.t))}>
              <rect x="-155" y="-52" width="310" height="104" rx="22" fill={st.bg} stroke={st.color} strokeWidth="3" />
              <text x="0" y="-6" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">
                {st.label}
              </text>
              <text x="0" y="24" textAnchor="middle" fill="#334155" fontSize="17" fontWeight="700">
                {st.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </FemStage>
  );
}

/** SAHNE 17 — ENERJİ VERİMLİLİĞİ KARŞILAŞTIRMASI */
export function FemScene17VerimlilikKarsilastirma(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const aerT = easeOutCubic(cueProgress(props, 'otuz iki ATP', 0.16, 0.55, 1.1));
  const fermT = easeOutCubic(cueProgress(props, 'yalnızca net iki ATP', 0.52, 0.85, 1.1));

  return (
    <FemStage
      ariaLabel="Enerji verimliliği karşılaştırması"
      title="Enerji Verimliliği Karşılaştırması"
      rightTag="1 Glikoz Molekülü"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-5 min-h-0 overflow-hidden">
          <FemPhotoCard
            src="mitochondria-tem.jpg"
            alt="Mitokondri TEM elektron mikroskobu görüntüsü"
            label="Mitokondri (TEM)"
            sublabel="Tam parçalanmayla yüksek ATP üretir."
            accentColor={FEM_COLORS.emerald}
            imgHeightClass="h-[290px]"
            className="h-full"
          />
        </div>

        <div className="col-span-7 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-6">
          {/* Oksijenli Solunum */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[22px] font-black text-slate-900">Oksijenli Solunum</span>
              <span className="text-[22px] font-black text-emerald-700">~30–32 ATP</span>
            </div>
            <div className="w-full h-12 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden">
              <div
                className="h-full bg-emerald-600 rounded-2xl flex items-center px-4 text-white text-[18px] font-black"
                style={{ width: `${Math.round(100 * Math.max(0.35, aerT))}%` }}
              >
                Tam Parçalanma
              </div>
            </div>
          </div>

          {/* Fermantasyon */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="text-[22px] font-black text-slate-900">Fermantasyon</span>
              <span className="text-[22px] font-black text-amber-700">Net 2 ATP</span>
            </div>
            <div className="w-full h-12 rounded-2xl bg-slate-100 border border-slate-200 overflow-hidden">
              <div
                className="h-full bg-amber-500 rounded-2xl"
                style={{ width: `${Math.max(8, Math.round(10 * fermT))}%` }}
              />
            </div>
            <div className="mt-2 text-[18px] font-bold text-slate-600">
              Kalan enerji etil alkol veya laktik asit bağlarında saklı kalır.
            </div>
          </div>
        </div>
      </div>
    </FemStage>
  );
}

/** SAHNE 18 — ENERJİ DENGESİ VE BAZAL METABOLİZMA */
export function FemScene18BazalMetabolizmaDengesi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const tiltT = easeInOutCubic(cueProgress(props, 'fazla olursa', 0.56, 0.9, 1.1));
  const angle = r2(lerp(0, -10, tiltT));

  return (
    <FemStage
      ariaLabel="Enerji dengesi ve bazal metabolizma"
      title="Enerji Dengesi ve Bazal Metabolizma"
      rightTag="Alınan vs Harcanan"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 310" className="w-full h-full">
            {/* Fulcrum */}
            <polygon points="560,175 510,275 610,275" fill="#334155" />
            <rect x="440" y="275" width="240" height="16" rx="8" fill="#0F172A" />

            {/* Beam */}
            <g transform={`translate(560, 175) rotate(${angle})`}>
              <rect x="-340" y="-8" width="680" height="16" rx="8" fill="#0D9488" />
              {/* Left pan: Alınan */}
              <g transform="translate(-260, -58)">
                <rect x="-125" y="-36" width="250" height="72" rx="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
                <text x="0" y="-2" textAnchor="middle" fill="#92400E" fontSize="20" fontWeight="900">Alınan Enerji</text>
                <text x="0" y="22" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="700">Besin Kalorisi</text>
              </g>
              {/* Right pan: Harcanan */}
              <g transform="translate(260, -58)">
                <rect x="-125" y="-36" width="250" height="72" rx="18" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
                <text x="0" y="-2" textAnchor="middle" fill="#0C4A6E" fontSize="20" fontWeight="900">Harcanan Enerji</text>
                <text x="0" y="22" textAnchor="middle" fill="#075985" fontSize="16" fontWeight="700">Bazal + Hareket</text>
              </g>
            </g>
          </svg>
        </div>

        <div className="grid grid-cols-2 gap-4 shrink-0">
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 px-6 py-3.5 text-center text-[19px] font-black text-emerald-950">
            Alınan = Harcanan → Enerji Dengesi
          </div>
          <DeterministicReveal t={tiltT}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-3.5 text-center text-[19px] font-black text-amber-950">
              Alınan &gt; Harcanan → Glikojen ve Yağ Depolanır
            </div>
          </DeterministicReveal>
        </div>
      </div>
    </FemStage>
  );
}
