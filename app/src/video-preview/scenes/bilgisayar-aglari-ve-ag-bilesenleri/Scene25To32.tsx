'use client';

import React from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Cpu,
  Laptop,
  Leaf,
  Lightbulb,
  Package,
  Power,
  Printer,
  Router,
  Server,
  ShieldAlert,
  Tablet,
  Wifi,
  XCircle,
} from 'lucide-react';
import {
  cueProgress,
  cueRemainingSec,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, NetStage, PhotoCard, r2, ThinkTimerPill, useNetSfx } from './shared';

/** SAHNE 25 — BİLGİYİ TOPLAMA VE DOĞRULAMA (interface-simulation) */
export function NetScene25Verification(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'her bilgi doğru değildir', fallbackProgress: 0.28 },
    { phrase: 'mutlaka internet gerektiği', fallbackProgress: 0.48 },
    { phrase: 'yerel ağ kurabilir', fallbackProgress: 0.68 },
    { phrase: 'hiçbir donanım kullanılmadığı', fallbackProgress: 0.85 },
  ]);

  const fact1T = easeOutCubic(cueProgress(props, 'yerel ağ kurabilir', 0.6, 0.78, 0.6));
  const claim2T = easeOutCubic(cueProgress(props, 'hiçbir donanım kullanılmadığı', 0.76, 0.94, 0.65));
  useNetSfx(stage === 2 || stage === 3, props.isPlaying, 'wrong', 0.16);

  return (
    <NetStage
      ariaLabel="Bilgiyi Toplama ve Doğrulama"
      eyebrow="BTY.5.3.1 • Bilgi Doğrulama"
      title="İnternetteki Her Bilgi Doğru mu?"
      tag="Bilgiyi Araştır, Karşılaştır, Doğrula"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Claim 1 */}
        <div className="min-h-0 rounded-2xl bg-white border-2 border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-[15px] font-bold">
              İddia 1 • Sorgula
            </span>
            <h3 className="text-[23px] font-extrabold text-slate-900 mt-3">
              &ldquo;Bilgisayar ağı kurmak için mutlaka internet gerekir.&rdquo;
            </h3>
          </div>

          <div
            className="rounded-2xl p-5 border-2 transition-colors"
            style={{
              backgroundColor: stage >= 2 ? '#ECFDF5' : '#FFF1F2',
              borderColor: stage >= 2 ? '#059669' : '#FDA4AF',
              opacity: r2(fact1T),
              transform: `translateY(${r2(lerp(12, 0, fact1T))}px)`,
            }}
          >
            <div className="flex items-center gap-2.5 text-[19px] font-extrabold text-slate-900 mb-2">
              {stage >= 2 ? (
                <CheckCircle2 className="w-6 h-6 text-emerald-700" />
              ) : (
                <XCircle className="w-6 h-6 text-rose-600" />
              )}
              <span>{stage >= 2 ? 'Doğrulanmış Gerçek' : 'Yanlış İddia'}</span>
            </div>
            <p className="text-[18px] font-semibold text-slate-700">
              İnternet olmadan da bilgisayarlar yerel ağ (LAN) kurup dosya ve yazıcı paylaşabilir.
            </p>
          </div>
        </div>

        {/* Claim 2 */}
        <div
          className="min-h-0 rounded-2xl bg-white border-2 border-slate-200 p-5 flex flex-col justify-between shadow-sm gap-3"
          style={{
            opacity: r2(claim2T),
            transform: `translateY(${r2(lerp(16, 0, claim2T))}px)`,
          }}
        >
          <div>
            <span className="px-3.5 py-1 rounded-full bg-rose-100 text-rose-900 text-[15px] font-bold">
              İddia 2 • Kanıtla Çürüt
            </span>
            <h3 className="text-[23px] font-extrabold text-slate-900 mt-3">
              &ldquo;Kablosuz ağlarda hiçbir donanım kullanılmaz.&rdquo;
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-3 flex-1 min-h-0">
            <PhotoCard
              src={`${ASSET_BASE}/modem-router.jpg`}
              alt="Modem donanımı"
              label="Modem"
            />
            <PhotoCard
              src={`${ASSET_BASE}/wireless-adapter.jpg`}
              alt="Kablosuz ağ adaptörü"
              label="Wi-Fi Adaptörü"
            />
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-2.5 text-[17px] font-bold text-amber-950 text-center">
            Yanlış! Kablosuz ağlarda da modem ve kablosuz ağ adaptörleri çalışır.
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 26 — BİLGİLERDEN ÇIKARIM YAPMAK (process-flow) */
export function NetScene26Inference(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'çıkarım yapmak denir', fallbackProgress: 0.28 },
    { phrase: 'modemin durum ışıklarına', fallbackProgress: 0.48 },
    { phrase: 'bağlantı hattında veya cihazda', fallbackProgress: 0.68 },
    { phrase: 'sunucu yoğunluğunu', fallbackProgress: 0.86 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'modemin durum ışıklarına', 0.4, 0.72, 0.9));
  const step1T = easeOutCubic(cueProgress(props, 'modemin durum ışıklarına', 0.42, 0.62, 0.65));
  const step2T = easeOutCubic(cueProgress(props, 'bağlantı hattında veya cihazda', 0.62, 0.8, 0.65));
  const step3T = easeOutCubic(cueProgress(props, 'sunucu yoğunluğunu', 0.8, 0.96, 0.65));
  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Bilgilerden Çıkarım Yapmak"
      eyebrow="BTY.5.3.1 • Mantıksal Çıkarım"
      title="Bilgiler Bize Ne Söyler?"
      tag="Bilgi + Mantık = Çıkarım"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={`${ASSET_BASE}/modem-router.jpg`}
          alt="Modem durum ışıkları incelemesi"
          label="Modem Durum Işıkları"
          sublabel={stage >= 2 ? 'Işıklar Sönük!' : 'İnceleniyor'}
          className="col-span-5"
          imgStyle={{ transform: `scale(${r2(lerp(1.0, 1.18, zoomT))})` }}
        />

        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center gap-3">
            <Lightbulb className="w-8 h-8 text-amber-600" />
            <span className="text-[24px] font-extrabold text-slate-900">Adım Adım Çıkarım</span>
          </div>

          <div className="flex flex-col gap-3 my-auto">
            <div
              className="rounded-xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3"
              style={{
                opacity: r2(step1T),
                transform: `translateY(${r2(lerp(10, 0, step1T))}px)`,
              }}
            >
              <AlertCircle className="w-6 h-6 text-sky-700 shrink-0" />
              <span className="text-[18px] font-bold text-slate-900">
                1. Evde internet kesildiğinde önce modem ışıklarına bakarız.
              </span>
            </div>
            <div
              className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3"
              style={{
                opacity: r2(step2T),
                transform: `translateY(${r2(lerp(10, 0, step2T))}px)`,
              }}
            >
              <ShieldAlert className="w-6 h-6 text-amber-700 shrink-0" />
              <span className="text-[18px] font-bold text-slate-900">
                2. Işıklar sönükse sorun bağlantı hattında veya modemde olabilir.
              </span>
            </div>
            <div
              className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-center gap-3"
              style={{
                opacity: r2(step3T),
                transform: `translateY(${r2(lerp(10, 0, step3T))}px)`,
              }}
            >
              <Server className="w-6 h-6 text-emerald-700 shrink-0" />
              <span className="text-[18px] font-bold text-slate-900">
                3. Veri yavaşladığında ağ kartı, kablo ve sunucu yoğunluğunu da değerlendiririz.
              </span>
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 27 — GENEL KONU ÖZETİ (data-visualization) */
export function NetScene27Summary(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Ethernet kartı', fallbackProgress: 0.22 },
    { phrase: 'Sunucu hizmet sunar', fallbackProgress: 0.38 },
    { phrase: 'Modem sinyalleri dönüştürür', fallbackProgress: 0.54 },
    { phrase: 'küçük paketlere ayrılarak', fallbackProgress: 0.68 },
    { phrase: 'ağ trafiği gecikmeye', fallbackProgress: 0.82 },
    { phrase: 'karbon ayak izini', fallbackProgress: 0.92 },
  ]);

  const items = [
    { title: 'Bilgisayar Ağı', desc: 'Cihazları veri ve kaynak için bağlar', icon: Wifi },
    { title: 'Ethernet Kartı', desc: 'Bilgisayarın ağa bağlantı kapısıdır', icon: Cpu },
    { title: 'Sunucu & İstemci', desc: 'Sunucu hizmet sunar, istemci ister', icon: Server },
    { title: 'Modem', desc: 'Sinyalleri dijital forma dönüştürür', icon: Router },
    { title: 'Veri Paketleri', desc: 'Parçalanır, yönlendirilir, birleşir', icon: Package },
    { title: 'Trafik & Karbon İz', desc: 'Yoğunluk gecikme, enerji ayak izi üretir', icon: Leaf },
  ];

  return (
    <NetStage
      ariaLabel="Genel Konu Özeti"
      eyebrow="Bütüncül Özet"
      title="Öğrendiklerimizi Birleştirelim"
      tag="Bağlantı • Paylaşım • İletim • Çevre"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-3 grid-rows-2 gap-5 min-h-0 overflow-hidden">
        {items.map((item, idx) => {
          const active = stage >= idx;
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm transition-all duration-300"
              style={{
                borderColor: active ? '#0284C7' : '#CBD5E1',
                backgroundColor: active ? '#FFFFFF' : '#F8FAFC',
                opacity: active ? 1 : 0,
                transform: `translateY(${active ? 0 : 12}px)`,
              }}
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-xl bg-sky-50 border border-sky-200 flex items-center justify-center">
                  <Icon className="w-7 h-7 text-sky-700" />
                </div>
                <span className="text-[16px] font-black text-sky-700">0{idx + 1}</span>
              </div>
              <div>
                <h3 className="text-[22px] font-extrabold text-slate-900">{item.title}</h3>
                <p className="text-[18px] font-medium text-slate-700 mt-1">{item.desc}</p>
              </div>
            </div>
          );
        })}
      </div>
    </NetStage>
  );
}

/** SAHNE 28 — KONTROL SORUSU 1 (knowledge-challenge) */
export function NetScene28Quiz1(props: PreviewSceneProps) {
  const answerShown = hasReachedCue(props, 'Doğru cevap B', 0.68);
  const thinkStart = hasReachedCue(props, 'Biraz düşün', 0.5);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap B', 0.68);

  useNetSfx(answerShown, props.isPlaying, 'correct', 0.22);

  const options = [
    { key: 'A', text: 'Yalnızca bir bilgisayar', correct: false },
    { key: 'B', text: 'En az iki bilgisayarın birbirine bağlanması', correct: true },
    { key: 'C', text: 'Mutlaka internet bağlantısı', correct: false },
  ];

  return (
    <NetStage
      ariaLabel="Kontrol Sorusu 1"
      eyebrow="Çözümlü Kontrol Sorusu • 1"
      title="Bilgisayar Ağı Nasıl Oluşur?"
      tag="Soru 1 / 4"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[26px] font-extrabold text-slate-900">
            Bir bilgisayar ağı oluşturmak için aşağıdakilerden hangisi gereklidir?
          </h3>
          <ThinkTimerPill active={thinkStart && !answerShown} remainingSec={remainingSec} />
        </div>

        <div className="grid grid-cols-1 gap-4 my-auto">
          {options.map((opt) => {
            const isCorrect = answerShown && opt.correct;
            return (
              <div
                key={opt.key}
                className="rounded-2xl border-2 px-6 py-4 flex items-center justify-between transition-colors"
                style={{
                  backgroundColor: isCorrect ? '#ECFDF5' : '#F8FAFC',
                  borderColor: isCorrect ? '#059669' : '#CBD5E1',
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-[20px]"
                    style={{
                      backgroundColor: isCorrect ? '#059669' : '#0284C7',
                      color: '#FFFFFF',
                    }}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[22px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {isCorrect && <CheckCircle2 className="w-8 h-8 text-emerald-600" />}
              </div>
            );
          })}
        </div>

        {answerShown && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-[19px] font-bold text-emerald-950">
            Doğru cevap B: Bilgisayar ağı, en az iki bilgisayarın veri ve kaynak paylaşmak için bağlanmasıyla oluşur.
          </div>
        )}
      </div>
    </NetStage>
  );
}

/** SAHNE 29 — KONTROL SORUSU 2 (interface-simulation) */
export function NetScene29Quiz2(props: PreviewSceneProps) {
  const answerShown = hasReachedCue(props, 'Doğru cevap istemcidir', 0.58);
  const thinkStart = hasReachedCue(props, 'Biraz düşün', 0.4);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap istemcidir', 0.58);

  useNetSfx(answerShown, props.isPlaying, 'correct', 0.22);

  return (
    <NetStage
      ariaLabel="Kontrol Sorusu 2"
      eyebrow="Çözümlü Kontrol Sorusu • 2"
      title="Sunucu ve İstemciyi Ayırt Et"
      tag="Soru 2 / 4"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[25px] font-extrabold text-slate-900">
            Bir öğrenci tabletinden internet sitesini açıyor. Tablet sunucu mudur, istemci midir?
          </h3>
          <ThinkTimerPill active={thinkStart && !answerShown} remainingSec={remainingSec} />
        </div>

        <div className="flex items-center justify-around gap-8 my-auto">
          <div
            className="w-[330px] rounded-2xl border-2 p-6 flex flex-col items-center gap-3"
            style={{
              backgroundColor: answerShown ? '#ECFDF5' : '#F8FAFC',
              borderColor: answerShown ? '#059669' : '#CBD5E1',
            }}
          >
            <Tablet className="w-16 h-16 text-emerald-700" />
            <div className="text-[24px] font-extrabold text-slate-900">Tablet</div>
            {answerShown && (
              <span className="px-4 py-1.5 rounded-full bg-emerald-600 text-white text-[18px] font-extrabold">
                İSTEMCİ (Hizmet İster)
              </span>
            )}
          </div>

          <div className="flex flex-col items-center gap-2">
            <span className="text-[17px] font-bold text-sky-800">İstek →</span>
            <div className="w-32 h-2 bg-sky-500 rounded-full" />
            <span className="text-[17px] font-bold text-emerald-800">← Yanıt</span>
          </div>

          <div className="w-[330px] rounded-2xl bg-sky-50 border-2 border-sky-200 p-6 flex flex-col items-center gap-3">
            <Server className="w-16 h-16 text-sky-700" />
            <div className="text-[24px] font-extrabold text-slate-900">Sunucu</div>
            <span className="px-4 py-1.5 rounded-full bg-sky-100 text-sky-900 text-[17px] font-bold">
              Hizmet Sağlar
            </span>
          </div>
        </div>

        {answerShown && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-[19px] font-bold text-emerald-950 text-center">
            Doğru cevap: Tablet istemcidir; sunucudan bilgi ve hizmet talep eder.
          </div>
        )}
      </div>
    </NetStage>
  );
}

/** SAHNE 30 — KONTROL SORUSU 3 (spatial-transformation) */
export function NetScene30Quiz3(props: PreviewSceneProps) {
  const answerShown = hasReachedCue(props, 'Doğru cevap B', 0.73);
  const thinkStart = hasReachedCue(props, 'Düşünmek için', 0.56);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap B', 0.73);

  useNetSfx(answerShown, props.isPlaying, 'correct', 0.22);

  const options = [
    { key: 'A', text: 'Tek parça hâlinde', correct: false },
    { key: 'B', text: 'Küçük ve adreslenmiş veri paketleri hâlinde', correct: true },
    { key: 'C', text: 'Yalnızca resimlere dönüştürülerek', correct: false },
  ];

  return (
    <NetStage
      ariaLabel="Kontrol Sorusu 3"
      eyebrow="Çözümlü Kontrol Sorusu • 3"
      title="Veri Paketleri Nasıl Çalışır?"
      tag="Soru 3 / 4"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[26px] font-extrabold text-slate-900">
            Büyük bir dosya ağ üzerinden nasıl taşınır?
          </h3>
          <ThinkTimerPill active={thinkStart && !answerShown} remainingSec={remainingSec} />
        </div>

        <div className="grid grid-cols-1 gap-4 my-auto">
          {options.map((opt) => {
            const isCorrect = answerShown && opt.correct;
            return (
              <div
                key={opt.key}
                className="rounded-2xl border-2 px-6 py-4 flex items-center justify-between transition-colors"
                style={{
                  backgroundColor: isCorrect ? '#ECFDF5' : '#F8FAFC',
                  borderColor: isCorrect ? '#059669' : '#CBD5E1',
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-[20px]"
                    style={{
                      backgroundColor: isCorrect ? '#059669' : '#0284C7',
                      color: '#FFFFFF',
                    }}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[22px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {isCorrect && <CheckCircle2 className="w-8 h-8 text-emerald-600" />}
              </div>
            );
          })}
        </div>

        {answerShown && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-[19px] font-bold text-emerald-950">
            Doğru cevap B: Dosya küçük paketlere ayrılır ve hedefte sıra numaralarına göre birleştirilir.
          </div>
        )}
      </div>
    </NetStage>
  );
}

/** SAHNE 31 — KONTROL SORUSU 4 (before-after) */
export function NetScene31Quiz4(props: PreviewSceneProps) {
  const answerShown = hasReachedCue(props, 'Doğru cevap B', 0.72);
  const thinkStart = hasReachedCue(props, 'Biraz düşün', 0.56);
  const remainingSec = cueRemainingSec(props, 'Doğru cevap B', 0.72);

  useNetSfx(answerShown, props.isPlaying, 'correct', 0.22);

  const options = [
    { key: 'A', text: 'Videoyu açık bırakmalısın', correct: false },
    { key: 'B', text: 'Videoyu kapatmalısın', correct: true },
    { key: 'C', text: 'Daha fazla video açmalısın', correct: false },
  ];

  return (
    <NetStage
      ariaLabel="Kontrol Sorusu 4"
      eyebrow="Çözümlü Kontrol Sorusu • 4"
      title="Çevre İçin Hangisi Daha Doğru?"
      tag="Soru 4 / 4"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between gap-4">
          <h3 className="text-[24px] font-extrabold text-slate-900">
            Kullanmadığın yüksek çözünürlüklü bir video arka planda açık kalmış. Ne yapmalısın?
          </h3>
          <ThinkTimerPill active={thinkStart && !answerShown} remainingSec={remainingSec} />
        </div>

        <div className="grid grid-cols-1 gap-4 my-auto">
          {options.map((opt) => {
            const isCorrect = answerShown && opt.correct;
            return (
              <div
                key={opt.key}
                className="rounded-2xl border-2 px-6 py-4 flex items-center justify-between transition-colors"
                style={{
                  backgroundColor: isCorrect ? '#ECFDF5' : '#F8FAFC',
                  borderColor: isCorrect ? '#059669' : '#CBD5E1',
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="w-11 h-11 rounded-xl flex items-center justify-center font-black text-[20px]"
                    style={{
                      backgroundColor: isCorrect ? '#059669' : '#0284C7',
                      color: '#FFFFFF',
                    }}
                  >
                    {opt.key}
                  </span>
                  <span className="text-[22px] font-bold text-slate-900">{opt.text}</span>
                </div>
                {isCorrect && (
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-[17px]">
                    <Power className="w-6 h-6" />
                    <span>Video Kapatıldı</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {answerShown && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-[19px] font-bold text-emerald-950">
            Doğru cevap B: Kullanılmayan videoları kapatmak gereksiz veri aktarımını ve enerji tüketimini azaltır.
          </div>
        )}
      </div>
    </NetStage>
  );
}

/** SAHNE 32 — KAPANIŞ ETKİNLİĞİ (knowledge-challenge) */
export function NetScene32FinalActivity(props: PreviewSceneProps) {
  const answerShown = hasReachedCue(props, 'aynı ağa bağlayabiliriz', 0.61);
  const thinkStart = hasReachedCue(props, 'Biraz düşün', 0.42);
  const remainingSec = cueRemainingSec(props, 'aynı ağa bağlayabiliriz', 0.61);

  const linkT = easeOutCubic(cueProgress(props, 'aynı ağa bağlayabiliriz', 0.6, 0.92, 1.0));
  useNetSfx(answerShown, props.isPlaying, 'correct', 0.22);

  return (
    <NetStage
      ariaLabel="Kapanış Etkinliği"
      eyebrow="Kapanış Etkinliği • Günlük Hayattan Çıkarım"
      title="Bir Okulda Tek Yazıcı Yeterli mi?"
      tag="Tek Yazıcı • Ortak Ağ • Tasarruf"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={`${ASSET_BASE}/computer-laboratory.jpg`}
          alt="Okul bilgisayar laboratuvarı"
          label="Okul Bilgisayar Laboratuvarı"
          sublabel="Çoklu Bilgisayar"
          className="col-span-5"
        />

        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-[22px] font-extrabold text-slate-900">
              Bütün bilgisayarlar tek yazıcıdan nasıl çıktı alabilir?
            </h3>
            <ThinkTimerPill active={thinkStart && !answerShown} remainingSec={remainingSec} />
          </div>

          <div className="flex items-center justify-between gap-4 my-auto px-3">
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="px-4 py-2 rounded-xl bg-sky-50 border border-sky-200 flex items-center gap-2.5"
                >
                  <Laptop className="w-6 h-6 text-sky-700" />
                  <span className="text-[17px] font-bold text-slate-900">PC {n}</span>
                </div>
              ))}
            </div>

            <svg viewBox="0 0 180 160" className="w-[170px] h-[160px] shrink-0">
              <line
                x1="10"
                y1="25"
                x2="170"
                y2="80"
                stroke={answerShown ? '#059669' : '#CBD5E1'}
                strokeWidth="4"
                strokeDasharray="180"
                strokeDashoffset={r2(answerShown ? lerp(180, 0, linkT) : 180)}
              />
              <line
                x1="10"
                y1="80"
                x2="170"
                y2="80"
                stroke={answerShown ? '#059669' : '#CBD5E1'}
                strokeWidth="4"
                strokeDasharray="160"
                strokeDashoffset={r2(answerShown ? lerp(160, 0, linkT) : 160)}
              />
              <line
                x1="10"
                y1="135"
                x2="170"
                y2="80"
                stroke={answerShown ? '#059669' : '#CBD5E1'}
                strokeWidth="4"
                strokeDasharray="180"
                strokeDashoffset={r2(answerShown ? lerp(180, 0, linkT) : 180)}
              />
            </svg>

            <div
              className="w-[180px] rounded-2xl border-2 p-5 flex flex-col items-center gap-2"
              style={{
                backgroundColor: answerShown ? '#ECFDF5' : '#F8FAFC',
                borderColor: answerShown ? '#059669' : '#CBD5E1',
              }}
            >
              <Printer className="w-12 h-12 text-emerald-700" />
              <span className="text-[18px] font-extrabold text-slate-900">Ortak Yazıcı</span>
            </div>
          </div>

          {answerShown ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-300 px-5 py-3 text-[18px] font-bold text-emerald-950">
              Çözüm: Bilgisayarları ve yazıcıyı aynı ağa bağlayarak maliyet ve yer tasarrufu sağlarız.
            </div>
          ) : (
            <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-3 text-[18px] font-semibold text-slate-600 text-center">
              Sence nasıl bir çözüm uygulanabilir?
            </div>
          )}
        </div>
      </div>
    </NetStage>
  );
}
