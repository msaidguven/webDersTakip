'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Flame, Gauge, Leaf, Scale, Sparkles, Zap } from 'lucide-react';
import { cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ActivationEnergySvg,
  ChemStage,
  CueReveal,
  EquilibriumMolecules,
  ThinkTimerPill,
  useChemSfx,
} from './shared';

/** SAHNE 24 — DENGEYE ETKİ EDEN FAKTÖRLERİN KARŞILAŞTIRILMASI (knowledge-challenge) */
export function ChemScene24FactorsSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const f1 = hasReachedCue(props, 'Derişim değiştiğinde', 0.14);
  const f2 = hasReachedCue(props, 'Hacim değiştiğinde', 0.30);
  const f3 = hasReachedCue(props, 'Basınç değişimi', 0.45);
  const f4 = hasReachedCue(props, 'Sıcaklık değiştiğinde', 0.62);
  const f5 = hasReachedCue(props, 'Katalizör', 0.78);

  useChemSfx(f5, props.isPlaying, 'correct', 0.14);

  const cards = [
    { title: 'Derişim', effect: 'Denge konumu kayar', kc: 'Kc değişmez', icon: Scale, visible: f1 || true },
    { title: 'Hacim', effect: 'Gaz katsayısına bağlı', kc: 'Kc değişmez', icon: Gauge, visible: f2 },
    { title: 'Basınç', effect: 'Gaz katsayısına bağlı', kc: 'Kc değişmez', icon: Gauge, visible: f3 },
    { title: 'Sıcaklık', effect: 'Endo / Ekzo yön', kc: 'Kc DEĞİŞİR', icon: Flame, visible: f4, highlight: true },
    { title: 'Katalizör', effect: 'Süre kısalır', kc: 'Kc değişmez', icon: Zap, visible: f5 },
  ];

  return (
    <ChemStage
      ariaLabel="Dengeye Etki Eden Faktörlerin Karşılaştırılması"
      eyebrow="Bölüm E • Sentez"
      title="Beş Faktör, Beş Farklı Etki"
      tag="Genel Karşılaştırma"
      caption="Yalnızca sıcaklık Kc değerini değiştirir; katalizör ise yalnızca süreyi kısaltır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-5 grid-rows-[minmax(0,1fr)] gap-4 items-stretch">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <CueReveal key={c.title} visible={c.visible}>
              <div
                className={`h-full rounded-2xl bg-white border-2 p-4 flex flex-col items-center justify-between shadow-sm ${
                  c.highlight ? 'border-orange-500 bg-orange-50/30' : 'border-slate-300'
                }`}
              >
                <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center">
                  <Icon className={`w-6 h-6 ${c.highlight ? 'text-orange-600' : 'text-teal-700'}`} />
                </div>
                <div className="text-[20px] font-black text-slate-900 text-center">{c.title}</div>
                <div className="text-[14px] font-bold text-slate-700 text-center">{c.effect}</div>
                <span
                  className={`w-full py-1.5 rounded-xl text-center text-[13px] font-extrabold ${
                    c.highlight
                      ? 'bg-orange-600 text-white'
                      : 'bg-slate-100 text-slate-800 border border-slate-200'
                  }`}
                >
                  {c.kc}
                </span>
              </div>
            </CueReveal>
          );
        })}
      </div>
    </ChemStage>
  );
}

/** SAHNE 25 — KONU ÖZETİ (process-flow) */
export function ChemScene25FinalSummary(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const s2 = hasReachedCue(props, 'dinamik denge oluşur', 0.22);
  const s3 = hasReachedCue(props, 'Kc hesaplanır', 0.36);
  const s4 = hasReachedCue(props, 'Qc bulunur', 0.48);
  const s5 = hasReachedCue(props, 'Le Chatelier ilkesiyle', 0.62);
  const s6 = hasReachedCue(props, 'Sıcaklık', 0.80);
  const s7 = hasReachedCue(props, 'Katalizör', 0.90);

  useChemSfx(s7, props.isPlaying, 'correct', 0.14);

  const steps = [
    { label: 'Tersinir Tepkime', sub: 'A + B ⇌ C + D', show: true },
    { label: 'Dinamik Denge', sub: 'v_ileri = v_geri', show: s2 },
    { label: 'Denge Sabiti (Kc)', sub: '[Ürün] / [Tepken]', show: s3 },
    { label: 'Tepkime Oranı (Qc)', sub: 'Qc vs Kc yönü', show: s4 },
    { label: 'Le Chatelier', sub: 'Etki → Karşı tepki', show: s5 },
    { label: 'Sıcaklık & Katalizör', sub: 'T: Kc değişir • Kat: hız', show: s6 || s7 },
  ];

  return (
    <ChemStage
      ariaLabel="Kimyasal Denge Konu Özeti"
      eyebrow="Bölüm E • Konu Özeti"
      title="Kimyasal Dengeyi Birlikte Hatırlayalım"
      tag="Bütüncül Özet"
      caption="Tersinir tepkimeden Le Chatelier ilkesine kimyasal dengenin temel haritası"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-3 grid-rows-2 gap-4 items-stretch">
        {steps.map((st, idx) => (
          <CueReveal key={st.label} visible={st.show}>
            <div className="h-full rounded-2xl bg-white border-2 border-teal-300 shadow-sm p-5 flex flex-col justify-center gap-1.5">
              <div className="flex items-center justify-between">
                <span className="w-7 h-7 rounded-full bg-teal-600 text-white text-[14px] font-black flex items-center justify-center">
                  {idx + 1}
                </span>
                <ArrowRight className="w-4 h-4 text-teal-600" />
              </div>
              <div className="text-[20px] font-black text-slate-900 mt-1">{st.label}</div>
              <div className="text-[15px] font-bold text-teal-900">{st.sub}</div>
            </div>
          </CueReveal>
        ))}
      </div>
    </ChemStage>
  );
}

/** SAHNE 26 — ÇÖZÜMLÜ KONTROL SORUSU: Qc VE Kc (knowledge-challenge) */
export function ChemScene26Question01(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const qcShown = hasReachedCue(props, 'Qc ise 2 olsun', 0.25);
  const answerShown = hasReachedCue(props, 'İki, dörtten küçüktür', 0.62);
  const fwdShown = hasReachedCue(props, 'ürünler yönüne ilerleyerek', 0.78);
  const remSec = cueRemainingSec(props, 'Önce iki değeri karşılaştıralım', 0.52);
  const showTimer = hasReachedCue(props, 'Sistem dengede midir', 0.36) && !answerShown && remSec > 0;

  useChemSfx(answerShown, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Çözümlü Kontrol Sorusu 1: Qc ve Kc"
      eyebrow="Bölüm E • Çözümlü Soru 1"
      title="Sistem Hangi Yönde İlerler?"
      tag="Kontrol Sorusu"
      caption="Qc < Kc olduğu için tepkime ürünler yönüne ilerleyerek dengeye ulaşır"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col justify-center gap-5">
        <div className="flex items-center justify-between gap-4">
          <div className="rounded-2xl bg-white border-2 border-slate-300 shadow-sm px-6 py-4 flex items-center gap-8">
            <div className="text-[28px] font-black text-emerald-800">
              K<sub>c</sub> = 4
            </div>
            <div className="text-[28px] font-black text-sky-800">
              Q<sub>c</sub> = {qcShown ? '2' : '?'}
            </div>
            <div className="text-[20px] font-bold text-slate-900">Sistem dengede midir?</div>
          </div>
          {showTimer && <ThinkTimerPill active remainingSec={remSec} label="Düşünme Süresi" />}
        </div>

        <CueReveal visible={answerShown}>
          <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-6 flex items-center justify-between gap-6 shadow-sm">
            <div className="flex flex-col gap-2">
              <div className="text-[24px] font-black text-emerald-950 flex items-center gap-2">
                <CheckCircle2 className="w-7 h-7 text-emerald-700" />
                2 &lt; 4 olduğu için Q<sub>c</sub> &lt; K<sub>c</sub>
              </div>
              <div className="text-[18px] font-bold text-emerald-900">
                Sistem dengede değildir; Q<sub>c</sub> değerini büyütmek için <strong>ürünler yönüne</strong> ilerler.
              </div>
            </div>
            {fwdShown && (
              <div className="px-6 py-3 rounded-xl bg-emerald-600 text-white text-[20px] font-black flex items-center gap-2 shrink-0">
                <span>Ürünler Yönü</span>
                <ArrowRight className="w-6 h-6" />
              </div>
            )}
          </div>
        </CueReveal>
      </div>
    </ChemStage>
  );
}

/** SAHNE 27 — ÇÖZÜMLÜ KONTROL SORUSU: KATALİZÖR (knowledge-challenge) */
export function ChemScene27Question02(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const answerShown = hasReachedCue(props, 'Hayır, artmaz', 0.48);
  const fasterShown = hasReachedCue(props, 'daha kısa sürede ulaşmasını sağlar', 0.78);
  const remSec = cueRemainingSec(props, 'Hayır, artmaz', 0.48);
  const showTimer = hasReachedCue(props, 'Kc artar mı', 0.24) && !answerShown && remSec > 0;

  useChemSfx(answerShown, props.isPlaying, 'correct', 0.14);

  return (
    <ChemStage
      ariaLabel="Çözümlü Kontrol Sorusu 2: Katalizör"
      eyebrow="Bölüm E • Çözümlü Soru 2"
      title="Katalizör Dengeyi Değiştirir mi?"
      tag="Kontrol Sorusu"
      caption="Katalizör aktivasyon enerjisini düşürerek süreyi kısaltır; Kc değerini değiştirmez"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
        <div className="col-span-6 min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-purple-300 shadow-sm p-4 flex flex-col">
          <div className="text-[18px] font-black text-slate-900 mb-1">
            Soru: Katalizör eklenirse K<sub>c</sub> artar mı?
          </div>
          <div className="flex-1 min-h-0">
            <ActivationEnergySvg catalystProgress={answerShown ? 1 : 0.15} />
          </div>
        </div>

        <div className="col-span-6 min-h-0 overflow-hidden flex flex-col justify-center gap-4">
          {showTimer && (
            <div className="flex justify-start">
              <ThinkTimerPill active remainingSec={remSec} label="Düşünme Süresi" />
            </div>
          )}

          <CueReveal visible={answerShown}>
            <div className="rounded-2xl bg-purple-50 border-2 border-purple-400 p-5 text-purple-950 flex flex-col gap-2">
              <div className="text-[24px] font-black flex items-center gap-2">
                <CheckCircle2 className="w-7 h-7 text-purple-700" />
                Hayır, artmaz!
              </div>
              <div className="text-[16px] font-bold">
                Katalizör hem ileri hem geri aktivasyon enerjisini eşit miktarda düşürür.
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={fasterShown}>
            <div className="rounded-2xl bg-purple-100 border-2 border-purple-500 text-purple-950 p-4 text-[17px] font-extrabold text-center">
              Tepkime hızları ↑ • Dengeye ulaşma süresi ↓ • K<sub>c</sub> DEĞİŞMEZ
            </div>
          </CueReveal>
        </div>
      </div>
    </ChemStage>
  );
}

/** SAHNE 28 — KAPANIŞ DÜŞÜNME ETKİNLİĞİ (macro-focus) */
export function ChemScene28EcosystemActivity(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const chemShow = hasReachedCue(props, 'kimyasal dengede', 0.28);
  const compareQ = hasReachedCue(props, 'hangi yönlerden karşılaştırabiliriz', 0.78);
  const remSec = cueRemainingSec(props, 'hangi yönlerden karşılaştırabiliriz', 0.78);
  const showTimer = compareQ && remSec <= 6.0;

  useChemSfx(compareQ, props.isPlaying, 'soft-pop', 0.12);

  return (
    <ChemStage
      ariaLabel="Kimyasal Denge ve Ekosistem Dengesi"
      eyebrow="Bölüm E • Kapanış Etkinliği"
      title="Kimyasal Denge ve Ekosistem Dengesi"
      tag="Disiplinlerarası Bakış"
      caption="İki sistemde de görünür sabitlik altında dinamik süreçler devam eder"
      thumbnail={thumbnail}
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] min-h-0 overflow-hidden flex flex-col gap-4">
        <div className="flex-1 min-h-0 overflow-hidden grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch">
          {/* Sol: Ekosistem Dengesi */}
          <div className="min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-emerald-400 shadow-sm p-5 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-emerald-950 flex items-center gap-2">
                <Leaf className="w-6 h-6 text-emerald-600" />
                Ekosistem Dengesi
              </span>
              <span className="px-3 py-1 rounded-full bg-emerald-50 text-emerald-900 text-[13px] font-bold">
                Popülasyon
              </span>
            </div>
            <svg viewBox="0 0 420 140" className="w-full h-[135px]">
              <line x1={32} y1={16} x2={32} y2={120} stroke="#334155" strokeWidth={2} />
              <line x1={32} y1={120} x2={395} y2={120} stroke="#334155" strokeWidth={2} />
              <path
                d="M 36 95 Q 110 42 185 68 T 385 68"
                fill="none"
                stroke="#059669"
                strokeWidth={3.5}
              />
              <text x={285} y={54} fontSize={14} fontWeight={800} fill="#065F46">
                Doğum ≈ Ölüm
              </text>
            </svg>
            <div className="text-[15px] font-bold text-slate-700">
              Canlıların doğum, ölüm ve etkileşim süreçleri sürer.
            </div>
          </div>

          {/* Sağ: Kimyasal Denge */}
          <div
            className={`min-h-0 overflow-hidden rounded-2xl bg-white border-2 border-sky-400 shadow-sm p-5 flex flex-col justify-between transition-opacity duration-500 ${
              chemShow ? 'opacity-100' : 'opacity-40'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-[20px] font-black text-sky-950 flex items-center gap-2">
                <Sparkles className="w-6 h-6 text-sky-600" />
                Kimyasal Denge
              </span>
              <span className="px-3 py-1 rounded-full bg-sky-50 text-sky-900 text-[13px] font-bold">
                Tanecik
              </span>
            </div>
            <svg viewBox="0 0 420 140" className="w-full h-[135px]">
              <EquilibriumMolecules
                boxX={20}
                boxY={10}
                boxW={380}
                boxH={120}
                totalCount={12}
                productRatio={0.5}
                timeSec={props.sceneTime}
                showBonds
              />
            </svg>
            <div className="text-[15px] font-bold text-slate-700">
              İleri ve geri tepkime hızları eşitlenir (v<sub>ileri</sub> = v<sub>geri</sub>).
            </div>
          </div>
        </div>

        <div className="shrink-0 flex items-center justify-between gap-4 rounded-2xl bg-amber-50 border-2 border-amber-400 px-6 py-3">
          <div className="text-[18px] font-black text-amber-950">
            Düşünme Sorusu: Bu iki denge sisteminin benzer ve farklı yönleri nelerdir?
          </div>
          {showTimer && <ThinkTimerPill active remainingSec={Math.max(1, props.durationSec - props.sceneTime)} label="Tartış" />}
        </div>
      </div>
    </ChemStage>
  );
}
