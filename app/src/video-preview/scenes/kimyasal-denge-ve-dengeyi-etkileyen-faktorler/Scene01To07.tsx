'use client';

import React from 'react';
import { ArrowLeftRight, ArrowRight, Flame, Microscope, Sparkles } from 'lucide-react';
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
  CHEM_COLORS,
  ChemStage,
  CueReveal,
  EquilibriumMolecules,
  n2,
  PhotoCard,
  ThinkTimerPill,
  useChemSfx,
} from './shared';

/** SAHNE 01 — KİMYASAL TEPKİMELERDE İKİ YÖNLÜ HAREKET (macro-focus) */
export function ChemScene01Hook(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fwdStart = hasReachedCue(props, 'yeni maddeler oluşuyor', 0.16);
  const revStart = hasReachedCue(props, 'yeniden başlangıçtaki maddelere', 0.34);
  const microZoom = hasReachedCue(props, 'gözlerimizin göremediği bir hareket', 0.68);
  const titleShow = hasReachedCue(props, 'kimyasal dengenin bu ilginç dünyasını', 0.84);
  const zoomT = easeInOutCubic(cueProgress(props, 'gözlerimizin göremediği bir hareket', 0.66, 0.90, 2.2));
  const timerRem = cueRemainingSec(props, 'Bir süre sonra sistemde', 0.48);
  const showTimer = revStart && !microZoom && timerRem > 0 && timerRem <= 1.5;

  useChemSfx(revStart, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(titleShow, props.isPlaying, 'whoosh', 0.14);

  if (thumbnail) {
    return (
      <ChemStage ariaLabel="Kimyasal Denge Açılış" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border-2 border-teal-500 flex flex-col items-center justify-center gap-2 p-6">
          <span className="text-[28px] font-black text-slate-900 text-center">
            Kimyasal Denge
          </span>
          <span className="text-[18px] font-bold text-teal-800">
            İleri ve Geri Yönlü Hareket
          </span>
        </div>
      </ChemStage>
    );
  }

  const camScale = n2(lerp(1, 1.32, zoomT));
  const prodRatio = revStart ? 0.5 : fwdStart ? 0.35 : 0.15;

  return (
    <ChemStage
      ariaLabel="Kimyasal Tepkimelerde İki Yönlü Hareket"
      eyebrow={titleShow ? '11. Sınıf • Kimya • Çeşitlilik' : undefined}
      title={titleShow ? 'KİMYASAL DENGE VE ETKİLEYEN FAKTÖRLER' : undefined}
      tag={titleShow ? 'Dinamik Süreç' : undefined}
      caption={titleShow ? 'Kimyasal denge: Gözle görülmeyen çift yönlü hareket' : undefined}
    >
      <div
        className={`absolute left-[56px] right-[56px] ${
          titleShow ? 'top-[134px] bottom-[144px]' : 'top-[54px] bottom-[144px]'
        } min-h-0 overflow-hidden flex flex-col items-center justify-center gap-4 transition-all duration-500`}
      >
        <div className="shrink-0 flex items-center gap-4">
          <div className="px-6 py-2.5 rounded-full bg-white border-2 border-teal-500 shadow-sm text-[25px] font-black text-slate-900">
            Bir tepkime gerçekten hiç durmadan sürebilir mi?
          </div>
          {showTimer && <ThinkTimerPill active remainingSec={timerRem} label="Düşün" />}
        </div>

        <div className="relative flex-1 min-h-0 w-full max-w-[920px] rounded-3xl bg-white border-2 border-slate-300 shadow-md overflow-hidden flex items-center justify-center">
          <svg viewBox="0 0 880 410" className="w-full h-full">
            <defs>
              <linearGradient id="chemVessel01" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F8FAFC" />
                <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.6" />
              </linearGradient>
            </defs>
            <g transform={`translate(440, 205) scale(${camScale}) translate(-440, -205)`}>
              <rect x={140} y={32} width={600} height={346} rx={28} fill="url(#chemVessel01)" stroke="#0F172A" strokeWidth={3.5} />
              <line x1={164} y1={56} x2={164} y2={352} stroke="#FFFFFF" strokeWidth={5} strokeLinecap="round" opacity={0.8} />
              <EquilibriumMolecules
                boxX={148}
                boxY={40}
                boxW={584}
                boxH={330}
                totalCount={16}
                productRatio={prodRatio}
                timeSec={props.sceneTime}
                speedMul={microZoom ? 1.35 : 1.0}
                showBonds={revStart}
              />
            </g>
          </svg>

          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 pointer-events-none">
            <CueReveal visible={fwdStart}>
              <div className="px-4 py-2 rounded-xl bg-blue-50 border border-blue-300 text-blue-950 text-[16px] font-bold shadow-sm">
                İleri Yön: Tepken → Ürün
              </div>
            </CueReveal>
            <CueReveal visible={revStart}>
              <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-950 text-[16px] font-bold shadow-sm flex items-center gap-2">
                <ArrowLeftRight className="w-4 h-4 text-emerald-700" />
                Geri Yön: Ürün → Tepken
              </div>
            </CueReveal>
            <CueReveal visible={titleShow}>
              <div className="px-4 py-2 rounded-xl bg-teal-50 border border-teal-400 text-teal-950 text-[16px] font-extrabold shadow-sm flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-teal-700" />
                Hareket devam ediyor
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 02 — TERSİNİR TEPKİME NEDİR? (process-flow) */
export function ChemScene02Reversible(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fwdStep = hasReachedCue(props, 'başlangıç maddeleri ürünlere dönüşür', 0.14);
  const slowStep = hasReachedCue(props, 'yalnızca bu yönde ilerlemez', 0.34);
  const revStep = hasReachedCue(props, 'yeniden başlangıç maddelerine dönüşebilir', 0.52);
  const eqBadge = hasReachedCue(props, 'tersinir tepkime denir', 0.72);

  useChemSfx(revStep, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(eqBadge, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Tersinir Tepkime Nedir"
      eyebrow="Bölüm A • Tersinir Tepkimeler"
      title="Tepkimeler İki Yönde Gerçekleşebilir"
      tag="Tersinir Tepkime"
      caption="A + B ⇌ C + D: Hem ileri hem geri yönde gerçekleşen tepkimeler"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Tepkenler (A + B) */}
        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-blue-300 shadow-sm p-5 flex flex-col justify-center items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-blue-50 text-blue-950 text-[15px] font-bold">
            Başlangıç Maddeleri (Tepkenler)
          </span>
          <div className="text-[40px] font-black text-blue-900">A + B</div>
          <svg viewBox="0 0 220 120" className="w-full max-w-[220px] h-[110px]">
            <EquilibriumMolecules
              boxX={10}
              boxY={10}
              boxW={200}
              boxH={100}
              totalCount={6}
              productRatio={0}
              timeSec={props.sceneTime}
            />
          </svg>
        </div>

        {/* Orta: Çift Yönlü Ok */}
        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col items-center justify-center gap-4">
          <div className="flex flex-col items-center gap-3 w-full">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-xl border transition-all duration-300 ${
                fwdStep ? 'bg-blue-50 border-blue-400 text-blue-950 opacity-100' : 'bg-slate-50 border-slate-200 text-slate-500 opacity-50'
              }`}
            >
              <span className="text-[16px] font-bold">İleri Yön</span>
              <ArrowRight className="w-5 h-5 text-blue-700" />
            </div>

            <div className="text-[44px] font-black text-slate-900 leading-none">⇌</div>

            <CueReveal visible={revStep || slowStep}>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-400 text-emerald-950">
                <ArrowLeftRight className="w-5 h-5 text-emerald-700" />
                <span className="text-[16px] font-bold">Geri Yön</span>
              </div>
            </CueReveal>
          </div>

          <CueReveal visible={eqBadge}>
            <div className="px-4 py-2 rounded-full bg-teal-600 text-white text-[16px] font-extrabold shadow-sm">
              Tersinir Tepkime
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Ürünler (C + D) */}
        <div className="col-span-4 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-300 shadow-sm p-5 flex flex-col justify-center items-center gap-4">
          <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-950 text-[15px] font-bold">
            Oluşan Maddeler (Ürünler)
          </span>
          <div className="text-[40px] font-black text-emerald-900">C + D</div>
          <svg viewBox="0 0 220 120" className="w-full max-w-[220px] h-[110px]">
            <EquilibriumMolecules
              boxX={10}
              boxY={10}
              boxW={200}
              boxH={100}
              totalCount={6}
              productRatio={1}
              timeSec={props.sceneTime}
              showBonds
            />
          </svg>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 03 — TERSİNİR VE TERSİNMEZ TEPKİMELER (before-after) */
export function ChemScene03Comparison(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const methaneShow = hasReachedCue(props, 'Metanın yanması', 0.14);
  const singleArrow = hasReachedCue(props, 'tek yönde ilerler', 0.28);
  const so2Show = hasReachedCue(props, 'kükürt dioksit, oksijenle', 0.42);
  const so3Show = hasReachedCue(props, 'kükürt trioksit oluşturabilir', 0.56);
  const eqShow = hasReachedCue(props, 'dinamik denge oluşabilir', 0.84);

  useChemSfx(so2Show, props.isPlaying, 'soft-pop', 0.13);
  useChemSfx(eqShow, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Tersinir ve Tersinmez Tepkimeler"
      eyebrow="Bölüm A • Karşılaştırma"
      title="Her Tepkime Dengeye Ulaşır mı?"
      tag="Tersinmez vs Tersinir"
      caption="Yanma tepkimeleri tek yönlüdür; SO₂ + O₂ ⇌ SO₃ tepkimesi tersinirdir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol Kart: Metan Yanması (Tersinmez) */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-rose-300 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between gap-2">
            <span className="text-[20px] font-black text-slate-900 flex items-center gap-2">
              <Flame className="w-5 h-5 text-rose-600" />
              Metanın Yanması
            </span>
            <span className="px-3 py-1 rounded-full bg-rose-50 border border-rose-300 text-rose-950 text-[14px] font-extrabold">
              Tersinmez (Tek Yön)
            </span>
          </div>

          <div className="shrink-0 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-center text-[20px] font-bold text-slate-900">
            CH<sub>4</sub> + 2O<sub>2</sub>{' '}
            <span className={singleArrow ? 'text-rose-700 font-black' : 'text-slate-600'}>→</span>{' '}
            CO<sub>2</sub> + 2H<sub>2</sub>O
          </div>

          <PhotoCard
            src={`${ASSET_BASE}/gaz-yanma-tepkimesi.jpg`}
            alt="Laboratuvarda gaz yanma tepkimesi"
            fit="cover"
            className={`flex-1 transition-opacity duration-300 ${methaneShow ? 'opacity-100' : 'opacity-95'}`}
          />
        </div>

        {/* Sağ Kart: SO2 + O2 ⇌ SO3 (Tersinir) */}
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 shadow-sm p-4 flex flex-col gap-3 transition-opacity duration-500 ${
            so2Show ? 'opacity-100' : 'opacity-35'
          }`}
        >
          <div className="shrink-0 flex items-center justify-between gap-2">
            <span className="text-[20px] font-black text-slate-900">
              Kükürt Dioksit Tepkimesi
            </span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-950 text-[14px] font-extrabold">
              Tersinir (Çift Yön)
            </span>
          </div>

          <div className="shrink-0 px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-center text-[20px] font-bold text-emerald-950">
            2SO<sub>2</sub> + O<sub>2</sub> ⇌ 2SO<sub>3</sub>
          </div>

          <div className="flex-1 min-h-0 grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-3">
            <PhotoCard
              src={`${ASSET_BASE}/so2-molekul-modeli.png`}
              alt="Kükürt dioksit (SO₂) 3D moleküler modeli"
              label="SO₂ Molekülü"
              fit="contain"
            />
            <PhotoCard
              src={`${ASSET_BASE}/so3-molekul-modeli.png`}
              alt="Kükürt trioksit (SO₃) 3D moleküler modeli"
              label="SO₃ Molekülü"
              fit="contain"
              className={`transition-opacity duration-300 ${so3Show ? 'opacity-100' : 'opacity-35'}`}
            />
          </div>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 04 — FİZİKSEL DENGE (macro-focus) */
export function ChemScene04PhysicalEquilibrium(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const evapShow = hasReachedCue(props, 'buharlaşarak gaz hâline geçer', 0.36);
  const condShow = hasReachedCue(props, 'yeniden sıvıya dönüşür', 0.56);
  const eqShow = hasReachedCue(props, 'fiziksel denge denir', 0.82);

  useChemSfx(evapShow, props.isPlaying, 'soft-pop', 0.12);
  useChemSfx(eqShow, props.isPlaying, 'correct', 0.14);

  const drift = n2((props.sceneTime * 22) % 44);

  return (
    <ChemStage
      ariaLabel="Fiziksel Denge"
      eyebrow="Bölüm A • Fiziksel Denge"
      title="Kimyasal Yapı Değişmeden Denge"
      tag="Sıvı ⇌ Buhar"
      caption="Kapalı kapta sabit sıcaklıkta buharlaşma hızı yoğuşma hızına eşittir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Kapalı Sıvı-Buhar Kabı Animasyonu */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-4 flex flex-col gap-3">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[18px] font-bold text-slate-900">Kapalı Kapta H₂O(s) ⇌ H₂O(g)</span>
            <span className="px-3 py-1 rounded-full bg-sky-50 border border-sky-300 text-sky-950 text-[14px] font-bold">
              T = Sabit
            </span>
          </div>

          <div className="flex-1 min-h-0 flex items-center justify-center">
            <svg viewBox="0 0 540 310" className="w-full h-full">
              {/* Cam kap */}
              <rect x={110} y={24} width={320} height={268} rx={24} fill="#F8FAFC" stroke="#0F172A" strokeWidth={3.5} />
              {/* Kapak */}
              <rect x={180} y={10} width={180} height={22} rx={6} fill="#334155" />
              {/* Sıvı seviyesi */}
              <rect x={114} y={178} width={312} height={110} rx={18} fill="#BAE6FD" opacity={0.85} />
              <line x1={114} y1={178} x2={426} y2={178} stroke="#0284C7" strokeWidth={3} />

              <text x={270} y={242} textAnchor="middle" fontSize={18} fontWeight={800} fill="#0C4A6E">
                Sıvı Faz (H₂O)
              </text>
              <text x={270} y={64} textAnchor="middle" fontSize={17} fontWeight={800} fill="#0369A1">
                Buhar Fazı (H₂O)
              </text>

              {/* Buharlaşma okları (yukarı) */}
              {evapShow && (
                <g>
                  <line x1={195} y1={n2(170 - drift * 0.4)} x2={195} y2={n2(122 - drift * 0.4)} stroke="#0284C7" strokeWidth={3.5} />
                  <polygon points={`195,${n2(110 - drift * 0.4)} 188,${n2(124 - drift * 0.4)} 202,${n2(124 - drift * 0.4)}`} fill="#0284C7" />
                  <text x={150} y={144} textAnchor="middle" fontSize={14} fontWeight={800} fill="#0369A1">
                    Buharlaşma
                  </text>
                </g>
              )}

              {/* Yoğuşma okları (aşağı) */}
              {condShow && (
                <g>
                  <line x1={345} y1={n2(110 + drift * 0.4)} x2={345} y2={n2(158 + drift * 0.4)} stroke="#059669" strokeWidth={3.5} />
                  <polygon points={`345,${n2(170 + drift * 0.4)} 338,${n2(156 + drift * 0.4)} 352,${n2(156 + drift * 0.4)}`} fill="#059669" />
                  <text x={392} y={144} textAnchor="middle" fontSize={14} fontWeight={800} fill="#065F46">
                    Yoğuşma
                  </text>
                </g>
              )}
            </svg>
          </div>
        </div>

        {/* Sağ: Gerçek Laboratuvar Örneği + Bilgi Kartları */}
        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col justify-center gap-3">
          <PhotoCard
            src={`${ASSET_BASE}/doymus-cozelti-kristallesme.jpg`}
            alt="Doymuş bakır(II) sülfat çözeltisinde kristalleşme dengesi"
            label="Doymuş Çözelti Dengesi"
            sublabel="Çözünme ⇌ Çökelme"
            fit="cover"
            className="h-[225px] shrink-0"
          />
          <CueReveal visible={eqShow}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-4 text-emerald-950">
              <div className="text-[18px] font-black">Fiziksel Denge</div>
              <div className="text-[15px] font-semibold mt-1">
                Kimyasal yapı değişmez; buharlaşma ve yoğuşma hızları eşitlenir.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 05 — KİMYASAL DENGE (process-flow) */
export function ChemScene05ChemicalEquilibrium(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const fwdRate = hasReachedCue(props, 'İleri tepkime hızı', 0.42);
  const revRate = hasReachedCue(props, 'geri tepkime hızı birbirine eşitlendiğinde', 0.56);
  const concFlat = hasReachedCue(props, 'derişimleri zamanla değişmeden kalır', 0.78);

  const drawT = easeOutCubic(cueProgress(props, 'İleri tepkime hızı', 0.35, 0.85, 3.0));
  useChemSfx(revRate, props.isPlaying, 'correct', 0.14);

  const dashOffset = n2((1 - drawT) * 320);

  return (
    <ChemStage
      ariaLabel="Kimyasal Denge Tanımı"
      eyebrow="Bölüm A • Kimyasal Denge"
      title="İleri ve Geri Tepkime Hızları Eşitlenirse"
      tag="v_ileri = v_geri"
      caption="Denge anında hızlar eşitlenir, madde derişimleri sabit kalır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        {/* Sol: Hız - Zaman Grafiği */}
        <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[19px] font-black text-slate-900">Tepkime Hızı – Zaman</span>
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[14px] font-bold">
              v<sub>ileri</sub> = v<sub>geri</sub>
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 280" className="w-full h-full">
              <line x1={48} y1={24} x2={48} y2={244} stroke="#334155" strokeWidth={2.5} />
              <line x1={48} y1={244} x2={430} y2={244} stroke="#334155" strokeWidth={2.5} />
              <text x={22} y={134} transform="rotate(-90 22 134)" textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
                Hız (v)
              </text>
              <text x={240} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
                Zaman (t)
              </text>

              {/* Denge anı dikey kesikli çizgi */}
              {revRate && (
                <g>
                  <line x1={260} y1={34} x2={260} y2={244} stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" />
                  <text x={260} y={232} textAnchor="middle" fontSize={13} fontWeight={800} fill="#0F172A">
                    t_denge
                  </text>
                </g>
              )}

              {/* İleri hız eğrisi */}
              <path
                d="M 52 52 Q 140 135 260 140 L 420 140"
                fill="none"
                stroke={CHEM_COLORS.reactant}
                strokeWidth={4}
                strokeDasharray={320}
                strokeDashoffset={fwdRate ? dashOffset : 120}
              />
              <text x={120} y={56} fontSize={15} fontWeight={800} fill={CHEM_COLORS.reactantText}>
                v_ileri
              </text>

              {/* Geri hız eğrisi */}
              <path
                d="M 52 238 Q 140 145 260 140 L 420 140"
                fill="none"
                stroke={CHEM_COLORS.product}
                strokeWidth={4}
                strokeDasharray={320}
                strokeDashoffset={fwdRate ? dashOffset : 180}
              />
              <text x={120} y={216} fontSize={15} fontWeight={800} fill={CHEM_COLORS.productText}>
                v_geri
              </text>
            </svg>
          </div>
        </div>

        {/* Sağ: Derişim - Zaman Grafiği */}
        <div
          className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-4 flex flex-col gap-2 transition-opacity duration-500 ${
            concFlat ? 'opacity-100' : 'opacity-40'
          }`}
        >
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[19px] font-black text-slate-900">Derişim – Zaman</span>
            <span className="px-3 py-1 rounded-full bg-emerald-50 border border-emerald-300 text-emerald-950 text-[14px] font-bold">
              Derişimler Sabit
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 460 280" className="w-full h-full">
              <line x1={48} y1={24} x2={48} y2={244} stroke="#334155" strokeWidth={2.5} />
              <line x1={48} y1={244} x2={430} y2={244} stroke="#334155" strokeWidth={2.5} />
              <text x={22} y={134} transform="rotate(-90 22 134)" textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
                Derişim [ ]
              </text>
              <text x={240} y={268} textAnchor="middle" fontSize={14} fontWeight={700} fill="#334155">
                Zaman (t)
              </text>

              <line x1={260} y1={34} x2={260} y2={244} stroke="#94A3B8" strokeWidth={2} strokeDasharray="5 5" />

              {/* Tepken derişimi azalır ve sabitlenir */}
              <path d="M 52 58 Q 145 155 260 164 L 420 164" fill="none" stroke={CHEM_COLORS.reactant} strokeWidth={4} />
              <text x={355} y={154} fontSize={14} fontWeight={800} fill={CHEM_COLORS.reactantText}>
                [Tepken] sabit
              </text>

              {/* Ürün derişimi artar ve sabitlenir */}
              <path d="M 52 240 Q 145 104 260 96 L 420 96" fill="none" stroke={CHEM_COLORS.product} strokeWidth={4} />
              <text x={355} y={86} fontSize={14} fontWeight={800} fill={CHEM_COLORS.productText}>
                [Ürün] sabit
              </text>
            </svg>
          </div>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 06 — DİNAMİK DENGE (spatial-transformation) */
export function ChemScene06DynamicEquilibrium(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const macroShow = hasReachedCue(props, 'makroskopik düzeydeki durumdur', 0.35);
  const microShow = hasReachedCue(props, 'mikroskopik düzeyde moleküller', 0.50);
  const dynBadge = hasReachedCue(props, 'dinamik denge denir', 0.85);
  const zoomT = easeInOutCubic(cueProgress(props, 'mikroskopik düzeyde moleküller', 0.45, 0.72, 2.0));

  useChemSfx(microShow, props.isPlaying, 'whoosh', 0.14);
  useChemSfx(dynBadge, props.isPlaying, 'correct', 0.14);

  const scale = n2(lerp(1, 1.38, zoomT));

  return (
    <ChemStage
      ariaLabel="Dinamik Denge"
      eyebrow="Bölüm A • Dinamik Denge"
      title="Denge Demek Tepkime Durdu Demek Değildir"
      tag="Makroskopik vs Mikroskopik"
      caption="Dışarıdan sabit görünse de moleküller düzeyinde dönüşüm kesintisiz sürer"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        {/* Sol: Gerçek Kapalı Reaksiyon Kabı Fotoğrafı (Makroskopik) */}
        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col gap-3">
          <PhotoCard
            src={`${ASSET_BASE}/cam-reaksiyon-kabi.jpg`}
            alt="Kapalı cam reaksiyon kabı makroskopik görünüm"
            label="Makroskopik Düzey"
            sublabel="Değişim gözlenmez"
            fit="cover"
            className="flex-1"
          />
          <CueReveal visible={macroShow}>
            <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-2.5 text-[15px] font-bold text-slate-900">
              Renk, basınç ve toplam miktar dışarıdan sabit görünür.
            </div>
          </CueReveal>
        </div>

        {/* Sağ: Mikroskopik Yakınlaşma Penceresi */}
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-teal-400 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900 flex items-center gap-2">
              <Microscope className="w-5 h-5 text-teal-700" />
              Mikroskopik Düzey
            </span>
            <span className="px-3 py-1 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[14px] font-extrabold">
              Bağlar kopar &amp; oluşur
            </span>
          </div>

          <div className="flex-1 min-h-0 overflow-hidden rounded-xl bg-slate-50 border border-slate-200">
            <svg viewBox="0 0 540 280" className="w-full h-full">
              <g transform={`translate(270, 140) scale(${scale}) translate(-270, -140)`}>
                <EquilibriumMolecules
                  boxX={20}
                  boxY={20}
                  boxW={500}
                  boxH={240}
                  totalCount={16}
                  productRatio={0.5}
                  timeSec={props.sceneTime}
                  speedMul={1.2}
                  showBonds
                />
              </g>
            </svg>
          </div>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 07 — ÇARPIŞMA KURAMI VE TEPKİME HIZLARI (macro-focus) */
export function ChemScene07CollisionTheory(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const collideStep = hasReachedCue(props, 'uygun şekilde çarpışması gerekir', 0.12);
  const fwdHigh = hasReachedCue(props, 'ileri tepkime hızı', 0.36);
  const revRise = hasReachedCue(props, 'geri tepkime de hızlanır', 0.54);
  const equalStep = hasReachedCue(props, 'iki yönün hızları eşitlenir', 0.72);

  useChemSfx(equalStep, props.isPlaying, 'correct', 0.14);

  const fwdBar = equalStep ? 62 : fwdHigh ? 86 : 75;
  const revBar = equalStep ? 62 : revRise ? 46 : 18;

  return (
    <ChemStage
      ariaLabel="Çarpışma Kuramı ve Tepkime Hızları"
      eyebrow="Bölüm A • Çarpışma Kuramı"
      title="Moleküller Denge Anında Ne Yapar?"
      tag="Etkin Çarpışma"
      caption="Birim zamanda ileri ve geri yönde gerçekleşen etkin çarpışma sayısı eşitlenir"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 items-stretch">
        <div className="col-span-7 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-slate-300 shadow-sm p-4 flex flex-col gap-2">
          <div className="shrink-0 flex items-center justify-between">
            <span className="text-[18px] font-black text-slate-900">Etkin Çarpışma Modeli</span>
            <span className="px-3 py-1 rounded-full bg-blue-50 border border-blue-300 text-blue-950 text-[14px] font-bold">
              {collideStep ? 'Uygun Geometri + Yeterli Enerji' : 'Tanecik Hareketi'}
            </span>
          </div>
          <div className="flex-1 min-h-0">
            <svg viewBox="0 0 540 270" className="w-full h-full">
              <rect x={16} y={14} width={508} height={242} rx={20} fill="#F8FAFC" stroke="#CBD5E1" strokeWidth={2.5} />
              <EquilibriumMolecules
                boxX={24}
                boxY={22}
                boxW={492}
                boxH={226}
                totalCount={14}
                productRatio={equalStep ? 0.5 : revRise ? 0.35 : 0.2}
                timeSec={props.sceneTime}
                speedMul={1.15}
                showBonds
              />
            </svg>
          </div>
        </div>

        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 shadow-sm p-5 flex flex-col gap-4">
            <div className="text-[18px] font-black text-slate-900">Birim Zamandaki Çarpışma Sayısı</div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[15px] font-bold text-blue-950">
                <span>İleri Yön Hızı</span>
                <span>{fwdBar} olay/sn</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-blue-600 transition-all duration-500"
                  style={{ width: `${fwdBar}%` }}
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <div className="flex justify-between text-[15px] font-bold text-emerald-950">
                <span>Geri Yön Hızı</span>
                <span>{revBar} olay/sn</span>
              </div>
              <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-500"
                  style={{ width: `${revBar}%` }}
                />
              </div>
            </div>

            <CueReveal visible={equalStep}>
              <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-4 py-2.5 text-[15px] font-extrabold text-emerald-950 text-center">
                Eşit Hız: 62 olay/sn = 62 olay/sn
              </div>
            </CueReveal>
          </div>
        </div>
      </div>
    </ChemStage>
  );
}
