'use client';

import React from 'react';
import { Calendar, CheckCircle2, HeartHandshake, Sparkles } from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, HK_COLORS, r2, useSceneSfx } from './shared';

/** SAHNE 06 — HAC İBADETİNİN TOPLUMSAL KAZANIMLARI (data-visualization) */
export function HkScene06ToplumsalKazanimlar(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'yalnızca yolculukla sınırlı değildir', fallbackProgress: 0.14 },
    { phrase: 'hoşgörülü olmasına', fallbackProgress: 0.38 },
    { phrase: 'deneyimleri çevreleriyle paylaşır', fallbackProgress: 0.62 },
    { phrase: 'birlik, beraberlik, sabır ve müsamaha', fallbackProgress: 0.82 },
  ]);

  const tolT = easeOutCubic(cueProgress(props, 'hoşgörülü olmasına', 0.32, 0.56, 0.75));
  const linkT = easeInOutCubic(cueProgress(props, 'deneyimleri çevreleriyle paylaşır', 0.56, 0.8, 0.85));
  const valuesT = easeOutBack(cueProgress(props, 'birlik, beraberlik, sabır ve müsamaha', 0.78, 0.96, 0.8));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hac Kültürümüze Ne Katar" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/kabe-mescidi-haram.jpg`} alt="Kâbe ve Mescid-i Haram" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  const values = [
    { label: 'Birlik', desc: 'Ortak ibadet bilinci', pos: 'left-0 top-[24px]', border: 'border-teal-700', bg: 'bg-teal-50 text-teal-950' },
    { label: 'Beraberlik', desc: 'Omuz omuza dayanışma', pos: 'right-0 top-[24px]', border: 'border-amber-600', bg: 'bg-amber-50 text-amber-950' },
    { label: 'Sabır', desc: 'Zorluklara tahammül', pos: 'left-0 top-[285px]', border: 'border-sky-700', bg: 'bg-sky-50 text-sky-950' },
    { label: 'Müsamaha', desc: 'Hoşgörü ve anlayış', pos: 'right-0 top-[285px]', border: 'border-emerald-700', bg: 'bg-emerald-50 text-emerald-950' },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Hac Kültürümüze Ne Katar"
      eyebrow="Toplumsal Çıkarım"
      title="Hac Kültürümüze Ne Katar?"
      rightTag="DKAB.7.2.3.b"
      caption={valuesT > 0.2 ? 'Birlik • Beraberlik • Sabır • Müsamaha' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px]">
        {/* Radyal Bağlantı Çizgileri */}
        <svg viewBox="0 0 1168 430" className="absolute inset-0 w-full h-full pointer-events-none z-10">
          {[
            'M 410 175 L 285 95',
            'M 758 175 L 883 95',
            'M 410 255 L 285 335',
            'M 758 255 L 883 335',
          ].map((d, i) => (
            <path
              key={i}
              d={d}
              fill="none"
              stroke={i % 2 === 0 ? HK_COLORS.teal : HK_COLORS.goldBright}
              strokeWidth="4"
              strokeDasharray="180"
              strokeDashoffset={r2(180 * (1 - linkT))}
              strokeLinecap="round"
            />
          ))}
        </svg>

        {/* Merkez Fotoğraf (t=0 net görünür) */}
        <div className="absolute left-[364px] top-[40px] w-[440px] h-[340px] rounded-2xl bg-white border-2 border-teal-800 shadow-xl overflow-hidden flex flex-col min-h-0 z-20">
          <div className="h-[275px] w-full shrink-0 overflow-hidden bg-slate-100">
            <img
              src={`${ASSET_BASE}/kabe-mescidi-haram.jpg`}
              alt="Kâbe ve farklı topluluklardan hacılar"
              className="w-full h-full object-cover"
              style={{ transform: `scale(${r2(lerp(1.0, 1.08, tolT))})` }}
            />
          </div>
          <div className="flex-1 px-4 bg-white flex items-center justify-center gap-2 text-slate-900 font-black text-[18px]">
            <HeartHandshake className="w-5 h-5 text-teal-700 shrink-0" />
            <span>{tolT > 0.3 ? 'Hoşgörü ve Ortak Deneyim' : 'Hac İbadetinin Etkisi'}</span>
          </div>
        </div>

        {/* 4 Değer Düğümü */}
        {values.map((v, i) => {
          const itemT = clamp01(valuesT * 1.4 - i * 0.12);
          return (
            <div
              key={v.label}
              className={`absolute ${v.pos} w-[290px] rounded-2xl bg-white border-2 ${v.border} shadow-lg overflow-hidden z-20`}
              style={{
                opacity: itemT,
                transform: `scale(${r2(lerp(0.88, 1, itemT))})`,
              }}
            >
              <div className={`px-5 py-3 ${v.bg} font-black text-[22px]`}>{v.label}</div>
              <div className="px-5 py-2.5 text-[16px] font-bold text-slate-700">{v.desc}</div>
            </div>
          );
        })}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 07 — TEŞRİK TEKBİRİ NE ZAMAN GETİRİLİR? (timeline-map) */
export function HkScene07TesrikZaman(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'teşrik tekbiridir', fallbackProgress: 0.12 },
    { phrase: 'Arife Günü sabah namazıyla', fallbackProgress: 0.32 },
    { phrase: 'dördüncü günü ikindi namazına', fallbackProgress: 0.54 },
    { phrase: 'her farz namazın ardından', fallbackProgress: 0.72 },
    { phrase: 'ilk günüyle sınırlı değildir', fallbackProgress: 0.88 },
  ]);

  const startT = easeOutCubic(cueProgress(props, 'Arife Günü sabah namazıyla', 0.28, 0.5, 0.75));
  const lineT = easeInOutCubic(cueProgress(props, 'dördüncü günü ikindi namazına', 0.48, 0.7, 0.85));
  const fardT = easeOutCubic(cueProgress(props, 'her farz namazın ardından', 0.68, 0.86, 0.75));
  const warnT = easeOutCubic(cueProgress(props, 'ilk günüyle sınırlı değildir', 0.84, 0.96, 0.7));

  useSceneSfx(stage >= 1, props.isPlaying, 'tick', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Teşrik Tekbirinin Zamanı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-200 flex items-center justify-center">
          <span className="text-[30px] font-black text-teal-900">Arife Sabah → 4. Gün İkindi</span>
        </div>
      </VideoStageFrame>
    );
  }

  const days = [
    { name: 'Arife Günü', badge: 'Başlangıç: Sabah', count: 5, activeFrom: 0.05 },
    { name: '1. Gün', badge: '5 Vakit', count: 5, activeFrom: 0.25 },
    { name: '2. Gün', badge: '5 Vakit', count: 5, activeFrom: 0.45 },
    { name: '3. Gün', badge: '5 Vakit', count: 5, activeFrom: 0.65 },
    { name: '4. Gün', badge: 'Bitiş: İkindi', count: 3, activeFrom: 0.82 },
  ];

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Teşrik Tekbirinin Zamanı"
      eyebrow="Zaman Çizelgesi"
      title="Teşrik Tekbirinin Zamanı"
      rightTag="Her farz namazın ardından"
      caption={warnT > 0.2 ? 'Yalnızca bayramın 1. günü değil; Arife sabahından 4. gün ikindiye kadar sürer' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] flex flex-col justify-between">
        {/* Yatay İlerleme Çubuğu */}
        <div className="rounded-2xl bg-white border border-slate-200 shadow-sm px-6 py-4">
          <div className="flex justify-between text-[17px] font-extrabold mb-2">
            <span className="text-teal-800">Başlangıç: Arife sabah namazı</span>
            <span className="text-amber-800">Bitiş: 4. gün ikindi namazı</span>
          </div>
          <div className="w-full h-4 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{
                width: `${Math.round(lerp(8, 100, lineT))}%`,
                background: 'linear-gradient(90deg, #0F766E 0%, #D97706 100%)',
              }}
            />
          </div>
        </div>

        {/* 5 Günlük Kartlar */}
        <div className="grid grid-cols-5 gap-4 h-[230px]">
          {days.map((d, idx) => {
            const visible = idx === 0 ? true : lineT >= d.activeFrom;
            return (
              <div
                key={d.name}
                className={`rounded-2xl bg-white border-2 p-4 flex flex-col justify-between shadow-md ${
                  idx === 0
                    ? 'border-teal-700'
                    : idx === 4
                      ? 'border-amber-600'
                      : warnT > 0.3
                        ? 'border-teal-600'
                        : 'border-slate-300'
                }`}
                style={{
                  opacity: idx === 0 ? 1 : visible ? 1 : 0.25,
                  transform: `translateY(${r2(visible ? 0 : 8)}px)`,
                }}
              >
                <div>
                  <div className="text-[20px] font-black text-slate-900">{d.name}</div>
                  <div
                    className={`mt-1 inline-block px-2.5 py-0.5 rounded-full text-[13px] font-bold ${
                      idx === 0
                        ? 'bg-teal-100 text-teal-950'
                        : idx === 4
                          ? 'bg-amber-100 text-amber-950'
                          : 'bg-slate-100 text-slate-800'
                    }`}
                  >
                    {d.badge}
                  </div>
                </div>

                {/* Farz Namaz Noktaları */}
                <div className="flex items-center gap-1.5">
                  {Array.from({ length: 5 }).map((_, dotIdx) => {
                    const enabled = dotIdx < d.count && (idx === 0 ? startT > 0.2 : fardT > 0.1 || visible);
                    return (
                      <div
                        key={dotIdx}
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${
                          dotIdx >= d.count
                            ? 'bg-slate-100 text-slate-400 border border-dashed border-slate-300'
                            : enabled
                              ? 'bg-teal-700 text-white'
                              : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {dotIdx < d.count ? dotIdx + 1 : '–'}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* Alt Dikkat Bandı */}
        <div
          className="rounded-2xl bg-amber-50 border-2 border-amber-500 px-6 py-3 flex items-center justify-between"
          style={{ opacity: clamp01(0.25 + warnT * 0.75) }}
        >
          <div className="flex items-center gap-3 text-amber-950 font-black text-[19px]">
            <Calendar className="w-5 h-5 text-amber-800 shrink-0" />
            <span>Toplam 23 farz namazın ardından teşrik tekbiri getirilir.</span>
          </div>
          <span className="px-3 py-1 rounded-full bg-amber-200 text-amber-950 font-extrabold text-[15px]">
            Dikkat
          </span>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 08 — TEŞRİK TEKBİRİNİN ANLAMI VE BİRLİK DUYGUSU (macro-focus) */
export function HkScene08TesrikAnlam(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'teşrik tekbirini getirir', fallbackProgress: 0.14 },
    { phrase: 'Allahu ekber Allahu ekber', fallbackProgress: 0.32 },
    { phrase: 'Lâ ilahe illallahu vallahu ekber', fallbackProgress: 0.48 },
    { phrase: 'Allahu ekber ve lillahi', fallbackProgress: 0.64 },
    { phrase: 'ortak bir manevi atmosfer', fallbackProgress: 0.8 },
  ]);

  const l1 = easeOutCubic(cueProgress(props, 'Allahu ekber Allahu ekber', 0.28, 0.44, 0.65));
  const l2 = easeOutCubic(cueProgress(props, 'Lâ ilahe illallahu vallahu ekber', 0.44, 0.6, 0.65));
  const l3 = easeOutCubic(cueProgress(props, 'Allahu ekber ve lillahi', 0.6, 0.76, 0.65));
  const atmT = easeOutCubic(cueProgress(props, 'ortak bir manevi atmosfer', 0.76, 0.94, 0.75));

  useSceneSfx(stage >= 4, props.isPlaying, 'whoosh', 0.14);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Ortak Bir Manevi Atmosfer" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/cami-ic-mekan.jpg`} alt="Cami iç mekânı" className="w-full h-full object-contain bg-amber-50" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Ortak Bir Manevi Atmosfer"
      eyebrow="Teşrik Tekbiri"
      title="Ortak Bir Manevi Atmosfer"
      rightTag="Birlik Duygusu"
      caption={atmT > 0.2 ? 'Aynı tekbir sözleri toplumda ortak bir manevi atmosfer oluşturur' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol Dikey Cami İç Mekânı Fotoğrafı (t=0 net) */}
        <div className="col-span-4 rounded-2xl bg-white border-2 border-teal-800 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="h-[320px] w-full shrink-0 overflow-hidden bg-amber-50/40">
            <img
              src={`${ASSET_BASE}/cami-ic-mekan.jpg`}
              alt="Cami iç mekânı"
              className="w-full h-full object-contain"
              style={{ transform: `scale(${r2(lerp(1.0, 1.06, atmT))})` }}
            />
          </div>
          <div className="flex-1 px-4 bg-teal-50 flex items-center justify-center text-teal-950 font-black text-[17px]">
            Cemaatle İbadet Atmosferi
          </div>
        </div>

        {/* Sağ: Tekbir Metni Satır Satır */}
        <div className="col-span-8 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-amber-600 shadow-lg p-6 flex flex-col gap-3.5">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-amber-800">
              Teşrik Tekbirinin Sözleri
            </div>
            <div
              className="px-5 py-3 rounded-xl bg-amber-50 border border-amber-200 text-[24px] font-black text-slate-900"
              style={{ opacity: clamp01(l1), transform: `translateY(${r2(lerp(10, 0, l1))}px)` }}
            >
              Allahu ekber Allahu ekber,
            </div>
            <div
              className="px-5 py-3 rounded-xl bg-amber-50 border border-amber-200 text-[24px] font-black text-slate-900"
              style={{ opacity: clamp01(l2), transform: `translateY(${r2(lerp(10, 0, l2))}px)` }}
            >
              Lâ ilahe illallahu vallahu ekber.
            </div>
            <div
              className="px-5 py-3 rounded-xl bg-amber-50 border border-amber-200 text-[24px] font-black text-slate-900"
              style={{ opacity: clamp01(l3), transform: `translateY(${r2(lerp(10, 0, l3))}px)` }}
            >
              Allahu ekber ve lillahi&apos;l-hamd.
            </div>
          </div>

          <div
            className="rounded-2xl bg-teal-800 text-white px-6 py-3.5 shadow flex items-center gap-3"
            style={{ opacity: clamp01(atmT) }}
          >
            <Sparkles className="w-5 h-5 text-amber-300 shrink-0" />
            <span className="text-[18px] font-bold">
              Namaz vakitlerinden günlük hayata yansıyan ortak birlik duygusu
            </span>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 09 — BAYRAM NAMAZI VE BAYRAMLAŞMA (spatial-transformation) */
export function HkScene09BayramSabahi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'bayram namazı için bir araya gelir', fallbackProgress: 0.14 },
    { phrase: 'kadınlar ve çocuklar da', fallbackProgress: 0.34 },
    { phrase: 'cemaat bayramlaşır', fallbackProgress: 0.54 },
    { phrase: 'aile büyükleri ve akrabalar', fallbackProgress: 0.72 },
    { phrase: 'esans sürünmek', fallbackProgress: 0.86 },
  ]);

  const hukumOk = hasReachedCue(props, 'kadınlar ve çocuklar da', 0.34);
  const bayramlasmaT = easeOutCubic(cueProgress(props, 'cemaat bayramlaşır', 0.5, 0.7, 0.75));
  const visitT = easeOutCubic(cueProgress(props, 'aile büyükleri ve akrabalar', 0.68, 0.86, 0.75));
  const esansT = easeOutCubic(cueProgress(props, 'esans sürünmek', 0.84, 0.96, 0.7));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Bayram Sabahı Gelenekleri" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-200 bg-white">
          <img src={`${ASSET_BASE}/bayram-namazi-cemaat.jpg`} alt="Bayram namazı cemaati" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Bayram Sabahı Gelenekleri"
      eyebrow="Kurban Bayramı Sabahı"
      title="Bayram Sabahı Gelenekleri"
      rightTag="DKAB.7.2.3.a"
      caption={esansT > 0.2 ? 'Esans sürünmek ve camiye tekbirlerle yürümek de bayram sabahı geleneklerindendir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol Ana Fotoğraf: Bayram Namazı (t=0 net) */}
        <div className="col-span-6 rounded-2xl bg-white border-2 border-teal-800 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="h-[290px] w-full shrink-0 overflow-hidden bg-slate-100">
            <img
              src={`${ASSET_BASE}/bayram-namazi-cemaat.jpg`}
              alt="Camide bayram namazı kılan cemaat"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 px-5 bg-teal-50 flex flex-col justify-center">
            <div className="text-[20px] font-black text-teal-950">Bayram Namazı</div>
            <div
              className="text-[16px] font-bold text-slate-700"
              style={{ opacity: hukumOk ? 1 : 0.3 }}
            >
              Erkekler için vacip; kadınlar ve çocuklar da katılabilir.
            </div>
          </div>
        </div>

        {/* Sağ 3 Geleneğin Sıralı Kartları */}
        <div className="col-span-6 flex flex-col justify-center gap-3.5 min-h-0">
          {/* 1. Cemaatle Bayramlaşma */}
          <div
            className="rounded-2xl bg-white border-2 border-amber-600 px-5 py-3.5 shadow flex items-center gap-4"
            style={{ opacity: clamp01(bayramlasmaT), transform: `translateX(${r2(lerp(20, 0, bayramlasmaT))}px)` }}
          >
            <CheckCircle2 className="w-6 h-6 text-amber-700 shrink-0" />
            <div>
              <div className="text-[19px] font-black text-slate-900">Bayramlaşma</div>
              <div className="text-[15px] font-semibold text-slate-600">Namaz sonrası camide tebrikleşme</div>
            </div>
          </div>

          {/* 2. Aile Büyüklerini Ziyaret */}
          <div
            className="rounded-2xl bg-white border-2 border-teal-700 p-3 shadow flex items-center gap-4 min-h-0 overflow-hidden"
            style={{ opacity: clamp01(visitT), transform: `translateX(${r2(lerp(20, 0, visitT))}px)` }}
          >
            <div className="w-[100px] h-[84px] rounded-xl overflow-hidden shrink-0 bg-amber-50">
              <img
                src={`${ASSET_BASE}/bayram-ziyaret-sofra.jpg`}
                alt="Aile büyüklerini ziyaret"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-[19px] font-black text-slate-900">Büyükleri Ziyaret</div>
              <div className="text-[15px] font-semibold text-slate-600">Aile büyükleri ve akrabalarla buluşma</div>
            </div>
          </div>

          {/* 3. Esans ve Tekbirle Yürüyüş */}
          <div
            className="rounded-2xl bg-white border-2 border-emerald-700 p-3 shadow flex items-center gap-4 min-h-0 overflow-hidden"
            style={{ opacity: clamp01(esansT), transform: `translateX(${r2(lerp(20, 0, esansT))}px)` }}
          >
            <div className="w-[100px] h-[84px] rounded-xl overflow-hidden shrink-0 bg-amber-50">
              <img
                src={`${ASSET_BASE}/esans-sisesi.jpg`}
                alt="Esans şişesi"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-[19px] font-black text-slate-900">Esans ve Tekbir</div>
              <div className="text-[15px] font-semibold text-slate-600">Esans sürünmek ve camiye tekbirlerle yürümek</div>
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 10 — ARİFE ÇİÇEĞİ (before-after) */
export function HkScene10ArifeCicegi(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'yeni kıyafetlerini', fallbackProgress: 0.16 },
    { phrase: 'Arife Günü', fallbackProgress: 0.42 },
    { phrase: 'arife çiçeği denir', fallbackProgress: 0.66 },
    { phrase: 'bayram heyecanının', fallbackProgress: 0.84 },
  ]);

  const arifeT = easeInOutCubic(cueProgress(props, 'Arife Günü', 0.36, 0.6, 0.8));
  const conceptT = easeOutBack(cueProgress(props, 'arife çiçeği denir', 0.6, 0.82, 0.8));
  const joyT = easeOutCubic(cueProgress(props, 'bayram heyecanının', 0.8, 0.96, 0.75));

  useSceneSfx(stage >= 2, props.isPlaying, 'pop', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Arife Çiçeği Kimdir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-200 bg-white">
          <img src={`${ASSET_BASE}/bayramlik-cocuk.jpg`} alt="Bayramlık giymiş çocuklar" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Arife Çiçeği Kimdir"
      eyebrow="Kültürel Kavram"
      title="Arife Çiçeği Kimdir?"
      rightTag="Bayram Heyecanı"
      caption={conceptT > 0.2 ? 'Arife Çiçeği: Bayramlığını Arife Günü’nden giyen çocuk' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[132px] bottom-[154px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol Fotoğraf (t=0 net) */}
        <div className="col-span-7 rounded-2xl bg-white border-2 border-amber-600 shadow-lg overflow-hidden flex flex-col min-h-0">
          <div className="h-[310px] w-full shrink-0 overflow-hidden bg-amber-50">
            <img
              src={`${ASSET_BASE}/bayramlik-cocuk.jpg`}
              alt="Geleneksel bayramlık kıyafetli çocuklar"
              className="w-full h-full object-cover"
              style={{ transform: `scale(${r2(lerp(1.0, 1.09, joyT))})` }}
            />
          </div>
          <div className="flex-1 px-5 bg-amber-50 flex items-center justify-between text-amber-950 font-black text-[19px]">
            <span>Yeni Bayramlık Kıyafetler</span>
            <Sparkles className="w-5 h-5 text-amber-700" />
          </div>
        </div>

        {/* Sağ Takvim Dönüşümü ve Kavram Kartı */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-slate-200 p-5 shadow flex items-center justify-between">
            <div
              className={`px-4 py-3 rounded-xl font-black text-[18px] text-center flex-1 ${
                arifeT > 0.4 ? 'bg-teal-700 text-white shadow-md' : 'bg-slate-100 text-slate-800'
              }`}
            >
              Arife Günü
            </div>
            <div className="px-3 text-slate-500 font-black text-[20px]">←</div>
            <div
              className={`px-4 py-3 rounded-xl font-black text-[18px] text-center flex-1 ${
                arifeT <= 0.4 ? 'bg-amber-600 text-white' : 'bg-slate-100 text-slate-500'
              }`}
            >
              Bayram 1. Gün
            </div>
          </div>

          <div
            className="rounded-2xl bg-teal-800 text-white p-6 shadow-xl"
            style={{
              opacity: clamp01(conceptT),
              transform: `scale(${r2(lerp(0.9, 1, conceptT))})`,
            }}
          >
            <div className="text-[14px] font-bold uppercase tracking-wider text-amber-200">
              Kültürümüzdeki Adı
            </div>
            <div className="text-[32px] font-black mt-1">Arife Çiçeği</div>
            <div className="text-[17px] font-semibold text-teal-50 mt-2">
              Bayram heyecanıyla yeni kıyafetlerini bir gün önceden giyen çocuk
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}
