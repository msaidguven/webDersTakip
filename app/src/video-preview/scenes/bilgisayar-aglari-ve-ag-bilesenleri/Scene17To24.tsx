'use client';

import React from 'react';
import {
  Activity,
  CheckCircle2,
  Fan,
  FileImage,
  HelpCircle,
  Leaf,
  Loader2,
  Package,
  Power,
  Search,
  X,
  Zap,
} from 'lucide-react';
import {
  clamp01,
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { ASSET_BASE, NetStage, PhotoCard, r2, useNetSfx } from './shared';

/** SAHNE 17 — VERİ PAKETİ (spatial-transformation) */
export function NetScene17DataPacket(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'küçük parçalara ayrılır', fallbackProgress: 0.28 },
    { phrase: 'veri paketi denir', fallbackProgress: 0.5 },
    { phrase: 'gönderici adresi', fallbackProgress: 0.72 },
    { phrase: 'sıra numarası', fallbackProgress: 0.86 },
  ]);

  const splitT = easeInOutCubic(cueProgress(props, 'küçük parçalara ayrılır', 0.2, 0.55, 1.0));
  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Veri Paketi"
      eyebrow="Veri İletim Süreci • 1"
      title="Büyük Bilgi Küçük Parçalara Ayrılır"
      tag="Veri Paketi = Adreslenmiş Küçük Parça"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex items-center justify-between gap-8">
        {/* Left: Whole Large File */}
        <div className="w-[300px] h-[340px] rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 flex flex-col items-center justify-center gap-4">
          <FileImage className="w-20 h-20 text-sky-700" />
          <div className="text-[22px] font-extrabold text-slate-900 text-center">Büyük Dosya</div>
          <div className="text-[17px] font-semibold text-slate-600 text-center">
            Tek parça hâlinde gönderilmez
          </div>
        </div>

        {/* Center arrow */}
        <div className="flex flex-col items-center gap-2">
          <div className="px-4 py-1.5 rounded-full bg-amber-100 text-amber-900 text-[16px] font-bold">
            Parçalanır
          </div>
          <div className="w-20 h-2 bg-sky-500 rounded-full" />
        </div>

        {/* Right: 3 Addressed Data Packets separating */}
        <div className="flex-1 flex flex-col gap-4">
          {[1, 2, 3].map((num) => {
            const offset = (num - 2) * lerp(0, 10, splitT);
            const itemT = clamp01(splitT * 1.4 - (num - 1) * 0.18);
            return (
              <div
                key={num}
                className="rounded-2xl bg-white border-2 p-4 flex items-center justify-between shadow-sm"
                style={{
                  borderColor: stage >= 2 ? '#0284C7' : '#CBD5E1',
                  opacity: r2(itemT),
                  transform: `translateY(${r2(offset + lerp(12, 0, itemT))}px)`,
                }}
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-sky-600 text-white flex items-center justify-center font-black text-[20px]">
                    #{num}
                  </div>
                  <div>
                    <div className="text-[19px] font-extrabold text-slate-900">
                      Veri Paketi {num}
                    </div>
                    <div className="text-[16px] font-semibold text-slate-600">
                      Gönderici: PC-A • Alıcı: PC-B
                    </div>
                  </div>
                </div>

                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-900 text-[16px] font-bold">
                  Sıra No: {num}/3
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 18 — YÖNLENDİRME (timeline-map) */
export function NetScene18PacketRouting(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'yönlendiriciler', fallbackProgress: 0.34 },
    { phrase: 'hangi yoldan ilerleyeceğini', fallbackProgress: 0.58 },
    { phrase: 'farklı yollardan', fallbackProgress: 0.8 },
  ]);

  const routeT = easeInOutCubic(cueProgress(props, 'hangi yoldan ilerleyeceğini', 0.35, 0.92, 1.2));
  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Yönlendirme"
      eyebrow="Veri İletim Süreci • 2"
      title="Paketler Hedefi Nasıl Bulur?"
      tag="Yönlendirme = Hedefe Uygun Rota"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={`${ASSET_BASE}/network-router.jpg`}
          alt="Fiziksel ağ yönlendirici cihazı"
          label="Yönlendirici (Router)"
          sublabel="Rota Seçer"
          className="col-span-4"
        />

        <div className="col-span-8 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Ağ Topolojisi ve Rotalar</span>
            <span className="px-3.5 py-1 rounded-full bg-sky-100 text-sky-900 text-[15px] font-bold">
              Alternatif Yollar
            </span>
          </div>

          <svg viewBox="0 0 680 300" className="w-full h-[290px]">
            {/* Route 1 (Top path) */}
            <path
              d="M 80 150 Q 240 40, 360 70 T 600 150"
              fill="none"
              stroke="#0284C7"
              strokeWidth="5"
              strokeDasharray="10 6"
            />
            {/* Route 2 (Bottom path) */}
            <path
              d="M 80 150 Q 240 260, 360 230 T 600 150"
              fill="none"
              stroke="#059669"
              strokeWidth="5"
              strokeDasharray="10 6"
            />

            {/* Source & Destination */}
            <circle cx="80" cy="150" r="34" fill="#E0F2FE" stroke="#0284C7" strokeWidth="3" />
            <text x="80" y="156" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">
              Kaynak
            </text>

            <circle cx="600" cy="150" r="34" fill="#ECFDF5" stroke="#059669" strokeWidth="3" />
            <text x="600" y="156" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="800">
              Hedef
            </text>

            {/* Intermediate Routers */}
            <rect x="315" y="45" width="90" height="44" rx="10" fill="#FFFFFF" stroke="#0284C7" strokeWidth="2.5" />
            <text x="360" y="73" textAnchor="middle" fill="#0369A1" fontSize="15" fontWeight="800">
              Rota A
            </text>

            <rect x="315" y="210" width="90" height="44" rx="10" fill="#FFFFFF" stroke="#059669" strokeWidth="2.5" />
            <text x="360" y="238" textAnchor="middle" fill="#047857" fontSize="15" fontWeight="800">
              Rota B
            </text>

            {/* Moving Packet 1 along Top Path */}
            <rect
              x={r2(lerp(122, 558, routeT) - 14)}
              y={r2(150 - Math.round(Math.sin(routeT * Math.PI) * 85) - 14)}
              width="28"
              height="28"
              rx="6"
              fill="#0284C7"
            />
            {/* Moving Packet 2 along Bottom Path */}
            <rect
              x={r2(lerp(122, 558, clamp01(routeT * 1.15 - 0.1)) - 14)}
              y={r2(150 + Math.round(Math.sin(clamp01(routeT * 1.15 - 0.1) * Math.PI) * 85) - 14)}
              width="28"
              height="28"
              rx="6"
              fill="#059669"
            />
          </svg>

          <p className="text-[18px] font-semibold text-slate-700 text-center">
            Farklı veri paketleri hedefe farklı yollardan ulaşabilir.
          </p>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 19 — PAKETLERİN BİRLEŞTİRİLMESİ (spatial-transformation) */
export function NetScene19PacketReassembly(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'sıra numaralarına göre', fallbackProgress: 0.3 },
    { phrase: 'doğru sırayla birleştirilir', fallbackProgress: 0.56 },
    { phrase: 'dosya yeniden oluşturulur', fallbackProgress: 0.8 },
  ]);

  const sortT = easeInOutCubic(cueProgress(props, 'doğru sırayla birleştirilir', 0.45, 0.85, 1.0));
  useNetSfx(stage >= 2, props.isPlaying, 'correct', 0.18);

  return (
    <NetStage
      ariaLabel="Paketlerin Birleştirilmesi"
      eyebrow="Veri İletim Süreci • 3"
      title="Parçalar Yeniden Bir Araya Geliyor"
      tag="Paketler Birleşir, Dosya Oluşur"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex items-center justify-between gap-8">
        {/* Arriving out-of-order packets */}
        <div className="w-[340px] flex flex-col gap-4">
          <div className="text-[20px] font-extrabold text-slate-900">1. Hedefe Ulaşan Paketler</div>
          {[3, 1, 2].map((num, idx) => (
            <div
              key={num}
              className="rounded-xl bg-amber-50 border-2 border-amber-300 px-5 py-4 flex items-center justify-between"
            >
              <span className="text-[19px] font-bold text-slate-900">Paket #{num}</span>
              <span className="text-[16px] font-semibold text-amber-900">
                Varış sırası: {idx + 1}.
              </span>
            </div>
          ))}
        </div>

        {/* Ordered merge */}
        <div className="flex-1 flex flex-col items-center gap-4">
          <div className="text-[20px] font-extrabold text-sky-900">2. Sıraya Göre Birleştirme</div>
          <div className="flex items-center gap-2">
            {[1, 2, 3].map((num) => (
              <div
                key={num}
                className="w-24 h-24 rounded-2xl bg-sky-600 text-white flex flex-col items-center justify-center shadow"
                style={{
                  transform: `translateX(${r2((2 - num) * lerp(18, 0, sortT))}px)`,
                }}
              >
                <Package className="w-8 h-8" />
                <span className="text-[18px] font-black">#{num}</span>
              </div>
            ))}
          </div>
          <div className="text-[17px] font-bold text-slate-600">1 → 2 → 3</div>
        </div>

        {/* Reassembled file */}
        <div
          className="w-[320px] h-[320px] rounded-2xl border-2 p-6 flex flex-col items-center justify-center gap-4 transition-colors"
          style={{
            backgroundColor: stage >= 2 ? '#ECFDF5' : '#F8FAFC',
            borderColor: stage >= 2 ? '#059669' : '#CBD5E1',
          }}
        >
          <CheckCircle2
            className="w-16 h-16"
            style={{ color: stage >= 2 ? '#059669' : '#94A3B8' }}
          />
          <div className="text-[24px] font-extrabold text-slate-900 text-center">
            {stage >= 2 ? 'Özgün Dosya Hazır!' : 'Birleştiriliyor...'}
          </div>
          <p className="text-[17px] font-semibold text-slate-700 text-center">
            Alıcı tarafından eksiksiz biçimde kullanılabilir.
          </p>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 20 — AĞ TRAFİĞİ VE GECİKME (data-visualization) */
export function NetScene20NetworkTraffic(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'ağ trafiği oluşur', fallbackProgress: 0.28 },
    { phrase: 'yığılmalar', fallbackProgress: 0.5 },
    { phrase: 'web sayfaları geç açılır', fallbackProgress: 0.72 },
    { phrase: 'videolar duraklayabilir', fallbackProgress: 0.88 },
  ]);

  const loadRatio = stage === 0 ? 35 : stage === 1 ? 82 : 95;
  const webDelayT = easeOutCubic(cueProgress(props, 'web sayfaları geç açılır', 0.62, 0.82, 0.65));
  const videoDelayT = easeOutCubic(cueProgress(props, 'videolar duraklayabilir', 0.82, 0.96, 0.65));
  useNetSfx(stage === 2, props.isPlaying, 'soft-alert', 0.18);

  return (
    <NetStage
      ariaLabel="Ağ Trafiği ve Gecikme"
      eyebrow="Ağ Performansı"
      title="İnternet Neden Yavaşlar?"
      tag="Yoğun Trafik = Gecikme"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Left: Traffic congestion visualization */}
        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-slate-900">Veri İletim Noktası</span>
            <span
              className="px-4 py-1 rounded-full text-[16px] font-bold"
              style={{
                backgroundColor: stage >= 1 ? '#FEE2E2' : '#E0F2FE',
                color: stage >= 1 ? '#9F1239' : '#0369A1',
              }}
            >
              Yoğunluk: %{loadRatio}
            </span>
          </div>

          {/* Queue of packets */}
          <div className="rounded-2xl bg-slate-50 border border-slate-200 p-5 flex flex-col gap-4 my-auto">
            <div className="flex items-center justify-between text-[17px] font-bold text-slate-700">
              <span>Bekleyen Paket Kuyruğu</span>
              <Activity className="w-6 h-6 text-rose-600" />
            </div>
            <div className="flex items-center gap-2 overflow-hidden">
              {Array.from({ length: stage >= 1 ? 9 : 3 }).map((_, idx) => (
                <div
                  key={idx}
                  className="w-12 h-12 rounded-xl bg-amber-500 text-white font-black flex items-center justify-center shrink-0"
                >
                  P{idx + 1}
                </div>
              ))}
            </div>
            <div className="h-4 rounded-full bg-slate-200 overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${loadRatio}%`,
                  backgroundColor: stage >= 1 ? '#E11D48' : '#0284C7',
                }}
              />
            </div>
          </div>

          <p className="text-[18px] font-semibold text-slate-700">
            Çok sayıda cihaz aynı anda veri gönderdiğinde yığılmalar yaşanır.
          </p>
        </div>

        {/* Right: User experience effect */}
        <div
          className="col-span-5 rounded-2xl bg-white border-2 border-amber-200 p-6 flex flex-col justify-between shadow-sm"
          style={{
            opacity: r2(webDelayT),
            transform: `translateY(${r2(lerp(16, 0, webDelayT))}px)`,
          }}
        >
          <div className="text-[22px] font-extrabold text-slate-900">Ağ Gecikmesi Sonuçları</div>

          <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 flex items-center gap-4">
            <Loader2 className="w-10 h-10 text-amber-700 shrink-0" />
            <div>
              <div className="text-[19px] font-extrabold text-slate-900">Web Sayfası Geç Açılır</div>
              <div className="text-[16px] text-slate-700">Yanıt paketi sırada bekler.</div>
            </div>
          </div>

          <div
            className="rounded-2xl p-5 border flex items-center gap-4"
            style={{
              backgroundColor: stage >= 3 ? '#FFF1F2' : '#F8FAFC',
              borderColor: stage >= 3 ? '#FDA4AF' : '#E2E8F0',
              opacity: r2(videoDelayT),
              transform: `translateY(${r2(lerp(12, 0, videoDelayT))}px)`,
            }}
          >
            <div className="w-10 h-10 rounded-full bg-rose-600 text-white flex items-center justify-center font-black shrink-0">
              II
            </div>
            <div>
              <div className="text-[19px] font-extrabold text-slate-900">Videolar Duraklayabilir</div>
              <div className="text-[16px] text-slate-700">Veri akışı geçici olarak yavaşlar.</div>
            </div>
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 21 — VERİ MERKEZLERİ VE ENERJİ (macro-focus) */
export function NetScene21DataCenterEnergy(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'büyük sunucu merkezlerinde', fallbackProgress: 0.34 },
    { phrase: 'soğutma sistemlerinin', fallbackProgress: 0.65 },
    { phrase: 'enerji tüketir', fallbackProgress: 0.85 },
  ]);

  const panT = easeInOutCubic(cueProgress(props, 'büyük sunucu merkezlerinde', 0.2, 0.6, 1.0));
  const coolingCardT = easeOutCubic(cueProgress(props, 'soğutma sistemlerinin', 0.52, 0.78, 0.7));
  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.16);

  return (
    <NetStage
      ariaLabel="Veri Merkezleri ve Enerji"
      eyebrow="Dijital Altyapı ve Enerji"
      title="İnternetin Görünmeyen Enerji İhtiyacı"
      tag="Dijital Hizmetler de Enerji Tüketir"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <PhotoCard
          src={`${ASSET_BASE}/data-center.jpg`}
          alt="Gerçek veri merkezi sunucu odası"
          label="Veri Merkezi"
          sublabel="7/24 Elektrik"
          className="col-span-6"
          imgStyle={{ transform: `scale(${r2(lerp(1.0, 1.12, panT))})` }}
        />

        <div
          className="col-span-6 flex min-h-0"
          style={{
            opacity: r2(coolingCardT),
            transform: `translateY(${r2(lerp(16, 0, coolingCardT))}px)`,
          }}
        >
          <PhotoCard
            src={`${ASSET_BASE}/data-center-cooling.jpg`}
            alt="Veri merkezi soğutma kulesi altyapısı"
            label="Soğutma Sistemi"
            sublabel="Isı Kontrolü"
            className="w-full"
          >
            <div className="absolute right-4 top-4 px-4 py-2 rounded-full bg-white/95 border border-sky-300 shadow flex items-center gap-2">
              <Fan className="w-5 h-5 text-sky-600" />
              <span className="text-[16px] font-bold text-slate-900">Hava Akışı ve Soğutma</span>
            </div>
            <div className="absolute left-4 bottom-4 px-4 py-2 rounded-full bg-amber-50 border border-amber-300 shadow flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-600" />
              <span className="text-[16px] font-bold text-amber-950">Sürekli Enerji Tüketimi</span>
            </div>
          </PhotoCard>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 22 — DİJİTAL KARBON AYAK İZİ (data-visualization) */
export function NetScene22DigitalCarbonFootprint(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'sera gazlarının', fallbackProgress: 0.34 },
    { phrase: 'dijital karbon ayak izi denir', fallbackProgress: 0.62 },
    { phrase: 'bu etki de büyüyebilir', fallbackProgress: 0.84 },
  ]);

  const bar1 = lerp(32, 62, clamp01(props.progress * 1.4));
  const bar2 = lerp(45, 88, clamp01(props.progress * 1.2));

  useNetSfx(stage === 1, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Dijital Karbon Ayak İzi"
      eyebrow="Çevresel Etki"
      title="Dijital Dünyanın Çevreye Etkisi"
      tag="Dijital Karbon Ayak İzi"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-12 gap-6 items-stretch min-h-0 overflow-hidden">
        <div className="col-span-5 rounded-2xl bg-white border-2 border-amber-200 p-6 flex flex-col justify-between shadow-sm">
          <div>
            <span className="px-3.5 py-1 rounded-full bg-amber-100 text-amber-900 text-[15px] font-bold">
              Tanım
            </span>
            <h3 className="text-[28px] font-extrabold text-slate-900 mt-3">
              Dijital Karbon Ayak İzi
            </h3>
            <p className="text-[19px] text-slate-700 mt-3 leading-relaxed">
              Dijital cihazların ve internet servislerinin tükettiği enerji nedeniyle atmosfere salınan sera gazlarının çevresel etkisidir.
            </p>
          </div>

          <div className="rounded-xl bg-amber-50 border border-amber-200 p-4 flex items-center gap-3">
            <Zap className="w-7 h-7 text-amber-700 shrink-0" />
            <span className="text-[18px] font-bold text-amber-950">
              Kullanım arttıkça enerji tüketimi ve etki büyür.
            </span>
          </div>
        </div>

        <div className="col-span-7 rounded-2xl bg-white border border-slate-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="text-[22px] font-extrabold text-slate-900">
            Kullanım Yoğunluğuna Göre Etki
          </div>

          <div className="flex flex-col gap-6 my-auto">
            <div>
              <div className="flex justify-between text-[18px] font-bold text-slate-800 mb-2">
                <span>Normal Günlük Kullanım</span>
                <span className="text-sky-700">Orta Enerji</span>
              </div>
              <div className="h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                <div className="h-full bg-sky-600 rounded-full" style={{ width: `${r2(bar1)}%` }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-[18px] font-bold text-slate-800 mb-2">
                <span>Yüksek Çözünürlüklü Sürekli Akış</span>
                <span className="text-rose-700">Yüksek Karbon Etkisi</span>
              </div>
              <div className="h-8 rounded-full bg-slate-100 border border-slate-200 overflow-hidden">
                <div className="h-full bg-rose-600 rounded-full" style={{ width: `${r2(bar2)}%` }} />
              </div>
            </div>
          </div>

          <div className="text-[18px] font-semibold text-slate-600 text-center">
            Her çevrimiçi işlem veri merkezlerinde enerji harcar.
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 23 — DİJİTAL KARBON AYAK İZİNİ AZALTMAK (before-after) */
export function NetScene23ReduceFootprint(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'enerji tüketimini artırabilir', fallbackProgress: 0.34 },
    { phrase: 'sekmeleri kapatmak', fallbackProgress: 0.58 },
    { phrase: 'cihazları tamamen kapatmak', fallbackProgress: 0.8 },
  ]);

  const reduced = stage >= 1;
  const ecoCardT = easeOutCubic(cueProgress(props, 'sekmeleri kapatmak', 0.48, 0.72, 0.7));
  useNetSfx(stage >= 2, props.isPlaying, 'correct', 0.18);

  return (
    <NetStage
      ariaLabel="Dijital Karbon Ayak İzini Azaltmak"
      eyebrow="Çevre Dostu Alışkanlıklar"
      title="Küçük Alışkanlıklar, Daha Az Enerji"
      tag="Gereksiz Kullanımı Azalt!"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] grid grid-cols-2 gap-6 items-stretch min-h-0 overflow-hidden">
        {/* Before: Wasteful habits */}
        <div className="rounded-2xl bg-white border-2 border-rose-200 p-6 flex flex-col justify-between shadow-sm">
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-rose-900">Enerjiyi Artıranlar</span>
            <span className="px-3 py-1 rounded-full bg-rose-100 text-rose-900 text-[15px] font-bold">
              Kaçınalım
            </span>
          </div>
          <div className="flex flex-col gap-3 my-auto">
            {[
              'Gereksiz videoları açık bırakmak',
              'Kullanılmayan dosyaları sunucuda tutmak',
              'Büyük dosyaları gereksiz yere göndermek',
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl bg-rose-50 border border-rose-200 px-4 py-3 flex items-center gap-3 text-[18px] font-semibold text-slate-800"
              >
                <X className="w-5 h-5 text-rose-600 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* After: Eco-friendly habits */}
        <div
          className="rounded-2xl bg-white border-2 p-6 flex flex-col justify-between shadow-sm transition-colors"
          style={{
            borderColor: reduced ? '#059669' : '#CBD5E1',
            opacity: r2(ecoCardT),
            transform: `translateY(${r2(lerp(16, 0, ecoCardT))}px)`,
          }}
        >
          <div className="flex items-center justify-between">
            <span className="text-[22px] font-extrabold text-emerald-900">Ayak İzini Küçültenler</span>
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-900 text-[15px] font-bold flex items-center gap-1.5">
              <Leaf className="w-4 h-4" />
              <span>Tasarruf</span>
            </span>
          </div>
          <div className="flex flex-col gap-3 my-auto">
            {[
              'Kullanılmayan sekmeleri kapatmak',
              'Gereksiz dosyaları temizlemek',
              'Cihazları tamamen kapatmak',
            ].map((item, i) => (
              <div
                key={i}
                className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 flex items-center gap-3 text-[18px] font-bold text-slate-900"
              >
                <Power className="w-5 h-5 text-emerald-700 shrink-0" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </NetStage>
  );
}

/** SAHNE 24 — ARAŞTIRMA VE DOĞRU SORU SORMA (knowledge-challenge) */
export function NetScene24Inquiry(props: PreviewSceneProps) {
  const { stage } = cueStage(props, [
    { phrase: 'doğru sorular sormalıyız', fallbackProgress: 0.28 },
    { phrase: 'modem olmadan', fallbackProgress: 0.5 },
    { phrase: 'veri aktarımı nasıl etkilenir', fallbackProgress: 0.72 },
    { phrase: 'araştırmamıza yön verir', fallbackProgress: 0.88 },
  ]);

  const q1T = easeOutCubic(cueProgress(props, 'modem olmadan', 0.35, 0.6, 0.7));
  const q2T = easeOutCubic(cueProgress(props, 'veri aktarımı nasıl etkilenir', 0.6, 0.85, 0.7));

  useNetSfx(stage === 1 || stage === 2, props.isPlaying, 'soft-pop', 0.18);

  return (
    <NetStage
      ariaLabel="Araştırma ve Doğru Soru Sorma"
      eyebrow="BTY.5.3.1 • Sorgulama Süreci"
      title="Doğru Bilgiye Nasıl Ulaşırız?"
      tag="Merak Et → Soru Sor → Araştır"
    >
      <div className="absolute left-[56px] right-[56px] top-[136px] bottom-[92px] rounded-2xl bg-white border border-slate-200 shadow-sm p-8 flex flex-col justify-between gap-5">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div className="flex items-center gap-3">
            <Search className="w-8 h-8 text-sky-600" />
            <span className="text-[24px] font-extrabold text-slate-900">Araştırma Defteri</span>
          </div>
          <span className="px-4 py-1.5 rounded-full bg-sky-50 text-sky-800 text-[16px] font-bold border border-sky-200">
            Açık ve Anlaşılır Sorular
          </span>
        </div>

        <div className="flex-1 flex flex-col justify-center gap-5">
          <div
            className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-5 flex items-center gap-4"
            style={{
              opacity: r2(q1T),
              transform: `translateY(${r2(lerp(12, 0, q1T))}px)`,
            }}
          >
            <HelpCircle className="w-9 h-9 text-sky-700 shrink-0" />
            <div>
              <span className="text-[15px] font-extrabold text-sky-800 uppercase">1. Araştırma Sorusu</span>
              <div className="text-[23px] font-extrabold text-slate-900">
                Modem olmadan kablosuz ağ çalışır mı?
              </div>
            </div>
          </div>

          <div
            className="rounded-2xl bg-emerald-50 border-2 border-emerald-200 p-5 flex items-center gap-4"
            style={{
              opacity: r2(q2T),
              transform: `translateY(${r2(lerp(12, 0, q2T))}px)`,
            }}
          >
            <HelpCircle className="w-9 h-9 text-emerald-700 shrink-0" />
            <div>
              <span className="text-[15px] font-extrabold text-emerald-800 uppercase">2. Araştırma Sorusu</span>
              <div className="text-[23px] font-extrabold text-slate-900">
                Ağ bileşenlerinden biri bozulursa veri aktarımı nasıl etkilenir?
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-slate-50 border border-slate-200 px-5 py-3 text-[18px] font-bold text-slate-700 text-center">
          Doğru sorular, güvenilir bilgiye ulaşmamıza yön verir.
        </div>
      </div>
    </NetStage>
  );
}
