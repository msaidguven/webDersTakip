'use client';

import React from 'react';
import {
  AlertTriangle,
  ArrowLeftRight,
  CheckCircle2,
  CloudOff,
  Cpu,
  Globe,
  Laptop,
  Printer,
  Radio,
  Server,
  ShieldCheck,
  Smartphone,
  Tablet,
  Wifi,
} from 'lucide-react';
import { StagePointerCursor } from '../../kit';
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
import { ASSET_BASE, NetStage, PhotoCard, r2, ThinkTimerPill, useNetSfx } from './shared';

/** SAHNE 09 — İNTERNET OLMADAN DA AĞ KURULABİLİR (knowledge-challenge) */
export function NetScene09LocalNetwork(props: PreviewSceneProps) {
  const { thumbnail } = props;

  cueStage(props, [
    { phrase: 'Hayır', fallbackProgress: 0.28 },
    { phrase: 'yerel ağ üzerinden', fallbackProgress: 0.56 },
    { phrase: 'evdeki Wi-Fi', fallbackProgress: 0.8 },
  ]);

  const answerShown = hasReachedCue(props, 'Hayır', 0.28);
  const wifiChipsT = easeOutCubic(cueProgress(props, 'evdeki Wi-Fi', 0.72, 0.9, 0.65));
  const thinkRemaining = cueRemainingSec(props, 'Hayır', 0.28);

  useNetSfx(answerShown, props.isPlaying, 'correct', 0.2);

  if (thumbnail) {
    return (
      <NetStage ariaLabel="İnternet Olmadan da Ağ Kurulabilir" thumbnail>
        <div className="absolute inset-[28px] rounded-2xl bg-white border border-slate-200 flex items-center justify-center p-6">
          <span className="text-[28px] font-black text-slate-900">Her Ağ İnternet Değildir!</span>
        </div>
      </NetStage>
    );
  }

  return (
    <NetStage
      ariaLabel="İnternet Olmadan da Ağ Kurulabilir"
      eyebrow="Kavram Yanılgısını Giderelim"
      title="Her Ağ İnternet Bağlantısı Gerektirir mi?"
      tag="DİKKAT: Yerel Ağ"
      caption="Bilgisayarlar internet olmadan da kendi aralarında yerel ağ kurabilir."
    >
      <div className="absolute left-[56px] right-[56px] top-[134px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Question & Answer */}
        <div className="col-span-5 rounded-2xl bg-white border-2 border-amber-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[15px] font-bold">
              Düşün ve Karar Ver
            </span>
            <h3 className="text-[26px] font-extrabold text-slate-900 mt-4 leading-snug">
              Bir bilgisayar ağı kurmak için mutlaka internet bağlantısı gerekir mi?
            </h3>
          </div>

          <div className="my-auto flex flex-col gap-3">
            {!answerShown && <ThinkTimerPill active remainingSec={thinkRemaining} />}

            {answerShown && (
              <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-400 p-5">
                <div className="flex items-center gap-2 text-emerald-800 text-[22px] font-black">
                  <CheckCircle2 className="w-7 h-7" />
                  <span>Hayır! Gerekmez.</span>
                </div>
                <p className="text-[18px] font-semibold text-slate-800 mt-2">
                  Okul laboratuvarındaki bilgisayarlar internet olmadan da yerel ağda dosya ve yazıcı paylaşır.
                </p>
              </div>
            )}
          </div>

          <div className="flex items-center gap-3 text-[17px] font-bold text-slate-700">
            <Wifi className="w-5 h-5 text-sky-600" />
            <span>Evdeki Wi-Fi ve mobil ağlar da birer ağdır.</span>
          </div>
        </div>

        {/* Right: Visual LAN working without Internet */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[20px] font-extrabold text-slate-900">Yerel Ağ Simülasyonu</span>
            <div
              className="px-4 py-1.5 rounded-full border text-[16px] font-bold flex items-center gap-2"
              style={{
                backgroundColor: answerShown ? '#FFF1F2' : '#E0F2FE',
                borderColor: answerShown ? '#FDA4AF' : '#7DD3FC',
                color: answerShown ? '#BE123C' : '#0369A1',
              }}
            >
              {answerShown ? <CloudOff className="w-5 h-5" /> : <Globe className="w-5 h-5" />}
              <span>{answerShown ? 'İnternet Kapalı' : 'İnternet Bağlı'}</span>
            </div>
          </div>

          <div className="flex-1 flex items-center justify-around relative">
            <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-sky-50 border-2 border-sky-200">
              <Laptop className="w-12 h-12 text-sky-700" />
              <span className="text-[17px] font-bold text-slate-900">Bilgisayar 1</span>
            </div>

            <div className="flex-1 mx-4 flex flex-col items-center gap-2">
              <div className="w-full h-3 rounded-full bg-emerald-100 border border-emerald-300 relative overflow-hidden">
                <div
                  className="w-1/3 h-full bg-emerald-600 rounded-full"
                  style={{ transform: `translateX(${r2(((props.progress * 260) % 200))}%)` }}
                />
              </div>
              <span className="text-[16px] font-bold text-emerald-800">
                Yerel Ağ Aktif (Dosya &amp; Yazıcı Paylaşımı)
              </span>
            </div>

            <div className="flex flex-col items-center gap-2 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-200">
              <Printer className="w-12 h-12 text-emerald-700" />
              <span className="text-[17px] font-bold text-slate-900">Ortak Yazıcı</span>
            </div>
          </div>

          <div
            className="grid grid-cols-2 gap-4"
            style={{
              opacity: r2(wifiChipsT),
              transform: `translateY(${r2(lerp(12, 0, wifiChipsT))}px)`,
            }}
          >
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-3">
              <Wifi className="w-6 h-6 text-sky-600 shrink-0" />
              <span className="text-[16px] font-bold text-slate-800">Evdeki Wi-Fi Ağı</span>
            </div>
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 flex items-center gap-3">
              <Smartphone className="w-6 h-6 text-sky-600 shrink-0" />
              <span className="text-[16px] font-bold text-slate-800">Mobil Veri Ağları</span>
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 10 — ETHERNET KARTI (macro-focus) */
export function NetScene10EthernetCard(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Ağ kartı', fallbackProgress: 0.3 },
    { phrase: 'iletişim kapısıdır', fallbackProgress: 0.56 },
    { phrase: 'veri göndermesine ve almasına', fallbackProgress: 0.8 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'iletişim kapısıdır', 0.35, 0.72, 1.0));
  const flowCardT = easeOutCubic(cueProgress(props, 'veri göndermesine ve almasına', 0.7, 0.9, 0.65));
  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Ethernet Kartı"
      eyebrow="Temel Ağ Donanımı • 1"
      title="Bilgisayarın Ağa Açılan Kapısı"
      tag="Ethernet Kartı = Ağ Bağlantısı"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Real PCI Ethernet Card photo with macro zoom to RJ45 port */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 shadow-sm p-4 relative overflow-hidden flex items-center justify-center">
          <img
            src={`${ASSET_BASE}/ethernet-card.jpg`}
            alt="PCI Ethernet ağ kartı"
            className="w-full h-full object-contain rounded-xl"
            style={{
              transform: `scale(${r2(lerp(1.0, 1.24, zoomT))})`,
              transformOrigin: '16% 52%',
            }}
          />
          {/* Port highlight ring */}
          <div
            className="absolute left-[64px] top-[210px] w-[110px] h-[90px] rounded-xl border-4 border-sky-500 bg-sky-500/10 pointer-events-none"
            style={{ opacity: clamp01(0.4 + zoomT * 0.6) }}
          />
          <div className="absolute left-[52px] bottom-[28px] px-4 py-1.5 rounded-full bg-sky-600 text-white text-[16px] font-bold shadow">
            RJ45 Bağlantı Portu
          </div>
        </div>

        {/* Right: Role & bidirectional data flow */}
        <div className="col-span-5 flex flex-col gap-4 justify-center">
          <div className="rounded-2xl bg-white border-2 border-sky-200 p-6 shadow-sm">
            <span className="text-[16px] font-extrabold text-sky-700 uppercase">Ağ Kartı</span>
            <h3 className="text-[26px] font-extrabold text-slate-900 mt-1">
              Bilgisayar ↔ Ağ Kapısı
            </h3>
            <p className="text-[19px] text-slate-700 mt-2 leading-relaxed">
              Bilgisayarın ağa fiziksel olarak bağlanmasını sağlayan temel donanımdır.
            </p>
          </div>

          <div
            className="rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-4"
            style={{
              opacity: r2(flowCardT),
              transform: `translateY(${r2(lerp(14, 0, flowCardT))}px)`,
            }}
          >
            <div className="flex items-center justify-between text-[18px] font-bold text-slate-900">
              <span>Veri Gönderme ve Alma</span>
              <ArrowLeftRight className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="h-4 rounded-full bg-slate-100 border border-slate-200 relative overflow-hidden">
              <div
                className="w-1/4 h-full bg-sky-600 rounded-full"
                style={{ transform: `translateX(${r2((props.progress * 320) % 300)}%)` }}
              />
            </div>
            <div className="h-4 rounded-full bg-slate-100 border border-slate-200 relative overflow-hidden">
              <div
                className="w-1/4 h-full bg-emerald-600 rounded-full"
                style={{ transform: `translateX(${r2(300 - ((props.progress * 320) % 300))}%)` }}
              />
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 11 — SUNUCU (macro-focus) */
export function NetScene11Server(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'yüksek kapasitelidir', fallbackProgress: 0.34 },
    { phrase: 'kesintisiz hizmet', fallbackProgress: 0.6 },
    { phrase: 'sunucularda saklanabilir', fallbackProgress: 0.82 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'sunucu denir', 0.08, 0.45, 0.9));
  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Sunucu"
      eyebrow="Temel Ağ Donanımı • 2"
      title="Ağın Hizmet Sağlayıcısı"
      tag="Sunucu = Hizmet Sağlayan Bilgisayar"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={`${ASSET_BASE}/server-rack.jpg`}
          alt="Gerçek sunucu rafı"
          label="Sunucu (Server)"
          sublabel="7/24 Kesintisiz"
          className="col-span-5"
          imgStyle={{ transform: `scale(${r2(lerp(1.0, 1.14, zoomT))})` }}
        />

        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="rounded-xl bg-sky-50 border border-sky-200 p-5">
            <div className="flex items-center gap-3 text-sky-900 font-extrabold text-[22px]">
              <Server className="w-7 h-7 text-sky-700" />
              <span>Yüksek Kapasiteli Hizmet Merkezi</span>
            </div>
            <p className="text-[19px] text-slate-700 mt-2">
              Ağdaki diğer cihazlara veri, kaynak ve web sitesi içerikleri sunar.
            </p>
          </div>

          {/* Server serving multiple clients */}
          <div className="flex items-center justify-between gap-4 my-auto px-2">
            <div className="w-[170px] rounded-2xl bg-sky-600 text-white p-5 flex flex-col items-center gap-2 shadow">
              <Server className="w-11 h-11" />
              <span className="text-[18px] font-bold">Sunucu</span>
            </div>

            <div className="flex-1 flex flex-col gap-5">
              {[0, 1, 2].map((i) => (
                <div key={i} className="h-2.5 rounded-full bg-sky-100 relative overflow-hidden">
                  <div
                    className="w-10 h-full bg-emerald-500 rounded-full"
                    style={{
                      transform: `translateX(${r2(((props.progress * 380 + i * 90) % 260))}%)`,
                    }}
                  />
                </div>
              ))}
            </div>

            <div className="flex flex-col gap-3">
              {[
                { icon: Laptop, label: 'Bilgisayar' },
                { icon: Tablet, label: 'Tablet' },
                { icon: Smartphone, label: 'Telefon' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-2.5"
                >
                  <item.icon className="w-6 h-6 text-slate-700" />
                  <span className="text-[17px] font-bold text-slate-900">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[18px] font-semibold text-slate-600 text-center">
            İnternet sitelerinin içerikleri de sunucularda saklanır.
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 12 — İSTEMCİ (interface-simulation) */
export function NetScene12Client(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'internet sitesini ziyaret ettiğinde', fallbackProgress: 0.34 },
    { phrase: 'istemci olarak görev yapar', fallbackProgress: 0.6 },
    { phrase: 'gerekli bilgiyi gönderir', fallbackProgress: 0.82 },
  ]);

  const loaded = stage >= 2;
  const cursorX = stage === 0 ? 350 : stage === 1 ? 520 : 620;
  const cursorY = stage === 0 ? 280 : stage === 1 ? 225 : 330;

  useNetSfx(loaded, props.isPlaying, 'correct', 0.18);

  return (
    <NetStage
      ariaLabel="İstemci"
      eyebrow="Temel Ağ Bileşeni • 3"
      title="Hizmet İsteyen Cihaz"
      tag="İstemci = Hizmet Talep Eden Cihaz"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex items-center justify-between gap-8">
        {/* Tablet Browser Simulation */}
        <div className="flex-1 h-full rounded-3xl bg-white border-4 border-slate-300 shadow-md p-6 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <span className="px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-[16px] font-extrabold">
              İSTEMCİ (Tablet)
            </span>
            <span className="text-[17px] font-semibold text-slate-600">Tarayıcı Ekranı</span>
          </div>

          {/* Address bar */}
          <div className="rounded-xl bg-slate-100 border border-slate-300 px-4 py-3 flex items-center justify-between">
            <span className="text-[18px] font-bold text-slate-800">https://www.derstakip.net</span>
            <span className="px-4 py-1 rounded-lg bg-sky-600 text-white text-[16px] font-bold">
              {stage === 0 ? 'Git' : loaded ? 'Yüklendi' : 'İstek Gönderildi'}
            </span>
          </div>

          {/* Web page body */}
          <div
            className="flex-1 rounded-2xl border-2 p-6 flex flex-col justify-center gap-3 transition-colors"
            style={{
              backgroundColor: loaded ? '#ECFDF5' : '#F8FAFC',
              borderColor: loaded ? '#059669' : '#E2E8F0',
            }}
          >
            <h3 className="text-[26px] font-extrabold text-slate-900">
              {loaded ? 'Bilgisayar Ağları Ders Sayfası Açıldı!' : 'Sunucudan Bilgi Bekleniyor...'}
            </h3>
            <p className="text-[19px] text-slate-700">
              {loaded
                ? 'İstemci istekte bulundu, sunucu istenen web sayfasını gönderdi.'
                : 'Tablet, sunucuya istek gönderen istemci cihazdır.'}
            </p>
          </div>
        </div>

        {/* Right: Server badge */}
        <div className="w-[340px] h-full rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-center items-center gap-5 shadow-sm">
          <div className="w-24 h-24 rounded-2xl bg-sky-50 border-2 border-sky-200 flex items-center justify-center">
            <Server className="w-12 h-12 text-sky-700" />
          </div>
          <h3 className="text-[24px] font-extrabold text-slate-900">Sunucu</h3>
          <p className="text-[18px] text-slate-600 text-center">
            İstemciden gelen talebi karşılar ve gerekli veriyi geri gönderir.
          </p>
        </div>

        <StagePointerCursor x={cursorX} y={cursorY} clicking={stage === 1} />
      </div>
    </NetStage>
  );
}

/** SAHNE 13 — SUNUCU VE İSTEMCİ İLİŞKİSİ (process-flow) */
export function NetScene13ServerClientRelationship(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'sunucuya istek gönderir', fallbackProgress: 0.3 },
    { phrase: 'gerekli veriyi istemciye iletir', fallbackProgress: 0.6 },
    { phrase: 'istediği hizmete ulaşır', fallbackProgress: 0.84 },
  ]);

  const reqT = easeInOutCubic(cueProgress(props, 'sunucuya istek gönderir', 0.22, 0.52, 0.9));
  const resT = easeInOutCubic(cueProgress(props, 'gerekli veriyi istemciye iletir', 0.54, 0.85, 0.9));

  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);
  useNetSfx(stage === 2, props.isPlaying, 'correct', 0.18);

  return (
    <NetStage
      ariaLabel="Sunucu ve İstemci İlişkisi"
      eyebrow="İletişim Döngüsü"
      title="İstek ve Yanıt Nasıl Gerçekleşir?"
      tag="İstemci → İstek / Sunucu → Yanıt"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex items-center justify-between gap-6">
        {/* Client */}
        <div className="w-[290px] h-[340px] rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 flex flex-col items-center justify-between">
          <span className="px-4 py-1 rounded-full bg-emerald-600 text-white text-[16px] font-bold">
            1. İSTEMCİ
          </span>
          <Laptop className="w-20 h-20 text-emerald-700" />
          <div className="text-center">
            <div className="text-[22px] font-extrabold text-slate-900">Hizmet İsteyen</div>
            <div className="text-[17px] font-semibold text-slate-700 mt-1">
              {stage >= 3 ? 'İçerik Ekranda Açıldı!' : 'Bilgi talep eder'}
            </div>
          </div>
        </div>

        {/* Center Request / Response Arrows */}
        <div className="flex-1 flex flex-col gap-10 px-4">
          {/* Request */}
          <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4">
            <div className="flex items-center justify-between text-[18px] font-extrabold text-sky-900 mb-3">
              <span>1. İSTEK (Request)</span>
              <span>İstemci → Sunucu</span>
            </div>
            <div className="h-4 rounded-full bg-white border border-sky-200 relative overflow-hidden">
              <div
                className="h-full bg-sky-600 rounded-full"
                style={{ width: `${r2(lerp(10, 100, reqT))}%` }}
              />
            </div>
          </div>

          {/* Response */}
          <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4">
            <div className="flex items-center justify-between text-[18px] font-extrabold text-emerald-900 mb-3">
              <span>2. YANIT (Response)</span>
              <span>Sunucu → İstemci</span>
            </div>
            <div className="h-4 rounded-full bg-white border border-emerald-200 relative overflow-hidden flex justify-end">
              <div
                className="h-full bg-emerald-600 rounded-full"
                style={{ width: `${r2(lerp(10, 100, resT))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Server */}
        <div className="w-[290px] h-[340px] rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 flex flex-col items-center justify-between">
          <span className="px-4 py-1 rounded-full bg-sky-600 text-white text-[16px] font-bold">
            2. SUNUCU
          </span>
          <Server className="w-20 h-20 text-sky-700" />
          <div className="text-center">
            <div className="text-[22px] font-extrabold text-slate-900">Hizmet Sağlayan</div>
            <div className="text-[17px] font-semibold text-slate-700 mt-1">
              İsteği değerlendirir ve yanıtlar
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 14 — MODEM (macro-focus) */
export function NetScene14Modem(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'çevirici cihazdır', fallbackProgress: 0.28 },
    { phrase: 'dışarıdan gelen sinyalleri', fallbackProgress: 0.54 },
    { phrase: 'dijital forma dönüştürür', fallbackProgress: 0.78 },
  ]);

  const zoomT = easeInOutCubic(cueProgress(props, 'çevirici cihazdır', 0.15, 0.5, 0.9));
  const convertT = easeInOutCubic(cueProgress(props, 'dijital forma dönüştürür', 0.55, 0.95, 1.0));

  useNetSfx(stage === 2, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Modem"
      eyebrow="Temel Ağ Donanımı • 4"
      title="Modem Ne İşe Yarar?"
      tag="Modem = Sinyal Dönüştürücü"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={`${ASSET_BASE}/modem-router.jpg`}
          alt="Gerçek ADSL modem cihazı"
          label="Modem Cihazı"
          sublabel="Çevirici Aygıt"
          className="col-span-5"
          imgStyle={{ transform: `scale(${r2(lerp(1.0, 1.15, zoomT))})` }}
        />

        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-bold">
              Sinyal Dönüşümü
            </span>
            <h3 className="text-[26px] font-extrabold text-slate-900 mt-2">
              Dış Hat Sinyali → Dijital Veri (0 / 1)
            </h3>
          </div>

          <svg viewBox="0 0 600 180" className="w-full h-[180px]">
            {/* Analog wave incoming */}
            <path
              d="M 20 90 Q 60 30, 100 90 T 180 90 T 260 90"
              fill="none"
              stroke="#D97706"
              strokeWidth="5"
              strokeLinecap="round"
            />
            <text x="140" y="150" textAnchor="middle" fill="#B45309" fontSize="18" fontWeight="700">
              Dış Hat Sinyali
            </text>

            {/* Modem conversion block */}
            <rect x="275" y="45" width="90" height="90" rx="16" fill="#0284C7" />
            <text x="320" y="97" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800">
              MODEM
            </text>

            {/* Digital square pulses outgoing */}
            <path
              d="M 380 110 L 410 110 L 410 65 L 450 65 L 450 110 L 490 110 L 490 65 L 540 65 L 540 110 L 580 110"
              fill="none"
              stroke="#059669"
              strokeWidth="5"
              strokeDasharray="360"
              strokeDashoffset={r2(lerp(240, 0, convertT))}
            />
            <text x="480" y="150" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="700">
              Dijital Veri
            </text>
          </svg>

          <p className="text-[19px] font-semibold text-slate-700 bg-slate-50 border border-slate-200 rounded-xl p-4">
            Modem, cihazların ağa ve internete bağlanabilmesi için sinyalleri dijital forma çevirir.
          </p>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 15 — KABLOLU VE KABLOSUZ İLETİM (before-after) */
export function NetScene15WiredWireless(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'fiziksel ağ kabloları', fallbackProgress: 0.28 },
    { phrase: 'radyo dalgalarından', fallbackProgress: 0.52 },
    { phrase: 'donanıma ihtiyaç olmadığı', fallbackProgress: 0.72 },
    { phrase: 'kablosuz ağ adaptörleri', fallbackProgress: 0.88 },
  ]);

  const wirelessT = easeOutCubic(cueProgress(props, 'radyo dalgalarından', 0.45, 0.68, 0.65));
  const adapterWarnT = easeOutCubic(cueProgress(props, 'kablosuz ağ adaptörleri', 0.78, 0.94, 0.65));
  useNetSfx(stage === 2, props.isPlaying, 'soft-alert', 0.18);

  return (
    <NetStage
      ariaLabel="Kablolu ve Kablosuz İletim"
      eyebrow="Veri İletim Ortamları"
      title="Veriler Nasıl Taşınır?"
      tag="Kablolu: Kablo / Kablosuz: Radyo Dalgaları"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[112px] grid grid-cols-2 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Wired */}
        <div
          className="rounded-2xl bg-white border-2 p-5 flex flex-col gap-3.5 shadow-sm min-h-0 overflow-hidden"
          style={{ borderColor: stage <= 1 ? '#0284C7' : '#CBD5E1' }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[24px] font-extrabold text-slate-900">Kablolu Bağlantı</span>
            <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-bold">
              Ethernet Kablosu
            </span>
          </div>
          <PhotoCard
            src={`${ASSET_BASE}/ethernet-cable.jpg`}
            alt="RJ45 uçlu Ethernet ağ kablosu"
            className="flex-1"
          />
          <p className="text-[18px] font-semibold text-slate-700">
            Bilgiler fiziksel ağ kabloları üzerinden doğrudan taşınır.
          </p>
        </div>

        {/* Wireless */}
        <div
          className="rounded-2xl bg-white border-2 p-5 flex flex-col gap-3.5 shadow-sm min-h-0 overflow-hidden"
          style={{
            borderColor: stage >= 2 ? '#059669' : '#CBD5E1',
            opacity: r2(wirelessT),
            transform: `translateY(${r2(lerp(16, 0, wirelessT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[24px] font-extrabold text-slate-900">Kablosuz Bağlantı</span>
            <span className="px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold flex items-center gap-1.5">
              <Radio className="w-4 h-4" />
              <span>Radyo Dalgaları</span>
            </span>
          </div>
          <PhotoCard
            src={`${ASSET_BASE}/wireless-adapter.jpg`}
            alt="USB kablosuz ağ adaptörü"
            className="flex-1"
          />
          <div
            className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-2.5 text-[17px] font-bold text-amber-950"
            style={{
              opacity: r2(adapterWarnT),
              transform: `translateY(${r2(lerp(10, 0, adapterWarnT))}px)`,
            }}
          >
            Kablo olmasa da modem ve kablosuz ağ adaptörü donanımı gerekir!
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 16 — AĞ YAZILIMI VE BİLEŞENLERİN ÖNEMİ (process-flow) */
export function NetScene16NetworkSoftware(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'Ağ yazılımları', fallbackProgress: 0.25 },
    { phrase: 'veri trafiğini yönetir', fallbackProgress: 0.55 },
    { phrase: 'bileşenlerden biri eksik olduğunda', fallbackProgress: 0.78 },
  ]);

  const missingComponent = stage >= 2;
  const swCardT = easeOutCubic(cueProgress(props, 'veri trafiğini yönetir', 0.45, 0.68, 0.65));
  const missingCardT = easeOutCubic(cueProgress(props, 'bileşenlerden biri eksik olduğunda', 0.7, 0.9, 0.65));
  useNetSfx(missingComponent, props.isPlaying, 'wrong', 0.18);

  return (
    <NetStage
      ariaLabel="Ağ Yazılımı ve Bileşenlerin Önemi"
      eyebrow="Donanım ve Yazılım Uyumu"
      title="Ağın Görünmeyen Yönetimi"
      tag="Donanım + Yazılım = Çalışan Ağ"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] flex flex-col gap-5">
        <div className="flex-1 grid grid-cols-3 gap-6 items-stretch min-h-0 overflow-hidden">
          {/* Hardware */}
          <div className="rounded-2xl bg-white border-2 border-sky-200 p-6 flex flex-col justify-between shadow-sm">
            <div className="flex items-center gap-3 text-sky-800 font-extrabold text-[22px]">
              <Cpu className="w-8 h-8" />
              <span>1. Ağ Donanımları</span>
            </div>
            <p className="text-[18px] text-slate-700">
              Ethernet kartı, kablo, modem ve yönlendiriciler fiziksel bağlantıyı kurar.
            </p>
            <div className="px-4 py-2 rounded-xl bg-sky-50 text-sky-900 font-bold text-[16px] text-center">
              Fiziksel Katman
            </div>
          </div>

          {/* Software */}
          <div
            className="rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm"
            style={{
              borderColor: stage >= 1 ? '#059669' : '#CBD5E1',
              opacity: r2(swCardT),
              transform: `translateY(${r2(lerp(16, 0, swCardT))}px)`,
            }}
          >
            <div className="flex items-center gap-3 text-emerald-800 font-extrabold text-[22px]">
              <ShieldCheck className="w-8 h-8" />
              <span>2. Ağ Yazılımları</span>
            </div>
            <p className="text-[18px] text-slate-700">
              İletişim kurallarını belirler ve veri trafiğini düzenli biçimde yönetir.
            </p>
            <div className="px-4 py-2 rounded-xl bg-emerald-50 text-emerald-900 font-bold text-[16px] text-center">
              Yönetim Katmanı
            </div>
          </div>

          {/* Missing component simulation */}
          <div
            className="rounded-2xl p-6 border-2 flex flex-col justify-between shadow-sm transition-colors"
            style={{
              backgroundColor: missingComponent ? '#FFF1F2' : '#FFFFFF',
              borderColor: missingComponent ? '#E11D48' : '#CBD5E1',
              opacity: r2(missingCardT),
              transform: `translateY(${r2(lerp(16, 0, missingCardT))}px)`,
            }}
          >
            <div className="flex items-center gap-3 font-extrabold text-[22px]" style={{ color: missingComponent ? '#BE123C' : '#0F172A' }}>
              <AlertTriangle className="w-8 h-8" />
              <span>{missingComponent ? 'Bileşen Eksik!' : '3. Birlikte Çalışma'}</span>
            </div>
            <p className="text-[18px] text-slate-800">
              {missingComponent
                ? 'Kart, modem veya yazılım eksik olursa veri aktarımı aksar!'
                : 'Donanım ve yazılım uyum içinde çalıştığında ağ sorunsuz akar.'}
            </p>
            <div
              className="px-4 py-2 rounded-xl font-bold text-[16px] text-center"
              style={{
                backgroundColor: missingComponent ? '#FFE4E6' : '#ECFDF5',
                color: missingComponent ? '#9F1239' : '#065F46',
              }}
            >
              {missingComponent ? 'Bağlantı Kesildi' : 'İletim Aktif'}
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}
