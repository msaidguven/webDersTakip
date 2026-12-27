'use client';

import React from 'react';
import { ShieldAlert } from 'lucide-react';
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

/** SAHNE 18 — DİFÜZYON NEDİR? (spatial-transformation) */
export function GasScene18Diffusion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const denseShow = hasReachedCue(props, 'yoğunlaşır', 0.25);
  const spreadT = easeInOutCubic(
    cueProgress(props, 'diğer gaz tanecikleri arasında yayılır', 0.40, 0.80, 3.0)
  );
  const reachAll = hasReachedCue(props, 'odanın farklı bölgelerine ulaşır', 0.68);
  const defShow = hasReachedCue(props, 'difüzyon denir', 0.84);

  useGasSfx(denseShow, props.isPlaying, 'soft-pop', 0.13);
  useGasSfx(defShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Difüzyon Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-orange-500 flex items-center justify-center text-[30px] font-black text-orange-950">
          DİFÜZYON: Kendiliğinden Yayılma
        </div>
      </GasStage>
    );
  }

  // Parfüm taneciklerinin sağa yayılma genişliği
  const spreadW = n2(lerp(130, 510, spreadT));

  return (
    <GasStage
      ariaLabel="Difüzyon Nedir?"
      eyebrow="Bölüm D • KİM.10.1.11"
      title="Difüzyon Nedir?"
      tag={defShow ? 'DİFÜZYON' : 'Kendiliğinden Yayılma'}
      caption={defShow ? 'Gaz taneciklerinin birbiri içinde kendiliğinden yayılmasına difüzyon denir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Parfüm Şişesi */}
        <PhotoCard
          src={`${ASSET_BASE}/perfume.jpg`}
          alt="Parfüm sprey şişesi"
          label="Parfüm Spreyi"
          sublabel="Günlük Hayat Örneği"
          fit="cover"
          className="col-span-4"
        />

        {/* Sağ: Oda Ortamında Difüzyon Simülasyonu */}
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[17px] font-bold text-slate-800">
              {reachAll
                ? 'Odanın Tamamına Homojen Dağılım'
                : spreadT > 0.1
                  ? 'Hava Tanecikleri Arasında Yayılma'
                  : 'Yoğun Bölge (Püskürtme Anı)'}
            </span>
            {defShow && (
              <span className="px-3 py-1 rounded-full bg-orange-100 border border-orange-400 text-orange-950 text-[15px] font-black">
                DİFÜZYON
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 560 320" className="w-full h-full">
              <rect x={16} y={16} width={528} height={288} rx={18} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              {/* Havadaki diğer gaz tanecikleri (mavi) */}
              <GasParticleGroup
                boxX={22}
                boxY={22}
                boxW={516}
                boxH={276}
                count={10}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={0.95}
                color={GAS_COLORS.particleSky}
              />
              {/* Parfüm tanecikleri (turuncu) sol bölgeden tüm odaya yayılır */}
              <GasParticleGroup
                boxX={22}
                boxY={22}
                boxW={spreadW}
                boxH={276}
                count={10}
                radius={8}
                timeSec={props.sceneTime + 1.3}
                speedMul={1.15}
                color={GAS_COLORS.diffusionOrange}
              />
            </svg>
          </div>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 19 — EFÜZYON NEDİR? (before-after) */
export function GasScene19Effusion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pinholeFocus = hasReachedCue(props, 'küçük bir delikten gaz çıkışını', 0.14);
  const pressurized = hasReachedCue(props, 'basınç altında bulunan gaz', 0.32);
  const escapeT = easeOutCubic(
    cueProgress(props, 'dışarı çıkar', 0.48, 0.85, 2.8)
  );
  const effShow = hasReachedCue(props, 'efüzyon denir', 0.72);
  const diffNote = hasReachedCue(props, 'Difüzyonda gazlar birbirine karışırken', 0.86);

  useGasSfx(effShow, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Efüzyon Nedir?" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-500 flex items-center justify-center text-[30px] font-black text-teal-950">
          EFÜZYON: Küçük Delikten Çıkış
        </div>
      </GasStage>
    );
  }

  // Delikten çıkan 4 taneciğin deterministik x konumu
  const escapedParticles = [0, 1, 2, 3].map((i) => {
    const localT = Math.max(0, Math.min(1, (escapeT - i * 0.15) / 0.65));
    return {
      x: n2(lerp(335, 620 - i * 28, localT)),
      y: n2(165 + (i - 1.5) * 26 * localT),
      visible: localT > 0.02,
    };
  });

  return (
    <GasStage
      ariaLabel="Efüzyon Nedir?"
      eyebrow="Bölüm D • KİM.10.1.11"
      title="Efüzyon Nedir?"
      tag={effShow ? 'EFÜZYON' : 'Küçük Delikten Kaçış'}
      caption={diffNote ? 'Efüzyon: Basınçlı gazın küçük bir delikten dış ortama kaçması' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Küçük Delikli Basınçlı Kap Simülasyonu */}
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col">
          <div className="shrink-0 flex items-center justify-between pb-1">
            <span className="text-[17px] font-bold text-slate-800">
              {pressurized ? 'Basınçlı Kap → Küçük Delik → Dış Ortam' : 'Küçük Delik Yakın Planı'}
            </span>
            {pinholeFocus && (
              <span className="px-3 py-0.5 rounded-full bg-teal-50 border border-teal-400 text-teal-950 text-[14px] font-bold">
                Mikro Delik
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 680 330" className="w-full h-full">
              {/* Sol oda (basınçlı) */}
              <rect x={30} y={24} width={300} height={282} rx={18} fill="#CCFBF1" fillOpacity={0.35} stroke="#0F172A" strokeWidth={4} />
              {/* Sağ dış ortam */}
              <rect x={338} y={24} width={312} height={282} rx={18} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={2.5} strokeDasharray="8 6" />
              {/* Delik açıklığı */}
              <rect x={324} y={152} width={20} height={26} fill="#FFFFFF" />
              <circle cx={334} cy={165} r={18} fill="none" stroke={GAS_COLORS.effusionTeal} strokeWidth={2.5} strokeDasharray="4 3" />

              <GasParticleGroup
                boxX={36}
                boxY={30}
                boxW={288}
                boxH={270}
                count={11}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={1.25}
                color={GAS_COLORS.effusionTeal}
              />

              {/* Delikten çıkan tanecikler */}
              {escapedParticles.map(
                (p, idx) =>
                  p.visible && (
                    <circle
                      key={idx}
                      cx={p.x}
                      cy={p.y}
                      r={8}
                      fill={GAS_COLORS.effusionTeal}
                      stroke="#FFFFFF"
                      strokeWidth={1.5}
                    />
                  )
              )}

              <text x={180} y={292} textAnchor="middle" fontSize="16" fontWeight="800" fill="#115E59">
                Basınçlı Gaz
              </text>
              <text x={494} y={292} textAnchor="middle" fontSize="16" fontWeight="800" fill="#475569">
                Dış Ortam
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Kavram Özeti */}
        <div className="col-span-4 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-sm">
            <div className="text-[14px] font-bold text-teal-900 uppercase">Fiziksel Süreç</div>
            <div className="text-[24px] font-black text-slate-900 mt-1">Küçük delikten kaçış</div>
          </div>

          <CueReveal visible={effShow}>
            <div className="rounded-2xl bg-teal-100 border-2 border-teal-700 text-slate-900 p-5 shadow-sm text-center">
              <div className="text-[14px] font-bold text-teal-900 uppercase">Kavram</div>
              <div className="text-[30px] font-black mt-1 text-slate-900">EFÜZYON</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 20 — DİFÜZYON VE EFÜZYON ARASINDAKİ FARK (before-after) */
export function GasScene20DiffVsEff(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showDiff = hasReachedCue(props, 'diğer gazların arasında', 0.28);
  const showEff = hasReachedCue(props, 'küçük bir delikten dışarı çıkar', 0.55);
  const showCompare = hasReachedCue(props, 'daha hızlı tamamlanır', 0.78);

  useGasSfx(showEff, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Difüzyon ve Efüzyon Farkı" thumbnail>
        <div className="absolute inset-[28px] grid grid-cols-2 gap-4">
          <div className="rounded-2xl bg-orange-50 border-2 border-orange-500 flex items-center justify-center text-[24px] font-black text-orange-950">Difüzyon</div>
          <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 flex items-center justify-center text-[24px] font-black text-teal-950">Efüzyon</div>
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Difüzyon ve Efüzyon Arasındaki Fark"
      eyebrow="Bölüm D • Kavram Ayrımı"
      title="Difüzyon ve Efüzyon Arasındaki Fark"
      tag="Karşılaştırma"
      caption={showCompare ? 'Difüzyon gazların karışması, efüzyon küçük delikten çıkıştır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Difüzyon (t=0 görünür) */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-orange-500 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[22px] font-black text-orange-950">Difüzyon</span>
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-900 text-[14px] font-bold">
              Gazların Karışması
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x={16} y={12} width={428} height={226} rx={16} fill="#FFF7ED" stroke={GAS_COLORS.diffusionOrange} strokeWidth={2.5} />
              <GasParticleGroup
                boxX={22}
                boxY={18}
                boxW={416}
                boxH={214}
                count={12}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={showDiff ? 1.15 : 0.9}
                color={GAS_COLORS.diffusionOrange}
                altColor={GAS_COLORS.particleSky}
              />
            </svg>
          </div>
          <div className="shrink-0 rounded-xl bg-orange-50 border border-orange-200 px-4 py-2.5 text-center text-[16px] font-bold text-orange-950">
            Diğer gaz tanecikleri arasında kendiliğinden yayılır
          </div>
        </div>

        {/* Sağ: Efüzyon (ikinci aşamada açılır) */}
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-teal-500 shadow-sm p-4 flex flex-col gap-3 transition-opacity duration-300 ${
            showEff ? 'opacity-100' : 'opacity-30'
          }`}
        >
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[22px] font-black text-teal-950">Efüzyon</span>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-teal-900 text-[14px] font-bold">
              Küçük Delikten Çıkış
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x={16} y={12} width={210} height={226} rx={14} fill="#CCFBF1" fillOpacity={0.35} stroke="#0F172A" strokeWidth={3} />
              <rect x={232} y={12} width={212} height={226} rx={14} fill="#F8FAFC" stroke="#94A3B8" strokeWidth={2} strokeDasharray="6 5" />
              <rect x={222} y={114} width={14} height={22} fill="#FFFFFF" />
              <GasParticleGroup
                boxX={22}
                boxY={18}
                boxW={198}
                boxH={214}
                count={9}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={1.25}
                color={GAS_COLORS.effusionTeal}
              />
              {showEff && (
                <circle
                  cx={n2(240 + ((props.sceneTime * 70) % 175))}
                  cy={125}
                  r={7}
                  fill={GAS_COLORS.effusionTeal}
                />
              )}
            </svg>
          </div>
          <div className="shrink-0 rounded-xl bg-teal-50 border border-teal-200 px-4 py-2.5 text-center text-[16px] font-bold text-teal-950">
            {showCompare ? 'Genel olarak difüzyondan daha hızlı tamamlanır' : 'Küçük delikten dış ortama çıkar'}
          </div>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 21 — GRAHAM YASASI (data-visualization) */
export function GasScene21GrahamLaw(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const lightFast = hasReachedCue(props, 'hafif gazlar', 0.28);
  const grahamTitle = hasReachedCue(props, 'Graham Difüzyon Yasası', 0.48);
  const formulaShow = hasReachedCue(props, 'mol kütlelerinin kareköklerinin', 0.66);
  const speedHigh = hasReachedCue(props, 'yayılma hızı artar', 0.84);
  const timerRem = cueRemainingSec(props, 'Aynı sıcaklıkta bulunan', 0.24);
  const showTimer = !lightFast && timerRem > 0 && timerRem <= 1.8;

  useGasSfx(formulaShow, props.isPlaying, 'soft-pop', 0.14);
  useGasSfx(speedHigh, props.isPlaying, 'correct', 0.15);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Graham Yasası" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-purple-500 flex items-center justify-center text-[30px] font-black text-purple-950">
          Graham Yasası: v₁ / v₂ = √(M₂ / M₁)
        </div>
      </GasStage>
    );
  }

  const raceT = easeOutCubic(cueProgress(props, 'hafif gazlar', 0.25, 0.88, 3.2));
  const lightX = n2(lerp(80, 560, raceT));
  const heavyX = n2(lerp(80, 320, raceT));

  return (
    <GasStage
      ariaLabel="Graham Yasası"
      eyebrow="Bölüm D • KİM.10.1.11"
      title="Graham Yasası"
      tag={grahamTitle ? 'v ∝ 1 / √M' : 'Mol Kütlesi ve Hız'}
      caption={speedHigh ? 'Mol kütlesi küçüldükçe gazın yayılma hızı artar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Hız Karşılaştırma Pisti */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[19px] font-black text-slate-900">
              Aynı Sıcaklıkta Yayılma Hızları
            </span>
            {showTimer && <ThinkTimerPill active remainingSec={timerRem} label="Tahmin Et" />}
          </div>

          <svg viewBox="0 0 620 260" className="w-full flex-1 min-h-0">
            {/* Üst tüp: Hafif gaz */}
            <rect x={40} y={32} width={540} height={74} rx={37} fill="#F0F9FF" stroke={GAS_COLORS.particleSky} strokeWidth={3} />
            <text x={58} y={24} fontSize="16" fontWeight="900" fill="#0369A1">
              Hafif Gaz (Küçük M) → Daha Hızlı
            </text>
            <line x1={80} y1={69} x2={lightX} y2={69} stroke={GAS_COLORS.particleSky} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
            <circle cx={lightX} cy={69} r={14} fill={GAS_COLORS.particleSky} stroke="#FFFFFF" strokeWidth={2.5} />

            {/* Alt tüp: Ağır gaz */}
            <rect x={40} y={154} width={540} height={74} rx={37} fill="#FAF5FF" stroke={GAS_COLORS.moles} strokeWidth={3} />
            <text x={58} y={146} fontSize="16" fontWeight="900" fill="#5B21B6">
              Ağır Gaz (Büyük M) → Daha Yavaş
            </text>
            <line x1={80} y1={191} x2={heavyX} y2={191} stroke={GAS_COLORS.moles} strokeWidth={6} strokeLinecap="round" opacity={0.4} />
            <circle cx={heavyX} cy={191} r={20} fill={GAS_COLORS.moles} stroke="#FFFFFF" strokeWidth={2.5} />
          </svg>
        </div>

        {/* Sağ: Graham Bağıntısı */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={grahamTitle}>
            <div className="rounded-2xl bg-purple-50 border-2 border-purple-500 p-5 shadow-sm">
              <div className="text-[14px] font-bold text-purple-900 uppercase">Yasa</div>
              <div className="text-[24px] font-black text-slate-900 mt-1">Graham Difüzyon Yasası</div>
            </div>
          </CueReveal>

          <CueReveal visible={formulaShow}>
            <div className="rounded-2xl bg-white border-2 border-purple-700 text-slate-900 p-6 shadow-sm text-center">
              <div className="text-[32px] font-black text-slate-900">v₁ / v₂ = √(M₂ / M₁)</div>
              <div className="text-[18px] font-bold text-purple-900 mt-2">v ∝ 1 / √M</div>
            </div>
          </CueReveal>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 22 — SICAKLIĞIN DİFÜZYON HIZINA ETKİSİ (before-after) */
export function GasScene22TempDiffusion(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const ekUp = hasReachedCue(props, 'kinetik enerjisi artar', 0.36);
  const faster = hasReachedCue(props, 'daha hızlı hareket eder', 0.58);
  const diffUp = hasReachedCue(props, 'difüzyon hızı da artar', 0.78);

  useGasSfx(diffUp, props.isPlaying, 'correct', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Sıcaklığın Difüzyon Hızına Etkisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-orange-500 flex items-center justify-center text-[28px] font-black text-orange-950">
          Sıcaklık ↑ → Difüzyon Hızı ↑
        </div>
      </GasStage>
    );
  }

  return (
    <GasStage
      ariaLabel="Sıcaklığın Difüzyon Hızına Etkisi"
      eyebrow="Bölüm D • KİM.10.1.11"
      title="Sıcaklığın Difüzyon Hızına Etkisi"
      tag="T ↑ → Ek ↑ → Difüzyon Hızı ↑"
      caption={diffUp ? 'Sıcaklık arttıkça ortalama kinetik enerji ve difüzyon hızı artar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Düşük Sıcaklık */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-sky-950">Düşük Sıcaklık</span>
            <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-[15px] font-bold">
              T = 273 K
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x={16} y={10} width={428} height={230} rx={16} fill="#F0F9FF" stroke={GAS_COLORS.particleSky} strokeWidth={2.5} />
              <GasParticleGroup
                boxX={22}
                boxY={16}
                boxW={416}
                boxH={218}
                count={9}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={0.65}
                color={GAS_COLORS.particleSky}
                showVectors={faster}
              />
            </svg>
          </div>
          <div className="shrink-0 text-center text-[17px] font-bold text-slate-700">
            Daha düşük tanecik hızı
          </div>
        </div>

        {/* Sağ: Yüksek Sıcaklık */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-orange-500 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[20px] font-black text-orange-950">Yüksek Sıcaklık</span>
            <span className="px-3 py-1 rounded-full bg-orange-50 text-orange-900 text-[15px] font-bold">
              T = 546 K
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 250" className="w-full h-full">
              <rect x={16} y={10} width={428} height={230} rx={16} fill="#FFF7ED" stroke={GAS_COLORS.temperature} strokeWidth={2.5} />
              <GasParticleGroup
                boxX={22}
                boxY={16}
                boxW={416}
                boxH={218}
                count={9}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={ekUp ? 1.85 : 1.45}
                color={GAS_COLORS.temperature}
                showVectors={faster}
              />
            </svg>
          </div>
          <div className="shrink-0 text-center text-[17px] font-black text-orange-950">
            {diffUp ? 'Difüzyon hızı ↑ (Daha hızlı yayılma)' : 'Ortalama kinetik enerji ↑'}
          </div>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 23 — GRAHAM YASASININ TEKNOLOJİK UYGULAMASI (interface-simulation) */
export function GasScene23UraniumIsotope(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const uf6Show = hasReachedCue(props, 'uranyum hekzaflorür gazları', 0.25);
  const massDiff = hasReachedCue(props, 'mol kütleleri birbirinden biraz farklıdır', 0.44);
  const membraneShow = hasReachedCue(props, 'gözenekli engellerden', 0.60);
  const lightPass = hasReachedCue(props, 'daha hafif olan bileşenin geçiş hızı', 0.76);
  const ratioChange = hasReachedCue(props, 'izotop oranının değiştirilmesinde', 0.88);

  useGasSfx(lightPass, props.isPlaying, 'soft-pop', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Graham Yasasının Teknolojik Uygulaması" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-sky-500 flex items-center justify-center text-[26px] font-black text-sky-950">
          Gözenekli Engelden İzotop Ayrıştırma (UF₆)
        </div>
      </GasStage>
    );
  }

  const passT = easeOutCubic(cueProgress(props, 'gözenekli engellerden', 0.56, 0.92, 2.8));

  return (
    <GasStage
      ariaLabel="Graham Yasasının Teknolojik Uygulaması"
      eyebrow="Bölüm D • Teknolojik Uygulama"
      title="Graham Yasasının Teknolojik Uygulaması"
      tag="Kavramsal Model"
      caption={ratioChange ? 'Gözenekli engelden tekrarlanan geçişlerle izotop oranı değiştirilebilir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gerçek Gözenekli Membran SEM Fotoğrafı */}
        <PhotoCard
          src={`${ASSET_BASE}/porous-membrane.jpg`}
          alt="Gözenekli membran elektron mikroskobu görüntüsü"
          label="Gözenekli Membran"
          sublabel="Mikroskobik Yapı (SEM)"
          fit="cover"
          className="col-span-4"
        />

        {/* Sağ: Kavramsal UF₆ Geçiş Modeli */}
        <div className="col-span-8 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900">
              {uf6Show ? 'Uranyum Hekzaflorür (235UF₆ / 236UF₆)' : 'İzotop Ayrıştırma Modeli'}
            </span>
            {massDiff && (
              <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-[14px] font-bold">
                Kütle farkı → Hız farkı
              </span>
            )}
          </div>

          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 660 280" className="w-full h-full">
              <rect x={16} y={18} width={628} height={244} rx={18} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3} />
              {/* Gözenekli engel */}
              <g>
                <line x1={330} y1={24} x2={330} y2={76} stroke="#334155" strokeWidth={10} />
                <line x1={330} y1={104} x2={330} y2={166} stroke="#334155" strokeWidth={10} />
                <line x1={330} y1={194} x2={330} y2={256} stroke="#334155" strokeWidth={10} />
                {membraneShow && (
                  <text x={330} y={276} textAnchor="middle" fontSize="14" fontWeight="800" fill="#334155">
                    Gözenekli Engel
                  </text>
                )}
              </g>

              {/* Sol bölme karışımı */}
              <GasParticleGroup
                boxX={24}
                boxY={26}
                boxW={294}
                boxH={228}
                count={8}
                radius={8}
                timeSec={props.sceneTime}
                speedMul={1.1}
                color={GAS_COLORS.particleSky}
                altColor={GAS_COLORS.moles}
              />

              {/* Sağ bölmeye geçenler (235UF6 daha hızlı/çok) */}
              {[0, 1, 2].map((i) => (
                <circle
                  key={`l-${i}`}
                  cx={n2(lerp(345, 580 - i * 48, passT))}
                  cy={88 + i * 50}
                  r={8}
                  fill={GAS_COLORS.particleSky}
                  stroke="#FFFFFF"
                  strokeWidth={1.5}
                />
              ))}
              <circle
                cx={n2(lerp(345, 430, passT))}
                cy={180}
                r={10}
                fill={GAS_COLORS.moles}
                stroke="#FFFFFF"
                strokeWidth={1.5}
              />

              {/* Açıklama etiketleri */}
              <rect x={445} y={32} width={182} height={46} rx={10} fill="#E0F2FE" stroke="#0284C7" strokeWidth={1.5} />
              <text x={536} y={60} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0369A1">
                235UF₆ (Daha hızlı)
              </text>
              <rect x={445} y={202} width={182} height={46} rx={10} fill="#EDE9FE" stroke="#7C3AED" strokeWidth={1.5} />
              <text x={536} y={230} textAnchor="middle" fontSize="15" fontWeight="800" fill="#5B21B6">
                236UF₆ (Daha yavaş)
              </text>
            </svg>
          </div>
        </div>
      </div>
    </GasStage>
  );
}

/** SAHNE 24 — DOĞAL GAZDA METİL MERKAPTAN (macro-focus) */
export function GasScene24NaturalGasOdorant(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const leakShow = hasReachedCue(props, 'sızıntıyı', 0.24);
  const mercaptanShow = hasReachedCue(props, 'metil merkaptan', 0.44);
  const spreadT = easeOutCubic(
    cueProgress(props, 'difüzyonla yayılır', 0.56, 0.88, 2.5)
  );
  const alertShow = hasReachedCue(props, 'daha kolay fark edebilir', 0.80);

  useGasSfx(alertShow, props.isPlaying, 'soft-alert', 0.14);

  if (thumbnail) {
    return (
      <GasStage ariaLabel="Doğal Gazda Metil Merkaptan" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-amber-500 flex items-center justify-center text-[26px] font-black text-amber-950">
          Doğal Gaz Güvenliği: Metil Merkaptan
        </div>
      </GasStage>
    );
  }

  const waveR1 = n2(lerp(24, 150, spreadT));
  const waveR2 = n2(lerp(16, 240, spreadT));

  return (
    <GasStage
      ariaLabel="Doğal Gazda Metil Merkaptan"
      eyebrow="Bölüm D • Günlük Hayat ve Güvenlik"
      title="Doğal Gazda Metil Merkaptan"
      tag={mercaptanShow ? 'Metil Merkaptan • Difüzyon' : 'Doğal Gaz: Kokusuz'}
      caption={alertShow ? 'Metil merkaptan difüzyonla yayılarak sızıntının fark edilmesini sağlar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Gaz Hattı Sızıntı & Difüzyon Simülasyonu */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[17px] font-bold text-slate-900">
              {mercaptanShow ? 'Koku Bileşeninin Difüzyonu' : 'Doğal Gaz (Kokusuz)'}
            </span>
            {alertShow && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 border border-amber-400 text-amber-950 text-[14px] font-black">
                <ShieldAlert className="w-4 h-4 text-amber-700" /> Sızıntı Uyarısı
              </span>
            )}
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 560 320" className="w-full h-full">
              <rect x={16} y={14} width={528} height={292} rx={18} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2.5} />
              {/* Gaz borusu */}
              <rect x={26} y={240} width={508} height={36} rx={8} fill="#475569" />
              <text x={110} y={264} fontSize="15" fontWeight="800" fill="#FFFFFF">
                Doğal Gaz Hattı
              </text>

              {/* Kontrollü sızıntı noktası */}
              {leakShow && (
                <g>
                  <circle cx={280} cy={236} r={10} fill="#D97706" />
                  <circle cx={280} cy={220} r={waveR1} fill="none" stroke="#F97316" strokeWidth={2.5} strokeDasharray="6 6" opacity={0.65} />
                  <circle cx={280} cy={220} r={waveR2} fill="none" stroke="#EA580C" strokeWidth={2} strokeDasharray="6 6" opacity={0.4} />
                </g>
              )}

              {/* Kokusuz gaz + Metil merkaptan tanecikleri */}
              <GasParticleGroup
                boxX={100}
                boxY={36}
                boxW={360}
                boxH={194}
                count={10}
                radius={7}
                timeSec={props.sceneTime}
                speedMul={1.1}
                color="#94A3B8"
                altColor={mercaptanShow ? '#D97706' : '#94A3B8'}
              />
            </svg>
          </div>
        </div>

        {/* Sağ: Gerçek Gaz Dedektörü Fotoğrafı */}
        <PhotoCard
          src={`${ASSET_BASE}/gas-detector.jpg`}
          alt="Endüstriyel gaz algılama dedektörü"
          label="Gaz Dedektörü"
          sublabel="Güvenlik ve Algılama"
          fit="cover"
          className="col-span-5"
        />
      </div>
    </GasStage>
  );
}
