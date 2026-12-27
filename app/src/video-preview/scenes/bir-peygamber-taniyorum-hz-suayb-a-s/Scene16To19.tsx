'use client';

import React from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  Compass,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap, VideoStageFrame } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  BalanceScaleDiagram,
  CueCard,
  PhotoFrame,
  r2,
  ThinkTimerPill,
  useSceneSfx,
} from './shared';

/** SAHNE 16 — TAŞLAMA VE YURTTAN ÇIKARMA TEHDİTLERİ (interface-simulation) */
export function SuaybScene16Threats(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'taşlayarak öldürmekle', fallbackProgress: 0.14 },
    { phrase: 'memleketinden çıkarmakla', fallbackProgress: 0.4 },
    { phrase: 'baskılara rağmen', fallbackProgress: 0.65 },
    { phrase: 'mücadelesinden vazgeçmedi', fallbackProgress: 0.82 },
  ]);

  const stoneShow = hasReachedCue(props, 'taşlayarak öldürmekle', 0.12);
  const stoneT = easeOutCubic(cueProgress(props, 'taşlayarak öldürmekle', 0.12, 0.36, 0.7));
  const exileShow = hasReachedCue(props, 'memleketinden çıkarmakla', 0.38);
  const exileT = easeOutCubic(cueProgress(props, 'memleketinden çıkarmakla', 0.38, 0.62, 0.7));
  const calmT = easeOutCubic(cueProgress(props, 'baskılara rağmen', 0.62, 0.82, 0.7));
  const firmShow = hasReachedCue(props, 'mücadelesinden vazgeçmedi', 0.8);
  const firmT = easeOutCubic(cueProgress(props, 'mücadelesinden vazgeçmedi', 0.8, 0.96, 0.7));

  useSceneSfx(stage === 0, props.isPlaying, 'impact', 0.15, 0.72);
  useSceneSfx(firmShow, props.isPlaying, 'victory', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Tehditler ve Kararlılık" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[30px] font-black text-slate-900">
          Tehditlere Karşı Kararlılık
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Taşlama ve Yurttan Çıkarma Tehditleri"
      eyebrow="Baskı ve Direnç"
      title="Tehditler ve Kararlılık"
      rightTag="Sabır ve Sebat"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Yerleşim Sınır Vurgusu */}
        <div className="col-span-5 flex flex-col justify-center min-h-0 overflow-hidden">
          <PhotoFrame
            file="col-yerlesimi.jpg"
            alt="Medyen yerleşimi ve sınır çevresi"
            badge={exileShow ? 'Yerleşim Sınırı • Sürgün Tehdidi' : 'Medyen Yerleşimi'}
            footer="Baskılara rağmen haklı mücadele sürdü"
            imgHeightClass="h-[340px]"
            zoomT={calmT}
          />
        </div>

        {/* Sağ: Durum İzleme Paneli */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
          <CueCard visible={stoneShow} t={stoneT}>
            <div className="rounded-2xl bg-rose-50 border-2 border-rose-300 p-4 shadow-sm flex items-center gap-3">
              <ShieldAlert className="w-7 h-7 text-rose-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-rose-950">Taşlama Tehdidi</div>
                <p className="text-[15px] font-semibold text-rose-900">
                  İnkârcılar Hz. Şuayb’ı taşlayarak öldürmekle tehdit ettiler.
                </p>
              </div>
            </div>
          </CueCard>

          <CueCard visible={exileShow} t={exileT}>
            <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 shadow-sm flex items-center gap-3">
              <AlertTriangle className="w-7 h-7 text-amber-700 shrink-0" />
              <div>
                <div className="text-[19px] font-black text-amber-950">Sürgün Tehdidi</div>
                <p className="text-[15px] font-semibold text-amber-900">
                  Memleketinden çıkarmakla korkutmaya çalıştılar.
                </p>
              </div>
            </div>
          </CueCard>

          <CueCard visible={firmShow} t={firmT}>
            <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-md flex items-center gap-3">
              <ShieldCheck className="w-8 h-8 text-teal-800 shrink-0" />
              <div>
                <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
                  Değişmeyen Duruş
                </div>
                <div className="text-[22px] font-black text-teal-950">Kararlılık</div>
                <p className="text-[15px] font-semibold text-teal-900">
                  Bütün baskılara rağmen tevhit mücadelesinden vazgeçmedi.
                </p>
              </div>
            </div>
          </CueCard>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 — GEÇMİŞ KAVİMLERDEN ÖRNEKLER VE MEDYEN'İN SONU (timeline-map) */
export function SuaybScene17PastNations(props: PreviewSceneProps) {
  const { thumbnail } = props;

  cueStage(props, [
    { phrase: 'Nuh', fallbackProgress: 0.14 },
    { phrase: 'Hud', fallbackProgress: 0.22 },
    { phrase: 'Salih', fallbackProgress: 0.29 },
    { phrase: 'Lut', fallbackProgress: 0.36 },
    { phrase: 'uyarılara aldırış etmedi', fallbackProgress: 0.5 },
    { phrase: 'korkunç bir sesle', fallbackProgress: 0.68 },
    { phrase: 'kurtarıldı', fallbackProgress: 0.86 },
  ]);

  const showNuh = hasReachedCue(props, 'Nuh', 0.12);
  const showHud = hasReachedCue(props, 'Hud', 0.2);
  const showSalih = hasReachedCue(props, 'Salih', 0.27);
  const showLut = hasReachedCue(props, 'Lut', 0.34);
  const desertFocusT = easeOutCubic(cueProgress(props, 'uyarılara aldırış etmedi', 0.48, 0.66, 0.75));
  const waveShow = hasReachedCue(props, 'korkunç bir sesle', 0.66);
  const waveT = easeInOutCubic(cueProgress(props, 'korkunç bir sesle', 0.66, 0.84, 0.85));
  const savedShow = hasReachedCue(props, 'kurtarıldı', 0.84);
  const savedT = easeOutCubic(cueProgress(props, 'kurtarıldı', 0.84, 0.98, 0.7));

  useSceneSfx(waveShow, props.isPlaying, 'impact', 0.18);
  useSceneSfx(savedShow, props.isPlaying, 'victory', 0.2);

  const nations = [
    { name: 'Nuh Kavmi', active: showNuh },
    { name: 'Hud Kavmi', active: showHud },
    { name: 'Salih Kavmi', active: showSalih },
    { name: 'Lut Kavmi', active: showLut },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Geçmiş Kavimler ve Medyen’in Sonu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-[#D6CCB8] bg-white p-4">
          <PhotoFrame
            file="col-kaya-olusumlari.jpg"
            alt="Çöl ve kaya oluşumları"
            footer="Geçmiş Kavimler ve Medyen’in Sonu"
            imgHeightClass="h-[460px]"
          />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Geçmiş Kavimlerden Örnekler ve Medyen’in Sonu"
      eyebrow="İbret ve Sonuç"
      title="Geçmiş Kavimler ve Medyen’in Sonu"
      rightTag="Uyarı ve Kurtuluş"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0 overflow-hidden">
        {/* Sol: Sade Tarihî Zaman Çizelgesi */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-5 flex flex-col justify-between min-h-0 overflow-hidden">
          <div>
            <div className="text-[13px] font-extrabold uppercase tracking-[0.14em] text-amber-800">
              Hatırlatılan Kavimler
            </div>
            <div className="text-[20px] font-black text-slate-900 mt-0.5">
              Geçmişten İbret Örnekleri
            </div>
          </div>

          <div className="space-y-3 my-auto">
            {nations.map((n, idx) => (
              <CueCard key={n.name} visible={n.active} t={1}>
                <div className="rounded-xl bg-[#FAF6EE] border border-[#D6CCB8] px-4 py-2.5 flex items-center gap-3">
                  <span className="w-7 h-7 rounded-full bg-amber-600 text-white text-[14px] font-black flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <span className="text-[18px] font-black text-slate-900">{n.name}</span>
                </div>
              </CueCard>
            ))}
          </div>

          <CueCard visible={savedShow} t={savedT}>
            <div className="rounded-xl bg-teal-50 border-2 border-teal-500 px-4 py-3 flex items-center gap-3">
              <CheckCircle2 className="w-6 h-6 text-teal-800 shrink-0" />
              <div>
                <div className="text-[17px] font-black text-teal-950">İnananlar Kurtarıldı</div>
                <div className="text-[13px] font-semibold text-teal-900">
                  Hz. Şuayb ve inananlar korundu
                </div>
              </div>
            </div>
          </CueCard>
        </div>

        {/* Sağ: Çöl ve Kaya Oluşumları + Sembolik Ses Dalgası */}
        <div className="col-span-7 flex flex-col justify-center gap-4 min-h-0 overflow-hidden relative">
          <PhotoFrame
            file="col-kaya-olusumlari.jpg"
            alt="Çöl ve kaya oluşumları manzarası"
            badge={waveShow ? 'Medyen’in Sonu • Korkunç Ses' : 'Medyen Coğrafyası'}
            footer={
              waveShow
                ? 'İnkârcılar uyarıları dikkate almadı ve helak edildi'
                : 'Uyarılar karşısında çöl coğrafyası'
            }
            imgHeightClass="h-[340px]"
            zoomT={desertFocusT}
          />

          {/* Sarsıntısız, saygılı sembolik ses dalgası halkası */}
          {waveShow && !savedShow && (
            <div className="rounded-xl bg-amber-50 border border-amber-300 px-5 py-2.5 flex items-center justify-between shadow-sm">
              <span className="text-[15px] font-black text-amber-950">
                Sembolik Ses Dalgası (İlahi Uyarı)
              </span>
              <svg viewBox="0 0 120 30" className="w-[120px] h-[28px]" aria-hidden="true">
                <circle cx="60" cy="15" r={r2(lerp(4, 12, waveT))} fill="none" stroke="#B45309" strokeWidth="2.5" />
                <circle cx="60" cy="15" r={r2(lerp(8, 22, waveT))} fill="none" stroke="#D97706" strokeWidth="2" opacity="0.65" />
              </svg>
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 — KONU ÖZETİ: HZ. ŞUAYB'IN MÜCADELESİ (process-flow) */
export function SuaybScene18Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'ticaret bölgesiydi', fallbackProgress: 0.12 },
    { phrase: 'yalnızca Allah’a kulluk', fallbackProgress: 0.25 },
    { phrase: 'ölçü ve tartıda adaletli', fallbackProgress: 0.39 },
    { phrase: 'toplumsal ıslahı', fallbackProgress: 0.53 },
    { phrase: 'Hatîbu’l-Enbiya', fallbackProgress: 0.67 },
    { phrase: 'sabırla mücadelesini', fallbackProgress: 0.8 },
    { phrase: 'inananlar kurtarıldı', fallbackProgress: 0.91 },
  ]);

  const items = [
    { num: '1', title: 'Medyen', desc: 'Ticaret bölgesi', active: stage >= 1 },
    { num: '2', title: 'Tevhit', desc: 'Yalnızca Allah’a kulluk', active: stage >= 2 },
    { num: '3', title: 'Adalet', desc: 'Ölçü ve tartıda doğruluk', active: stage >= 3 },
    { num: '4', title: 'Toplumsal Islah', desc: 'Hakların korunması', active: stage >= 4 },
    { num: '5', title: 'Hatîbu’l-Enbiya', desc: 'Etkili konuşma', active: stage >= 5 },
    { num: '6', title: 'Sabır', desc: 'Tehditlere karşı direnç', active: stage >= 6 },
    { num: '7', title: 'Kurtuluş', desc: 'İnananların korunması', active: stage >= 7 },
  ];

  useSceneSfx(stage >= 7, props.isPlaying, 'victory', 0.2);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Konu Özeti" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[32px] font-black text-slate-900">
          Konu Özeti: Hz. Şuayb’ın Mücadelesi
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konu Özeti: Hz. Şuayb’ın Mücadelesi"
      eyebrow="Bütüncül Özet"
      title="Hz. Şuayb’ın Mücadelesi"
      rightTag="7 Temel Kavram"
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col justify-center gap-5 min-h-0 overflow-hidden">
        {/* Üst Sıra: 1–4 */}
        <div className="grid grid-cols-4 gap-4">
          {items.slice(0, 4).map((item) => (
            <CueCard key={item.num} visible={item.active} t={1}>
              <div className="rounded-2xl bg-white border-2 border-teal-500/50 p-4 shadow-sm h-full flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="w-8 h-8 rounded-full bg-teal-700 text-white text-[15px] font-black flex items-center justify-center">
                    {item.num}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-teal-600" />
                </div>
                <div className="text-[20px] font-black text-slate-900">{item.title}</div>
                <div className="text-[14px] font-semibold text-slate-700 mt-1">{item.desc}</div>
              </div>
            </CueCard>
          ))}
        </div>

        {/* Alt Sıra: 5–7 */}
        <div className="grid grid-cols-3 gap-5 px-10">
          {items.slice(4).map((item) => (
            <CueCard key={item.num} visible={item.active} t={1}>
              <div className="rounded-2xl bg-amber-50/70 border-2 border-amber-400/70 p-4 shadow-sm h-full flex flex-col justify-between">
                <div className="flex items-center justify-between mb-2">
                  <span className="w-8 h-8 rounded-full bg-amber-700 text-white text-[15px] font-black flex items-center justify-center">
                    {item.num}
                  </span>
                  <CheckCircle2 className="w-5 h-5 text-amber-700" />
                </div>
                <div className="text-[20px] font-black text-slate-900">{item.title}</div>
                <div className="text-[14px] font-semibold text-slate-700 mt-1">{item.desc}</div>
              </div>
            </CueCard>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 — ADIM ADIM ÇÖZÜMLÜ KONTROL VE KAPANIŞ (knowledge-challenge) */
export function SuaybScene19Evaluation(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const q1Answer = hasReachedCue(props, 'Doğru cevap B, Medyen', 0.15);
  const q2Enter = hasReachedCue(props, 'İkinci sorumuz', 0.25);
  const q2Answer = hasReachedCue(props, 'Doğru cevap A, güzel', 0.45);
  const q3Enter = hasReachedCue(props, 'Son sorumuz', 0.53);
  const q3Answer = hasReachedCue(props, 'Doğru cevap B, ölçü', 0.74);
  const closingEnter = hasReachedCue(props, 'Şimdi son bir soru', 0.84);
  const closingZoomOut = easeOutCubic(cueProgress(props, 'güvenli bir toplumun temelidir', 0.92, 0.99, 0.8));

  useSceneSfx(q1Answer && !q2Enter, props.isPlaying, 'victory', 0.2);
  useSceneSfx(q2Answer && !q3Enter, props.isPlaying, 'victory', 0.2);
  useSceneSfx(q3Answer && !closingEnter, props.isPlaying, 'victory', 0.2);
  useSceneSfx(closingZoomOut > 0.2, props.isPlaying, 'victory', 0.2);

  // Determine current phase (0: Q1, 1: Q2, 2: Q3, 3: Closing)
  const phase = closingEnter ? 3 : q3Enter ? 2 : q2Enter ? 1 : 0;

  const remSec =
    phase === 0
      ? Math.ceil(cueRemainingSec(props, 'Doğru cevap B, Medyen', 0.15))
      : phase === 1
        ? Math.ceil(cueRemainingSec(props, 'Doğru cevap A, güzel', 0.45))
        : phase === 2
          ? Math.ceil(cueRemainingSec(props, 'Doğru cevap B, ölçü', 0.74))
          : 0;
  const timerProgress = clamp01(1 - remSec / 4);

  const [midX, midY] = projectCenteredMap(35.05, 28.48, 35.2, 28.4, 4.0);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Soruları ve Kapanış" thumbnail>
        <div className="absolute inset-[36px] rounded-2xl bg-white border border-[#D6CCB8] flex items-center justify-center text-[30px] font-black text-slate-900">
          Adım Adım Kontrol ve Kapanış
        </div>
      </VideoStageFrame>
    );
  }

  const renderQuestion = (
    num: string,
    questionText: string,
    options: Array<{ key: string; text: string; isCorrect: boolean }>,
    answered: boolean
  ) => (
    <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0">
      {/* Sol: Soru ve Seçenekler */}
      <div className="col-span-7 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-6 flex flex-col justify-between min-h-0 overflow-hidden">
        <div>
          <span className="px-3.5 py-1 rounded-full bg-teal-50 border border-teal-200 text-teal-900 text-[14px] font-extrabold">
            {num}
          </span>
          <h3 className="text-[24px] font-black text-slate-900 leading-snug mt-3">
            {questionText}
          </h3>
        </div>

        <div className="grid grid-cols-2 gap-3 my-auto">
          {options.map((opt) => {
            const highlight = answered && opt.isCorrect;
            const dim = answered && !opt.isCorrect;
            return (
              <div
                key={opt.key}
                className={`rounded-xl border-2 px-4 py-3 flex items-center gap-3 ${
                  highlight
                    ? 'bg-teal-50 border-teal-600 shadow-sm'
                    : dim
                      ? 'bg-slate-50 border-slate-200 opacity-55'
                      : 'bg-[#FAF6EE] border-[#D6CCB8]'
                }`}
              >
                <span
                  className={`w-8 h-8 rounded-full font-black text-[16px] flex items-center justify-center shrink-0 ${
                    highlight ? 'bg-teal-700 text-white' : 'bg-white border border-[#D6CCB8] text-slate-900'
                  }`}
                >
                  {opt.key}
                </span>
                <span className="text-[16px] font-bold text-slate-900">{opt.text}</span>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between pt-2">
          {!answered ? (
            <ThinkTimerPill label="Düşünelim" secondsLeft={remSec} progress={timerProgress} />
          ) : (
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-50 border border-teal-300 text-teal-950 text-[16px] font-extrabold">
              <CheckCircle2 className="w-5 h-5 text-teal-700" />
              <span>Doğru Cevap Açıklandı</span>
            </div>
          )}
        </div>
      </div>

      {/* Sağ: Görsel Kanıt Paneli (cevap açılmadan önce ipucu vermez) */}
      <div className="col-span-5 rounded-2xl bg-white border-2 border-[#D6CCB8] shadow-sm p-5 flex flex-col justify-center min-h-0 overflow-hidden">
        {!answered ? (
          <div className="text-center space-y-2">
            <div className="w-14 h-14 rounded-2xl bg-amber-50 border border-amber-300 flex items-center justify-center mx-auto">
              <Compass className="w-7 h-7 text-amber-700" />
            </div>
            <div className="text-[20px] font-black text-slate-900">Çözüm Bekleniyor</div>
            <p className="text-[15px] font-semibold text-slate-600">
              Seçenekleri inceleyip cevabını belirle.
            </p>
          </div>
        ) : phase === 0 ? (
          <div className="relative w-full h-full min-h-0 overflow-hidden rounded-xl border border-[#D6CCB8]">
            <CenteredAtlasMap centerLon={35.2} centerLat={28.4} zoom={4.0}>
              <circle cx={midX} cy={midY} r="14" fill="#0F766E" stroke="#FFFFFF" strokeWidth="3" />
              <rect x={midX + 18} y={midY - 16} width="110" height="32" rx="16" fill="#0F766E" />
              <text x={midX + 73} y={midY + 5} textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">
                MEDYEN
              </text>
            </CenteredAtlasMap>
          </div>
        ) : phase === 1 ? (
          <div className="rounded-xl bg-teal-50 border-2 border-teal-400 p-6 text-center space-y-2">
            <Award className="w-10 h-10 text-teal-800 mx-auto" />
            <div className="text-[24px] font-black text-teal-950">Hatîbu’l-Enbiya</div>
            <div className="text-[16px] font-bold text-teal-900">
              Peygamberlerin Hatibi — Güzel ve etkili konuşma
            </div>
          </div>
        ) : (
          <div className="h-[260px]">
            <BalanceScaleDiagram
              tiltDeg={0}
              leftLabel="Doğru Ölçü"
              rightLabel="Adil Tartı"
              statusColor="#0F766E"
              statusText="Adalet Sağlandı"
            />
          </div>
        )}
      </div>
    </div>
  );

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Adım Adım Çözümlü Kontrol ve Kapanış"
      eyebrow="Değerlendirme"
      title={phase === 3 ? 'Dürüstlük ve Toplumsal Güven' : 'Adım Adım Kontrol'}
      rightTag={phase === 3 ? 'Kapanış' : `Soru ${phase + 1} / 3`}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[92px] flex flex-col min-h-0 overflow-hidden">
        {phase === 0 &&
          renderQuestion(
            'Soru 1',
            'Hz. Şuayb (a.s.) hangi topluma peygamber olarak gönderilmiştir?',
            [
              { key: 'A', text: 'Âd', isCorrect: false },
              { key: 'B', text: 'Medyen', isCorrect: true },
              { key: 'C', text: 'Semûd', isCorrect: false },
              { key: 'D', text: 'Nuh kavmi', isCorrect: false },
            ],
            q1Answer
          )}

        {phase === 1 &&
          renderQuestion(
            'Soru 2',
            'Hatîbu’l-Enbiya unvanı Hz. Şuayb’a hangi özelliğinden dolayı verilmiştir?',
            [
              { key: 'A', text: 'Güzel ve etkili konuşması', isCorrect: true },
              { key: 'B', text: 'Ticaret yapması', isCorrect: false },
              { key: 'C', text: 'Harita bilgisi', isCorrect: false },
              { key: 'D', text: 'Çok zengin olması', isCorrect: false },
            ],
            q2Answer
          )}

        {phase === 2 &&
          renderQuestion(
            'Soru 3',
            'Hz. Şuayb’ın ticaret konusunda özellikle üzerinde durduğu ilke hangisidir?',
            [
              { key: 'A', text: 'Daha fazla kazanç elde etmek', isCorrect: false },
              { key: 'B', text: 'Ölçü ve tartıda adaletli olmak', isCorrect: true },
              { key: 'C', text: 'Malları saklamak', isCorrect: false },
              { key: 'D', text: 'Alışveriş yapmamak', isCorrect: false },
            ],
            q3Answer
          )}

        {phase === 3 && (
          <div
            className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 flex-1 min-h-0"
            style={{
              transform: `scale(${r2(lerp(1, 0.96, closingZoomOut))})`,
              transformOrigin: '50% 50%',
            }}
          >
            <div className="col-span-6 rounded-2xl bg-white border-2 border-teal-500/50 shadow-sm p-5 flex items-center justify-center min-h-0 overflow-hidden">
              <BalanceScaleDiagram
                tiltDeg={0}
                leftLabel="Dürüstlük"
                rightLabel="Adalet"
                statusColor="#0F766E"
                statusText="Güvenli Toplum"
              />
            </div>

            <div className="col-span-6 flex flex-col justify-center gap-4 min-h-0 overflow-hidden">
              <div className="rounded-2xl bg-white border border-[#D6CCB8] p-5 shadow-sm">
                <div className="text-[13px] font-extrabold uppercase tracking-[0.12em] text-amber-800">
                  Kapanış Sorusu
                </div>
                <div className="text-[21px] font-black text-slate-900 mt-1 leading-snug">
                  Ticarette dürüstlük, toplumda barışı ve güveni nasıl güçlendirir?
                </div>
              </div>

              <div className="rounded-2xl bg-teal-50 border-2 border-teal-500 p-5 shadow-md flex items-start gap-3">
                <Sparkles className="w-7 h-7 text-teal-800 shrink-0 mt-0.5" />
                <div>
                  <div className="text-[20px] font-black text-teal-950">
                    Dürüstlük ve adalet, güvenli bir toplumun temelidir.
                  </div>
                  <p className="text-[15px] font-semibold text-teal-900 mt-1">
                    Haklara saygı duyulduğunda güven artar ve toplumsal huzur güçlenir.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </VideoStageFrame>
  );
}
