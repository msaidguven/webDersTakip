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
  BioPhotoCard,
  BioStage,
  CarbonChain,
  CueReveal,
  FlowArrow,
  MoleculePill,
  r2,
} from './shared';

/** SAHNE 24 — FERMANTASYONUN TEMEL MANTIĞI */
export function HsScene24FermantasyonunTemelMantigi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const noEts = hasReachedCue(props, 'elektron taşıma sistemi kullanılmaz', 0.28);
  const transferT = easeInOutCubic(cueProgress(props, 'NADH, elektron ve hidrojenlerini', 0.48, 0.78, 1.3));
  const regen = hasReachedCue(props, 'NAD artı yeniden oluşur', 0.74);

  return (
    <BioStage
      ariaLabel="Fermantasyonun temel mantığı"
      title="Fermantasyonun Temel Mantığı"
      rightTag="Sitoplazma · ETS Yok"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 310" className="w-full h-full">
            <rect x="24" y="16" width="1072" height="278" rx="26" fill="#FFFBEB" stroke="#D97706" strokeWidth="3" />
            <text x="54" y="52" fill="#B45309" fontSize="15" fontWeight="800">
              SİTOPLAZMA {noEts ? '· ETS KULLANILMAZ' : ''}
            </text>

            {/* Glikoliz -> Piruvat */}
            <MoleculePill cx={180} cy={135} text="Glikoz → 2 Piruvat" bg="#CCFBF1" border="#0D9488" width={210} height={46} />
            <FlowArrow x1={295} y1={135} x2={435} y2={135} t={Math.max(0.35, transferT)} color={BIO_COLORS.amber} />

            {/* NADH -> Organik son ürün */}
            <MoleculePill cx={550} cy={135} text="NADH (e⁻ + H⁺)" bg="#E0F2FE" border="#0284C7" width={190} height={46} />
            <FlowArrow x1={655} y1={135} x2={795} y2={135} t={transferT} color={BIO_COLORS.sky} />
            <MoleculePill cx={920} cy={135} text="Organik Son Ürün" bg="#FEF3C7" border="#D97706" width={210} height={46} />

            {/* NAD+ geri dönüş döngüsü */}
            <path
              d="M 550 170 C 550 245, 180 245, 180 172"
              fill="none"
              stroke={regen ? '#059669' : '#CBD5E1'}
              strokeWidth="4"
              strokeDasharray="10 6"
            />
            <MoleculePill
              cx={365}
              cy={232}
              text="NAD⁺ Yeniden Oluşur → Glikoliz Devam Eder"
              bg={regen ? '#D1FAE5' : '#F1F5F9'}
              border={regen ? '#059669' : '#94A3B8'}
              width={400}
              height={40}
            />
          </svg>
        </div>

        <CueReveal visible={regen}>
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 px-6 py-3 text-center text-[19px] font-black text-amber-950 shrink-0">
            FERMANTASYONUN TEMEL AMACI: NAD⁺ YENİLENMESİ
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 25 — ETİL ALKOL FERMANTASYONU */
export function HsScene25EtilAlkolFermantasyonu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const co2T = easeOutCubic(cueProgress(props, 'bir karbondioksit ayrılır', 0.2, 0.5, 1.1));
  const acetT = hasReachedCue(props, 'asetaldehit meydana gelir', 0.42);
  const ethT = easeOutBack(cueProgress(props, 'etil alkole dönüşür', 0.65, 0.95, 1.1));

  return (
    <BioStage
      ariaLabel="Etil alkol fermantasyonu"
      title="Etil Alkol Fermantasyonu"
      rightTag="Maya Mantarı & Mekanizma"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Gerçek Maya Mantarı Mikroskop Görüntüsü */}
        <div className="col-span-4 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 flex flex-col overflow-hidden">
          <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[13px] font-extrabold self-start mb-2 shrink-0">
            Maya Mantarı (100x Mikroskop)
          </span>
          <div className="w-full flex-1 min-h-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
            <img
              src={videoAssetUrl('hucresel-solunum/yeast-microscopy.jpg')}
              alt="Saccharomyces cerevisiae maya mantarı mikroskop görüntüsü"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="mt-2 text-[14px] font-semibold text-slate-700 shrink-0">
            Saccharomyces cerevisiae (ekmek mayası)
          </div>
        </div>

        {/* Sağ: Piruvat -> Asetaldehit + CO2 -> Etil Alkol */}
        <div className="col-span-8 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 720 350" className="w-full h-full">
            <CarbonChain cx={120} cy={150} count={3} color={BIO_COLORS.sky} label="3C Piruvat" spacing={28} radius={13} />
            <FlowArrow x1={180} y1={150} x2={265} y2={150} t={Math.max(0.35, co2T)} color={BIO_COLORS.amber} />

            {/* CO2 çıkışı */}
            <MoleculePill
              cx={225}
              cy={r2(lerp(140, 62, co2T))}
              text="CO₂ ↑"
              bg="#FFE4E6"
              border="#E11D48"
              width={92}
              height={34}
              opacity={co2T}
            />

            {/* 2C Asetaldehit */}
            <g opacity={acetT ? 1 : 0.3}>
              <CarbonChain cx={355} cy={150} count={2} color={BIO_COLORS.amber} label="2C Asetaldehit" spacing={30} radius={13} />
            </g>

            {/* NADH -> NAD+ ve Etil Alkol */}
            <FlowArrow x1={420} y1={150} x2={520} y2={150} t={ethT} color={BIO_COLORS.emerald} />
            <MoleculePill cx={470} cy={90} text="NADH → NAD⁺" bg="#E0F2FE" border="#0284C7" width={145} height={32} opacity={ethT} />

            <g opacity={ethT > 0.2 ? 1 : 0.25}>
              <CarbonChain cx={610} cy={150} count={2} color={BIO_COLORS.emerald} label="2C Etil Alkol" spacing={30} radius={13} />
            </g>

            <g transform="translate(360, 295)">
              <rect x="-310" y="-22" width="620" height="44" rx="22" fill="#0F172A" />
              <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
                3C PİRUVAT → 2C ASETALDEHİT + CO₂  ·  ASETALDEHİT → ETİL ALKOL
              </text>
            </g>
          </svg>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 26 — ETİL ALKOL FERMANTASYONUNUN GÜNLÜK HAYATTAKİ ÖRNEĞİ */
export function HsScene26EtilAlkolGunlukHayat(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const doughT = easeInOutCubic(cueProgress(props, 'hamurun kabarmasını sağlar', 0.55, 0.92, 1.4));
  const showBread = hasReachedCue(props, 'ekmek hamurunun içinde', 0.42);

  return (
    <BioStage
      ariaLabel="Etil alkol fermantasyonu günlük hayat"
      title="Etil Alkol Fermantasyonu: Günlük Hayat"
      rightTag="CO₂ Gazı ve Hamurun Kabarması"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <BioPhotoCard
          src="yeast-sem.jpg"
          alt="Maya mantarı elektron mikroskobu"
          label="Maya Mantarları"
          sublabel="Tomurcuklanan maya hücreleri CO₂ üretir."
          accentColor={BIO_COLORS.amber}
          imgHeightClass="h-[220px]"
        />

        <BioPhotoCard
          src="plant-seed.jpg"
          alt="Çimlenen bitki tohumları"
          label="Bitki Tohumları"
          sublabel="Oksijen yetersizliğinde geçici etil alkol fermantasyonu."
          accentColor={BIO_COLORS.emerald}
          imgHeightClass="h-[220px]"
        />

        <CueReveal visible={showBread} className="min-h-0 h-full">
          <div className="h-full rounded-2xl bg-white/95 border-2 border-amber-400 shadow-sm p-3 flex flex-col min-h-0 overflow-hidden">
            <div className="flex items-center justify-between mb-2 shrink-0">
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 text-[13px] font-extrabold">
                Ekmek Hamuru (Kabarma)
              </span>
              <span className="text-[13px] font-black text-rose-700">CO₂ Kabarcıkları ↑</span>
            </div>
            <div className="w-full h-[220px] shrink-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center p-1">
              <img
                src={videoAssetUrl('hucresel-solunum/bread-dough.jpg')}
                alt="Kabaran ekmek hamurları"
                className="w-full h-full object-contain rounded-lg transition-transform duration-500"
                style={{ transform: `scale(${r2(lerp(0.92, 1.08, doughT))})` }}
              />
            </div>
            <div className="mt-2 text-[15px] font-bold text-slate-800 shrink-0">
              Biriken CO₂ gazı hamurun hacmini artırarak kabarmasını sağlar.
            </div>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 27 — LAKTİK ASİT FERMANTASYONU */
export function HsScene27LaktikAsitFermantasyonu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const convT = easeInOutCubic(cueProgress(props, 'doğrudan laktik aside', 0.28, 0.65, 1.2));
  const noCo2 = hasReachedCue(props, 'karbondioksit ayrılması gerçekleşmez', 0.66);

  return (
    <BioStage
      ariaLabel="Laktik asit fermantasyonu"
      title="Laktik Asit Fermantasyonu"
      rightTag="CO₂ Çıkışı Yok"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col gap-4">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
          <svg viewBox="0 0 1120 300" className="w-full h-full">
            <CarbonChain cx={230} cy={150} count={3} color={BIO_COLORS.sky} label="3C Piruvat" spacing={36} radius={16} />

            <FlowArrow x1={330} y1={150} x2={755} y2={150} t={Math.max(0.35, convT)} color={BIO_COLORS.sky} strokeWidth={4.5} />
            <MoleculePill cx={540} cy={88} text="NADH → NAD⁺ (Hidrojen aktarılır)" bg="#E0F2FE" border="#0284C7" width={310} height={38} opacity={convT} />

            <g opacity={convT > 0.35 ? 1 : 0.3}>
              <CarbonChain cx={890} cy={150} count={3} color={BIO_COLORS.teal} label="3C Laktik Asit" sublabel="Karbon sayısı 3 olarak korunur" spacing={36} radius={16} />
            </g>
          </svg>
        </div>

        <CueReveal visible={noCo2}>
          <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 px-6 py-4 flex items-center justify-center gap-6 shrink-0">
            <span className="text-[20px] font-black text-sky-950">3C PİRUVAT → 3C LAKTİK ASİT</span>
            <span className="px-4 py-1 rounded-full bg-rose-600 text-white text-[17px] font-black">
              CO₂ ÇIKIŞI YOK
            </span>
          </div>
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 28 — LAKTİK ASİT FERMANTASYONUNUN GÖRÜLDÜĞÜ YERLER */
export function HsScene28LaktikAsitGorulduguYerler(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s1 = hasReachedCue(props, 'yoğurt ve peynir', 0.12);
  const s2 = hasReachedCue(props, 'olgun alyuvarlarında', 0.42);
  const s3 = hasReachedCue(props, 'İnsan çizgili kaslarında', 0.72);

  return (
    <BioStage
      ariaLabel="Laktik asit fermantasyonunun görüldüğü yerler"
      title="Laktik Asit Fermantasyonu Örnekleri"
      rightTag="Canlı ve Hücre Örnekleri"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        <div className={`min-h-0 h-full transition-opacity duration-500 ${s1 ? 'opacity-100' : 'opacity-100'}`}>
          <BioPhotoCard
            src="yogurt.jpg"
            alt="Yoğurt üretimi ve yoğurt"
            label="Yoğurt & Peynir Bakterileri"
            sublabel="Lactobacillus bakterileri sütü yoğurda dönüştürür."
            accentColor={BIO_COLORS.sky}
            imgHeightClass="h-[220px]"
            className="h-full"
          />
        </div>

        <CueReveal visible={s2} className="min-h-0 h-full">
          <BioPhotoCard
            src="red-blood-cells.jpg"
            alt="Memeli olgun alyuvarları SEM görüntüsü"
            label="Memeli Olgun Alyuvarları"
            sublabel="Mitokondrileri olmadığı için laktik asit fermantasyonu yapar."
            accentColor={BIO_COLORS.rose}
            imgHeightClass="h-[220px]"
            className="h-full"
          />
        </CueReveal>

        <CueReveal visible={s3} className="min-h-0 h-full">
          <BioPhotoCard
            src="skeletal-muscle.jpg"
            alt="Çizgili kas dokusu mikroskop görüntüsü"
            label="İnsan Çizgili Kasları"
            sublabel="Yoğun egzersizde O₂ yetersiz kaldığında devreye girer."
            accentColor={BIO_COLORS.amber}
            imgHeightClass="h-[220px]"
            className="h-full"
          />
        </CueReveal>
      </div>
    </BioStage>
  );
}

/** SAHNE 29 — İKİ FERMANTASYONUN KARŞILAŞTIRILMASI */
export function HsScene29IkiFermantasyonKarsilastirmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const common = hasReachedCue(props, 'NAD artı yeniden elde edilir', 0.28);
  const eth = hasReachedCue(props, 'Etil alkol fermantasyonunda', 0.52);
  const lac = hasReachedCue(props, 'Laktik asit fermantasyonunda', 0.76);

  const rows = [
    { feature: 'Başlangıç Maddesi', a: 'Piruvat (3C)', b: 'Piruvat (3C)', vis: true },
    { feature: 'Son Ürün', a: 'Etil Alkol (2C)', b: 'Laktik Asit (3C)', vis: eth || lac },
    { feature: 'CO₂ Çıkışı', a: 'Var', b: 'Yok', vis: lac },
    { feature: 'NAD⁺ Yenilenmesi', a: 'Var', b: 'Var', vis: common },
    { feature: 'ATP Net Kazancı', a: '2 ATP', b: '2 ATP', vis: common },
  ];

  return (
    <BioStage
      ariaLabel="İki fermantasyonun karşılaştırılması"
      title="İki Fermantasyonun Karşılaştırılması"
      rightTag="Sitoplazmada Gerçekleşir"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-center">
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-3 bg-teal-800 text-white px-6 py-3.5 text-[18px] font-black">
            <div>Özellik</div>
            <div className="text-amber-300">Etil Alkol Fermantasyonu</div>
            <div className="text-sky-300">Laktik Asit Fermantasyonu</div>
          </div>
          {rows.map((r) => (
            <div
              key={r.feature}
              className={`grid grid-cols-3 px-6 py-4 border-b border-slate-200 text-[18px] font-bold transition-opacity duration-300 ${
                r.vis ? 'opacity-100' : 'opacity-25'
              }`}
            >
              <div className="text-slate-900 font-extrabold">{r.feature}</div>
              <div className="text-amber-900">{r.a}</div>
              <div className="text-sky-900">{r.b}</div>
            </div>
          ))}
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 30 — TÜM KONUNUN BÜYÜK SENTEZİ */
export function HsScene30TumKonununBuyukSentezi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const glyc = hasReachedCue(props, 'Glikoz glikolize girer', 0.2);
  const aer = easeOutCubic(cueProgress(props, 'oksijenli solunumda mitokondride', 0.35, 0.58, 1.0));
  const ferm = easeOutCubic(cueProgress(props, 'fermantasyon yoluyla', 0.56, 0.78, 1.0));
  const nutr = easeOutCubic(cueProgress(props, 'Yağlar ve proteinler de', 0.78, 0.98, 1.0));

  return (
    <BioStage
      ariaLabel="Tüm konunun büyük sentezi"
      title="Tüm Konunun Büyük Sentezi"
      rightTag="Bütüncül Bilimsel Model"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Sol: Besin girişleri */}
          <MoleculePill cx={130} cy={190} text="Glikoz (6C)" bg="#CCFBF1" border="#0D9488" width={150} height={42} />
          <g opacity={r2(Math.max(0.2, nutr))}>
            <MoleculePill cx={130} cy={78} text="Yağlar (Gliserol)" bg="#FEF3C7" border="#D97706" width={175} height={36} />
            <FlowArrow x1={222} y1={85} x2={315} y2={155} t={nutr} color={BIO_COLORS.amber} dashed />
            <MoleculePill cx={130} cy={302} text="Proteinler (Amino Asit)" bg="#FFE4E6" border="#E11D48" width={205} height={36} />
            <FlowArrow x1={236} y1={296} x2={540} y2={165} t={nutr} color={BIO_COLORS.rose} dashed />
          </g>

          {/* Merkez: Glikoliz -> Piruvat */}
          <FlowArrow x1={210} y1={190} x2={275} y2={190} t={glyc ? 1 : 0.4} color={BIO_COLORS.teal} />
          <g transform="translate(360, 190)">
            <rect x="-78" y="-44" width="156" height="88" rx="18" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3" />
            <text x="0" y="-6" textAnchor="middle" fill="#0F172A" fontSize="19" fontWeight="900">Glikoliz</text>
            <text x="0" y="20" textAnchor="middle" fill="#0F766E" fontSize="14" fontWeight="700">→ 2 Piruvat</text>
          </g>

          {/* Üst Kol: Oksijenli Solunum (Mitokondri) */}
          <FlowArrow x1={445} y1={170} x2={545} y2={98} t={aer} color={BIO_COLORS.emerald} />
          <g opacity={r2(Math.max(0.25, aer))}>
            <MoleculePill cx={650} cy={92} text="Piruvat Oks. → Krebs" bg="#D1FAE5" border="#059669" width={215} height={44} />
            <FlowArrow x1={762} y1={92} x2={845} y2={92} t={aer} color={BIO_COLORS.emerald} />
            <MoleculePill cx={965} cy={92} text="ETS → Yüksek ATP + H₂O" bg="#059669" border="#047857" textColor="#FFFFFF" width={235} height={46} />
          </g>

          {/* Alt Kol: Fermantasyon (O2 yok, ETS yok) */}
          <FlowArrow x1={445} y1={210} x2={545} y2={282} t={ferm} color={BIO_COLORS.amber} />
          <g opacity={r2(Math.max(0.25, ferm))}>
            <MoleculePill cx={650} cy={285} text="Fermantasyon (NAD⁺)" bg="#FEF3C7" border="#D97706" width={215} height={44} />
            <FlowArrow x1={762} y1={285} x2={845} y2={252} t={ferm} color={BIO_COLORS.amber} />
            <FlowArrow x1={762} y1={285} x2={845} y2={318} t={ferm} color={BIO_COLORS.sky} />
            <MoleculePill cx={965} cy={246} text="Etil Alkol + CO₂" bg="#FEF3C7" border="#D97706" width={190} height={36} />
            <MoleculePill cx={965} cy={322} text="Laktik Asit (CO₂ yok)" bg="#E0F2FE" border="#0284C7" width={210} height={36} />
          </g>
        </svg>
      </div>
    </BioStage>
  );
}
