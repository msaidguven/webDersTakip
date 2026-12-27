'use client';

import React from 'react';
import {
  AlertTriangle,
  Award,
  CheckCircle2,
  HeartHandshake,
  XCircle,
} from 'lucide-react';
import { VideoStageFrame } from '../../kit';
import {
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, IFTAR_COLORS, r2, ThinkTimerPill, useSceneSfx } from './shared';

/** SAHNE 11 — İFTAR VAKTİNDE DUA ETMENİN MANEVİ ETKİSİ (before-after) */
export function IftarScene11Spiritual(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Gün boyunca sabrettikten sonra', fallbackProgress: 0.08 },
    { phrase: 'çok acıkmış olabilir', fallbackProgress: 0.28 },
    { phrase: 'kısa bir süre ayırmak', fallbackProgress: 0.48 },
    { phrase: 'içtenlikle şükreder', fallbackProgress: 0.7 },
    { phrase: 'manevi huzur', fallbackProgress: 0.86 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'çok acıkmış olabilir', 0.25, 0.48, 0.9));
  const prayShow = hasReachedCue(props, 'kısa bir süre ayırmak', 0.46);
  const tableT = easeInOutCubic(cueProgress(props, 'içtenlikle şükreder', 0.66, 0.88, 0.9));
  const peaceShow = hasReachedCue(props, 'manevi huzur', 0.84);

  useSceneSfx(stage >= 4, props.isPlaying, 'whoosh', 0.16);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İftarın Manevi Anlamı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-amber-300 bg-white">
          <img src={`${ASSET_BASE}/iftar-sofrasi.jpg`} alt="İftarın manevi huzuru" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="İftarın Manevi Anlamı"
      eyebrow="Sabır – Dua – Şükür"
      title="İftarın Manevi Anlamı"
      rightTag="Manevi Huzur"
      caption={peaceShow ? 'Sabır, dua ve şükür kişiye manevi huzur kazandırır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Sol: Hurma-su yakın planından iftar sofrasına clip-path geçişi */}
        <div className="col-span-7 relative rounded-2xl overflow-hidden border border-amber-300 shadow-md bg-white min-h-0">
          <img
            src={`${ASSET_BASE}/hurma-ve-su.jpg`}
            alt="İftar öncesi su ve hurma"
            className="w-full h-full object-cover"
            style={{ transform: `scale(${r2(lerp(1.0, 1.1, zoomT))})` }}
          />
          <div
            className="absolute inset-0"
            style={{ clipPath: `inset(0 ${r2(lerp(100, 0, tableT))}% 0 0)` }}
          >
            <img
              src={`${ASSET_BASE}/iftar-sofrasi.jpg`}
              alt="Şükürle açılan iftar sofrası"
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute top-4 left-4 px-4 py-1.5 rounded-full bg-white/95 border border-amber-300 text-[16px] font-bold text-slate-900 shadow-sm">
            {tableT > 0.35 ? 'İçten Şükür ve İftar' : 'İftar Öncesi Bekleyiş'}
          </div>
        </div>

        {/* Sağ: Sabır -> Dua -> Şükür adımları */}
        <div className="col-span-5 flex flex-col justify-center gap-4 min-h-0">
          <div className="rounded-2xl bg-white border-2 border-amber-400 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold text-amber-900 uppercase">1. Adım</div>
            <div className="text-[24px] font-black text-slate-900">Sabır</div>
            <div className="text-[18px] font-semibold text-slate-700 mt-1">
              Gün boyu sabırla iftar vaktini beklemek
            </div>
          </div>

          <div
            className="rounded-2xl bg-white border-2 border-teal-600 p-5 shadow-sm transition-all duration-300"
            style={{
              opacity: prayShow ? 1 : 0,
              transform: `translateY(${prayShow ? 0 : 12}px)`,
            }}
          >
            <div className="text-[14px] font-extrabold text-teal-800 uppercase">2. Adım</div>
            <div className="text-[24px] font-black text-slate-900">Dua</div>
            <div className="text-[18px] font-semibold text-slate-700 mt-1">
              Yemeğe başlamadan önce kısa bir süre dua etmek
            </div>
          </div>

          <div
            className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 shadow-sm transition-all duration-300"
            style={{
              opacity: peaceShow ? 1 : 0,
              transform: `translateY(${peaceShow ? 0 : 12}px)`,
            }}
          >
            <div className="text-[14px] font-extrabold text-emerald-800 uppercase">3. Adım</div>
            <div className="text-[24px] font-black text-slate-900">Şükür ve Huzur</div>
            <div className="text-[18px] font-semibold text-slate-700 mt-1">
              Nimetlerin farkında olarak içtenlikle şükretmek
            </div>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 12 — DİKKAT: DUA VE FARZ HÜKMÜ (knowledge-challenge) */
export function IftarScene12Distinction(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'önemli bir ayrıntıya', fallbackProgress: 0.08 },
    { phrase: 'Biraz düşün', fallbackProgress: 0.34 },
    { phrase: 'çıkarılamaz', fallbackProgress: 0.6 },
    { phrase: 'Duanın asıl mesajı', fallbackProgress: 0.78 },
  ]);

  const timerActive = hasReachedCue(props, 'Biraz düşün', 0.34);
  const answerShow = hasReachedCue(props, 'çıkarılamaz', 0.6);
  const summaryShow = hasReachedCue(props, 'Duanın asıl mesajı', 0.78);
  const remSec = cueRemainingSec(props, 'çıkarılamaz', 0.6);

  useSceneSfx(stage === 2, props.isPlaying, 'tick', 0.16);
  useSceneSfx(stage >= 3, props.isPlaying, 'victory', 0.18);

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Önemli Bir Ayrıntı" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-amber-400 flex items-center justify-center p-6">
          <div className="text-[32px] font-black text-slate-900 text-center">
            Önemli: Dua, farz hükmünü açıklamaz.
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Dua ve Farz Hükmü Ayrımı"
      eyebrow="Dikkat Edilecek Nokta"
      title="Önemli Bir Ayrıntı"
      rightTag="DKAB.6.2.4.c"
      caption={summaryShow ? 'Önemli: İftar duası, orucun farz hükmünü açıklamaz' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        {/* Üst: Dua ifadesi ve soru */}
        <div className="rounded-2xl bg-white border-2 border-amber-400 p-6 shadow-sm">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[15px] font-extrabold mb-2">
            <AlertTriangle className="w-4 h-4" />
            <span>Soru</span>
          </div>
          <div className="text-[20px] font-bold text-teal-800 mb-1">
            “Senin rızan için oruç tuttum.”
          </div>
          <div className="text-[28px] font-black text-slate-900 leading-snug">
            Bu duadan Ramazan orucunun farz olduğu hükmü çıkarılabilir mi?
          </div>
        </div>

        {/* Orta: Cevap veya düşünme alanı */}
        <div className="flex-1 min-h-0 flex flex-col justify-center">
          {!answerShow ? (
            <div className="rounded-2xl bg-amber-50/90 border border-amber-300 p-6 flex flex-col items-center justify-center gap-4 text-center">
              <div className="text-[22px] font-bold text-slate-800">
                Duanın içinde geçen kavramları düşünerek karar ver.
              </div>
              {timerActive && (
                <ThinkTimerPill
                  label="Düşün"
                  secondsLeft={Math.min(4, Math.max(1, Math.ceil(remSec)))}
                  progress={1 - Math.min(1, remSec / 4)}
                />
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
              <div
                className="rounded-2xl bg-rose-50 border-2 border-rose-400 p-5 flex items-center gap-4 transition-all duration-300"
                style={{ opacity: answerShow ? 1 : 0 }}
              >
                <XCircle className="w-10 h-10 text-rose-600 shrink-0" />
                <div>
                  <div className="text-[22px] font-black text-rose-950">Hayır, çıkarılamaz!</div>
                  <div className="text-[18px] font-semibold text-rose-900 mt-1">
                    Dua, farz hükmünü bildirmez.
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl bg-emerald-50 border-2 border-emerald-500 p-5 flex items-center gap-4 transition-all duration-300"
                style={{ opacity: summaryShow ? 1 : 0.7 }}
              >
                <CheckCircle2 className="w-10 h-10 text-emerald-600 shrink-0" />
                <div>
                  <div className="text-[22px] font-black text-emerald-950">Asıl Mesaj</div>
                  <div className="text-[18px] font-semibold text-emerald-900 mt-1">
                    Allah’ın rızası, iman, güven ve şükürdür.
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 13 — GÜNLÜK HAYATTA ŞÜKÜR (data-visualization) */
export function IftarScene13DailyLife(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'kendine bir soru sor', fallbackProgress: 0.08 },
    { phrase: 'Elbette hayır', fallbackProgress: 0.34 },
    { phrase: 'Sağlığımız da bir nimettir', fallbackProgress: 0.48 },
    { phrase: 'Ailemizin huzuru', fallbackProgress: 0.62 },
    { phrase: 'Okulda öğrenme imkânına', fallbackProgress: 0.74 },
    { phrase: 'hatırlamamız gereken bir davranıştır', fallbackProgress: 0.88 },
  ]);

  const expandShow = hasReachedCue(props, 'Elbette hayır', 0.32);
  const healthShow = hasReachedCue(props, 'Sağlığımız da bir nimettir', 0.46);
  const familyShow = hasReachedCue(props, 'Ailemizin huzuru', 0.6);
  const schoolShow = hasReachedCue(props, 'Okulda öğrenme imkânına', 0.72);
  const summaryShow = hasReachedCue(props, 'hatırlamamız gereken bir davranıştır', 0.86);

  useSceneSfx(stage >= 3, props.isPlaying, 'pop', 0.16);

  const lifeCards = [
    { title: 'Sağlık', img: 'ogrenci-arkadaslik.jpg', show: healthShow },
    { title: 'Aile Huzuru', img: 'aile-iftari.jpg', show: familyShow },
    { title: 'Okul ve Arkadaşlık', img: 'okul-sinif.jpg', show: schoolShow },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Hayatımızdaki Nimetler" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-300 bg-white">
          <img src={`${ASSET_BASE}/okul-sinif.jpg`} alt="Okul ve günlük yaşam" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Günlük Hayatta Şükür"
      eyebrow="Günlük Hayatla Bağlantı"
      title="Hayatımızdaki Nimetler"
      rightTag="DKAB.6.2.4.b"
      caption={summaryShow ? 'Şükür, hayatın her alanında hatırlanmalıdır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col gap-4 min-h-0 overflow-hidden">
        {/* Üst soru bandı — t=0'dan itibaren net */}
        <div className="rounded-2xl bg-white border-2 border-teal-600/80 px-6 py-4 flex items-center justify-between gap-4 shrink-0 shadow-sm">
          <div className="text-[22px] font-black text-slate-900">
            Yalnızca soframızdaki yiyecekleri mi düşünmeliyiz?
          </div>
          <div
            className="px-4 py-1.5 rounded-full bg-teal-700 text-white text-[18px] font-extrabold shrink-0 transition-all duration-300"
            style={{ opacity: expandShow ? 1 : 0.25 }}
          >
            Elbette Hayır!
          </div>
        </div>

        {/* Alt: 3 günlük yaşam fotoğraf kartı */}
        <div className="flex-1 min-h-0 grid grid-cols-3 grid-rows-[minmax(0,1fr)] gap-5">
          {lifeCards.map((card, idx) => (
            <div
              key={card.title}
              className="rounded-2xl bg-white border-2 border-amber-300 shadow-sm p-3.5 flex flex-col gap-2.5 min-h-0 overflow-hidden transition-all duration-300"
              style={{
                opacity: idx === 0 ? 1 : card.show ? 1 : 0,
                transform: `translateY(${idx === 0 || card.show ? 0 : 12}px)`,
              }}
            >
              <div className="flex-1 min-h-0 rounded-xl overflow-hidden border border-slate-200 bg-slate-50">
                <img src={`${ASSET_BASE}/${card.img}`} alt={card.title} className="w-full h-full object-cover" />
              </div>
              <div className="text-center text-[22px] font-black text-slate-900 shrink-0 py-0.5">
                {card.title}
              </div>
            </div>
          ))}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 14 — KONU ÖZETİ: DUANIN BEŞ TEMEL MESAJI (process-flow) */
export function IftarScene14Summary(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'samimi niyeti anlatır', fallbackProgress: 0.16 },
    { phrase: 'imanı ifade eder', fallbackProgress: 0.34 },
    { phrase: 'tevekkülü anlatır', fallbackProgress: 0.5 },
    { phrase: 'verdiği nimetleri', fallbackProgress: 0.66 },
    { phrase: 'şükürdür', fallbackProgress: 0.8 },
    { phrase: 'bir araya getirir', fallbackProgress: 0.9 },
  ]);

  const c1 = true;
  const c2 = hasReachedCue(props, 'imanı ifade eder', 0.32);
  const c3 = hasReachedCue(props, 'tevekkülü anlatır', 0.48);
  const c4 = hasReachedCue(props, 'verdiği nimetleri', 0.64);
  const c5 = hasReachedCue(props, 'şükürdür', 0.78);
  const unified = hasReachedCue(props, 'bir araya getirir', 0.88);

  useSceneSfx(stage >= 2, props.isPlaying, 'tick', 0.16);

  const items = [
    { title: 'Niyet', phrase: 'Senin rızan için oruç tuttum', show: c1, color: '#0F766E' },
    { title: 'İman', phrase: 'Sana inandım', show: c2, color: '#0369A1' },
    { title: 'Tevekkül', phrase: 'Sana güvendim', show: c3, color: '#B45309' },
    { title: 'Rızık', phrase: 'Senin rızkınla orucumu açtım', show: c4, color: '#047857' },
    { title: 'Şükür', phrase: 'Nimetlerin değerini bilmek', show: c5, color: '#7C3AED' },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="İftar Duasını Hatırlayalım" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[32px] font-black text-slate-900">Niyet • İman • Tevekkül • Rızık • Şükür</div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Konu Özeti: Beş Temel Mesaj"
      eyebrow="Bütüncül Özet"
      title="İftar Duasını Hatırlayalım"
      rightTag="5 Temel Mesaj"
      caption={unified ? 'İftar duası bu beş temel anlamı bir araya getirir' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-center gap-3 min-h-0 overflow-hidden">
        {items.map((it, idx) => (
          <div
            key={it.title}
            className="rounded-2xl bg-white border-2 px-6 py-3.5 flex items-center justify-between gap-4 shadow-sm transition-all duration-300"
            style={{
              borderColor: it.show ? it.color : '#E2E8F0',
              opacity: it.show ? 1 : 0,
              transform: `translateX(${it.show ? 0 : -16}px)`,
            }}
          >
            <div className="flex items-center gap-4">
              <span
                className="w-9 h-9 rounded-full text-white font-black text-[17px] flex items-center justify-center shrink-0"
                style={{ backgroundColor: it.color }}
              >
                {idx + 1}
              </span>
              <span className="text-[24px] font-black text-slate-900 w-[140px] shrink-0">
                {it.title}
              </span>
              <span className="text-[21px] font-bold text-slate-700">{it.phrase}</span>
            </div>
            {it.show && <CheckCircle2 className="w-6 h-6 shrink-0" style={{ color: it.color }} />}
          </div>
        ))}
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 15 — KONTROL SORUSU 1 (knowledge-challenge) */
export function IftarScene15CheckOne(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Sana güvendim', fallbackProgress: 0.12 },
    { phrase: 'Biraz düşün', fallbackProgress: 0.56 },
    { phrase: 'Doğru cevap B şıkkı', fallbackProgress: 0.74 },
  ]);

  const timerActive = hasReachedCue(props, 'Biraz düşün', 0.56);
  const answerShow = hasReachedCue(props, 'Doğru cevap B şıkkı', 0.74);
  const remSec = cueRemainingSec(props, 'Doğru cevap B şıkkı', 0.74);

  useSceneSfx(stage === 2, props.isPlaying, 'tick', 0.16);
  useSceneSfx(stage >= 3, props.isPlaying, 'victory', 0.2);

  const options = [
    { key: 'A', text: 'Şükür', correct: false },
    { key: 'B', text: 'Tevekkül', correct: true },
    { key: 'C', text: 'Rızık', correct: false },
    { key: 'D', text: 'İman', correct: false },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Kontrol Sorusu 1" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-teal-300 flex items-center justify-center p-6">
          <div className="text-[30px] font-black text-slate-900 text-center">
            Soru 1: “Sana güvendim” ifadesi hangi kavramı anlatır?
          </div>
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 1: Kendini Dene"
      eyebrow="Kontrol Sorusu 1"
      title="Kendini Dene"
      rightTag="DKAB.6.2.4.a"
      caption={answerShow ? 'Tevekkül, Allah’a güvenmek ve O’na dayanmaktır' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] flex flex-col justify-between gap-4 min-h-0 overflow-hidden">
        <div className="rounded-2xl bg-white border-2 border-teal-600 p-5 shadow-sm">
          <div className="text-[26px] font-black text-slate-900">
            İftar duasında geçen “Sana güvendim” ifadesi hangi kavramı anlatır?
          </div>
        </div>

        <div className="grid grid-cols-2 grid-rows-2 gap-4 flex-1 min-h-0">
          {options.map((opt) => {
            const isCorrect = answerShow && opt.correct;
            const isDim = answerShow && !opt.correct;
            return (
              <div
                key={opt.key}
                className="rounded-2xl border-2 px-6 py-4 flex items-center justify-between transition-all duration-300"
                style={{
                  backgroundColor: isCorrect ? '#ECFDF5' : '#FFFFFF',
                  borderColor: isCorrect ? IFTAR_COLORS.success : '#CBD5E1',
                  opacity: isDim ? 0.5 : 1,
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-10 h-10 rounded-full font-black text-[20px] flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: isCorrect ? IFTAR_COLORS.success : '#E2E8F0',
                      color: isCorrect ? '#FFFFFF' : '#0F172A',
                    }}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[24px] font-black text-slate-900">{opt.text}</span>
                </div>
                {isCorrect && <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0" />}
              </div>
            );
          })}
        </div>

        <div className="h-[52px] shrink-0 flex items-center justify-center">
          {timerActive && !answerShow ? (
            <ThinkTimerPill
              label="Düşün"
              secondsLeft={Math.min(4, Math.max(1, Math.ceil(remSec)))}
              progress={1 - Math.min(1, remSec / 4)}
            />
          ) : answerShow ? (
            <div className="px-6 py-2 rounded-full bg-emerald-600 text-white text-[19px] font-extrabold shadow">
              Doğru Cevap: B) Tevekkül
            </div>
          ) : (
            <div className="text-[18px] font-bold text-slate-600">Seçenekleri dikkatlice incele.</div>
          )}
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 16 — KONTROL SORUSU 2 VE KAPANIŞ (knowledge-challenge) */
export function IftarScene16CheckTwoAndClosing(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'Son bir sorumuz var', fallbackProgress: 0.05 },
    { phrase: 'Biraz düşün', fallbackProgress: 0.5 },
    { phrase: 'Doğru cevap C seçeneği', fallbackProgress: 0.68 },
    { phrase: 'daha duyarlı olmamıza', fallbackProgress: 0.78 },
    { phrase: 'nimetler için şükretmeyi', fallbackProgress: 0.88 },
  ]);

  const timerActive = hasReachedCue(props, 'Biraz düşün', 0.5);
  const answerShow = hasReachedCue(props, 'Doğru cevap C seçeneği', 0.68);
  const empathyShow = hasReachedCue(props, 'daha duyarlı olmamıza', 0.78);
  const closingShow = hasReachedCue(props, 'nimetler için şükretmeyi', 0.88);
  const remSec = cueRemainingSec(props, 'Doğru cevap C seçeneği', 0.68);

  useSceneSfx(stage === 2, props.isPlaying, 'tick', 0.16);
  useSceneSfx(stage === 3, props.isPlaying, 'victory', 0.2);

  const options = [
    { key: 'A', text: 'Sahip olduğu nimetleri önemsememeye', correct: false },
    { key: 'B', text: 'Yalnızca kendi ihtiyaçlarını düşünmeye', correct: false },
    { key: 'C', text: 'Nimetlerin değerini bilmeye ve insanlara karşı daha duyarlı olmaya', correct: true },
    { key: 'D', text: 'Başkalarının sahip olduklarını kıskanmaya', correct: false },
  ];

  if (thumbnail) {
    return (
      <VideoStageFrame theme="sosyal" ariaLabel="Öğrendiklerini Yorumla" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl overflow-hidden border border-teal-300 bg-white">
          <img src={`${ASSET_BASE}/iftar-sofrasi.jpg`} alt="İftar duası kapanış" className="w-full h-full object-cover" />
        </div>
      </VideoStageFrame>
    );
  }

  return (
    <VideoStageFrame
      theme="sosyal"
      ariaLabel="Kontrol Sorusu 2 ve Kapanış"
      eyebrow={closingShow ? 'Kapanış' : 'Kontrol Sorusu 2'}
      title={closingShow ? 'İftar Duası: İman, Tevekkül ve Şükür' : 'Öğrendiklerini Yorumla'}
      rightTag="İman – Güven – Şükür"
      caption={closingShow ? 'İftar Duası: İman, Tevekkül ve Şükür • Ders Takip' : undefined}
    >
      <div className="absolute left-[56px] right-[56px] top-[128px] bottom-[144px] min-h-0 overflow-hidden">
        {!closingShow ? (
          <div className="w-full h-full flex flex-col justify-between gap-3 min-h-0">
            <div className="rounded-2xl bg-white border-2 border-teal-600 px-5 py-3.5 shadow-sm">
              <div className="text-[22px] font-black text-slate-900 leading-snug">
                Bir insanın iftar öncesinde dua edip şükretmesi günlük yaşamında hangi davranışı geliştirmesine yardımcı olabilir?
              </div>
            </div>

            <div className="grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-4 flex-1 min-h-0">
              <div className="col-span-8 flex flex-col justify-center gap-2.5 min-h-0">
                {options.map((opt) => {
                  const isCorrect = answerShow && opt.correct;
                  const isDim = answerShow && !opt.correct;
                  return (
                    <div
                      key={opt.key}
                      className="rounded-xl border-2 px-4 py-2.5 flex items-center justify-between gap-3 transition-all duration-300"
                      style={{
                        backgroundColor: isCorrect ? '#ECFDF5' : '#FFFFFF',
                        borderColor: isCorrect ? IFTAR_COLORS.success : '#CBD5E1',
                        opacity: isDim ? 0.5 : 1,
                      }}
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className="w-8 h-8 rounded-full font-black text-[17px] flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: isCorrect ? IFTAR_COLORS.success : '#E2E8F0',
                            color: isCorrect ? '#FFFFFF' : '#0F172A',
                          }}
                        >
                          {opt.key}
                        </span>
                        <span className="text-[19px] font-bold text-slate-900 leading-snug">
                          {opt.text}
                        </span>
                      </div>
                      {isCorrect && <CheckCircle2 className="w-6 h-6 text-emerald-600 shrink-0" />}
                    </div>
                  );
                })}
              </div>

              <div className="col-span-4 relative rounded-2xl overflow-hidden border border-amber-300 bg-white min-h-0">
                <img
                  src={`${ASSET_BASE}/${empathyShow ? 'ogrenci-arkadaslik.jpg' : 'nimetler.jpg'}`}
                  alt={empathyShow ? 'Arkadaşlarıyla dayanışma içindeki öğrenciler' : 'Sofradaki nimetler'}
                  className="w-full h-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 rounded-xl bg-white/95 px-3 py-2 border border-slate-200 text-[15px] font-bold text-slate-900 text-center">
                  {empathyShow ? 'Duyarlılık ve Paylaşım' : 'Nimetlerin Kıymetini Bilmek'}
                </div>
              </div>
            </div>

            <div className="h-[50px] shrink-0 flex items-center justify-center">
              {timerActive && !answerShow ? (
                <ThinkTimerPill
                  label="Düşün"
                  secondsLeft={Math.min(5, Math.max(1, Math.ceil(remSec)))}
                  progress={1 - Math.min(1, remSec / 5)}
                />
              ) : answerShow ? (
                <div className="px-6 py-1.5 rounded-full bg-emerald-600 text-white text-[18px] font-extrabold shadow">
                  Doğru Cevap: C) Nimetlerin değerini bilmeye ve duyarlı olmaya
                </div>
              ) : (
                <div className="text-[18px] font-bold text-slate-600">Soruyu oku ve düşün.</div>
              )}
            </div>
          </div>
        ) : (
          <div className="w-full h-full relative rounded-2xl overflow-hidden border-2 border-amber-400 shadow-lg bg-white">
            <img
              src={`${ASSET_BASE}/iftar-sofrasi.jpg`}
              alt="İftar sofrası kapanış"
              className="w-full h-full object-cover"
              style={{ transform: `scale(${r2(lerp(1.08, 1.0, 0.8))})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 rounded-2xl bg-white/95 px-6 py-4 flex items-center justify-between gap-4 shadow-xl border-l-4 border-teal-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-teal-700 text-white flex items-center justify-center shrink-0">
                  <HeartHandshake className="w-7 h-7" />
                </div>
                <div>
                  <div className="text-[14px] font-extrabold uppercase tracking-[0.12em] text-teal-800">
                    İman – Güven – Şükür
                  </div>
                  <div className="text-[26px] font-black text-slate-900">
                    İftar Duası: İman, Tevekkül ve Şükür
                  </div>
                </div>
              </div>
              <div className="px-4 py-2 rounded-xl bg-amber-100 border border-amber-300 text-amber-950 font-black text-[18px] flex items-center gap-2 shrink-0">
                <Award className="w-5 h-5 text-amber-700" />
                <span>Ders Takip</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </VideoStageFrame>
  );
}
