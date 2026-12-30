'use client';

import React from 'react';
import {
  CheckCircle2,
  HeartHandshake,
  HelpCircle,
  Scale,
  Snowflake,
  Sparkles,
  Sun,
  Utensils,
} from 'lucide-react';
import {
  AnimatedFlowLine,
  VideoStageFrame,
  createAudioCueClock,
} from '../../kit';
import { cueRemainingSec, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  ASSET_BASE,
  CueReveal,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/* -------------------------------------------------------------------------- */
/* SAHNE 16: GÜNLÜK HAYATTA YORUM FARKLILIĞI (before-after)                   */
/* -------------------------------------------------------------------------- */
export function DaScene16LocalTraditions(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const helvaOpen = hasReachedCue(props, 'helva dağıtılırken', 0.24);
  const lokmaOpen = hasReachedCue(props, 'lokma tatlısı', 0.44);
  const sharedOpen = hasReachedCue(props, 'paylaşma ve ikram gibi değerlere', 0.74);

  const flowProg = clock.windowProgress(clock.cueTime('paylaşma ve ikram gibi değerlere', 0.70), 2.2);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ortak Değer, Farklı Gelenek"
      eyebrow="Günlük Hayattan Örnek"
      title="Ortak Değer, Farklı Gelenek"
      rightTag="Kandil İkramları"
      caption="Biçimler farklı, değer ortak."
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-12 gap-5 items-stretch flex-1 min-h-0">
          {/* Left: Helva */}
          <div
            className="col-span-5 rounded-2xl bg-white border-2 p-5 shadow-sm flex flex-col justify-between"
            style={{ borderColor: helvaOpen ? '#D97706' : '#E2E8F0' }}
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center shrink-0">
                <Utensils className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[18px] font-bold text-amber-800">1. Yöre Geleneği</div>
                <h3 className="text-[24px] font-black text-slate-900">Helva İkramı</h3>
              </div>
            </div>
            <p className="text-[19px] text-slate-600 mt-2 leading-snug">
              Bazı bölgelerde kandil gecelerinde komşulara ve misafirlere helva dağıtılır.
            </p>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-2 text-[18px] font-bold text-amber-950">
              Yerel İkram Biçimi
            </div>
          </div>

          {/* Center connector */}
          <div className="col-span-2 flex flex-col items-center justify-center">
            <svg viewBox="0 0 140 100" className="w-full h-[100px]" aria-hidden="true">
              <AnimatedFlowLine x1={10} y1={35} x2={70} y2={65} progress={sharedOpen ? flowProg : 0.2} color="#D97706" keepDotAtEnd />
              <AnimatedFlowLine x1={130} y1={35} x2={70} y2={65} progress={sharedOpen ? flowProg : 0.2} color="#0F766E" keepDotAtEnd />
            </svg>
          </div>

          {/* Right: Lokma */}
          <div className="col-span-5">
            <CueReveal visible={lokmaOpen} className="h-full">
              <div className="h-full rounded-2xl bg-white border-2 border-teal-500 p-5 shadow-sm flex flex-col justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-teal-100 text-teal-800 flex items-center justify-center shrink-0">
                    <Utensils className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-[18px] font-bold text-teal-800">2. Yöre Geleneği</div>
                    <h3 className="text-[24px] font-black text-slate-900">Lokma İkramı</h3>
                  </div>
                </div>
                <p className="text-[19px] text-slate-600 mt-2 leading-snug">
                  Başka yörelerde aynı amaçla sıcak lokma tatlısı hazırlanıp ikram edilir.
                </p>
                <div className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-2 text-[18px] font-bold text-teal-950">
                  Yerel İkram Biçimi
                </div>
              </div>
            </CueReveal>
          </div>
        </div>

        {/* Bottom shared value */}
        <CueReveal visible={sharedOpen}>
          <div className="rounded-2xl bg-teal-900 text-white px-6 py-4 flex items-center justify-center gap-3 shadow-md">
            <HeartHandshake className="w-7 h-7 text-amber-300 shrink-0" />
            <span className="text-[22px] font-black">
              Ortak Değer: Paylaşma, İkram ve Gönül Alma
            </span>
          </div>
        </CueReveal>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 17: DÜŞÜN VE YORUMLA (knowledge-challenge)                           */
/* -------------------------------------------------------------------------- */
export function DaScene17ThinkingQuestion(props: PreviewSceneProps) {
  const timerStart = hasReachedCue(props, 'nasıl etkiler', 0.25);
  const path1Open = hasReachedCue(props, 'uzaklaştırmak zorunda mıdır', 0.50);
  const path2Open = hasReachedCue(props, 'ortak bir zenginliğe', 0.76);

  const rem = cueRemainingSec(props, 'uzaklaştırmak zorunda mıdır', 0.50);
  const showTimer = timerStart && !path1Open;
  const totalPauseWindow = 5.0;
  const timerProg = showTimer ? Math.max(0, Math.min(1, 1 - rem / totalPauseWindow)) : 1;

  useSceneSfx(path2Open, props.isPlaying, 'victory', 0.2, 1.0);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Birlik ve Beraberlik"
      eyebrow="Düşün ve Yorumla"
      title="Birlik ve Beraberlik"
      rightTag="Soru"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Main question card */}
        <div className="rounded-2xl bg-white border-2 border-amber-300 p-6 shadow-sm">
          <div className="flex items-center gap-3 text-amber-900 font-black text-[22px] mb-2">
            <HelpCircle className="w-7 h-7 text-amber-600 shrink-0" />
            <span>Şimdi Sıra Sende</span>
          </div>
          <p className="text-[24px] font-bold text-slate-900 leading-snug">
            Bir toplumda dinî metinlerin farklı biçimlerde yorumlanabilmesi, o toplumun birlik ve beraberliğini nasıl etkiler?
          </p>
        </div>

        {/* Two possible attitude paths */}
        <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 items-stretch flex-1 min-h-0 overflow-hidden">
          <CueReveal visible={path1Open} className="h-full">
            <div className="h-full rounded-2xl bg-rose-50 border-2 border-rose-300 p-5 flex flex-col justify-center">
              <div className="text-[21px] font-black text-rose-950">
                1. Yol: Saygısızlık ve Ön Yargı
              </div>
              <p className="text-[19px] text-rose-900 mt-1.5 leading-snug">
                Farklı görüşlere tahammül edilmezse ayrışma ve uzaklaşma doğabilir.
              </p>
            </div>
          </CueReveal>

          <CueReveal visible={path2Open} className="h-full">
            <div className="h-full rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 flex flex-col justify-center shadow-sm">
              <div className="text-[21px] font-black text-emerald-950 flex items-center gap-2">
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
                <span>2. Yol: Karşılıklı Saygı ve Hoşgörü</span>
              </div>
              <p className="text-[19px] text-emerald-900 mt-1.5 leading-snug">
                Farklı düşünceler saygıyla karşılandığında ortak bir zenginliğe dönüşür.
              </p>
            </div>
          </CueReveal>
        </div>

        {/* Centered ThinkTimerPill */}
        <div className="h-[52px] flex items-center justify-center">
          {showTimer ? (
            <ThinkTimerPill
              label="Düşün"
              secondsLeft={Math.ceil(rem)}
              progress={timerProg}
            />
          ) : (
            <div className="px-5 py-2 rounded-full bg-white/95 border border-slate-200 text-[19px] font-bold text-slate-700 shadow-sm">
              Farklılıklar bizi ayırır mı, yoksa zenginleştirir mi?
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 18: DİN VE DİN ANLAYIŞI KARŞILAŞTIRMASI (data-visualization)         */
/* -------------------------------------------------------------------------- */
export function DaScene18Comparison(props: PreviewSceneProps) {
  const dinTraits = hasReachedCue(props, 'Evrenseldir, değişmez', 0.34);
  const undSource = hasReachedCue(props, 'anlama ve yorumlama biçimine', 0.56);
  const undTraits = hasReachedCue(props, 'zamana ve çevreye göre değişebilir', 0.74);

  const dinRows = [
    { label: 'Kaynağı', val: 'İlahi vahiy ve sünnettir.', visible: true },
    { label: 'Kapsamı', val: 'Evrenseldir; tüm insanlığa hitap eder.', visible: dinTraits },
    { label: 'Yapısı', val: 'Temel ilkeleri zamanla değişmez.', visible: dinTraits },
    { label: 'Bağlayıcılık', val: 'Tüm inananlar için bağlayıcıdır.', visible: dinTraits },
  ];

  const undRows = [
    { label: 'Kaynağı', val: 'İnsanın aklı ve yorumlama biçimidir.', visible: undSource },
    { label: 'Kapsamı', val: 'Bireysel veya toplumsal koşullara bağlıdır.', visible: undTraits },
    { label: 'Yapısı', val: 'Zamana ve çevreye göre değişebilir.', visible: undTraits },
    { label: 'Bağlayıcılık', val: 'Diğer insanlar için bağlayıcı değildir.', visible: undTraits },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İki Kavramı Ayırt Edelim"
      eyebrow="Kavram Karşılaştırması"
      title="İki Kavramı Ayırt Edelim"
      rightTag="Sentez"
      caption="Din: İlahi ve değişmez • Din anlayışı: İnsan yorumu"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 gap-6 items-stretch">
        {/* Column 1: DİN */}
        <div className="rounded-2xl bg-white border-2 border-teal-600 p-5 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="flex items-center justify-between pb-2.5 border-b border-teal-100">
            <h3 className="text-[26px] font-black text-teal-900">Din</h3>
            <span className="px-3 py-1 rounded-full bg-teal-50 text-[18px] font-bold text-teal-900">
              İlahi Kaynak
            </span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2.5 mt-2">
            {dinRows.map((row) => (
              <CueReveal key={row.label} visible={row.visible}>
                <div className="rounded-xl bg-teal-50/70 border border-teal-200 px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[18px] font-extrabold text-teal-950 shrink-0">{row.label}:</span>
                  <span className="text-[18px] font-semibold text-slate-800 text-right">{row.val}</span>
                </div>
              </CueReveal>
            ))}
          </div>
        </div>

        {/* Column 2: DİN ANLAYIŞI */}
        <div className="rounded-2xl bg-white border-2 border-amber-500 p-5 shadow-sm flex flex-col justify-between min-h-0 overflow-hidden">
          <div className="flex items-center justify-between pb-2.5 border-b border-amber-100">
            <h3 className="text-[26px] font-black text-amber-900">Din Anlayışı</h3>
            <span className="px-3 py-1 rounded-full bg-amber-50 text-[18px] font-bold text-amber-900">
              İnsan Yorumu
            </span>
          </div>
          <div className="flex-1 flex flex-col justify-center gap-2.5 mt-2">
            {undRows.map((row) => (
              <CueReveal key={row.label} visible={row.visible}>
                <div className="rounded-xl bg-amber-50/70 border border-amber-200 px-4 py-2.5 flex items-center justify-between gap-2">
                  <span className="text-[18px] font-extrabold text-amber-950 shrink-0">{row.label}:</span>
                  <span className="text-[18px] font-semibold text-slate-800 text-right">{row.val}</span>
                </div>
              </CueReveal>
            ))}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 19: YORUM FARKLILIKLARININ NEDENLERİ VE KATKILARI (process-flow)     */
/* -------------------------------------------------------------------------- */
export function DaScene19Summary(props: PreviewSceneProps) {
  const clock = createAudioCueClock(props);
  const r2 = hasReachedCue(props, 'bilgi ve yetenek', 0.30);
  const r3 = hasReachedCue(props, 'Kültürel koşullar', 0.44);
  const c1 = hasReachedCue(props, 'İslam ilimlerinin', 0.64);
  const c2 = hasReachedCue(props, 'hoşgörü kültürünün', 0.80);

  const reasons = [
    { label: 'Tarih ve Coğrafya', visible: true },
    { label: 'Bilgi ve Yetenek Farkı', visible: r2 },
    { label: 'Kültürel Koşullar', visible: r3 },
    { label: 'Dinî Metinlerin Yapısı', visible: r3 },
    { label: 'Siyasi ve Toplumsal Gelişmeler', visible: r3 },
  ];

  const contribs = [
    { label: 'İslam İlimlerinin Gelişmesi', visible: c1 },
    { label: 'Kültürel Zenginliğin Artması', visible: c2 },
    { label: 'Hoşgörü ve Toplumsal Barış', visible: c2 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Büyük Resmi Görelim"
      eyebrow="Bütüncül Özet"
      title="Büyük Resmi Görelim"
      rightTag="Nedenler ve Katkılar"
      caption="Nedenler → Yorum çeşitliliği → Katkılar"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 gap-4 items-center">
        {/* Left: 5 Reasons */}
        <div className="col-span-4 flex flex-col gap-2.5">
          <div className="text-[19px] font-black text-amber-900 mb-0.5">Yorum Farklılıklarının Nedenleri</div>
          {reasons.map((item) => (
            <CueReveal key={item.label} visible={item.visible}>
              <div className="rounded-xl bg-white border-2 border-amber-300 px-4 py-2.5 text-[18px] font-bold text-slate-900 shadow-sm">
                • {item.label}
              </div>
            </CueReveal>
          ))}
        </div>

        {/* Center arrow & hub */}
        <div className="col-span-4 flex flex-col items-center justify-center gap-3">
          <svg viewBox="0 0 280 50" className="w-full h-12" aria-hidden="true">
            <AnimatedFlowLine
              x1={10}
              y1={25}
              x2={270}
              y2={25}
              progress={clock.windowProgress(0.3, Math.max(4, props.durationSec * 0.72))}
              color="#0F766E"
              keepDotAtEnd
            />
          </svg>
          <div className="rounded-2xl bg-teal-900 text-white px-5 py-4 text-center shadow-md w-full">
            <Scale className="w-7 h-7 text-amber-300 mx-auto mb-1" />
            <div className="text-[22px] font-black">Yorum Çeşitliliği</div>
            <div className="text-[18px] text-teal-100 mt-0.5">Aynı Hakikat, Farklı Bakışlar</div>
          </div>
        </div>

        {/* Right: 3 Contributions */}
        <div className="col-span-4 flex flex-col gap-3">
          <div className="text-[19px] font-black text-teal-900 mb-0.5">Toplumsal Katkıları</div>
          {contribs.map((item) => (
            <CueReveal key={item.label} visible={item.visible}>
              <div className="rounded-xl bg-teal-50 border-2 border-teal-500 px-4 py-3.5 text-[19px] font-extrabold text-teal-950 shadow-sm flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-teal-700 shrink-0" />
                <span>{item.label}</span>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/* -------------------------------------------------------------------------- */
/* SAHNE 20: ÖĞRENME KONTROLÜ (knowledge-challenge)                           */
/* -------------------------------------------------------------------------- */
export function DaScene20FinalChallenge(props: PreviewSceneProps) {
  const thinkStart = hasReachedCue(props, 'Biraz düşün', 0.46);
  const answerOpen = hasReachedCue(props, 'Doğru cevap B', 0.74);
  const explainOpen = hasReachedCue(props, 'coğrafi şartlar', 0.82);

  const rem = cueRemainingSec(props, 'Doğru cevap B', 0.74);
  const showTimer = thinkStart && !answerOpen;
  const timerProg = showTimer ? Math.max(0, Math.min(1, 1 - rem / 5.0)) : 1;

  useSceneSfx(answerOpen, props.isPlaying, 'victory', 0.24, 1.0);

  const options = [
    { key: 'A', text: 'Dinin temel ilkelerinin sürekli değişmesi', isCorrect: false },
    { key: 'B', text: 'Coğrafi şartlar ve yerel mimari gelenekler', isCorrect: true },
    { key: 'C', text: 'Her toplumun farklı bir dininin olması', isCorrect: false },
    { key: 'D', text: 'İnsanların aynı bilgilere sahip olması', isCorrect: false },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Şimdi Kendini Dene"
      eyebrow="Öğrenme Kontrolü"
      title="Şimdi Kendini Dene"
      rightTag="Soru 1"
      thumbnail={props.thumbnail}
    >
      <div className="absolute top-[134px] left-[56px] right-[56px] bottom-[96px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Two mosque photo references + explanation */}
        <div className="col-span-5 min-h-0 overflow-hidden flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm flex flex-col gap-2 min-h-0 overflow-hidden">
            <div className="flex items-center gap-2 text-[18px] font-black text-amber-900 shrink-0">
              <Sun className="w-5 h-5 text-amber-600" />
              <span>Sıcak İklim • Açık Avlu</span>
            </div>
            <div className="h-[130px] shrink-0 min-h-0 overflow-hidden rounded-lg bg-amber-50/40">
              <img
                src={`${ASSET_BASE}/sicak-iklim-avlu-cami.jpg`}
                alt="Sıcak iklim cami örneği"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-slate-200 p-3.5 shadow-sm flex flex-col gap-2 min-h-0 overflow-hidden">
            <div className="flex items-center gap-2 text-[18px] font-black text-sky-950 shrink-0">
              <Snowflake className="w-5 h-5 text-sky-700" />
              <span>Soğuk İklim • Taş Duvar</span>
            </div>
            <div className="h-[130px] shrink-0 min-h-0 overflow-hidden rounded-lg bg-slate-100">
              <img
                src={`${ASSET_BASE}/soguk-iklim-tas-cami.jpg`}
                alt="Soğuk iklim cami örneği"
                className="w-full h-full object-contain"
              />
            </div>
          </div>

          <CueReveal visible={explainOpen}>
            <div className="rounded-xl bg-emerald-900 text-white px-4 py-2.5 text-[18px] font-bold text-center">
              Doğru Cevap: B • İklim ve coğrafya mimariyi şekillendirir.
            </div>
          </CueReveal>
        </div>

        {/* Right: Question + 4 Options + ThinkTimerPill */}
        <div className="col-span-7 min-h-0 flex flex-col justify-between gap-3">
          <div className="rounded-2xl bg-white border-2 border-teal-600 p-4 shadow-sm">
            <p className="text-[21px] font-black text-slate-900 leading-snug">
              Farklı bölgelerdeki camilerin mimari özelliklerinin değişmesinde aşağıdakilerden hangisi etkili olabilir?
            </p>
          </div>

          <div className="flex flex-col gap-2.5">
            {options.map((opt) => {
              const highlight = answerOpen && opt.isCorrect;
              const dim = answerOpen && !opt.isCorrect;
              return (
                <div
                  key={opt.key}
                  className="rounded-xl border-2 px-4 py-3 flex items-center justify-between gap-3 shadow-sm"
                  style={{
                    backgroundColor: highlight ? '#ECFDF5' : '#FFFFFF',
                    borderColor: highlight ? '#059669' : '#CBD5E1',
                    opacity: dim ? 0.52 : 1,
                  }}
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="w-9 h-9 rounded-lg font-black text-[19px] flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: highlight ? '#059669' : '#F1F5F9',
                        color: highlight ? '#FFFFFF' : '#0F172A',
                      }}
                    >
                      {opt.key}
                    </span>
                    <span className="text-[19px] font-bold text-slate-900">{opt.text}</span>
                  </div>
                  {highlight && <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />}
                </div>
              );
            })}
          </div>

          <div className="h-[50px] flex items-center justify-center">
            {showTimer ? (
              <ThinkTimerPill
                label="Düşün"
                secondsLeft={Math.ceil(rem)}
                progress={timerProg}
              />
            ) : answerOpen ? (
              <div className="px-5 py-1.5 rounded-full bg-emerald-100 border border-emerald-400 text-[19px] font-black text-emerald-950">
                Doğru cevap: B seçeneği
              </div>
            ) : (
              <div className="px-5 py-1.5 rounded-full bg-white/95 border border-slate-200 text-[18px] font-bold text-slate-600">
                Seçenekleri dikkatle inceleyelim
              </div>
            )}
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
