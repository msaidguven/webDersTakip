'use client';

import React from 'react';
import {
  ArrowRight,
  CheckCircle2,
  CloudRain,
  FileText,
  Globe,
  Laptop,
  Mail,
  MessageSquare,
  Printer,
  Send,
  Smartphone,
  Tablet,
  Usb,
  Wind,
  Zap,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, NetStage, PhotoCard, r2, useNetSfx } from './shared';

/** SAHNE 01 — AÇILIŞ: BİR MESAJ NASIL BU KADAR HIZLI ULAŞIR? (before-after + Cold Open) */
export function NetScene01Opening(props: PreviewSceneProps) {
  const { thumbnail } = props;

  const { stage } = cueStage(props, [
    { phrase: 'dünyanın başka bir ucuna', fallbackProgress: 0.24 },
    { phrase: 'günler sürebiliyordu', fallbackProgress: 0.48 },
    { phrase: 'saniyeler içinde', fallbackProgress: 0.72 },
    { phrase: 'görünmeyen yolculuğun', fallbackProgress: 0.88 },
  ]);

  const sendT = easeOutCubic(cueProgress(props, 'mesaj gönderdin', 0.04, 0.26, 0.7));
  const letterT = easeInOutCubic(cueProgress(props, 'günler sürebiliyordu', 0.38, 0.65, 1.1));
  const digitalT = easeInOutCubic(cueProgress(props, 'saniyeler içinde', 0.66, 0.92, 1.0));
  const titleBandShow = hasReachedCue(props, 'görünmeyen yolculuğun', 0.85);

  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);
  useNetSfx(stage >= 2, props.isPlaying, 'whoosh', 0.2);

  if (thumbnail) {
    return (
      <NetStage ariaLabel="Bir Mesajın Yolculuğu" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center gap-10 p-8">
          <Laptop className="w-20 h-20 text-sky-600" />
          <div className="flex-1 h-2 bg-sky-100 rounded-full relative overflow-hidden">
            <div className="absolute inset-y-0 left-0 w-2/3 bg-sky-600 rounded-full" />
          </div>
          <Globe className="w-20 h-20 text-emerald-600" />
        </div>
      </NetStage>
    );
  }

  return (
    <NetStage
      ariaLabel="Bir Mesaj Nasıl Bu Kadar Hızlı Ulaşır?"
      eyebrow="5. Sınıf • Bilişim Teknolojileri ve Yazılım"
      title="Bir Mesaj Nasıl Bu Kadar Hızlı Ulaşır?"
      tag="BTY.5.3.1 • 14. Hafta"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-5">
        {/* Top split comparison stage (fully visible at t=0!) */}
        <div className="flex-1 min-h-0 grid grid-cols-12 gap-6 items-stretch overflow-hidden">
          {/* Left: Sender device + message bubble */}
          <div className="col-span-4 rounded-2xl bg-white border-2 border-sky-200 shadow-sm p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-sky-50 text-sky-800 text-[16px] font-bold border border-sky-200">
                Gönderici Cihaz
              </span>
              <Laptop className="w-8 h-8 text-sky-600" />
            </div>
            <div className="my-auto rounded-2xl bg-sky-600 text-white p-5 shadow-md">
              <div className="flex items-center gap-2 text-[16px] font-semibold text-sky-100 mb-1">
                <Send className="w-4 h-4" />
                <span>Yeni Mesaj</span>
              </div>
              <p className="text-[22px] font-bold leading-snug">
                Merhaba! Proje dosyasını gönderdim.
              </p>
            </div>
            <div className="flex items-center justify-between text-[17px] font-semibold text-slate-600">
              <span>Durum:</span>
              <span className={sendT > 0.5 ? 'text-emerald-700 font-bold' : 'text-sky-700 font-bold'}>
                {stage >= 2 ? 'Ağ üzerinden iletildi' : 'Gönderiliyor...'}
              </span>
            </div>
          </div>

          {/* Center: Visual Transformation from slow physical letter to fast light packets */}
          <div className="col-span-4 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-center gap-6">
            {/* Past: Slow physical letter */}
            <div
              className="rounded-xl p-4 border transition-colors"
              style={{
                backgroundColor: stage === 1 ? '#FFFBEB' : '#F8FAFC',
                borderColor: stage === 1 ? '#F59E0B' : '#E2E8F0',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[18px] font-bold text-amber-900">Eskiden: Mektup</span>
                <span className="text-[16px] font-bold text-amber-700">Günler</span>
              </div>
              <div className="relative h-10 rounded-full bg-amber-100/80 border border-amber-200 overflow-hidden flex items-center px-2">
                <div
                  className="w-8 h-8 rounded-full bg-amber-500 text-white flex items-center justify-center shadow"
                  style={{ transform: `translateX(${r2(lerp(0, 230, letterT))}px)` }}
                >
                  <Mail className="w-4 h-4" />
                </div>
              </div>
            </div>

            {/* Today: Fast digital packets */}
            <div
              className="rounded-xl p-4 border transition-colors"
              style={{
                backgroundColor: stage >= 2 ? '#E0F2FE' : '#F8FAFC',
                borderColor: stage >= 2 ? '#0284C7' : '#E2E8F0',
              }}
            >
              <div className="flex items-center justify-between mb-3">
                <span className="text-[18px] font-bold text-sky-950">Bugün: Bilgisayar Ağı</span>
                <span className="text-[16px] font-bold text-emerald-700">Saniyeler</span>
              </div>
              <div className="relative h-10 rounded-full bg-white border border-sky-200 overflow-hidden flex items-center px-2">
                <div
                  className="h-2 rounded-full bg-sky-500"
                  style={{ width: `${r2(lerp(18, 100, digitalT))}%` }}
                />
                {[0, 0.25, 0.5].map((offset, idx) => {
                  const p = clamp01(digitalT * 1.4 - offset);
                  return (
                    <div
                      key={idx}
                      className="absolute w-4 h-4 rounded-full bg-emerald-500 border-2 border-white shadow"
                      style={{ left: `${r2(lerp(6, 88, p))}%` }}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Receiver across the world */}
          <div className="col-span-4 rounded-2xl bg-white border-2 border-emerald-200 shadow-sm p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <span className="px-3.5 py-1 rounded-full bg-emerald-50 text-emerald-800 text-[16px] font-bold border border-emerald-200">
                Alıcı Cihaz
              </span>
              <Globe className="w-8 h-8 text-emerald-600" />
            </div>
            <div className="my-auto rounded-2xl bg-emerald-50 border border-emerald-200 p-5">
              <div className="flex items-center gap-2 text-[17px] font-bold text-emerald-800 mb-2">
                <CheckCircle2 className="w-5 h-5" />
                <span>{stage >= 2 ? 'Mesaj Ulaştı!' : 'Alıcı Bekliyor'}</span>
              </div>
              <p className="text-[20px] font-semibold text-slate-800">
                {stage >= 2
                  ? 'Dünyanın diğer ucundan saniyeler içinde teslim alındı.'
                  : 'Bilgi ağ üzerinden yola çıkmaya hazır.'}
              </p>
            </div>
            <div className="text-[17px] font-semibold text-slate-600">
              Konu: <span className="text-slate-900 font-bold">Bir Mesajın Yolculuğu</span>
            </div>
          </div>
        </div>

        {/* Lower-third topic band */}
        <div
          className="shrink-0 rounded-xl bg-white border border-sky-200 px-6 py-3 flex items-center justify-between shadow-sm transition-all"
          style={{
            opacity: titleBandShow ? 1 : 0.88,
            transform: `translateY(${r2(titleBandShow ? 0 : 4)}px)`,
          }}
        >
          <span className="text-[22px] font-extrabold text-slate-900">Bir Mesajın Yolculuğu</span>
          <span className="text-[18px] font-bold text-sky-700">Bilgisayar Ağları ve Ağ Bileşenleri</span>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 02 — DUMANLA HABERLEŞME (macro-focus + weather overlay) */
export function NetScene02Smoke(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'uzaktan görülebiliyordu', fallbackProgress: 0.35 },
    { phrase: 'yağmur', fallbackProgress: 0.65 },
    { phrase: 'rüzgâr ve sis', fallbackProgress: 0.82 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'duman işaretlerinden', 0.05, 0.38, 1.0));
  const pullT = easeInOutCubic(cueProgress(props, 'uzaktan görülebiliyordu', 0.38, 0.62, 0.8));
  const windT = easeInOutCubic(cueProgress(props, 'rüzgâr ve sis', 0.66, 0.96, 1.0));

  const camScale = lerp(1.02, 1.18, zoomT) - pullT * 0.12;
  const smokeDriftX = lerp(0, 150, windT);
  const smokeOpacity = lerp(0.85, 0.28, windT);
  const clearCardT = easeOutCubic(cueProgress(props, 'uzaktan görülebiliyordu', 0.3, 0.55, 0.7));
  const weatherCardT = easeOutCubic(cueProgress(props, 'yağmur', 0.6, 0.85, 0.7));

  useNetSfx(stage === 2, props.isPlaying, 'soft-alert', 0.16);

  return (
    <NetStage
      ariaLabel="Dumanla Haberleşme"
      eyebrow="Tarihsel İletişim • 1. Durak"
      title="İlk Haberleşme Yöntemlerinden Biri"
      tag="Dumanla Haberleşme"
      caption="Hava koşulları (yağmur, rüzgâr, sis) dumanla haberleşmeyi zorlaştırıyordu."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 min-h-0 overflow-hidden">
        {/* Left: Real historical smoke signal tower photo + animated smoke & wind */}
        <div className="col-span-8 rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm relative min-h-0 flex items-center justify-center p-2">
          <div
            className="w-full h-full overflow-hidden rounded-xl relative flex items-center justify-center bg-slate-100"
          >
            <img
              src={`${ASSET_BASE}/smoke-signals.jpg`}
              alt="Tarihsel dumanla haberleşme kulesi"
              className="w-full h-full object-contain"
              style={{
                transform: `scale(${r2(camScale)})`,
                transformOrigin: '50% 45%',
              }}
            />
            {/* Semi-transparent animated smoke particles rising & dispersing */}
            <svg
              viewBox="0 0 800 450"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              {[0, 1, 2, 3].map((i) => {
                const cy = 175 - i * 32 - zoomT * 18;
                const cx = 400 + i * 10 + smokeDriftX * (0.4 + i * 0.2);
                const r = 20 + i * 9 + windT * 14;
                return (
                  <circle
                    key={i}
                    cx={r2(cx)}
                    cy={r2(cy)}
                    r={r2(r)}
                    fill="#E2E8F0"
                    opacity={r2(smokeOpacity * (0.8 - i * 0.12))}
                  />
                );
              })}
              {/* Rain streaks when weather cue arrives */}
              {stage >= 2 &&
                [120, 240, 360, 480, 600, 700].map((rx, idx) => (
                  <line
                    key={idx}
                    x1={rx}
                    y1={40 + (idx % 2) * 30}
                    x2={rx - 28}
                    y2={120 + (idx % 2) * 30}
                    stroke="#0284C7"
                    strokeWidth="2.5"
                    strokeDasharray="10 10"
                    opacity={r2(0.55 * windT)}
                  />
                ))}
            </svg>
          </div>
        </div>

        {/* Right: Clear pedagogical condition cards */}
        <div className="col-span-4 flex flex-col gap-4 justify-center">
          <div
            className="rounded-2xl bg-white border-2 border-emerald-200 p-5 shadow-sm"
            style={{
              opacity: r2(clearCardT),
              transform: `translateY(${r2(lerp(14, 0, clearCardT))}px)`,
            }}
          >
            <span className="text-[16px] font-bold text-emerald-700 uppercase">Açık Hava</span>
            <h3 className="text-[24px] font-extrabold text-slate-900 mt-1">Uzaktan Görülür</h3>
            <p className="text-[18px] text-slate-600 mt-1">
              Yükselen duman işaretleri açık havada uzak noktalara ulaşır.
            </p>
          </div>

          <div
            className="rounded-2xl p-5 border-2 shadow-sm transition-colors"
            style={{
              backgroundColor: stage >= 2 ? '#FFFBEB' : '#FFFFFF',
              borderColor: stage >= 2 ? '#F59E0B' : '#CBD5E1',
              opacity: r2(weatherCardT),
              transform: `translateY(${r2(lerp(14, 0, weatherCardT))}px)`,
            }}
          >
            <div className="flex items-center gap-2 text-amber-800 font-bold text-[16px]">
              <CloudRain className="w-5 h-5" />
              <Wind className="w-5 h-5" />
              <span>HAVA KOŞULLARI</span>
            </div>
            <h3 className="text-[24px] font-extrabold text-slate-900 mt-1">Yağmur, Rüzgâr, Sis</h3>
            <p className="text-[18px] text-slate-700 mt-1">
              Duman dağıldığında haberleşme kesintiye uğrar.
            </p>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 03 — MEKTUP VE TELGRAF (timeline-map) */
export function NetScene03LetterTelegraph(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'günler, hatta haftalar', fallbackProgress: 0.32 },
    { phrase: 'on dokuzuncu yüzyılda', fallbackProgress: 0.56 },
    { phrase: 'elektrik sinyalleri', fallbackProgress: 0.78 },
  ]);

  const letterMoveT = easeInOutCubic(cueProgress(props, 'günler, hatta haftalar', 0.15, 0.5, 1.0));
  const telegraphCardT = easeOutCubic(cueProgress(props, 'on dokuzuncu yüzyılda', 0.52, 0.78, 0.7));
  const signalT = easeInOutCubic(cueProgress(props, 'elektrik sinyalleri', 0.6, 0.96, 1.0));

  useNetSfx(stage === 2, props.isPlaying, 'tick', 0.2);

  return (
    <NetStage
      ariaLabel="Mektup ve Telgraf"
      eyebrow="Tarihsel İletişim • 2. Durak"
      title="Bilgi Daha Hızlı Nasıl Ulaştı?"
      tag="Mektup → Telgraf"
      caption="Mektup fiziksel olarak taşınır; telgraf elektrik sinyalleriyle çok daha hızlı iletir."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] flex flex-col gap-5">
        <div className="flex-1 min-h-0 grid grid-cols-2 gap-6">
          {/* Letter Card */}
          <div className="rounded-2xl bg-white border-2 border-amber-200 p-5 flex flex-col gap-3 min-h-0 overflow-hidden shadow-sm">
            <div className="flex items-center justify-between shrink-0">
              <span className="text-[24px] font-extrabold text-slate-900">Mektup</span>
              <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[16px] font-bold">
                Günler / Haftalar
              </span>
            </div>
            <PhotoCard
              src={`${ASSET_BASE}/historical-letter.jpg`}
              alt="Tarihsel mektup ve zarf"
              className="flex-1"
            />
            <div className="shrink-0 h-8 rounded-full bg-amber-50 border border-amber-200 px-2 flex items-center">
              <div
                className="w-6 h-6 rounded-full bg-amber-500 text-white flex items-center justify-center"
                style={{ transform: `translateX(${r2(lerp(0, 440, letterMoveT))}px)` }}
              >
                <Mail className="w-3.5 h-3.5" />
              </div>
            </div>
          </div>

          {/* Telegraph Card */}
          <div
            className="rounded-2xl bg-white border-2 p-5 flex flex-col gap-3 min-h-0 overflow-hidden shadow-sm transition-colors"
            style={{
              borderColor: stage >= 2 ? '#0284C7' : '#CBD5E1',
              opacity: r2(telegraphCardT),
              transform: `translateY(${r2(lerp(16, 0, telegraphCardT))}px)`,
            }}
          >
            <div className="flex items-center justify-between shrink-0">
              <span className="text-[24px] font-extrabold text-slate-900">Telgraf (19. yy)</span>
              <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[16px] font-bold">
                Elektrik Sinyalleri
              </span>
            </div>
            <PhotoCard
              src={`${ASSET_BASE}/telegraph-machine.jpg`}
              alt="Tarihsel Mors telgraf makinesi"
              className="flex-1"
            />
            <div className="shrink-0 h-8 rounded-full bg-sky-50 border border-sky-200 px-3 flex items-center relative overflow-hidden">
              <div
                className="h-2 rounded-full bg-sky-600"
                style={{ width: `${r2(lerp(12, 100, signalT))}%` }}
              />
              <Zap
                className="w-5 h-5 text-amber-500 absolute"
                style={{ left: `${r2(lerp(6, 92, signalT))}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 04 — TELEFON VE DİJİTAL İLETİŞİM (spatial-transformation) */
export function NetScene04TelephoneToDigital(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'anlık konuşabilmesini', fallbackProgress: 0.34 },
    { phrase: 'bilgisayar ağları', fallbackProgress: 0.6 },
    { phrase: 'dijital ortamdaki devamıdır', fallbackProgress: 0.82 },
  ]);

  const waveT = easeInOutCubic(cueProgress(props, 'seslerini teller aracılığıyla', 0.05, 0.48, 1.0));
  const digitalT = easeInOutCubic(cueProgress(props, 'bilgisayar ağları', 0.55, 0.95, 1.0));
  const rightCardT = easeOutCubic(cueProgress(props, 'bilgisayar ağları', 0.55, 0.82, 0.7));

  useNetSfx(stage === 2, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Telefon ve Dijital İletişim"
      eyebrow="Tarihsel İletişim • 3. Durak"
      title="Sesten Dijital Veriye"
      tag="İletişimin Dijital Dönüşümü"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Rotary Telephone Photo */}
        <PhotoCard
          src={`${ASSET_BASE}/old-telephone.jpg`}
          alt="Eski tip kablolu telefon"
          label="Kablolu Telefon"
          sublabel="Anlık Ses"
          className="col-span-4"
        />

        {/* Center: Wave to Digital Packets transformation */}
        <div className="col-span-4 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-center gap-6 shadow-sm">
          <div className="text-center">
            <span className="px-4 py-1.5 rounded-full bg-sky-50 text-sky-800 text-[16px] font-bold border border-sky-200">
              Ses Dalgaları → Dijital Veri
            </span>
          </div>

          <svg viewBox="0 0 340 160" className="w-full h-[170px]">
            {/* Wire */}
            <line x1="20" y1="80" x2="320" y2="80" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
            {/* Sound wave path */}
            <path
              d="M 20 80 Q 60 30, 100 80 T 180 80"
              fill="none"
              stroke="#0284C7"
              strokeWidth="4"
              strokeDasharray="240"
              strokeDashoffset={r2(lerp(180, 0, waveT))}
            />
            {/* Digital data packets */}
            {[0, 1, 2].map((i) => {
              const px = lerp(180, 310, clamp01(digitalT * 1.3 - i * 0.15));
              return (
                <g key={i} transform={`translate(${r2(px)}, 80)`}>
                  <rect x="-12" y="-12" width="24" height="24" rx="6" fill="#059669" />
                  <text
                    x="0"
                    y="5"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="13"
                    fontWeight="800"
                  >
                    {i % 2 === 0 ? '1' : '0'}
                  </text>
                </g>
              );
            })}
          </svg>

          <p className="text-[19px] font-semibold text-slate-700 text-center">
            Bilgisayar ağları, geçmişteki haberleşme çabalarının dijital devamıdır.
          </p>
        </div>

        {/* Right: Modern digital computers */}
        <div
          className="col-span-4 rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm transition-colors"
          style={{
            borderColor: stage >= 2 ? '#059669' : '#CBD5E1',
            opacity: r2(rightCardT),
            transform: `translateY(${r2(lerp(16, 0, rightCardT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Dijital Ağlar</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold">
              Günümüz
            </span>
          </div>
          <div className="flex items-center justify-around py-6">
            <div className="w-24 h-24 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center">
              <Laptop className="w-12 h-12 text-sky-700" />
            </div>
            <ArrowRight className="w-8 h-8 text-emerald-600" />
            <div className="w-24 h-24 rounded-2xl bg-emerald-50 border-2 border-emerald-200 flex items-center justify-center">
              <Laptop className="w-12 h-12 text-emerald-700" />
            </div>
          </div>
          <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 text-[18px] font-semibold text-slate-700 text-center">
            Ses, yazı, görüntü ve video saniyeler içinde iletilir.
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 05 — BİLGİSAYAR AĞI NEDİR? (process-flow) */
export function NetScene05NetworkDefinition(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'birbirine bağlanmasına', fallbackProgress: 0.2 },
    { phrase: 'bilgisayar, tablet', fallbackProgress: 0.45 },
    { phrase: 'bilgisayar ağı oluşur', fallbackProgress: 0.7 },
    { phrase: 'en az iki bilgisayar', fallbackProgress: 0.85 },
  ]);

  const link1T = easeOutCubic(cueProgress(props, 'birbirine bağlanmasına', 0.12, 0.38, 0.8));
  const extraT = easeOutCubic(cueProgress(props, 'bilgisayar, tablet', 0.38, 0.65, 0.8));
  const ruleCardT = easeOutCubic(cueProgress(props, 'en az iki bilgisayar', 0.8, 0.98, 0.65));
  const minTwoHighlight = hasReachedCue(props, 'en az iki bilgisayar', 0.82);

  useNetSfx(stage === 1 || stage === 3, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Bilgisayar Ağı Nedir?"
      eyebrow="Temel Kavram"
      title="Bilgisayar Ağı Nasıl Oluşur?"
      tag="En Az 2 Bilgisayar"
      caption="Bilgisayar Ağı = Bağlantı + Paylaşım"
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex items-center justify-between gap-6">
        {/* Left: Interactive network topology */}
        <div className="flex-1 h-full relative flex items-center justify-center">
          <svg viewBox="0 0 760 400" className="w-full h-full">
            {/* Link between PC 1 and PC 2 */}
            <line
              x1="180"
              y1="200"
              x2="420"
              y2="200"
              stroke={minTwoHighlight ? '#059669' : '#0284C7'}
              strokeWidth="6"
              strokeDasharray="240"
              strokeDashoffset={r2(lerp(240, 0, link1T))}
              strokeLinecap="round"
            />
            {/* Links to tablet, phone, printer */}
            <line
              x1="420"
              y1="200"
              x2="620"
              y2="90"
              stroke="#94A3B8"
              strokeWidth="3.5"
              strokeDasharray="230"
              strokeDashoffset={r2(lerp(230, 0, extraT))}
            />
            <line
              x1="420"
              y1="200"
              x2="640"
              y2="200"
              stroke="#94A3B8"
              strokeWidth="3.5"
              strokeDasharray="220"
              strokeDashoffset={r2(lerp(220, 0, extraT))}
            />
            <line
              x1="420"
              y1="200"
              x2="620"
              y2="310"
              stroke="#94A3B8"
              strokeWidth="3.5"
              strokeDasharray="230"
              strokeDashoffset={r2(lerp(230, 0, extraT))}
            />

            {/* Moving data dot */}
            <circle
              cx={r2(lerp(180, 420, (props.progress * 3) % 1))}
              cy="200"
              r="8"
              fill="#059669"
              opacity={link1T > 0.4 ? '1' : '0'}
            />
          </svg>

          {/* PC 1 */}
          <div
            className="absolute left-[110px] top-[140px] w-[140px] h-[120px] rounded-2xl bg-sky-50 border-2 flex flex-col items-center justify-center gap-2 shadow-sm"
            style={{ borderColor: minTwoHighlight ? '#059669' : '#0284C7' }}
          >
            <Laptop className="w-11 h-11 text-sky-700" />
            <span className="text-[17px] font-bold text-slate-900">Bilgisayar 1</span>
          </div>

          {/* PC 2 */}
          <div
            className="absolute left-[350px] top-[140px] w-[140px] h-[120px] rounded-2xl bg-sky-50 border-2 flex flex-col items-center justify-center gap-2 shadow-sm"
            style={{ borderColor: minTwoHighlight ? '#059669' : '#0284C7' }}
          >
            <Laptop className="w-11 h-11 text-sky-700" />
            <span className="text-[17px] font-bold text-slate-900">Bilgisayar 2</span>
          </div>

          {/* Tablet, Phone, Printer */}
          <div
            className="absolute right-[40px] top-[40px] w-[145px] h-[78px] rounded-xl bg-slate-50 border border-slate-300 flex items-center justify-center gap-2.5"
            style={{
              opacity: r2(extraT),
              transform: `scale(${r2(lerp(0.9, 1, extraT))})`,
            }}
          >
            <Tablet className="w-7 h-7 text-slate-700" />
            <span className="text-[17px] font-bold text-slate-800">Tablet</span>
          </div>
          <div
            className="absolute right-[20px] top-[160px] w-[155px] h-[78px] rounded-xl bg-slate-50 border border-slate-300 flex items-center justify-center gap-2.5"
            style={{
              opacity: r2(extraT),
              transform: `scale(${r2(lerp(0.9, 1, extraT))})`,
            }}
          >
            <Smartphone className="w-7 h-7 text-slate-700" />
            <span className="text-[17px] font-bold text-slate-800">Telefon</span>
          </div>
          <div
            className="absolute right-[40px] top-[282px] w-[145px] h-[78px] rounded-xl bg-slate-50 border border-slate-300 flex items-center justify-center gap-2.5"
            style={{
              opacity: r2(extraT),
              transform: `scale(${r2(lerp(0.9, 1, extraT))})`,
            }}
          >
            <Printer className="w-7 h-7 text-slate-700" />
            <span className="text-[17px] font-bold text-slate-800">Yazıcı</span>
          </div>
        </div>

        {/* Right summary box */}
        <div
          className="w-[300px] shrink-0 rounded-2xl p-6 border-2 flex flex-col gap-4"
          style={{
            backgroundColor: minTwoHighlight ? '#ECFDF5' : '#F8FAFC',
            borderColor: minTwoHighlight ? '#059669' : '#CBD5E1',
            opacity: r2(ruleCardT),
            transform: `translateY(${r2(lerp(16, 0, ruleCardT))}px)`,
          }}
        >
          <span className="text-[16px] font-extrabold text-sky-700 uppercase">Temel Kural</span>
          <h3 className="text-[24px] font-extrabold text-slate-900 leading-snug">
            En Az İki Bilgisayar Yeterlidir
          </h3>
          <p className="text-[18px] text-slate-700 leading-relaxed">
            Veri, bilgi ve donanım paylaşmak için cihazların birbirine bağlanması gerekir.
          </p>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 06 — VERİ PAYLAŞIMI (interface-simulation) */
export function NetScene06FileSharing(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'belge, fotoğraf veya video', fallbackProgress: 0.28 },
    { phrase: 'harici belleğe ihtiyaç duymadan', fallbackProgress: 0.54 },
    { phrase: 'başka bir bilgisayara gönderilebilir', fallbackProgress: 0.78 },
  ]);

  const sendT = easeInOutCubic(cueProgress(props, 'başka bir bilgisayara gönderilebilir', 0.58, 0.92, 1.0));
  const cursorX = stage === 0 ? 220 : stage === 1 ? 310 : 520;
  const cursorY = stage === 0 ? 260 : stage === 1 ? 355 : 270;

  useNetSfx(stage === 2, props.isPlaying, 'correct', 0.18);

  return (
    <NetStage
      ariaLabel="Veri Paylaşımı"
      eyebrow="Kullanım Amacı • 1"
      title="Dosyalar Nasıl Paylaşılır?"
      tag="Ağ Üzerinden Dosya Paylaşımı"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex items-center justify-between gap-8">
        {/* Sender UI */}
        <div className="w-[420px] h-[420px] rounded-2xl bg-white border-2 border-sky-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[20px] font-extrabold text-slate-900">Bilgisayar A (Gönderici)</span>
            <Laptop className="w-7 h-7 text-sky-600" />
          </div>

          <div
            className="rounded-xl p-4 border-2 flex items-center gap-4 transition-colors"
            style={{
              backgroundColor: stage >= 1 ? '#E0F2FE' : '#F8FAFC',
              borderColor: stage >= 1 ? '#0284C7' : '#E2E8F0',
            }}
          >
            <FileText className="w-10 h-10 text-sky-700 shrink-0" />
            <div>
              <div className="text-[19px] font-bold text-slate-900">Sunum_Odevi.pdf</div>
              <div className="text-[16px] text-slate-600">Belge • 4.2 MB</div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-[16px] font-bold">
              <Usb className="w-5 h-5" />
              <span>USB Bellek Gerekmez</span>
            </div>
            <div className="px-5 py-2.5 rounded-xl bg-sky-600 text-white text-[18px] font-bold shadow">
              Ağda Paylaş
            </div>
          </div>
        </div>

        {/* Center Network Transfer Pipe */}
        <div className="flex-1 flex flex-col items-center gap-4">
          <div className="w-full h-4 rounded-full bg-sky-100 border border-sky-200 relative overflow-hidden">
            <div
              className="h-full bg-sky-600 rounded-full"
              style={{ width: `${r2(lerp(8, 100, sendT))}%` }}
            />
          </div>
          <div
            className="px-4 py-2 rounded-xl bg-white border-2 border-sky-400 shadow flex items-center gap-2"
            style={{ transform: `translateX(${r2(lerp(-70, 70, sendT))}px)` }}
          >
            <FileText className="w-5 h-5 text-sky-600" />
            <span className="text-[16px] font-bold text-slate-900">Veri Aktarılıyor</span>
          </div>
        </div>

        {/* Receiver UI */}
        <div
          className="w-[420px] h-[420px] rounded-2xl bg-white border-2 shadow-sm p-6 flex flex-col justify-between transition-colors"
          style={{ borderColor: sendT > 0.8 ? '#059669' : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <span className="text-[20px] font-extrabold text-slate-900">Bilgisayar B (Alıcı)</span>
            <Laptop className="w-7 h-7 text-emerald-600" />
          </div>

          <div
            className="rounded-xl p-5 border-2 flex items-center gap-4"
            style={{
              backgroundColor: sendT > 0.8 ? '#ECFDF5' : '#F8FAFC',
              borderColor: sendT > 0.8 ? '#059669' : '#E2E8F0',
            }}
          >
            <CheckCircle2
              className="w-10 h-10 shrink-0"
              style={{ color: sendT > 0.8 ? '#059669' : '#94A3B8' }}
            />
            <div>
              <div className="text-[19px] font-bold text-slate-900">
                {sendT > 0.8 ? 'Sunum_Odevi.pdf Alındı' : 'Dosya Bekleniyor...'}
              </div>
              <div className="text-[16px] text-slate-600">
                {sendT > 0.8 ? 'Doğrudan açılmaya hazır' : 'Ağ bağlantısı açık'}
              </div>
            </div>
          </div>

          <div className="text-[18px] font-semibold text-slate-600 text-center">
            Belge, fotoğraf ve videolar kolayca paylaşılır.
          </div>
        </div>

        <StagePointerCursor x={cursorX} y={cursorY} clicking={stage === 1} />
      </div>
    </NetStage>
  );
}

/** SAHNE 07 — DONANIM PAYLAŞIMI (before-after) */
export function NetScene07PrinterSharing(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'ayrı ayrı yazıcı', fallbackProgress: 0.25 },
    { phrase: 'tek bir yazıcı', fallbackProgress: 0.52 },
    { phrase: 'maliyet ve yer tasarrufu', fallbackProgress: 0.78 },
  ]);

  const cleanT = easeInOutCubic(cueProgress(props, 'tek bir yazıcı', 0.45, 0.78, 1.0));
  const solutionCardT = easeOutCubic(cueProgress(props, 'tek bir yazıcı', 0.45, 0.72, 0.7));
  useNetSfx(stage >= 2, props.isPlaying, 'correct', 0.18);

  return (
    <NetStage
      ariaLabel="Donanım Paylaşımı"
      eyebrow="Kullanım Amacı • 2"
      title="Tek Yazıcı, Birçok Bilgisayar"
      tag="Ortak Donanım Kullanımı"
      caption="Ağ üzerinden ortak yazıcı kullanımı maliyet ve yer tasarrufu sağlar."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Before (separate printers) -> fades/crosses out */}
        <div
          className="col-span-5 rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: stage <= 1 ? '#F59E0B' : '#E2E8F0',
            opacity: lerp(1, 0.78, cleanT),
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Öncesi: Ayrı Yazıcılar</span>
            <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[15px] font-bold">
              Yüksek Maliyet
            </span>
          </div>
          <div className="grid grid-cols-3 gap-3 my-auto">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex flex-col items-center gap-2"
              >
                <Laptop className="w-8 h-8 text-slate-700" />
                <Printer className="w-7 h-7 text-amber-700" />
                <span className="text-[15px] font-bold text-slate-700">PC {n}</span>
              </div>
            ))}
          </div>
          <p className="text-[18px] font-semibold text-slate-600 text-center">
            Her bilgisayar için ayrı yazıcı hem yer kaplar hem pahalıdır.
          </p>
        </div>

        {/* Right: After (shared single printer) */}
        <div
          className="col-span-7 rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm"
          style={{
            borderColor: stage >= 1 ? '#059669' : '#CBD5E1',
            opacity: r2(solutionCardT),
            transform: `translateY(${r2(lerp(16, 0, solutionCardT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Ağ Çözümü: Tek Ortak Yazıcı</span>
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold">
              Maliyet ve Yer Tasarrufu
            </span>
          </div>

          <div className="flex items-center justify-between gap-4 my-auto px-4">
            <div className="flex flex-col gap-3">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="px-4 py-2.5 rounded-xl bg-sky-50 border border-sky-200 flex items-center gap-3"
                >
                  <Laptop className="w-6 h-6 text-sky-700" />
                  <span className="text-[17px] font-bold text-slate-900">Bilgisayar {n}</span>
                </div>
              ))}
            </div>

            <svg viewBox="0 0 180 180" className="w-[170px] h-[170px] shrink-0">
              <line x1="10" y1="30" x2="170" y2="90" stroke="#059669" strokeWidth="4" strokeDasharray="180" strokeDashoffset={r2(lerp(180, 0, cleanT))} />
              <line x1="10" y1="90" x2="170" y2="90" stroke="#059669" strokeWidth="4" strokeDasharray="160" strokeDashoffset={r2(lerp(160, 0, cleanT))} />
              <line x1="10" y1="150" x2="170" y2="90" stroke="#059669" strokeWidth="4" strokeDasharray="180" strokeDashoffset={r2(lerp(180, 0, cleanT))} />
              <circle cx={r2(lerp(10, 170, (props.progress * 3) % 1))} cy="90" r="6" fill="#0284C7" />
            </svg>

            <div className="w-[180px] rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5 flex flex-col items-center gap-2 shadow">
              <Printer className="w-12 h-12 text-emerald-700" />
              <span className="text-[18px] font-extrabold text-emerald-950">Ortak Yazıcı</span>
              <span className="text-[15px] font-semibold text-emerald-800">Herkese Açık</span>
            </div>
          </div>

          <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-2.5 text-[18px] font-bold text-emerald-900 text-center">
            Okul ve ofislerde tek yazıcı ile tüm cihazlar çıktı alabilir.
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 08 — AĞLAR VE İLETİŞİM (spatial-transformation) */
export function NetScene08Communication(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'anlık mesajlar', fallbackProgress: 0.34 },
    { phrase: 'ortak çalışmalar', fallbackProgress: 0.62 },
    { phrase: 'aynı iletişim ortamında', fallbackProgress: 0.82 },
  ]);

  const msgT = easeOutCubic(cueProgress(props, 'anlık mesajlar', 0.25, 0.55, 0.8));
  const collabT = easeOutCubic(cueProgress(props, 'ortak çalışmalar', 0.55, 0.85, 0.8));

  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Ağlar ve İletişim"
      eyebrow="Kullanım Amacı • 3"
      title="Ağlar Birlikte Çalışmayı Kolaylaştırır"
      tag="Veri + Donanım + İletişim"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Instant Messaging */}
        <div className="col-span-6 rounded-2xl bg-white border border-slate-200 shadow-sm p-6 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Anlık Mesajlaşma</span>
            <MessageSquare className="w-7 h-7 text-sky-600" />
          </div>
          <div className="flex flex-col gap-3 my-auto">
            <div className="self-start max-w-[82%] rounded-2xl bg-slate-100 px-4 py-3 text-[18px] font-semibold text-slate-800">
              Elif: Sunum başlıklarını hazırladım!
            </div>
            <div
              className="self-end max-w-[82%] rounded-2xl bg-sky-600 text-white px-4 py-3 text-[18px] font-semibold shadow-sm"
              style={{
                opacity: clamp01(0.75 + msgT * 0.25),
                transform: `translateY(${r2(lerp(8, 0, msgT))}px)`,
              }}
            >
              Kerem: Harika, görselleri şimdi ekliyorum.
            </div>
          </div>
          <div className="text-[17px] font-semibold text-slate-600">
            Farklı cihazlar aynı iletişim ortamında buluşur.
          </div>
        </div>

        {/* Right: Collaborative Shared Document */}
        <div
          className="col-span-6 rounded-2xl bg-white border-2 shadow-sm p-6 flex flex-col justify-between transition-colors"
          style={{
            borderColor: stage >= 2 ? '#059669' : '#CBD5E1',
            opacity: r2(collabT),
            transform: `translateY(${r2(lerp(16, 0, collabT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Ortak Çalışma Belgesi</span>
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold">
              2 Kullanıcı Aktif
            </span>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200 p-5 flex flex-col gap-3 my-auto">
            <div className="flex items-center justify-between text-[17px] font-bold text-slate-800 border-b border-slate-200 pb-2">
              <span>Proje_Raporu.docx</span>
              <span className="text-emerald-700">Eş Zamanlı Düzenleme</span>
            </div>
            <p className="text-[18px] text-slate-700">
              1. Bölüm: Bilgisayar ağları veri ve donanım paylaşımı sağlar.
            </p>
            <p
              className="text-[18px] font-semibold text-sky-800 bg-sky-50 border border-sky-200 rounded-lg px-3 py-2"
              style={{ opacity: clamp01(0.75 + collabT * 0.25) }}
            >
              2. Bölüm: İletişim hızını ve ekip çalışmasını güçlendirir.
            </p>
          </div>

          <div className="text-[17px] font-semibold text-slate-600">
            Aynı anda birden fazla kişi aynı dosya üzerinde çalışabilir.
          </div>
        </div>
      </div>
    </NetStage>
  );
}
