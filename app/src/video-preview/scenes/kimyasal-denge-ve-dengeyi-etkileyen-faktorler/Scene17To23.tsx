'use client';

import React from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, Flame, Gauge, Snowflake } from 'lucide-react';
import { cueProgress, easeInOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ActivationEnergySvg,
  ASSET_BASE,
  CHEM_COLORS,
  ChemStage,
  CueReveal,
  EquilibriumMolecules,
  n2,
  PhotoCard,
  useChemSfx,
} from './shared';

/** SAHNE 17 — LE CHATELIER İLKESİ (before-after) */
export function ChemScene17LeChatelier(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const addMatter = hasReachedCue(props, 'yeni bir madde ekledik', 0.24);
  const changeTemp = hasReachedCue(props, 'sıcaklığı değiştirdik', 0.42);
  const shiftStep = hasReachedCue(props, 'etkisini azaltacak yönde', 0.58);
  const titleBadge = hasReachedCue(props, 'Le Chatelier ilkesi', 0.75);

  useChemSfx(shiftStep, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(titleBadge, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Le Chatelier İlkesi"
      eyebrow="Bölüm D • Le Chatelier İlkesi"
      title="Sistem Dış Etkiye Nasıl Karşılık Verir?"
      tag="Etki → Karşı Tepki"
      caption="Dengedeki sisteme dış etki yapıldığında sistem etkiyi azaltacak yönde yeni dengeye ulaşır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-5 flex flex-col justify-center gap-4">
          <div className="text-[20px] font-black text-slate-900">1. Dış Müdahale</div>
          <div
            className={`rounded-xl border-2 p-4 transition-all ${
              addMatter ? 'bg-blue-50 border-blue-400 text-blue-950' : 'bg-slate-50 border-slate-200 text-slate-700'
            }`}
          >
            <div className="text-[17px] font-black">Madde Ekleme / Çıkarma</div>
            <div className="text-[14px] font-semibold mt-0.5">Derişim dengesi bozulur</div>
          </div>
          <CueReveal visible={changeTemp}>
            <div className="rounded-xl bg-orange-50 border-2 border-orange-400 p-4 text-orange-950">
              <div className="text-[17px] font-black">Sıcaklık veya Hacim Değişimi</div>
              <div className="text-[14px] font-semibold mt-0.5">Sistem yeni bir denge arar</div>
            </div>
          </CueReveal>
        </div>

        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-teal-400 shadow-sm p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-black text-slate-900">2. Sistemin Yanıtı</span>
            <CueReveal visible={titleBadge}>
              <span className="px-4 py-1 rounded-full bg-teal-600 text-white text-[14px] font-extrabold">
                Le Chatelier İlkesi
              </span>
            </CueReveal>
          </div>

          <div className="flex-1 min-h-0 rounded-xl bg-slate-50 border border-slate-200 overflow-hidden">
            <svg viewBox="0 0 520 210" className="w-full h-full">
              <EquilibriumMolecules
                boxX={20}
                boxY={16}
                boxW={480}
                boxH={178}
                totalCount={16}
                productRatio={shiftStep ? 0.65 : addMatter ? 0.25 : 0.5}
                timeSec={props.sceneTime}
                showBonds
              />
            </svg>
          </div>

          <CueReveal visible={shiftStep}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-center text-[17px] font-extrabold text-emerald-950">
              Dış Etki → Etkiyi Azaltan Yön → Yeni Denge
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 18 — DERİŞİM ETKİSİ (interface-simulation) */
export function ChemScene18Concentration(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const addReactant = hasReachedCue(props, 'tepkenlerden birini eklediğimizi', 0.14);
  const consumeDir = hasReachedCue(props, 'onu tüketen yöne', 0.42);
  const removeProd = hasReachedCue(props, 'bir madde çekersek', 0.62);
  const kcSame = hasReachedCue(props, 'Kc değerini değiştirmez', 0.85);

  useChemSfx(consumeDir, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(kcSame, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Derişim Etkisi"
      eyebrow="Bölüm D • Derişim Etkisi"
      title="Madde Eklersen Sistem Nasıl Tepki Verir?"
      tag="Kc Değişmez"
      caption="Madde eklenirse onu tüketen yöne, çekilirse oluşturan yöne kayar; Kc değişmez"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Derişim-Zaman Grafiği */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-4 flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="text-[19px] font-black text-slate-900">Tepken Ekleme Grafiği</span>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-300 text-blue-950 text-[13px] font-bold">
              {addReactant ? '+ [Tepken] Eklendi' : 'İlk Denge'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 500 260" className="w-full h-full">
              <line x1={48} y1={20} x2={48} y2={230} stroke="#334155" strokeWidth={2.5} />
              <line x1={48} y1={230} x2={470} y2={230} stroke="#334155" strokeWidth={2.5} />
              <line x1={180} y1={28} x2={180} y2={230} stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" />
              <text x={180} y={248} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0F172A">
                t_müdahale
              </text>

              {/* Tepken ani sıçrama sonra azalma */}
              <path
                d="M 52 135 L 180 135 L 180 55 Q 245 100 320 110 L 455 110"
                fill="none"
                stroke={CHEM_COLORS.reactant}
                strokeWidth={4}
              />
              <text x={380} y={98} fontSize={14} fontWeight={800} fill={CHEM_COLORS.reactantText}>
                [Tepken]
              </text>

              {/* Ürün kademeli artış */}
              <path
                d="M 52 180 L 180 180 Q 245 142 320 138 L 455 138"
                fill="none"
                stroke={CHEM_COLORS.product}
                strokeWidth={4}
              />
              <text x={380} y={160} fontSize={14} fontWeight={800} fill={CHEM_COLORS.productText}>
                [Ürün] ↑
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: İki Kural Kartı */}
        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-blue-50 border-2 border-blue-300 p-4 text-blue-950">
            <div className="text-[18px] font-black flex items-center gap-2">
              <ArrowRight className="w-5 h-5 text-blue-700" />
              Madde Eklenirse
            </div>
            <div className="text-[15px] font-semibold mt-1">
              Sistem eklenen maddeyi <strong>tüketen yöne</strong> ilerler.
            </div>
          </div>

          <CueReveal visible={removeProd}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-4 text-emerald-950">
              <div className="text-[18px] font-black flex items-center gap-2">
                <ArrowLeft className="w-5 h-5 text-emerald-700" />
                Madde Çekilirse
              </div>
              <div className="text-[15px] font-semibold mt-1">
                Sistem eksilen maddeyi <strong>oluşturan yöne</strong> kayar.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={kcSame}>
            <div className="rounded-xl bg-teal-50 border-2 border-teal-500 text-teal-950 px-4 py-2.5 text-center text-[16px] font-extrabold">
              T = Sabit → K<sub>c</sub> DEĞİŞMEZ
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 19 — HACİM ETKİSİ (spatial-transformation) */
export function ChemScene19Volume(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const expand = hasReachedCue(props, 'hacmini artırdığımızda', 0.16);
  const moreMoles = hasReachedCue(props, 'katsayıları toplamı fazla olan tarafa', 0.44);
  const compress = hasReachedCue(props, 'hacmi küçülttüğümüzde', 0.58);
  const fewerMoles = hasReachedCue(props, 'katsayıları toplamı az olan tarafa', 0.75);
  const equalNote = hasReachedCue(props, 'eşitse hacim değişimi', 0.88);

  const expandT = easeInOutCubic(cueProgress(props, 'hacmini artırdığımızda', 0.15, 0.35, 1.5));
  const compressT = easeInOutCubic(cueProgress(props, 'hacmi küçülttüğümüzde', 0.56, 0.76, 1.5));

  useChemSfx(compress, props.isPlaying, 'soft-pop', 0.13);

  const pistonY = compress ? n2(lerp(56, 148, compressT)) : expand ? n2(lerp(100, 56, expandT)) : 100;

  return (
    <ChemStage
      ariaLabel="Hacim Etkisi"
      eyebrow="Bölüm D • Hacim Etkisi"
      title="Gazların Bulunduğu Kabın Hacmi Değişirse"
      tag="Pistonlu Sistem"
      caption="Hacim artınca gaz katsayısı fazla olan tarafa; hacim azalınca az olan tarafa kayar"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Hareketli Piston Animasyonu */}
        <div className="col-span-5 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-4 flex flex-col gap-2">
          <div className="text-[18px] font-black text-slate-900 flex items-center justify-between">
            <span>Pistonlu Gaz Kabı</span>
            <span className="px-2.5 py-0.5 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[13px] font-bold">
              {compress ? 'Hacim ↓ Basınç ↑' : expand ? 'Hacim ↑ Basınç ↓' : 'Başlangıç'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 360 280" className="w-full h-full">
              <rect x={80} y={30} width={200} height={225} rx={14} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
              {/* Piston kolu ve başlığı */}
              <rect x={168} y={8} width={24} height={n2(pistonY - 8)} fill="#64748B" />
              <rect x={84} y={pistonY} width={192} height={18} rx={4} fill="#334155" />
              <EquilibriumMolecules
                boxX={86}
                boxY={pistonY + 20}
                boxW={188}
                boxH={Math.max(55, 232 - pistonY)}
                totalCount={10}
                productRatio={compress ? 0.7 : 0.4}
                timeSec={props.sceneTime}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: Gerçek Gaz Şırıngası Fotoğrafı + Kurallar */}
        <div className="col-span-7 min-h-0 overflow-hidden flex flex-col justify-center gap-3">
          <PhotoCard
            src={`${ASSET_BASE}/gaz-piston-duzenegi.jpg`}
            alt="Laboratuvarda cam gaz pistonu / şırıngası düzeneği"
            label="Cam Gaz Pistonu Düzeneği"
            fit="cover"
            className="h-[175px] shrink-0"
          />
          <div className="grid grid-cols-2 gap-3">
            <CueReveal visible={moreMoles || expand}>
              <div className="rounded-xl bg-teal-50 border border-teal-300 p-3 text-teal-950">
                <div className="text-[16px] font-black flex items-center gap-1.5">
                  <ArrowUp className="w-4 h-4 text-teal-700" />
                  Hacim ↑ → Basınç ↓
                </div>
                <div className="text-[14px] font-bold mt-1">Fazla gaz katsayısı yönü</div>
              </div>
            </CueReveal>
            <CueReveal visible={fewerMoles}>
              <div className="rounded-xl bg-blue-50 border border-blue-300 p-3 text-blue-950">
                <div className="text-[16px] font-black flex items-center gap-1.5">
                  <ArrowDown className="w-4 h-4 text-blue-700" />
                  Hacim ↓ → Basınç ↑
                </div>
                <div className="text-[14px] font-bold mt-1">Az gaz katsayısı yönü</div>
              </div>
            </CueReveal>
          </div>
          <CueReveal visible={equalNote}>
            <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-2 text-center text-[15px] font-bold text-slate-900">
              Δn<sub>gaz</sub> = 0 ise hacim değişimi denge konumunu etkilemez.
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 20 — BASINÇ ETKİSİ (before-after) */
export function ChemScene20Pressure(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const highP = hasReachedCue(props, 'basınç artar', 0.25);
  const lowP = hasReachedCue(props, 'basınç azalır', 0.58);
  const eqMol = hasReachedCue(props, 'eşitse bu değişim denge konumunu etkilemez', 0.84);

  useChemSfx(lowP, props.isPlaying, 'soft-pop', 0.13);

  return (
    <ChemStage
      ariaLabel="Basınç Etkisi"
      eyebrow="Bölüm D • Basınç Etkisi"
      title="Basınç Artarsa Denge Hangi Yöne Kayar?"
      tag="Gaz Mol Sayısı"
      caption="Basınç artınca gaz katsayıları toplamı az olan tarafa, azalınca fazla olan tarafa kayar"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-center gap-4">
        <div className="rounded-xl bg-white border border-slate-300 px-6 py-3 text-center text-[22px] font-black text-slate-900 shadow-sm">
          N<sub>2</sub>(g) + 3H<sub>2</sub>(g) ⇌ 2NH<sub>3</sub>(g) &nbsp;&nbsp;
          <span className="text-[17px] font-bold text-slate-600">(4 mol gaz ⇌ 2 mol gaz)</span>
        </div>

        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6">
          <div
            className={`rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col gap-3 transition-all ${
              highP ? 'border-blue-500' : 'border-slate-300'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-blue-950 flex items-center gap-2">
                <Gauge className="w-6 h-6 text-blue-600" />
                Basınç Artarsa (P ↑)
              </span>
              <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-950 text-[14px] font-bold">V ↓</span>
            </div>
            <div className="rounded-xl bg-blue-50 border border-blue-200 p-4 text-[17px] font-bold text-blue-950">
              Gaz katsayıları toplamı <strong>daha az</strong> olan tarafa (2 mol NH<sub>3</sub> yönüne) kayar.
            </div>
          </div>

          <CueReveal visible={lowP}>
            <div className="h-full rounded-2xl bg-white border-2 border-teal-500 p-5 shadow-sm flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-[20px] font-black text-teal-950 flex items-center gap-2">
                  <Gauge className="w-6 h-6 text-teal-600" />
                  Basınç Azalırsa (P ↓)
                </span>
                <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-950 text-[14px] font-bold">V ↑</span>
              </div>
              <div className="rounded-xl bg-teal-50 border border-teal-200 p-4 text-[17px] font-bold text-teal-950">
                Gaz katsayıları toplamı <strong>daha fazla</strong> olan tarafa (4 mol tepken yönüne) kayar.
              </div>
            </div>
          </CueReveal>
        </div>

        <CueReveal visible={eqMol}>
          <div className="rounded-xl bg-slate-100 border border-slate-300 px-5 py-2.5 text-center text-[16px] font-bold text-slate-900">
            İki taraftaki gaz katsayıları toplamı eşitse (ör. H<sub>2</sub> + I<sub>2</sub> ⇌ 2HI) denge konumu etkilenmez.
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 21 — SICAKLIK ETKİSİ (process-flow) */
export function ChemScene21Temperature(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const kcChanges = hasReachedCue(props, 'Kc değerini de değiştirir', 0.25);
  const heatUp = hasReachedCue(props, 'Sıcaklık artırıldığında', 0.48);
  const coolDown = hasReachedCue(props, 'Sıcaklık düşürüldüğünde', 0.76);

  useChemSfx(heatUp, props.isPlaying, 'soft-pop', 0.13);

  return (
    <ChemStage
      ariaLabel="Sıcaklık Etkisi"
      eyebrow="Bölüm D • Sıcaklık Etkisi"
      title="Isı Değişirse Sistem Ne Yapar?"
      tag="Endotermik vs Ekzotermik"
      caption="Sıcaklık değişimi hem denge konumunu hem de Kc değerini değiştirir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden grid grid-rows-2 gap-3">
          <PhotoCard
            src={`${ASSET_BASE}/no2-n2o4-sicaklik-dengesi.jpg`}
            alt="Farklı sıcaklıklarda NO2 ve N2O4 kimyasal denge tüpleri"
            label="NO₂ (Kahverengi) ⇌ N₂O₄ (Renksiz)"
            sublabel="Soğuk → Ilık → Sıcak"
            fit="cover"
          />
          <PhotoCard
            src={`${ASSET_BASE}/sicaklik-kontrollu-su-banyosu.jpg`}
            alt="Sıcaklık kontrollü laboratuvar su banyosu"
            label="Sıcaklık Kontrollü Deney Düzeneği"
            fit="cover"
          />
        </div>

        <div className="col-span-6 min-h-0 overflow-hidden flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-amber-50 border-2 border-amber-400 p-4 text-amber-950">
            <div className="text-[18px] font-black">
              {kcChanges ? 'Sıcaklık K_c Değerini de Değiştirir!' : 'Sıcaklık Müdahalesi'}
            </div>
            <div className="text-[15px] font-semibold mt-1">
              Denge sabiti yalnızca sıcaklığa bağlıdır.
            </div>
          </div>

          <CueReveal visible={heatUp}>
            <div className="rounded-2xl bg-orange-50 border-2 border-orange-400 p-4 text-orange-950">
              <div className="text-[19px] font-black flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-600" />
                Sıcaklık Artırılırsa (T ↑)
              </div>
              <div className="text-[15px] font-bold mt-1">
                Sistem fazla ısıyı azaltmak için <strong>ısı alan (endotermik)</strong> yöne ilerler.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={coolDown}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-400 p-4 text-sky-950">
              <div className="text-[19px] font-black flex items-center gap-2">
                <Snowflake className="w-5 h-5 text-sky-600" />
                Sıcaklık Düşürülürse (T ↓)
              </div>
              <div className="text-[15px] font-bold mt-1">
                Sistem eksilen ısıyı karşılamak için <strong>ısı veren (ekzotermik)</strong> yöne kayar.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 22 — ENDOTERMİK VE EKZOTERMİK TEPKİMELERDE Kc (data-visualization) */
export function ChemScene22TempKcComparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const endoUp = hasReachedCue(props, 'Kc değeri artar', 0.42);
  const exoDown = hasReachedCue(props, 'Kc değeri azalır', 0.74);

  useChemSfx(endoUp, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(exoDown, props.isPlaying, 'soft-pop', 0.13);

  return (
    <ChemStage
      ariaLabel="Endotermik ve Ekzotermik Tepkimelerde Kc"
      eyebrow="Bölüm D • Sıcaklık ve Kc"
      title="Sıcaklık Kc'yi Nasıl Değiştirir?"
      tag="Isı Alışverişi"
      caption="Sıcaklık artışında endotermik tepkimelerde Kc artar, ekzotermiklerde Kc azalır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Endotermik */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 shadow-sm p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Endotermik Tepkime</span>
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-950 text-[13px] font-extrabold">
              Isı + A ⇌ B
            </span>
          </div>
          <div className="flex-1 flex items-end justify-center gap-8 py-2">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-16 h-24 rounded-t-xl bg-slate-300" />
              <span className="text-[14px] font-bold text-slate-700">25 °C</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-16 rounded-t-xl bg-emerald-600 transition-all duration-700"
                style={{ height: endoUp ? '156px' : '96px' }}
              />
              <span className="text-[14px] font-bold text-emerald-900">80 °C</span>
            </div>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-center text-[18px] font-black text-emerald-950">
            Sıcaklık ↑ → K<sub>c</sub> Artar
          </div>
        </div>

        {/* Sağ: Ekzotermik */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-rose-300 shadow-sm p-5 flex flex-col justify-between gap-3">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-black text-slate-900">Ekzotermik Tepkime</span>
            <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-950 text-[13px] font-extrabold">
              A ⇌ B + Isı
            </span>
          </div>
          <div className="flex-1 flex items-end justify-center gap-8 py-2">
            <div className="flex flex-col items-center gap-1.5">
              <div className="w-16 h-36 rounded-t-xl bg-slate-300" />
              <span className="text-[14px] font-bold text-slate-700">25 °C</span>
            </div>
            <div className="flex flex-col items-center gap-1.5">
              <div
                className="w-16 rounded-t-xl bg-rose-500 transition-all duration-700"
                style={{ height: exoDown ? '68px' : '144px' }}
              />
              <span className="text-[14px] font-bold text-rose-900">80 °C</span>
            </div>
          </div>
          <CueReveal visible={exoDown}>
            <div className="rounded-xl bg-rose-50 border border-rose-300 px-4 py-2.5 text-center text-[18px] font-black text-rose-950">
              Sıcaklık ↑ → K<sub>c</sub> Azalır
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 23 — KATALİZÖR ETKİSİ (before-after) */
export function ChemScene23Catalyst(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const bothSides = hasReachedCue(props, 'hem ileri hem geri', 0.32);
  const lowerEa = hasReachedCue(props, 'aktivasyon enerjisini aynı miktarda düşürür', 0.48);
  const shorterTime = hasReachedCue(props, 'daha kısa sürede ulaşır', 0.74);
  const kcConst = hasReachedCue(props, 'Kc değeri değişmez', 0.88);
  const catT = easeInOutCubic(cueProgress(props, 'aktivasyon enerjisini aynı miktarda düşürür', 0.42, 0.70, 1.8));

  useChemSfx(lowerEa, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(kcConst, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Katalizör Etkisi"
      eyebrow="Bölüm D • Katalizör"
      title="Katalizör Dengeyi Değiştirir mi?"
      tag="Ea ↓ • Kc Sabit"
      caption="Katalizör dengeye ulaşma süresini kısaltır; denge konumunu ve Kc değerini değiştirmez"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-purple-300 shadow-sm p-4 flex flex-col">
          <div className="text-[18px] font-black text-slate-900 mb-1">Aktivasyon Enerjisi Profili</div>
          <div className="flex-1 min-h-0">
            <ActivationEnergySvg catalystProgress={bothSides ? catT : 0} />
          </div>
        </div>

        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col justify-center gap-3">
          <div className="rounded-2xl bg-purple-50 border-2 border-purple-300 p-4 text-purple-950">
            <div className="text-[18px] font-black">Aktivasyon Enerjisi ↓</div>
            <div className="text-[15px] font-semibold mt-0.5">
              Hem ileri hem geri tepkime hızı eşit oranda artar.
            </div>
          </div>

          <CueReveal visible={shorterTime}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-300 p-4 text-teal-950">
              <div className="text-[18px] font-black">Dengeye Ulaşma Süresi Kısalır</div>
              <div className="text-[15px] font-semibold mt-0.5">Sistem daha çabuk dengeye gelir.</div>
            </div>
          </CueReveal>

          <CueReveal visible={kcConst}>
            <div className="rounded-xl bg-purple-100 border-2 border-purple-500 text-purple-950 px-4 py-3 text-center text-[16px] font-extrabold">
              Denge Konumu ve K<sub>c</sub> DEĞİŞMEZ
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}
