'use client';

import React from 'react';
import {
  cueProgress,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { videoAssetUrl } from '../../videoAssetUrl';
import {
  BIO_COLORS,
  BioPhotoCard,
  BioStage,
  CarbonChain,
  CueReveal,
  FlowArrow,
  MoleculePill,
  r2,
} from './shared';

/** SAHNE 15 — OKSİJENSİZ SOLUNUM NEDİR? */
export function HsScene15OksijensizSolunumNedir(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAcceptors = hasReachedCue(props, 'nitrat, sülfat', 0.58);
  const flowT = easeInOutCubic(cueProgress(props, 'Bazı bakteriler', 0.25, 0.72, 1.8));

  return (
    <BioStage
      ariaLabel="Oksijensiz solunum nedir"
      title="Oksijensiz Solunum Nedir?"
      rightTag="O₂ Dışında Son Elektron Alıcısı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Gerçek Bakteri Elektron Mikroskobu Görüntüsü */}
        <div className="col-span-5 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 flex flex-col overflow-hidden">
          <span className="px-3 py-1 rounded-full bg-violet-100 text-violet-900 text-[13px] font-extrabold self-start mb-2 shrink-0">
            Bakteri Hücresi (Elektron Mikroskobu)
          </span>
          <div className="w-full flex-1 min-h-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
            <img
              src={videoAssetUrl('hucresel-solunum/bacteria-tem.jpg')}
              alt="Bakteri elektron mikroskobu görüntüsü"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="mt-2 text-[14px] font-semibold text-slate-700 shrink-0">
            Bazı bakteriler ve metanojenik arkeler oksijensiz ortamda yaşar.
          </div>
        </div>

        {/* Sağ: Zar ETS ve İnorganik Alıcılar */}
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-4">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
            <svg viewBox="0 0 620 240" className="w-full h-full">
              <rect x="20" y="75" width="380" height="52" rx="12" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="3" />
              <text x="210" y="106" textAnchor="middle" fill="#4C1D95" fontSize="16" fontWeight="900">Hücre Zarı ETS Kompleksleri</text>
              <FlowArrow x1={408} y1={101} x2={495} y2={101} t={Math.max(0.35, flowT)} color={BIO_COLORS.violet} />
              <g transform="translate(545, 101)" opacity={showAcceptors ? 1 : 0.3}>
                <circle cx={0} cy={0} r={46} fill="#F3E8FF" stroke="#7C3AED" strokeWidth="3" />
                <text x="0" y="-4" textAnchor="middle" fill="#4C1D95" fontSize="14" fontWeight="900">İnorganik</text>
                <text x="0" y="16" textAnchor="middle" fill="#6D28D9" fontSize="13" fontWeight="800">Son Alıcı</text>
              </g>
              <text x="310" y="205" textAnchor="middle" fill="#0F172A" fontSize="18" fontWeight="900">
                SON ELEKTRON ALICISI O₂ DEĞİLDİR
              </text>
            </svg>
          </div>

          <CueReveal visible={showAcceptors}>
            <div className="grid grid-cols-4 gap-3 shrink-0">
              {['Nitrat (NO₃⁻)', 'Sülfat (SO₄²⁻)', 'CO₂', 'Demir (Fe³⁺)'].map((item) => (
                <div
                  key={item}
                  className="rounded-xl bg-violet-50 border border-violet-300 py-3 px-2 text-center text-[16px] font-black text-violet-950"
                >
                  {item}
                </div>
              ))}
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 16 — OKSİJENSİZ SOLUNUMDA ETS */
export function HsScene16OksijensizSolunumdaEts(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const etsFlow = easeInOutCubic(cueProgress(props, 'proton gradyanı', 0.3, 0.65, 1.3));
  const showDiff = hasReachedCue(props, 'fermantasyondan farklıdır', 0.68);

  return (
    <BioStage
      ariaLabel="Oksijensiz solunumda ETS"
      title="Oksijensiz Solunumda ETS"
      rightTag="Fermantasyondan Farkı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 330" className="w-full h-full">
            <rect x="30" y="20" width="1060" height="290" rx="24" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="3" />
            <text x="58" y="56" fill="#5B21B6" fontSize="16" fontWeight="800">BAKTERİ HÜCRE ZARI (Oksijensiz Solunum)</text>

            {/* Zar ve ETS */}
            <rect x="70" y="130" width="760" height="48" rx="12" fill="#DDD6FE" stroke="#7C3AED" strokeWidth="2.5" />
            {[170, 340, 510].map((kx) => (
              <g key={kx}>
                <rect x={kx - 35} y="114" width="70" height="80" rx="16" fill="#7C3AED" />
                <text x={kx} y="159" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">ETS</text>
                <FlowArrow x1={kx} y1={215} x2={kx} y2={85} t={Math.max(0.35, etsFlow)} color={BIO_COLORS.violet} />
              </g>
            ))}

            {/* ATP Sentaz */}
            <rect x="680" y="110" width="105" height="88" rx="22" fill="#059669" />
            <text x="732" y="150" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">ATP</text>
            <text x="732" y="170" textAnchor="middle" fill="#D1FAE5" fontSize="14" fontWeight="800">Sentaz</text>
            <FlowArrow x1={732} y1={72} x2={732} y2={235} t={etsFlow} color={BIO_COLORS.emerald} />

            <MoleculePill cx={955} cy={154} text="ATP Sentezlenir" bg="#D1FAE5" border="#059669" width={185} height={46} />
            <text x="450" y="275" textAnchor="middle" fill="#4C1D95" fontSize="16" fontWeight="800">
              Proton Gradyanı Oluşur → ATP Üretilir
            </text>
          </svg>
        </div>

        <CueReveal visible={showDiff}>
          <div className="grid grid-cols-2 gap-4 shrink-0">
            <div className="rounded-2xl bg-violet-50 border-2 border-violet-400 px-5 py-3 text-center text-[18px] font-black text-violet-950">
              Oksijensiz Solunum: ETS VAR · İnorganik Son Alıcı
            </div>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 px-5 py-3 text-center text-[18px] font-black text-amber-950">
              Fermantasyon: ETS YOK · Organik Son Ürün
            </div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 17 — ENERJİ VERİMLİLİĞİ (NİTEL KARŞILAŞTIRMA) */
export function HsScene17EnerjiVerimliligi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const b1 = easeOutCubic(cueProgress(props, 'fermantasyona göre daha fazla', 0.15, 0.45, 1.2));
  const b2 = easeOutCubic(cueProgress(props, 'oksijenli solunuma göre daha azdır', 0.52, 0.88, 1.3));

  const bars = [
    { label: 'Fermantasyon', note: 'ETS kullanılmaz', h: r2(lerp(20, 110, Math.max(0.35, b1))), color: '#D97706', bg: 'bg-amber-50 border-amber-300' },
    { label: 'Oksijensiz Solunum', note: 'ETS var (O₂ dışı alıcı)', h: r2(lerp(20, 200, b1)), color: '#7C3AED', bg: 'bg-violet-50 border-violet-300' },
    { label: 'Oksijenli Solunum', note: 'ETS var + O₂ güçlü çekim', h: r2(lerp(20, 300, b2)), color: '#059669', bg: 'bg-emerald-50 border-emerald-400' },
  ];

  return (
    <BioStage
      ariaLabel="Enerji verimliliği karşılaştırması"
      title="Enerji Verimliliği Karşılaştırması"
      rightTag="Nitel ATP Karşılaştırması"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-6 grid grid-cols-3 gap-8 items-end">
        {bars.map((bar) => (
          <div key={bar.label} className="h-full flex flex-col items-center justify-end gap-3">
            <div className="w-28 rounded-t-2xl transition-all duration-300 shadow-sm" style={{ height: `${bar.h}px`, backgroundColor: bar.color }} />
            <div className={`w-full rounded-2xl border p-3 text-center ${bar.bg}`}>
              <div className="text-[19px] font-black text-slate-900">{bar.label}</div>
              <div className="text-[14px] font-bold text-slate-700 mt-0.5">{bar.note}</div>
            </div>
          </div>
        ))}
      </div>
    </BioStage>
  );
}

/** SAHNE 18 — BESİNLERİN SOLUNUMA KATILMASI */
export function HsScene18BesinlerinSolunumaKatilmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showAll = hasReachedCue(props, 'Karbohidratlar, yağlar', 0.3);
  const showMonomers = hasReachedCue(props, 'yapı taşlarına ayrılması', 0.65);

  return (
    <BioStage
      ariaLabel="Besinlerin solunuma katılması"
      title="Besinlerin Solunuma Katılması"
      rightTag="Polimer → Monomer"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <BioPhotoCard
          src="carbs-food.jpg"
          alt="Karbohidrat bakımından zengin ekmek ve tahıllar"
          label="1. Karbohidratlar"
          sublabel={showMonomers ? 'Yapı Taşı → Glikoz' : 'Ekmek, tahıl, nişasta'}
          accentColor={BIO_COLORS.teal}
          imgHeightClass="h-[230px]"
        />

        <CueReveal visible={showAll} className="min-h-0 h-full">
          <BioPhotoCard
            src="fats-food.jpg"
            alt="Yağ bakımından zengin zeytinyağı"
            label="2. Yağlar"
            sublabel={showMonomers ? 'Yapı Taşı → Gliserol + Yağ Asidi' : 'Zeytinyağı ve yağlı tohumlar'}
            accentColor={BIO_COLORS.amber}
            imgHeightClass="h-[230px]"
            className="h-full"
          />
        </CueReveal>

        <CueReveal visible={showAll} className="min-h-0 h-full">
          <BioPhotoCard
            src="proteins-food.jpg"
            alt="Protein bakımından zengin yumurta"
            label="3. Proteinler"
            sublabel={showMonomers ? 'Yapı Taşı → Amino Asitler' : 'Yumurta, et, süt, baklagiller'}
            accentColor={BIO_COLORS.rose}
            imgHeightClass="h-[230px]"
            className="h-full"
          />
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 19 — GLİKOZUN VE GLİSEROLÜN KATILIMI */
export function HsScene19GlikozVeGliserolKatilimi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const g1 = easeOutCubic(cueProgress(props, 'doğrudan glikoliz', 0.15, 0.45, 1.1));
  const g2 = easeOutCubic(cueProgress(props, 'glikolizin ara basamaklarından', 0.5, 0.85, 1.2));

  return (
    <BioStage
      ariaLabel="Glikoz ve gliserolün katılımı"
      title="Glikoz ve Gliserolün Katılımı"
      rightTag="Glikoliz Giriş Noktaları"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Sol girişler */}
          <MoleculePill cx={180} cy={110} text="Glikoz (6C)" bg="#CCFBF1" border="#0D9488" width={170} height={44} />
          <FlowArrow x1={275} y1={110} x2={445} y2={110} t={Math.max(0.35, g1)} color={BIO_COLORS.teal} />

          <MoleculePill cx={180} cy={235} text="Gliserol (3C)" bg="#FEF3C7" border="#D97706" width={170} height={44} opacity={g2 > 0.05 ? 1 : 0.3} />
          <FlowArrow x1={275} y1={235} x2={445} y2={215} t={g2} color={BIO_COLORS.amber} />

          {/* Orta: Glikoliz Dikey Akışı */}
          <rect x="460" y="55" width="320" height="240" rx="24" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
          <text x="620" y="102" textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">Glikoliz Başlangıcı</text>
          <line x1="500" y1="138" x2="740" y2="138" stroke="#99F6E4" strokeWidth="2" />
          <text x="620" y="195" textAnchor="middle" fill="#B45309" fontSize="19" fontWeight="800">Glikoliz Ara Basamakları</text>
          <line x1="500" y1="226" x2="740" y2="226" stroke="#99F6E4" strokeWidth="2" />
          <text x="620" y="268" textAnchor="middle" fill="#0369A1" fontSize="20" fontWeight="900">↓ Piruvat (3C)</text>

          <g transform="translate(560, 338)">
            <rect x="-360" y="-22" width="720" height="44" rx="22" fill="#0F172A" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
              GLİKOZ → GLİKOLİZ   |   GLİSEROL → GLİKOLİZ ARA BASAMAKLARI
            </text>
          </g>
        </svg>
      </div>
    </BioStage>
  );
}

/** SAHNE 20 — YAĞ ASİTLERİNİN KATILIMI */
export function HsScene20YagAsitlerininKatilimi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const acetylT = easeInOutCubic(cueProgress(props, 'Asetil koenzim A', 0.15, 0.45, 1.1));
  const krebsT = easeInOutCubic(cueProgress(props, 'Krebs döngüsüne katılır', 0.42, 0.68, 1.0));
  const showTwoX = hasReachedCue(props, 'yaklaşık iki kat', 0.72);

  return (
    <BioStage
      ariaLabel="Yağ asitlerinin katılımı"
      title="Yağ Asitlerinin Katılımı"
      rightTag="Asetil-CoA → Krebs"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 300" className="w-full h-full">
            <CarbonChain cx={180} cy={150} count={6} color={BIO_COLORS.amber} label="Uzun Yağ Asidi Zinciri" sublabel="Bol C-H bağı içerir" spacing={32} radius={13} />
            <FlowArrow x1={305} y1={150} x2={425} y2={150} t={Math.max(0.35, acetylT)} color={BIO_COLORS.amber} />
            <MoleculePill cx={545} cy={150} text="2C Asetil-CoA" bg="#FEF3C7" border="#D97706" width={185} height={48} />
            <FlowArrow x1={648} y1={150} x2={768} y2={150} t={krebsT} color={BIO_COLORS.teal} />
            <g transform="translate(900, 150)" opacity={krebsT > 0.2 ? 1 : 0.3}>
              <circle cx={0} cy={0} r={74} fill="#F0FDFA" stroke="#0D9488" strokeWidth="4" />
              <text x="0" y="-4" textAnchor="middle" fill="#0F172A" fontSize="20" fontWeight="900">Krebs</text>
              <text x="0" y="20" textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">Döngüsü</text>
            </g>
          </svg>
        </div>

        <CueReveal visible={showTwoX}>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-4 flex items-center justify-between shrink-0">
            <div className="text-[18px] font-bold text-amber-950">
              Bol C–H bağı nedeniyle parçalanırken daha fazla oksijen tüketilir.
            </div>
            <div className="px-4 py-1.5 rounded-full bg-amber-500 text-white text-[19px] font-black">
              Eşit miktarda YAĞLAR ≈ 2 KAT ATP
            </div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 21 — PROTEİNLERİN SOLUNUMA KATILMASI (DEAMİNASYON) */
export function HsScene21ProteinlerinKatilmasiDeaminasyon(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const deamT = easeInOutCubic(cueProgress(props, 'deaminasyon denir', 0.32, 0.62, 1.2));
  const showNh3 = hasReachedCue(props, 'amonyak açığa çıkar', 0.6);
  const showSkeleton = hasReachedCue(props, 'karbon sayılarına göre', 0.78);

  return (
    <BioStage
      ariaLabel="Proteinlerin solunuma katılması ve deaminasyon"
      title="Proteinlerin Solunuma Katılması"
      rightTag="Deaminasyon → NH₃"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 310" className="w-full h-full">
            <MoleculePill cx={175} cy={155} text="Protein → Amino Asit" bg="#FFE4E6" border="#E11D48" width={220} height={48} />
            <FlowArrow x1={295} y1={155} x2={415} y2={155} t={Math.max(0.35, deamT)} color={BIO_COLORS.rose} />

            {/* Amino grubu ayrılması */}
            <g transform="translate(555, 155)">
              <rect x="-115" y="-56" width="230" height="112" rx="20" fill="#FFF1F2" stroke="#E11D48" strokeWidth="3" />
              <text x="0" y="-12" textAnchor="middle" fill="#9F1239" fontSize="18" fontWeight="900">DEAMİNASYON</text>
              <text x="0" y="18" textAnchor="middle" fill="#475569" fontSize="15" fontWeight="700">Amino grubu (–NH₂) ayrılır</text>
            </g>

            {/* NH3 çıkışı */}
            <FlowArrow x1={555} y1={95} x2={555} y2={48} t={deamT} color={BIO_COLORS.rose} />
            <MoleculePill
              cx={720}
              cy={50}
              text="NH₃ (Amonyak)"
              bg="#FFE4E6"
              border="#E11D48"
              width={180}
              height={40}
              opacity={showNh3 ? 1 : 0.25}
            />

            {/* Karbon iskeleti */}
            <FlowArrow x1={678} y1={155} x2={795} y2={155} t={deamT} color={BIO_COLORS.teal} />
            <MoleculePill
              cx={935}
              cy={155}
              text="Karbon İskeleti"
              bg="#CCFBF1"
              border="#0D9488"
              width={205}
              height={48}
              opacity={showSkeleton ? 1 : 0.3}
            />
          </svg>
        </div>

        <CueReveal visible={showSkeleton}>
          <div className="rounded-2xl bg-rose-50 border border-rose-300 px-6 py-3 text-center text-[18px] font-extrabold text-rose-950 shrink-0">
            DEAMİNASYON → NH₃ açığa çıkar; kalan karbon iskeleti solunum basamaklarına katılır.
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 22 — AMİNO ASİTLERİN FARKLI KATILIM NOKTALARI */
export function HsScene22AminoAsitKatilimNoktalari(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const c3 = hasReachedCue(props, 'Üç karbonlu', 0.12);
  const c2 = hasReachedCue(props, 'İki karbonlu', 0.42);
  const c4 = hasReachedCue(props, 'Dört ve daha fazla', 0.72);

  const paths = [
    { left: '3C Amino Asitler', right: 'Piruvat Düzeyi', visible: c3, color: 'border-sky-400 bg-sky-50 text-sky-950' },
    { left: '2C Amino Asitler', right: 'Asetil-CoA', visible: c2, color: 'border-amber-400 bg-amber-50 text-amber-950' },
    { left: '4C ve Üzeri Amino Asitler', right: 'Krebs Ara Bileşikleri', visible: c4, color: 'border-rose-400 bg-rose-50 text-rose-950' },
  ];

  return (
    <BioStage
      ariaLabel="Amino asitlerin farklı katılım noktaları"
      title="Amino Asitlerin Katılım Noktaları"
      rightTag="Karbon Sayısına Göre"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center gap-5">
        {paths.map((p) => (
          <CueReveal key={p.left} visible={p.visible}>
            <div className={`rounded-2xl border-2 px-8 py-6 shadow-sm flex items-center justify-between ${p.color}`}>
              <div className="text-[24px] font-black">{p.left}</div>
              <div className="text-[28px] font-black opacity-60">→</div>
              <div className="px-5 py-2 rounded-xl bg-white border border-slate-200 text-[22px] font-black text-slate-900 shadow-sm">
                {p.right}
              </div>
            </div>
          </CueReveal>
        ))}
      </div>
    </BioStage>
  );
}

/** SAHNE 23 — BESİN GRUPLARININ KARŞILAŞTIRILMASI */
export function HsScene23BesinGruplariKarsilastirmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'glikoz doğrudan glikolize', 0.25);
  const s2 = hasReachedCue(props, 'gliserol kısmı', 0.5);
  const s3 = hasReachedCue(props, 'amino asitler ise', 0.74);

  return (
    <BioStage
      ariaLabel="Besin gruplarının karşılaştırılması"
      title="Besin Gruplarının Karşılaştırılması"
      rightTag="İlk Tercih: Glikoz"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <BioPhotoCard
          src="carbs-food.jpg"
          alt="Karbohidratlar"
          label="Karbohidratlar"
          sublabel={s1 ? 'Glikoz → Doğrudan Glikoliz' : 'İlk tercih edilen enerji kaynağı'}
          accentColor={BIO_COLORS.teal}
          imgHeightClass="h-[190px]"
        />
        <CueReveal visible={s2} className="min-h-0 h-full">
          <BioPhotoCard
            src="fats-food.jpg"
            alt="Yağlar"
            label="Yağlar"
            sublabel="Gliserol → Glikoliz | Yağ Asidi → Asetil-CoA"
            accentColor={BIO_COLORS.amber}
            imgHeightClass="h-[190px]"
            className="h-full"
          />
        </CueReveal>
        <CueReveal visible={s3} className="min-h-0 h-full">
          <BioPhotoCard
            src="proteins-food.jpg"
            alt="Proteinler"
            label="Proteinler"
            sublabel="Deaminasyon sonrası farklı basamaklar"
            accentColor={BIO_COLORS.rose}
            imgHeightClass="h-[190px]"
            className="h-full"
          />
        </CueReveal>
      </div>

      {/* Alt vurgu bandı (caption alanı üstünde güvenli) */}
      <div className="absolute left-[56px] right-[56px] bottom-[84px] rounded-2xl bg-teal-900 text-white px-6 py-2.5 text-center text-[17px] font-extrabold shadow-sm">
        Yağlar daha fazla ATP sağlayabilir ancak hücresel solunumda ilk tercih edilen besin glikozdur.
      </div>
    </BioStage>
  );
}
