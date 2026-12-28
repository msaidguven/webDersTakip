'use client';

import React from 'react';
import { ArrowRight, Ban, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
  segment,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, r2, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 16 — SOSYAL HAYATTA KURBAN KESME GELENEĞİ (interface-simulation) */
export function HkScene16SosyalHayattaKurban(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'önemli dönüm noktalarında', fallbackProgress: 0.16 },
    { phrase: 'asker uğurlamalarında', fallbackProgress: 0.36 },
    { phrase: 'Düğünlerde', fallbackProgress: 0.56 },
    { phrase: 'sünnet törenlerinde', fallbackProgress: 0.72 },
    { phrase: 'iş yeri veya kamu binası açılışlarında', fallbackProgress: 0.86 },
  ]);

  useSceneSfx(stage >= 1, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Özel Günlerde Kurban Geleneği" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/yeni-isyeri-acilisi.jpg`} alt="Açılış merasimi" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  const tabs = [
    {
      label: 'Asker Uğurlama',
      desc: 'Vatani görev için yola çıkan gençler dualarla uğurlanır.',
      img: 'asker-ugurlama-toren.jpg',
      alt: 'Asker uğurlama töreni',
      contain: false,
    },
    {
      label: 'Düğün',
      desc: 'Yeni kurulan yuvanın hayırlı olması için dualar edilir.',
      img: 'turk-dugun.jpg',
      alt: 'Geleneksel Türk düğünü',
      contain: false,
    },
    {
      label: 'Sünnet Töreni',
      desc: 'Çocuğun sünnet merasiminde aileler bir araya gelir.',
      img: 'sunnet-merasimi.jpg',
      alt: 'Sünnet merasimi',
      contain: true,
    },
    {
      label: 'İş Yeri ve Kamu Binası Açılışı',
      desc: 'Yeni iş yeri ve kamu binalarının hayırlı olması temenni edilir.',
      img: 'yeni-isyeri-acilisi.jpg',
      alt: 'Yeni iş yeri ve kamu binası açılışı',
      contain: false,
    },
  ];

  // stage 0-1 -> tab 0; stage 2 -> tab 1; stage 3 -> tab 2; stage >= 4 -> tab 3
  const activeTabIdx = stage <= 1 ? 0 : Math.min(3, stage - 1);
  const current = tabs[activeTabIdx];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Özel Günlerde Kurban Geleneği"
      eyebrow="Toplumsal Merasimler"
      title="Özel Günlerde Kurban Geleneği"
      rightTag="DKAB.7.2.3.b"
      caption={stage >= 4 ? 'İş yeri ve kamu binası açılışlarında da hayır temennisiyle yaşatılır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol Sekme Listesi */}
        <div className="col-span-5 flex flex-col justify-center gap-3 min-h-0">
          {tabs.map((tab, i) => {
            const active = i === activeTabIdx;
            const unlocked = i === 0 || i <= activeTabIdx;
            return (
              <div
                key={tab.label}
                className={`rounded-2xl border-2 px-5 py-3.5 transition-all flex items-center justify-between ${
                  active
                    ? 'bg-teal-800 border-teal-800 text-white shadow-lg'
                    : 'bg-white border-slate-200 text-slate-800'
                }`}
                style={{ opacity: unlocked ? 1 : 0.45 }}
              >
                <div>
                  <div className="text-[19px] font-black">{tab.label}</div>
                  {active && <div className="text-[14px] font-semibold text-teal-100 mt-0.5">{tab.desc}</div>}
                </div>
                <ArrowRight className={`w-5 h-5 shrink-0 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
              </div>
            );
          })}
        </div>

        {/* Sağ Odak Fotoğraf Penceresi (her seferinde yalnızca aktif merasimin gerçek fotoğrafı) */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-amber-600 shadow-xl overflow-hidden flex flex-col min-h-0">
          <div className="h-[310px] w-full shrink-0 overflow-hidden bg-amber-50/40">
            <img
              src={`${ASSET_BASE}/${current.img}`}
              alt={current.alt}
              className={`w-full h-full ${current.contain ? 'object-contain' : 'object-cover'}`}
            />
          </div>
          <div className="flex-1 px-6 bg-amber-50 flex items-center justify-between text-amber-950 font-black text-[20px]">
            <span>{current.label}</span>
            <span className="px-3.5 py-1 rounded-full bg-amber-200 text-amber-950 text-[15px]">
              {activeTabIdx + 1} / {tabs.length}
            </span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — SOSYAL MERASİMLERİN ORTAK ANLAMI (spatial-transformation) */
export function HkScene17SosyalMerasimAnlami(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'ortak bir anlamı vardır', fallbackProgress: 0.16 },
    { phrase: 'hayırla sonuçlanmasını', fallbackProgress: 0.42 },
    { phrase: 'belalardan korunmayı', fallbackProgress: 0.64 },
    { phrase: 'dinî inançlarla kültürel geleneklerin', fallbackProgress: 0.84 },
  ]);

  const convergeT = easeInOutCubic(cueProgress(props, 'ortak bir anlamı vardır', 0.1, 0.42, 0.85));
  const hayirT = easeOutCubic(cueProgress(props, 'hayırla sonuçlanmasını', 0.38, 0.62, 0.75));
  const koruT = easeOutCubic(cueProgress(props, 'belalardan korunmayı', 0.6, 0.82, 0.75));
  const synthT = easeOutCubic(cueProgress(props, 'dinî inançlarla kültürel geleneklerin', 0.8, 0.96, 0.75));

  useSceneSfx(stage >= 1, props.isPlaying, 'impact', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hayır ve Korunma Temennisi" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <span className="text-[28px] font-black text-teal-900">Hayır ve Korunma Temennisi</span>
        </div>
      </VideoStageFrame>
    );
  }

  const corners = [
    { title: 'Asker Uğurlama', img: 'asker-ugurlama-toren.jpg', pos: 'left-0 top-[14px]', dx: 40, dy: 20 },
    { title: 'Düğün', img: 'turk-dugun.jpg', pos: 'right-0 top-[14px]', dx: -40, dy: 20 },
    { title: 'Sünnet', img: 'sunnet-merasimi.jpg', pos: 'left-0 top-[230px]', dx: 40, dy: -20, contain: true },
    { title: 'Açılış', img: 'yeni-isyeri-acilisi.jpg', pos: 'right-0 top-[230px]', dx: -40, dy: -20 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hayır ve Korunma Temennisi"
      eyebrow="Kültürel Çıkarım"
      title="Hayır ve Korunma Temennisi"
      rightTag="DKAB.7.2.3.b"
      caption={synthT > 0.2 ? 'Dinî inanç ile kültürel gelenek toplum hayatında iç içe yaşar' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* 4 Köşe Fotoğrafı */}
        {corners.map((c) => (
          <div
            key={c.title}
            className={`absolute ${c.pos} w-[250px] h-[168px] rounded-2xl bg-white border-2 border-slate-300 shadow-md overflow-hidden flex flex-col min-h-0`}
            style={{
              transform: `translate(${r2(lerp(0, c.dx, convergeT))}px, ${r2(lerp(0, c.dy, convergeT))}px)`,
            }}
          >
            <div className="h-[126px] w-full shrink-0 overflow-hidden bg-amber-50/40">
              <img
                src={`${ASSET_BASE}/${c.img}`}
                alt={c.title}
                className={`w-full h-full ${c.contain ? 'object-contain' : 'object-cover'}`}
              />
            </div>
            <div className="flex-1 bg-slate-50 flex items-center justify-center font-black text-[15px] text-slate-900">
              {c.title}
            </div>
          </div>
        ))}

        {/* Merkez Ortak Anlam Bileşeni */}
        <div className="absolute left-[344px] top-[56px] w-[480px] h-[270px] rounded-2xl bg-white border-2 border-teal-800 shadow-2xl p-6 flex flex-col justify-center gap-3 z-20">
          <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800 text-center">
            Ortak Kültürel Anlam
          </div>

          <div
            className="rounded-xl bg-teal-50 border border-teal-200 px-4 py-3 text-center text-[20px] font-black text-teal-950"
            style={{ opacity: clamp01(0.2 + hayirT * 0.8) }}
          >
            Hayırla sonuçlanma temennisi
          </div>

          <div
            className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-center text-[20px] font-black text-amber-950"
            style={{ opacity: clamp01(koruT) }}
          >
            Belalardan korunma duası
          </div>

          <div
            className="rounded-xl bg-teal-800 text-white px-4 py-2.5 text-center text-[17px] font-bold"
            style={{ opacity: clamp01(synthT) }}
          >
            Dinî inanç ve kültür bir aradadır
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — DİKKAT: KURBAN TÜRLERİNDE ET PAYLAŞIMI (knowledge-challenge) */
export function HkScene18EtPaylasimDikkat(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Akika kurbanının', fallbackProgress: 0.16 },
    { phrase: 'Şükür kurbanının', fallbackProgress: 0.34 },
    { phrase: 'adak kurbanında', fallbackProgress: 0.52 },
    { phrase: 'yiyemez', fallbackProgress: 0.68 },
    { phrase: 'ihtiyaç sahiplerine dağıtılır', fallbackProgress: 0.84 },
  ]);

  const sukurOk = hasReachedCue(props, 'Şükür kurbanının', 0.34);
  const adakFocus = hasReachedCue(props, 'adak kurbanında', 0.52);
  const banOk = hasReachedCue(props, 'yiyemez', 0.68);
  const distT = easeOutCubic(cueProgress(props, 'ihtiyaç sahiplerine dağıtılır', 0.8, 0.95, 0.75));

  useSceneSfx(stage >= 3, props.isPlaying, 'victory', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Önemli Bir Fark" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-rose-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-rose-900">Adak: Adak sahibi yiyemez</span>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Önemli Bir Fark"
      eyebrow="Dikkat ve Pekiştirme"
      title="Önemli Bir Fark!"
      rightTag="Et Tüketim Kuralı"
      caption={distT > 0.2 ? 'Adak kurbanı etinin tamamı ihtiyaç sahiplerine dağıtılır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-3 gap-6">
        {/* Akika (t=0 görünür) */}
        <div className="rounded-2xl bg-white border-2 border-emerald-700 shadow-lg p-6 flex flex-col justify-between">
          <div>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-950 font-extrabold text-[14px]">
              Sünnet
            </span>
            <h3 className="text-[26px] font-black text-slate-900 mt-3">Akika Kurbanı</h3>
          </div>
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3 text-emerald-950 font-black text-[19px]">
            <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
            <span>Herkes yiyebilir</span>
          </div>
        </div>

        {/* Şükür */}
        <div
          className="rounded-2xl bg-white border-2 border-sky-700 shadow-lg p-6 flex flex-col justify-between"
          style={{ opacity: sukurOk ? 1 : 0.2 }}
        >
          <div>
            <span className="px-3 py-1 rounded-full bg-sky-100 text-sky-950 font-extrabold text-[14px]">
              Müstehap
            </span>
            <h3 className="text-[26px] font-black text-slate-900 mt-3">Şükür Kurbanı</h3>
          </div>
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3 text-sky-950 font-black text-[19px]">
            <CheckCircle2 className="w-6 h-6 text-sky-700 shrink-0" />
            <span>Herkes yiyebilir</span>
          </div>
        </div>

        {/* Adak */}
        <div
          className={`rounded-2xl bg-white border-2 shadow-xl p-6 flex flex-col justify-between ${
            adakFocus ? 'border-rose-700' : 'border-slate-300'
          }`}
          style={{ opacity: adakFocus ? 1 : 0.2 }}
        >
          <div>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-950 font-extrabold text-[14px]">
              Vacip • Farklı Kural
            </span>
            <h3 className="text-[26px] font-black text-rose-950 mt-3">Adak Kurbanı</h3>
          </div>
          <div className="flex flex-col gap-2.5">
            <div
              className="rounded-xl bg-rose-50 border border-rose-300 p-3.5 flex items-center gap-2.5 text-rose-950 font-black text-[17px]"
              style={{ opacity: banOk ? 1 : 0.2 }}
            >
              <Ban className="w-5 h-5 text-rose-700 shrink-0" />
              <span>Adak sahibi ve ailesi yiyemez</span>
            </div>
            <div
              className="rounded-xl bg-amber-50 border border-amber-300 p-3 text-amber-950 font-bold text-[16px] text-center"
              style={{ opacity: clamp01(distT) }}
            >
              Tamamı ihtiyaç sahiplerine dağıtılır
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 — BÜYÜK ÖZET (data-visualization) */
export function HkScene19GenelOzet(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kura, eğitim, sağlık kontrolü', fallbackProgress: 0.16 },
    { phrase: 'Hacı kapısı, zemzem ve hurma', fallbackProgress: 0.34 },
    { phrase: 'teşrik tekbirleri, bayram namazı', fallbackProgress: 0.52 },
    { phrase: 'akika, adak ve şükür', fallbackProgress: 0.7 },
    { phrase: 'paylaşma, birlik ve beraberlik', fallbackProgress: 0.86 },
  ]);

  const hacTrad = hasReachedCue(props, 'Hacı kapısı, zemzem ve hurma', 0.34);
  const bayramOpen = hasReachedCue(props, 'teşrik tekbirleri, bayram namazı', 0.52);
  const kurbanOpen = hasReachedCue(props, 'akika, adak ve şükür', 0.7);
  const valuesT = easeOutCubic(cueProgress(props, 'paylaşma, birlik ve beraberlik', 0.82, 0.96, 0.75));

  useSceneSfx(stage >= 4, props.isPlaying, 'whoosh', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Öğrendiklerimizi Birleştirelim" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <span className="text-[28px] font-black text-teal-900">Paylaşma • Birlik • Beraberlik • Dayanışma</span>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Öğrendiklerimizi Birleştirelim"
      eyebrow="Büyük Özet"
      title="Öğrendiklerimizi Birleştirelim"
      rightTag="DKAB.7.2.3.c"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        <div className="grid grid-cols-3 gap-6 flex-1 min-h-0">
          {/* Sütun 1: Hac (t=0 görünür) */}
          <div className="rounded-2xl bg-white border-2 border-teal-700 shadow-lg p-5 flex flex-col justify-between">
            <div className="text-[22px] font-black text-teal-900 border-b border-teal-100 pb-2">1. Hac Gelenekleri</div>
            <ul className="space-y-2 text-[17px] font-bold text-slate-800">
              <li>• Kura, eğitim, sağlık kontrolü</li>
              <li>• Helallik alma ve uğurlama</li>
              <li style={{ opacity: hacTrad ? 1 : 0.2 }}>• Hacı kapısı geleneği</li>
              <li style={{ opacity: hacTrad ? 1 : 0.2 }}>• Zemzem ve hurma ikramı</li>
            </ul>
            <div className="text-[14px] font-extrabold text-teal-800 bg-teal-50 px-3 py-1.5 rounded-lg">
              Birlik • Sabır • Müsamaha
            </div>
          </div>

          {/* Sütun 2: Kurban Bayramı */}
          <div
            className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg p-5 flex flex-col justify-between"
            style={{ opacity: bayramOpen ? 1 : 0.2 }}
          >
            <div className="text-[22px] font-black text-amber-950 border-b border-amber-100 pb-2">2. Kurban Bayramı</div>
            <ul className="space-y-2 text-[17px] font-bold text-slate-800">
              <li>• Teşrik tekbirleri (Arife → 4. gün)</li>
              <li>• Bayram namazı ve bayramlaşma</li>
              <li>• Arife çiçeği heyecanı</li>
              <li>• Et paylaşımı ve Kızılay bağışı</li>
            </ul>
            <div className="text-[14px] font-extrabold text-amber-900 bg-amber-50 px-3 py-1.5 rounded-lg">
              Ortak Manevi Atmosfer
            </div>
          </div>

          {/* Sütun 3: Kurban Çeşitleri */}
          <div
            className="rounded-2xl bg-white border-2 border-emerald-700 shadow-lg p-5 flex flex-col justify-between"
            style={{ opacity: kurbanOpen ? 1 : 0.2 }}
          >
            <div className="text-[22px] font-black text-emerald-950 border-b border-emerald-100 pb-2">3. Kurban Çeşitleri</div>
            <ul className="space-y-2 text-[17px] font-bold text-slate-800">
              <li>• Akika (Sünnet • Herkes yer)</li>
              <li>• Adak (Vacip • Sahibi yiyemez)</li>
              <li>• Şükür (Müstehap • Herkes yer)</li>
              <li>• Asker, düğün, sünnet, açılış</li>
            </ul>
            <div className="text-[14px] font-extrabold text-emerald-900 bg-emerald-50 px-3 py-1.5 rounded-lg">
              Hayır ve Korunma Temennisi
            </div>
          </div>
        </div>

        {/* Alt Ortak Değerler Bandı */}
        <div
          className="rounded-2xl bg-teal-800 text-white px-6 py-4 shadow-xl flex items-center justify-center gap-4"
          style={{
            opacity: clamp01(0.2 + valuesT * 0.8),
            transform: `translateY(${r2(lerp(8, 0, valuesT))}px)`,
          }}
        >
          <HeartHandshake className="w-6 h-6 text-amber-300 shrink-0" />
          <span className="text-[22px] font-black tracking-wide">
            Paylaşma • Birlik • Beraberlik • Dayanışma
          </span>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 — ÇÖZÜMLÜ KONTROL VE KAPANIŞ ETKİNLİĞİ (knowledge-challenge) */
export function HkScene20KontrolKapanis(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  // Exact fallbackProgress values verified against narrationSegments + pauseAfterSec
  const q1Think = hasReachedCue(props, 'Biraz düşün', 0.156);
  const q1Ans = hasReachedCue(props, 'Evet, bu hac dönüşü ziyaret', 0.217);

  const q2Start = hasReachedCue(props, 'İkinci soru', 0.266);
  const q2Think = hasReachedCue(props, 'Düşünelim', 0.313);
  const q2Ans = hasReachedCue(props, 'Doğru cevap, Arife Günü', 0.372);

  const q3Start = hasReachedCue(props, 'Üçüncü soru', 0.413);
  const q3Ans = hasReachedCue(props, 'Evet, adak sahibi ve bakmakla yükümlü', 0.512);

  const closeStart = hasReachedCue(props, 'Son olarak düşün', 0.585);
  const closeExamples = hasReachedCue(props, 'Örneğin, ihtiyaç sahipleriyle', 0.78);
  const closeEx2 = hasReachedCue(props, 'komşuların birbirini ziyaret', 0.855);
  const closeEx3 = hasReachedCue(props, 'hac dönüşünde yapılan ikramlar', 0.905);
  const closeMsg = hasReachedCue(props, 'yardımlaşma ve paylaşma etrafında', 0.956);

  useSceneSfx(q1Ans || q2Ans || q3Ans, props.isPlaying, 'victory', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kendini Değerlendir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-teal-900">Kendini Değerlendir</span>
        </div>
      </VideoStageFrame>
    );
  }

  // Determine active phase (0: Q1, 1: Q2, 2: Q3, 3: Closing activity)
  const phase = closeStart ? 3 : q3Start ? 2 : q2Start ? 1 : 0;

  // Countdown calculations per phase
  const thinkProgress =
    phase === 0
      ? segment(progress, 0.156, 0.217)
      : phase === 1
        ? segment(progress, 0.313, 0.372)
        : phase === 2
          ? segment(progress, 0.44, 0.512)
          : segment(progress, 0.65, 0.78);
  const thinkMaxSec = phase === 3 ? 4 : 3;
  const secondsLeft = Math.max(1, Math.ceil(thinkMaxSec * (1 - thinkProgress)));

  const showTimer =
    (phase === 0 && q1Think && !q1Ans) ||
    (phase === 1 && q2Think && !q2Ans) ||
    (phase === 2 && !q3Ans) ||
    (phase === 3 && !closeExamples);

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kendini Değerlendir"
      eyebrow="Çözümlü Kontrol ve Kapanış"
      title="Kendini Değerlendir"
      rightTag={phase < 3 ? `Soru ${phase + 1} / 3` : 'Kapanış Etkinliği'}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[96px] flex flex-col justify-between gap-4">
        {/* Phase 0: Soru 1 */}
        {phase === 0 && (
          <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-[375px] min-h-0 overflow-hidden">
            <div className="col-span-6 rounded-2xl bg-white border-2 border-teal-700 shadow-lg overflow-hidden flex flex-col min-h-0">
              <div className="h-[285px] w-full shrink-0 overflow-hidden bg-amber-50">
                <img src={`${ASSET_BASE}/medine-hurmasi.jpg`} alt="Zemzem ve hurma ikramı" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 px-5 bg-teal-50 flex items-center justify-center font-black text-[18px] text-teal-950">
                Hac Dönüşü İkramları
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-center gap-4">
              <div className="rounded-2xl bg-white border-2 border-slate-300 p-6 shadow">
                <div className="text-[14px] font-extrabold uppercase text-teal-800">1. Soru</div>
                <div className="text-[23px] font-black text-slate-900 mt-1">
                  Hac dönüşünde misafirlere zemzem ve hurma ikram edilmesi hangi gelenekle ilişkilidir?
                </div>
              </div>
              {q1Ans && (
                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-700 p-5 shadow flex items-center gap-3 text-emerald-950 font-black text-[20px]">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <span>Hac dönüşü ziyaret ve ikram geleneği</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Phase 1: Soru 2 */}
        {phase === 1 && (
          <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-[375px] min-h-0 overflow-hidden">
            <div className="col-span-6 rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0">
              <div className="h-[285px] w-full shrink-0 overflow-hidden bg-slate-100">
                <img src={`${ASSET_BASE}/bayram-namazi-cemaat.jpg`} alt="Bayram namazı ve tekbirler" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 px-5 bg-amber-50 flex items-center justify-center font-black text-[18px] text-amber-950">
                Teşrik Tekbirleri
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-center gap-4">
              <div className="rounded-2xl bg-white border-2 border-slate-300 p-6 shadow">
                <div className="text-[14px] font-extrabold uppercase text-amber-800">2. Soru</div>
                <div className="text-[24px] font-black text-slate-900 mt-1">
                  Teşrik tekbirleri ne zaman başlar?
                </div>
              </div>
              {q2Ans && (
                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-700 p-5 shadow flex items-center gap-3 text-emerald-950 font-black text-[20px]">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <span>Arife Günü sabah namazında başlar.</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Phase 2: Soru 3 */}
        {phase === 2 && (
          <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 h-[375px] min-h-0 overflow-hidden">
            <div className="col-span-6 rounded-2xl bg-white border-2 border-rose-600 shadow-lg overflow-hidden flex flex-col min-h-0">
              <div className="h-[285px] w-full shrink-0 overflow-hidden bg-slate-100">
                <img src={`${ASSET_BASE}/kizilay-yardim.jpg`} alt="Adak kurbanı paylaşımı" className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 px-5 bg-rose-50 flex items-center justify-center font-black text-[18px] text-rose-950">
                Adak Kurbanı Kuralı
              </div>
            </div>
            <div className="col-span-6 flex flex-col justify-center gap-4">
              <div className="rounded-2xl bg-white border-2 border-slate-300 p-6 shadow">
                <div className="text-[14px] font-extrabold uppercase text-rose-800">3. Soru</div>
                <div className="text-[24px] font-black text-slate-900 mt-1">
                  Adak kurbanının etinden kimler yiyemez?
                </div>
              </div>
              {q3Ans && (
                <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-700 p-5 shadow flex items-center gap-3 text-emerald-950 font-black text-[19px]">
                  <CheckCircle2 className="w-6 h-6 text-emerald-700 shrink-0" />
                  <span>Adak sahibi ve bakmakla yükümlü olduğu aile fertleri</span>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Phase 3: Kapanış Etkinliği */}
        {phase === 3 && (
          <div className="flex flex-col gap-4 h-[375px] min-h-0 overflow-hidden">
            <div className="rounded-2xl bg-white border-2 border-teal-700 px-6 py-4 shadow">
              <div className="text-[21px] font-black text-slate-900">
                Hac ve kurban ibadetleri etrafında oluşan gelenekler toplumda kaynaşmayı nasıl sağlar?
              </div>
            </div>

            {closeExamples && (
              <div className="grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0 overflow-hidden">
                <div className="rounded-2xl bg-white border-2 border-emerald-700 overflow-hidden flex flex-col min-h-0 shadow">
                  <div className="h-[195px] w-full shrink-0 overflow-hidden">
                    <img src={`${ASSET_BASE}/kurban-eti-dagitim.jpg`} alt="Et paylaşımı" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 px-3 bg-emerald-50 flex items-center justify-center text-emerald-950 font-black text-[16px] text-center">
                    Kurban etinin paylaşılması
                  </div>
                </div>
                <div
                  className="rounded-2xl bg-white border-2 border-amber-600 overflow-hidden flex flex-col min-h-0 shadow"
                  style={{ opacity: closeEx2 ? 1 : 0.15 }}
                >
                  <div className="h-[195px] w-full shrink-0 overflow-hidden bg-amber-50">
                    <img src={`${ASSET_BASE}/bayram-ziyaret-sofra.jpg`} alt="Komşu ziyaretleri" className="w-full h-full object-contain" />
                  </div>
                  <div className="flex-1 px-3 bg-amber-50 flex items-center justify-center text-amber-950 font-black text-[16px] text-center">
                    Komşuların ziyaret edilmesi
                  </div>
                </div>
                <div
                  className="rounded-2xl bg-white border-2 border-teal-700 overflow-hidden flex flex-col min-h-0 shadow"
                  style={{ opacity: closeEx3 ? 1 : 0.15 }}
                >
                  <div className="h-[195px] w-full shrink-0 overflow-hidden">
                    <img src={`${ASSET_BASE}/zemzem-suyu.jpg`} alt="Zemzem ve hurma ikramı" className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 px-3 bg-teal-50 flex items-center justify-center text-teal-950 font-black text-[16px] text-center">
                    Hac dönüşü ikramları
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Alt Sayaç / Kapanış Mesajı Bandı */}
        <div className="h-[60px] flex items-center justify-center">
          {showTimer ? (
            <ThinkTimerPill label="Düşünme Süresi" secondsLeft={secondsLeft} progress={thinkProgress} />
          ) : closeMsg ? (
            <div className="px-6 py-2.5 rounded-full bg-teal-800 text-white font-black text-[19px] shadow-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-300" />
              <span>Paylaşmak, yardımlaşmak ve birlikte olmak toplumsal bağlarımızı güçlendirir.</span>
            </div>
          ) : (
            <div className="px-5 py-2 rounded-full bg-white/95 border border-slate-200 text-[17px] font-bold text-slate-700 shadow-sm">
              {phase < 3 ? 'Cevap doğrulandı' : 'Örnekleri incele'}
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}
