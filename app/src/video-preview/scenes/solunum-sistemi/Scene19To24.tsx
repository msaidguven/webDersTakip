'use client';

import React from 'react';
import {
  AlertTriangle,
  Phone,
  ShieldAlert,
  Search,
  Scale,
  CheckCircle2,
  BookOpen,
  Smartphone,
  Users,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  CinematicCameraLayer,
  createAudioCueClock,
  StagePointerCursor,
  VideoStageFrame,
} from '../../kit';
import { clamp01, cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AlveolusGasExchangeSvg,
  CueReveal,
  NoseAirwayCrossSectionSvg,
  RespiratorySystemSvg,
  ThinkTimerPill,
} from './shared';

/** Sahne 19: Tütünün Solunum Sistemine Zararı */
export function Scene19SmokingHarm(props: PreviewSceneProps) {
  const sDamage = hasReachedCue(props, 'zarar verir', 0.45);
  const sStayAway = hasReachedCue(props, 'uzak durmak', 0.72);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Tütün ve sigaranın solunum sistemine temsilî zararı"
      eyebrow="Sağlık Uyarısı • Temsilî"
      title="Tütünün Solunum Sistemine Zararı"
      rightTag="Korunma"
      thumbnail={props.thumbnail}
    >
      <CinematicCameraLayer progress={props.progress} preset="zoom-in" zoomFrom={1} zoomTo={1.04}>
        <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
          <div className="col-span-6 flex items-center justify-center">
            <div className="relative w-[410px] h-[420px] rounded-3xl bg-white/95 border-2 border-rose-300 shadow-md p-3">
              <RespiratorySystemSvg
                highlight="lungs"
                damaged={sDamage && !sStayAway}
                showDiaphragm={false}
              />
              <div className="absolute bottom-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-slate-100 border border-slate-300 text-[15px] font-bold text-slate-700 whitespace-nowrap">
                Temsilî anatomik gösterim
              </div>
            </div>
          </div>

          <div className="col-span-6 flex flex-col justify-center gap-5">
            <div className="rounded-3xl bg-rose-50 border-2 border-rose-400 p-6 shadow-sm flex items-start gap-4">
              <AlertTriangle className="w-10 h-10 text-rose-600 shrink-0 mt-1" />
              <div>
                <div className="text-[28px] font-black text-rose-950">Tütün ve sigara</div>
                <p className="text-[20px] font-semibold text-rose-900 mt-1">
                  Dumanındaki zararlı maddeler akciğerlere zarar verir.
                </p>
              </div>
            </div>

            <CueReveal show={sStayAway}>
              <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-sm flex items-start gap-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 shrink-0 mt-1" />
                <div>
                  <div className="text-[26px] font-black text-emerald-950">Uzak durmalıyız</div>
                  <p className="text-[20px] font-semibold text-emerald-900 mt-1">
                    Solunum sağlığımızı korumanın en etkili yoludur.
                  </p>
                </div>
              </div>
            </CueReveal>
          </div>
        </div>
      </CinematicCameraLayer>
    </VideoStageFrame>
  );
}

/** Sahne 20: Bağımlılık Kavramı */
export function Scene20AddictionDefinition(props: PreviewSceneProps) {
  const sContinue = hasReachedCue(props, 'devam ediyorsak', 0.30);
  const sDef = hasReachedCue(props, 'bağımlılık denir', 0.62);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Bağımlılık kavramının bilimsel tanımı"
      eyebrow="Kavram Tanımı"
      title="Bağımlılık Kavramı"
      rightTag="Sağlık Bilinci"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] bottom-[88px] left-[56px] right-[56px] flex flex-col justify-center gap-6">
        <div className="grid grid-cols-3 gap-6 items-stretch">
          <div className="rounded-3xl bg-rose-50 border-2 border-rose-300 p-6 shadow-sm flex flex-col items-center text-center gap-3">
            <ShieldAlert className="w-12 h-12 text-rose-600" />
            <div className="text-[24px] font-black text-rose-950">Zararlı sonuç</div>
            <div className="text-[19px] font-semibold text-rose-900">
              Sağlığa zarar verdiği bilinir.
            </div>
          </div>

          <div
            className="rounded-3xl bg-amber-50 border-2 border-amber-300 p-6 shadow-sm flex flex-col items-center text-center gap-3"
            style={{ opacity: sContinue ? 1 : 0.3 }}
          >
            <AlertTriangle className="w-12 h-12 text-amber-600" />
            <div className="text-[24px] font-black text-amber-950">Bırakamama</div>
            <div className="text-[19px] font-semibold text-amber-900">
              Buna rağmen kullanım sürer.
            </div>
          </div>

          <div
            className="rounded-3xl bg-indigo-50 border-2 border-indigo-400 p-6 shadow-sm flex flex-col items-center text-center gap-3"
            style={{ opacity: sDef ? 1 : 0.3 }}
          >
            <CheckCircle2 className="w-12 h-12 text-indigo-700" />
            <div className="text-[26px] font-black text-indigo-950">Bağımlılık</div>
            <div className="text-[19px] font-semibold text-indigo-900">
              Tütün ve sigara bağımlılık yapabilir.
            </div>
          </div>
        </div>

        <CueReveal show={sDef}>
          <div className="rounded-3xl bg-white/95 border-2 border-amber-400 px-8 py-5 text-center shadow-sm">
            <div className="text-[26px] font-black text-slate-900">
              Bağımlılık: Zararlı olmasına rağmen bırakamama durumu
            </div>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/** Sahne 21: Yeşilay ve Destek Hizmetleri */
export function Scene21GreenCrescentSupport(props: PreviewSceneProps) {
  const sYesilay = hasReachedCue(props, 'Yeşilay', 0.16);
  const sYedam = hasReachedCue(props, 'YEDAM', 0.40);
  const sAlo = hasReachedCue(props, 'ALO 171', 0.60);
  const sDetector = hasReachedCue(props, 'Yeşil Dedektör', 0.78);

  const cards = [
    {
      title: 'Yeşilay',
      desc: 'Bağımlılıkla mücadele kuruluşu',
      show: sYesilay,
      icon: <Users className="w-9 h-9 text-emerald-700" />,
      bg: 'bg-emerald-50 border-emerald-400 text-emerald-950',
    },
    {
      title: 'YEDAM',
      desc: 'Ücretsiz danışmanlık ve destek',
      show: sYedam,
      icon: <CheckCircle2 className="w-9 h-9 text-teal-700" />,
      bg: 'bg-teal-50 border-teal-400 text-teal-950',
    },
    {
      title: 'ALO 171',
      desc: 'Sigarayı bırakma danışma hattı',
      show: sAlo,
      icon: <Phone className="w-9 h-9 text-sky-700" />,
      bg: 'bg-sky-50 border-sky-400 text-sky-950',
    },
    {
      title: 'Yeşil Dedektör',
      desc: 'Kapalı alan tütün bildirimi',
      show: sDetector,
      icon: <Smartphone className="w-9 h-9 text-indigo-700" />,
      bg: 'bg-indigo-50 border-indigo-400 text-indigo-950',
    },
  ];

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yeşilay, YEDAM, ALO 171 ve Yeşil Dedektör destek hizmetleri"
      eyebrow="Destek Kaynakları"
      title="Yeşilay ve Destek Hizmetleri"
      rightTag="Yalnız Değiliz"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[140px] bottom-[90px] left-[56px] right-[56px] grid grid-cols-2 gap-6 items-stretch">
        {cards.map((c) => (
          <CueReveal key={c.title} show={c.show} y={14}>
            <div className={`h-full rounded-3xl border-2 p-6 shadow-sm flex flex-col justify-center gap-3 ${c.bg}`}>
              <div className="flex items-center gap-3">
                {c.icon}
                <div className="text-[28px] font-black">{c.title}</div>
              </div>
              <div className="text-[20px] font-bold text-slate-800">{c.desc}</div>
            </div>
          </CueReveal>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/** Sahne 22: Sağlık Bilgisi Nasıl Araştırılır? */
export function Scene22HealthInformationResearch(props: PreviewSceneProps) {
  const sCollect = hasReachedCue(props, 'Güvenilir sağlık', 0.34);
  const sCompare = hasReachedCue(props, 'karşılaştırarak', 0.56);
  const sSave = hasReachedCue(props, 'kaydetmeliyiz', 0.78);

  const steps = [
    { label: '1. Araştır', desc: 'Doğru kaynağı seç', icon: <Search className="w-9 h-9 text-indigo-700" />, show: true },
    { label: '2. Karşılaştır', desc: 'Güvenilir yayınları incele', icon: <Scale className="w-9 h-9 text-sky-700" />, show: sCollect },
    { label: '3. Doğrula', desc: 'Bilgiyi kontrol et', icon: <CheckCircle2 className="w-9 h-9 text-emerald-700" />, show: sCompare },
    { label: '4. Kaydet', desc: 'Düzenli not al', icon: <BookOpen className="w-9 h-9 text-amber-700" />, show: sSave },
  ];

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Sağlık bilgisini araştır, karşılaştır, doğrula ve kaydet"
      eyebrow="Bölüm 4 • Bilgi Okuryazarlığı"
      title="Doğru Bilgiye Ulaşmak"
      rightTag="4 Adım"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[148px] bottom-[90px] left-[56px] right-[56px] flex flex-col justify-center gap-8">
        <div className="grid grid-cols-4 gap-5">
          {steps.map((st) => (
            <CueReveal key={st.label} show={st.show}>
              <div className="rounded-3xl bg-white/95 border-2 border-indigo-200 p-6 shadow-sm flex flex-col items-center text-center gap-3 h-[250px] justify-center">
                {st.icon}
                <div className="text-[24px] font-black text-slate-900">{st.label}</div>
                <div className="text-[18px] font-semibold text-slate-700">{st.desc}</div>
              </div>
            </CueReveal>
          ))}
        </div>

        <svg viewBox="0 0 1160 40" className="w-full h-10" aria-hidden="true">
          <AnimatedFlowLine
            x1={100}
            y1={20}
            x2={1060}
            y2={20}
            progress={props.progress}
            color="#4F46E5"
            keepDotAtEnd
          />
        </svg>
      </div>
    </VideoStageFrame>
  );
}

/** Sahne 23: Yeşil Dedektör Uygulaması (Canlı Temsilî Arayüz Simülasyonu) */
export function Scene23GreenDetector(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const tTap = clock.cueTime('bildirilmesini', 0.45);
  const moveP = clock.windowProgress(Math.max(0, tTap - 1.5), 1.4);
  const clicked = props.sceneTime >= tTap;
  const cursor = clock.pointerArc({ x: 380, y: 420 }, { x: 465, y: 468 }, moveP, 26);

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Yeşil Dedektör temsilî mobil bildirim uygulaması"
      eyebrow="Dijital Farkındalık • Temsilî"
      title="Yeşil Dedektör Uygulaması"
      rightTag="Toplum Sağlığı"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] grid grid-cols-12 gap-8 items-center">
        <div className="col-span-5 flex items-center justify-center">
          {/* Mock smartphone */}
          <div className="w-[290px] h-[440px] rounded-[36px] bg-slate-800 p-3 shadow-xl border-4 border-slate-700">
            <div className="w-full h-full rounded-[26px] bg-white p-5 flex flex-col justify-between">
              <div>
                <div className="text-[14px] font-bold text-slate-500 uppercase tracking-wide text-center">
                  Temsilî Ekran
                </div>
                <div className="text-[24px] font-black text-emerald-800 text-center mt-2">
                  Yeşil Dedektör
                </div>
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 mt-4 text-[16px] font-semibold text-emerald-950">
                  Kapalı alanda tütün kullanımı bildirim akışı (kişisel bilgi içermez).
                </div>
              </div>

              <div
                className={`w-full py-3.5 rounded-2xl text-center text-[18px] font-black shadow-sm ${
                  clicked
                    ? 'bg-emerald-600 text-white'
                    : 'bg-emerald-100 text-emerald-900 border-2 border-emerald-400'
                }`}
              >
                {clicked ? '✓ Bildirim Örneği İletildi' : 'Bildirim Oluştur'}
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-7 flex flex-col justify-center gap-5">
          <div className="rounded-3xl bg-white/95 border-2 border-emerald-300 p-6 shadow-sm">
            <div className="text-[26px] font-black text-emerald-950">Dijital farkındalık</div>
            <p className="text-[20px] font-semibold text-slate-700 mt-2">
              Akıllı telefonlar toplum sağlığını korumaya yardımcı olabilir.
            </p>
          </div>

          <CueReveal show={hasReachedCue(props, 'toplumsal farkındalığın', 0.66)}>
            <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-400 p-6 shadow-sm">
              <div className="text-[26px] font-black text-emerald-950">Toplum sağlığı</div>
              <p className="text-[20px] font-semibold text-emerald-900 mt-2">
                Kurallara uyulmasına ve farkındalığın artmasına katkı sağlar.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>

      <StagePointerCursor
        x={cursor.x}
        y={cursor.y}
        clicking={clicked && props.sceneTime < tTap + 0.5}
        opacity={props.thumbnail ? 0 : 1}
      />
    </VideoStageFrame>
  );
}

/** Sahne 24: Büyük Final + 3 Kapanış Kontrol Sorusu (Düşünme Süreli) */
export function Scene24FinalReview(props: PreviewSceneProps) {
  const showQ1 = hasReachedCue(props, 'Soru bir', 0.32);
  const ansQ1 = hasReachedCue(props, 'Doğru cevap B, alveol', 0.48);
  const remQ1 = cueRemainingSec(props, 'Doğru cevap B, alveol', 0.48);

  const showQ2 = hasReachedCue(props, 'Soru iki', 0.56);
  const ansQ2 = hasReachedCue(props, 'Doğru cevap B, kasılıp düzleşir', 0.72);
  const remQ2 = cueRemainingSec(props, 'Doğru cevap B, kasılıp düzleşir', 0.72);

  const showQ3 = hasReachedCue(props, 'Soru üç', 0.80);
  const ansQ3 = hasReachedCue(props, 'Çünkü burun havayı ısıtır', 0.92);
  const remQ3 = cueRemainingSec(props, 'Çünkü burun havayı ısıtır', 0.92);

  const activeMode = showQ3 ? 'q3' : showQ2 ? 'q2' : showQ1 ? 'q1' : 'summary';

  return (
    <VideoStageFrame
      theme="fen"
      ariaLabel="Solunum sistemi özeti ve 3 kontrol sorusu"
      eyebrow="Büyük Final"
      title={
        activeMode === 'summary'
          ? 'Solunum Sistemi Özeti'
          : activeMode === 'q1'
            ? 'Kontrol Sorusu 1 / 3'
            : activeMode === 'q2'
              ? 'Kontrol Sorusu 2 / 3'
              : 'Kontrol Sorusu 3 / 3'
      }
      rightTag="FB.7.3.6 • FB.7.3.7"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[128px] bottom-[84px] left-[56px] right-[56px] flex items-center justify-center">
        {activeMode === 'summary' && (
          <div className="w-full h-full grid grid-cols-12 gap-8 items-center">
            <div className="col-span-5 flex items-center justify-center">
              <div className="w-[380px] h-[400px] rounded-3xl bg-white/95 border border-teal-200 shadow-md p-3">
                <RespiratorySystemSvg
                  highlight="all"
                  showParticles
                  particleMode="both"
                  particleProgress={props.progress * 4}
                  breathAmount={0.5}
                />
              </div>
            </div>
            <div className="col-span-7 grid grid-cols-2 gap-4">
              {[
                { t: 'Solunum sistemi', d: 'Burundan alveollere hava yolu', show: true },
                { t: 'Gaz değişimi', d: 'Alveollerde O₂ ↔ CO₂', show: hasReachedCue(props, 'gaz değişimi', 0.12) },
                { t: 'Diyafram', d: 'Kasılma ve gevşeme hareketi', show: hasReachedCue(props, 'Diyaframın', 0.18) },
                { t: 'Sağlıklı yaşam', d: 'Temiz hava, egzersiz, tütünsüzlük', show: hasReachedCue(props, 'temiz hava', 0.24) },
              ].map((item) => (
                <CueReveal key={item.t} show={item.show}>
                  <div className="rounded-3xl bg-white/95 border-2 border-teal-200 p-6 shadow-sm h-full">
                    <div className="text-[24px] font-black text-teal-950">{item.t}</div>
                    <div className="text-[19px] font-semibold text-slate-700 mt-1">{item.d}</div>
                  </div>
                </CueReveal>
              ))}
            </div>
          </div>
        )}

        {activeMode === 'q1' && (
          <div className="w-full h-full grid grid-cols-12 gap-8 items-center">
            <div className="col-span-6 flex flex-col gap-4">
              <div className="rounded-3xl bg-white/95 border-2 border-sky-300 p-6 shadow-sm">
                <div className="text-[25px] font-black text-slate-900">
                  Oksijen ve karbondioksit gazlarının değişimi nerede gerçekleşir?
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {['A) Bronş', 'B) Alveol', 'C) Yutak', 'D) Gırtlak'].map((opt) => {
                  const isCorrect = ansQ1 && opt.startsWith('B)');
                  return (
                    <div
                      key={opt}
                      className={`rounded-2xl border-2 px-5 py-4 text-[21px] font-black shadow-sm ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      {opt} {isCorrect ? '✓' : ''}
                    </div>
                  );
                })}
              </div>
              <div className="mt-2 h-[56px] flex items-center">
                {!ansQ1 ? (
                  <ThinkTimerPill remainingSec={remQ1} totalSec={5} label="Düşünme süresi" />
                ) : (
                  <div className="px-5 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-[20px] font-bold text-emerald-950">
                    Doğru cevap: B) Alveol
                  </div>
                )}
              </div>
            </div>
            <div className="col-span-6 flex items-center justify-center">
              <div className="w-[460px] h-[340px] rounded-3xl bg-white/95 border border-sky-200 p-3 shadow-md">
                <AlveolusGasExchangeSvg o2Progress={ansQ1 ? 1 : 0.15} co2Progress={ansQ1 ? 1 : 0} />
              </div>
            </div>
          </div>
        )}

        {activeMode === 'q2' && (
          <div className="w-full h-full grid grid-cols-12 gap-8 items-center">
            <div className="col-span-6 flex flex-col gap-4">
              <div className="rounded-3xl bg-white/95 border-2 border-amber-300 p-6 shadow-sm">
                <div className="text-[25px] font-black text-slate-900">
                  Soluk alırken diyafram nasıl hareket eder?
                </div>
              </div>
              <div className="grid grid-cols-1 gap-3">
                {[
                  'A) Gevşeyip kubbeleşir.',
                  'B) Kasılıp düzleşir.',
                  'C) Yukarı doğru yükselir.',
                  'D) Hareket etmez.',
                ].map((opt) => {
                  const isCorrect = ansQ2 && opt.startsWith('B)');
                  return (
                    <div
                      key={opt}
                      className={`rounded-2xl border-2 px-5 py-3 text-[20px] font-black shadow-sm ${
                        isCorrect
                          ? 'bg-emerald-100 border-emerald-600 text-emerald-950'
                          : 'bg-white border-slate-300 text-slate-900'
                      }`}
                    >
                      {opt} {isCorrect ? '✓' : ''}
                    </div>
                  );
                })}
              </div>
              <div className="mt-1 h-[54px] flex items-center">
                {!ansQ2 ? (
                  <ThinkTimerPill remainingSec={remQ2} totalSec={5} label="Düşünme süresi" />
                ) : (
                  <div className="px-5 py-2.5 rounded-2xl bg-emerald-50 border-2 border-emerald-400 text-[20px] font-bold text-emerald-950">
                    Doğru cevap: B) Kasılıp düzleşir.
                  </div>
                )}
              </div>
            </div>
            <div className="col-span-6 flex items-center justify-center">
              <div className="w-[380px] h-[390px] rounded-3xl bg-white/95 border border-amber-200 p-3 shadow-md">
                <RespiratorySystemSvg
                  highlight="diaphragm"
                  breathAmount={ansQ2 ? 1 : 0.2}
                  showParticles={ansQ2}
                  particleMode="o2"
                  particleProgress={clamp01(props.progress * 3)}
                />
              </div>
            </div>
          </div>
        )}

        {activeMode === 'q3' && (
          <div className="w-full h-full grid grid-cols-12 gap-8 items-center">
            <div className="col-span-6 flex flex-col gap-5">
              <div className="rounded-3xl bg-white/95 border-2 border-sky-300 p-6 shadow-sm">
                <div className="text-[28px] font-black text-slate-900">
                  Soğuk havalarda neden burundan nefes almalıyız?
                </div>
              </div>
              <div className="min-h-[110px] flex items-center">
                {!ansQ3 ? (
                  <ThinkTimerPill remainingSec={remQ3} totalSec={6} label="Düşünme süresi" />
                ) : (
                  <div className="rounded-3xl bg-emerald-50 border-2 border-emerald-500 p-6 shadow-sm">
                    <div className="text-[23px] font-black text-emerald-950">
                      Çünkü burun havayı ısıtır, nemlendirir ve tozlardan arındırır.
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="col-span-6 flex items-center justify-center">
              <div className="w-[410px] h-[380px] rounded-3xl bg-white/95 border border-sky-200 p-3 shadow-md">
                <NoseAirwayCrossSectionSvg
                  highlightStage={ansQ3 ? 'capillaries' : 'hairs'}
                  flowProgress={props.progress * 2.5}
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </VideoStageFrame>
  );
}
