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

/** SAHNE 08 — KREBS DÖNGÜSÜNÜN BAŞLAMASI */
export function HsScene08KrebsBaslamasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const joinT = easeInOutCubic(cueProgress(props, 'dört karbonlu bir bileşikle', 0.25, 0.58, 1.3));
  const citricT = easeOutBack(cueProgress(props, 'altı karbonlu sitrik asit', 0.56, 0.85, 1.1));
  const cycleStart = hasReachedCue(props, 'Krebs döngüsü başlar', 0.78);

  return (
    <BioStage
      ariaLabel="Krebs döngüsünün başlaması"
      title="Krebs Döngüsünün Başlaması"
      rightTag="Mitokondri Matriksi"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Arka plan: Mitokondri matriksi */}
          <rect x="24" y="20" width="1072" height="340" rx="28" fill="#FFFBEB" stroke="#F59E0B" strokeWidth="3" />
          <text x="54" y="56" fill="#B45309" fontSize="15" fontWeight="800">MİTOKONDRİ MATRİKSİ</text>

          {/* 4C + 2C birleşimi */}
          {citricT < 0.3 && (
            <>
              <CarbonChain cx={r2(lerp(330, 510, joinT))} cy={160} count={4} color={BIO_COLORS.amber} label="4C Bileşik" spacing={32} radius={14} />
              <CarbonChain cx={r2(lerp(790, 620, joinT))} cy={160} count={2} color={BIO_COLORS.teal} label="2C Asetil-CoA" spacing={32} radius={14} />
            </>
          )}

          {/* 6C Sitrik Asit + dairesel döngü oku */}
          {citricT >= 0.2 && (
            <g opacity={r2(Math.min(1, citricT * 1.4))}>
              <circle
                cx={560}
                cy={190}
                r={125}
                fill="none"
                stroke="#0D9488"
                strokeWidth="4"
                strokeDasharray="10 8"
                opacity={cycleStart ? 0.85 : 0.25}
              />
              <CarbonChain cx={560} cy={145} count={6} color={BIO_COLORS.emerald} label="6C Sitrik Asit" sublabel="Krebs döngüsünün ilk ürünü" spacing={32} radius={14} />
            </g>
          )}

          <g transform="translate(560, 326)">
            <rect x="-185" y="-22" width="370" height="44" rx="22" fill="#0F172A" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
              4C + 2C → 6C Sitrik Asit
            </text>
          </g>
        </svg>
      </div>
    </BioStage>
  );
}

/** SAHNE 09 — KREBS DÖNGÜSÜNDE MADDE DÖNÜŞÜMLERİ */
export function HsScene09KrebsMaddeDonusumleri(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const co2T = easeOutCubic(cueProgress(props, 'karbondioksit açığa çıkar', 0.32, 0.6, 1.2));
  const carriersT = easeOutBack(cueProgress(props, 'NADH ile FADH iki', 0.58, 0.9, 1.2));

  const angle = progress * Math.PI * 2;
  const dotX = Number((560 + Math.cos(angle - Math.PI / 2) * 125).toFixed(2));
  const dotY = Number((190 + Math.sin(angle - Math.PI / 2) * 125).toFixed(2));

  return (
    <BioStage
      ariaLabel="Krebs döngüsünde madde dönüşümleri"
      title="Krebs Döngüsünde Madde Dönüşümleri"
      rightTag="Döngüsel Tepkimeler"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Döngü halkası */}
          <circle cx={560} cy={190} r={125} fill="#F0FDFA" stroke="#0D9488" strokeWidth="6" />
          <text x={560} y={186} textAnchor="middle" fill="#0F172A" fontSize="22" fontWeight="900">KREBS</text>
          <text x={560} y={212} textAnchor="middle" fill="#0F766E" fontSize="15" fontWeight="700">DÖNGÜSÜ</text>

          {/* Hareket eden karbon ara molekülü */}
          <circle cx={dotX} cy={dotY} r={16} fill="#0284C7" stroke="#FFFFFF" strokeWidth="3" />

          {/* Üst: 6C Sitrik Asit girişi */}
          <MoleculePill cx={560} cy={46} text="6C Sitrik Asit" bg="#D1FAE5" border="#059669" width={160} height={36} />
          {/* Alt: 4C bileşiğin yenilenmesi */}
          <MoleculePill cx={560} cy={334} text="4C Bileşik Yenilenir" bg="#FEF3C7" border="#D97706" width={205} height={36} />

          {/* Sol: CO2 çıkışları */}
          <g opacity={r2(Math.max(0.2, co2T))}>
            <FlowArrow x1={430} y1={160} x2={310} y2={120} t={co2T} color={BIO_COLORS.rose} />
            <MoleculePill cx={220} cy={112} text="CO₂ Çıkışı" bg="#FFE4E6" border="#E11D48" width={140} height={38} />
          </g>

          {/* Sağ: NADH ve FADH2 oluşumu */}
          <g opacity={r2(Math.max(0.2, carriersT))}>
            <FlowArrow x1={690} y1={155} x2={810} y2={120} t={carriersT} color={BIO_COLORS.sky} />
            <MoleculePill cx={910} cy={115} text="NAD⁺ → NADH" bg="#E0F2FE" border="#0284C7" width={168} height={38} />
            <FlowArrow x1={690} y1={225} x2={810} y2={260} t={carriersT} color={BIO_COLORS.violet} />
            <MoleculePill cx={910} cy={265} text="FAD → FADH₂" bg="#EDE9FE" border="#7C3AED" width={168} height={38} />
          </g>
        </svg>
      </div>
    </BioStage>
  );
}

/** SAHNE 10 — KREBS DÖNGÜSÜNDE TOPLAM KAZANÇ */
export function HsScene10KrebsToplamKazanc(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const twoCycles = hasReachedCue(props, 'iki kez gerçekleşir', 0.12);
  const showAtp = hasReachedCue(props, 'iki ATP', 0.42);
  const showNadh = hasReachedCue(props, 'altı NADH', 0.56);
  const showFadh = hasReachedCue(props, 'iki FADH iki', 0.72);
  const showCo2 = hasReachedCue(props, 'dört karbondioksit', 0.85);

  const totals = [
    { label: '2 ATP', sub: 'Doğrudan sentez', visible: showAtp, bg: 'bg-emerald-50 border-emerald-400 text-emerald-950' },
    { label: '6 NADH', sub: 'ETS elektron taşıyıcısı', visible: showNadh, bg: 'bg-sky-50 border-sky-400 text-sky-950' },
    { label: '2 FADH₂', sub: 'ETS elektron taşıyıcısı', visible: showFadh, bg: 'bg-violet-50 border-violet-400 text-violet-950' },
    { label: '4 CO₂', sub: 'Atık gaz olarak çıkar', visible: showCo2, bg: 'bg-rose-50 border-rose-400 text-rose-950' },
  ];

  return (
    <BioStage
      ariaLabel="Krebs döngüsünde toplam kazanç"
      title="Krebs Döngüsünde Toplam Kazanç"
      rightTag="1 Glikoz = 2 Döngü"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-5">
        {/* Üst: 2 Asetil-CoA = 2 Döngü */}
        <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex items-center justify-center gap-8">
          <div className="flex items-center gap-3 px-4 py-2 rounded-xl bg-teal-50 border border-teal-300">
            <span className="text-[18px] font-black text-teal-950">1. Asetil-CoA</span>
            <span className="text-[15px] font-bold text-teal-700">→ 1. Krebs Döngüsü</span>
          </div>
          <span className="text-[24px] font-black text-slate-400">+</span>
          <div
            className={`flex items-center gap-3 px-4 py-2 rounded-xl bg-teal-50 border border-teal-300 transition-opacity duration-500 ${
              twoCycles ? 'opacity-100' : 'opacity-30'
            }`}
          >
            <span className="text-[18px] font-black text-teal-950">2. Asetil-CoA</span>
            <span className="text-[15px] font-bold text-teal-700">→ 2. Krebs Döngüsü</span>
          </div>
        </div>

        {/* Alt: 4 Ürün Kartı */}
        <div className="grid grid-cols-4 gap-5 flex-1 min-h-0 items-center">
          {totals.map((item) => (
            <CueReveal key={item.label} visible={item.visible} className="h-full">
              <div className={`h-full rounded-2xl border-2 shadow-sm p-5 flex flex-col items-center justify-center text-center gap-2 ${item.bg}`}>
                <div className="text-[38px] font-black tracking-tight">{item.label}</div>
                <div className="text-[15px] font-bold opacity-85">{item.sub}</div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 11 — ETS: ELEKTRONLARIN YOLCULUĞU */
export function HsScene11EtsElektronlarinYolculugu(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const cristaeActive = hasReachedCue(props, 'krista zarında bulunur', 0.38);
  const prokActive = hasReachedCue(props, 'hücre zarının katlanmalarında', 0.72);
  const eFlow = easeInOutCubic(cueProgress(props, 'krista zarında bulunur', 0.35, 0.9, 2.2));

  const electronX = r2(lerp(90, 480, (progress * 1.8) % 1));

  return (
    <BioStage
      ariaLabel="ETS elektronların yolculuğu"
      title="ETS: Elektronların Yolculuğu"
      rightTag="En Fazla ATP Üretilen Evre"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Gerçek Mitokondri Elektron Mikroskobu */}
        <div className="col-span-5 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-3 flex flex-col overflow-hidden">
          <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-900 text-[13px] font-extrabold self-start mb-2 shrink-0">
            Gerçek Mitokondri (TEM)
          </span>
          <div className="w-full flex-1 min-h-0 rounded-xl bg-slate-100 overflow-hidden flex items-center justify-center">
            <img
              src={videoAssetUrl('hucresel-solunum/mitochondria-tem.jpg')}
              alt="Mitokondri transmisyon elektron mikroskobu görüntüsü"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="mt-2 text-[14px] font-semibold text-slate-700 shrink-0">
            İç zar kıvrımları (krista) yüzey alanını artırır.
          </div>
        </div>

        {/* Sağ: Krista Zarı ETS Kompleksleri + Elektron Akışı */}
        <div className="col-span-7 min-h-0 flex flex-col gap-3">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
            <svg viewBox="0 0 620 260" className="w-full h-full">
              <text x="20" y="28" fill="#0369A1" fontSize="15" fontWeight="800">KRİSTA ZARI (Ökaryot)</text>
              {/* Çift fosfolipit zar bandı */}
              <rect x="20" y="95" width="580" height="64" rx="14" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
              {/* 4 ETS protein kompleksi */}
              {[110, 230, 350, 470].map((kx, idx) => (
                <g key={kx} transform={`translate(${kx}, 127)`}>
                  <rect
                    x="-34"
                    y="-48"
                    width="68"
                    height="96"
                    rx="16"
                    fill={cristaeActive ? '#0284C7' : '#94A3B8'}
                    stroke="#FFFFFF"
                    strokeWidth="2.5"
                  />
                  <text x="0" y="-12" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
                    ETS {idx + 1}
                  </text>
                </g>
              ))}
              {/* NADH & FADH2 girişi */}
              <MoleculePill cx={110} cy={225} text="NADH / FADH₂" bg="#E0F2FE" border="#0284C7" width={155} height={34} />
              <FlowArrow x1={110} y1={205} x2={110} y2={175} t={Math.max(0.4, eFlow)} color={BIO_COLORS.sky} />
              {/* Hareket eden elektron */}
              <circle cx={electronX} cy={152} r={10} fill="#FACC15" stroke="#0F172A" strokeWidth="2.5" />
              <text x={electronX} y={156} textAnchor="middle" fill="#0F172A" fontSize="11" fontWeight="900">e⁻</text>
            </svg>
          </div>

          <CueReveal visible={prokActive}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 px-5 py-3 text-[16px] font-extrabold text-sky-950 shrink-0">
              Prokaryotlarda mitokondri yoktur; ETS hücre zarının katlanmalarında yer alır.
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}

/** SAHNE 12 — ETS'DE ATP SENTEZİ */
export function HsScene12EtsAtpSentezi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pumpT = easeInOutCubic(cueProgress(props, 'protonlar zarın bir tarafında', 0.25, 0.58, 1.4));
  const synthT = easeInOutCubic(cueProgress(props, 'ATP sentez mekanizmasını', 0.55, 0.9, 1.5));
  const showAtp = hasReachedCue(props, 'yüksek miktarda ATP', 0.78);

  return (
    <BioStage
      ariaLabel="ETS de ATP sentezi"
      title="ETS'de ATP Sentezi"
      rightTag="Proton Gradyanı & ATP Sentaz"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Üst: Zarlar arası boşluk (H+ yoğun) */}
          <rect x="30" y="20" width="1060" height="125" rx="20" fill="#E0F2FE" />
          <text x="56" y="52" fill="#0369A1" fontSize="15" fontWeight="800">ZARLAR ARASI BOŞLUK (Yüksek H⁺ Yoğunluğu)</text>

          {/* Krista zarı */}
          <rect x="30" y="145" width="1060" height="58" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />

          {/* Alt: Matriks */}
          <rect x="30" y="203" width="1060" height="150" rx="20" fill="#F0FDFA" />
          <text x="56" y="335" fill="#0F766E" fontSize="15" fontWeight="800">MİTOKONDRİ MATRİKSİ</text>

          {/* ETS Kompleksleri (Sol) -> Proton pompalama */}
          {[200, 360, 520].map((kx, i) => (
            <g key={kx}>
              <rect x={kx - 36} y="128" width="72" height="92" rx="16" fill="#0284C7" stroke="#FFFFFF" strokeWidth="2.5" />
              <FlowArrow x1={kx} y1={230} x2={kx} y2={r2(lerp(220, 90, pumpT))} t={pumpT} color={BIO_COLORS.sky} />
              <circle cx={kx} cy={r2(lerp(220, 82, pumpT))} r={14} fill="#0284C7" stroke="#FFFFFF" strokeWidth="2" />
              <text x={kx} y={r2(lerp(220, 82, pumpT)) + 5} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">H⁺</text>
              {i < 2 && <FlowArrow x1={kx + 40} y1={174} x2={kx + 120} y2={174} t={pumpT} color="#FACC15" />}
            </g>
          ))}

          {/* ATP Sentaz (Sağ) -> H+ geri dönüşü & ATP sentezi */}
          <g transform="translate(840, 174)">
            <rect x="-52" y="-58" width="104" height="116" rx="28" fill="#059669" stroke="#FFFFFF" strokeWidth="3" />
            <text x="0" y="-8" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">ATP</text>
            <text x="0" y="14" textAnchor="middle" fill="#D1FAE5" fontSize="15" fontWeight="800">Sentaz</text>
          </g>

          {/* H+ geri akışı */}
          <FlowArrow x1={840} y1={72} x2={840} y2={265} t={synthT} color={BIO_COLORS.emerald} strokeWidth={4.5} />

          {/* ADP + P -> ATP */}
          <MoleculePill cx={710} cy={285} text="ADP + P" bg="#F1F5F9" border="#64748B" width={115} height={36} />
          <FlowArrow x1={775} y1={285} x2={915} y2={285} t={synthT} color={BIO_COLORS.emerald} />
          <MoleculePill
            cx={995}
            cy={285}
            text="ATP"
            bg="#059669"
            border="#047857"
            textColor="#FFFFFF"
            width={110}
            height={42}
            opacity={showAtp ? 1 : 0.25}
          />
        </svg>
      </div>
    </BioStage>
  );
}

/** SAHNE 13 — OKSİJENİN GÖREVİ VE SU OLUŞUMU */
export function HsScene13OksijeninGoreviVeSu(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const o2In = easeOutCubic(cueProgress(props, 'oksijen görev alır', 0.15, 0.45, 1.0));
  const waterOut = easeOutBack(cueProgress(props, 'su molekülünün oluşmasını', 0.48, 0.85, 1.2));

  return (
    <BioStage
      ariaLabel="Oksijenin görevi ve su oluşumu"
      title="Oksijenin Görevi ve Su Oluşumu"
      rightTag="Son Elektron Alıcısı"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4">
        <svg viewBox="0 0 1120 380" className="w-full h-full">
          {/* Sol: Son ETS taşıyıcısından gelen elektron ve H+ */}
          <g transform="translate(220, 175)">
            <rect x="-150" y="-75" width="300" height="150" rx="22" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            <text x="0" y="-22" textAnchor="middle" fill="#0369A1" fontSize="16" fontWeight="800">ETS SONU</text>
            <text x="0" y="14" textAnchor="middle" fill="#0F172A" fontSize="24" fontWeight="900">2e⁻ + 2H⁺</text>
          </g>

          <FlowArrow x1={380} y1={175} x2={495} y2={175} t={o2In} color={BIO_COLORS.sky} />

          {/* Orta: Oksijen (Son Elektron Alıcısı) */}
          <g transform="translate(590, 175)" opacity={r2(Math.max(0.25, o2In))}>
            <circle cx={0} cy={0} r={72} fill="#DBEAFE" stroke="#2563EB" strokeWidth="4" />
            <text x="0" y="-6" textAnchor="middle" fill="#1E3A8A" fontSize="30" fontWeight="900">½ O₂</text>
            <text x="0" y="24" textAnchor="middle" fill="#1D4ED8" fontSize="14" fontWeight="800">Son Elektron Alıcısı</text>
          </g>

          <FlowArrow x1={672} y1={175} x2={795} y2={175} t={waterOut} color={BIO_COLORS.teal} />

          {/* Sağ: H2O ürünü */}
          <g transform="translate(915, 175)" opacity={r2(Math.max(0.2, waterOut))}>
            <rect x="-105" y="-65" width="210" height="130" rx="24" fill="#CCFBF1" stroke="#0D9488" strokeWidth="3.5" />
            <text x="0" y="-4" textAnchor="middle" fill="#0F766E" fontSize="34" fontWeight="900">H₂O</text>
            <text x="0" y="30" textAnchor="middle" fill="#115E59" fontSize="16" fontWeight="800">Su Oluşumu</text>
          </g>

          <g transform="translate(560, 328)">
            <rect x="-250" y="-22" width="500" height="44" rx="22" fill="#0F172A" />
            <text x="0" y="6" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">
              SON ELEKTRON ALICISI: O₂  ·  ÜRÜN: H₂O
            </text>
          </g>
        </svg>
      </div>
    </BioStage>
  );
}

/** SAHNE 14 — ÜÇ EVRENİN KARŞILAŞTIRILMASI */
export function HsScene14UcEvreninKarsilastirilmasi(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const r1 = hasReachedCue(props, 'Glikoliz sitoplazmada', 0.22);
  const r2Row = hasReachedCue(props, 'Krebs döngüsü mitokondri', 0.44);
  const r3 = hasReachedCue(props, 'krista zarında görev', 0.64);
  const prok = hasReachedCue(props, 'Prokaryotlarda mitokondri', 0.8);

  return (
    <BioStage
      ariaLabel="Üç evrenin karşılaştırılması"
      title="Üç Evrenin Karşılaştırılması"
      rightTag="Gerçekleştiği Yerler"
      thumbnail={thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 gap-6 min-h-0 items-center">
        {/* Sol: Hücre + Mitokondri Konum Şeması */}
        <div className="col-span-5 h-full min-h-0 rounded-2xl bg-white/95 border border-slate-200 shadow-sm p-4 flex items-center justify-center">
          <svg viewBox="0 0 460 360" className="w-full h-full">
            <rect x="14" y="14" width="432" height="332" rx="30" fill="#F0FDFA" stroke="#0D9488" strokeWidth="3.5" />
            <text x="38" y="48" fill="#0F766E" fontSize="15" fontWeight="800">SİTOPLAZMA (Glikoliz)</text>
            <MitochondrionVector cx={230} cy={200} scale={0.85} highlightMatrix={r2Row && !r3} highlightCristae={r3} />
            {r2Row && (
              <MoleculePill cx={230} cy={200} text="Matriks: Krebs" bg="#FEF3C7" border="#D97706" width={155} height={34} />
            )}
            {r3 && (
              <MoleculePill cx={230} cy={292} text="Krista Zarı: ETS" bg="#E0F2FE" border="#0284C7" width={170} height={34} />
            )}
          </svg>
        </div>

        {/* Sağ: Karşılaştırma Tablosu + Prokaryot Notu */}
        <div className="col-span-7 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white/95 border border-slate-200 shadow-sm overflow-hidden">
            <div className="grid grid-cols-2 bg-teal-800 text-white px-5 py-3 text-[16px] font-extrabold">
              <div>Evre</div>
              <div>Gerçekleştiği Yer (Ökaryot)</div>
            </div>
            <div className={`grid grid-cols-2 px-5 py-4 border-b border-slate-200 text-[18px] font-bold transition-opacity ${r1 ? 'opacity-100 bg-teal-50/70' : 'opacity-25'}`}>
              <div className="text-teal-950">1. Glikoliz</div>
              <div className="text-slate-800">Sitoplazma</div>
            </div>
            <div className={`grid grid-cols-2 px-5 py-4 border-b border-slate-200 text-[18px] font-bold transition-opacity ${r2Row ? 'opacity-100 bg-amber-50/70' : 'opacity-25'}`}>
              <div className="text-amber-950">2. Krebs Döngüsü</div>
              <div className="text-slate-800">Mitokondri matriksi</div>
            </div>
            <div className={`grid grid-cols-2 px-5 py-4 text-[18px] font-bold transition-opacity ${r3 ? 'opacity-100 bg-sky-50/70' : 'opacity-25'}`}>
              <div className="text-sky-950">3. ETS</div>
              <div className="text-slate-800">Mitokondri krista zarı</div>
            </div>
          </div>

          <CueReveal visible={prok}>
            <div className="rounded-2xl bg-violet-50 border border-violet-300 px-5 py-3 text-[16px] font-extrabold text-violet-950">
              Prokaryotlarda mitokondri bulunmadığı için ETS hücre zarının katlanmalarında yer alır.
            </div>
          </CueReveal>
        </div>
      </div>
    </BioStage>
  );
}
