'use client';

import React from 'react';
import { CloudRain, Flame, Radio, ShieldCheck, Sparkles, Wind } from 'lucide-react';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, IklimFrame, PhotoCard, r2 } from './shared';

/* SAHNE 07 – Atmosferin Dikey Yapısı */
export function Scene07LayersOverview(props: PreviewSceneProps) {
  const s2 = hasReachedCue(props, 'kendine özgü özellikleri', 0.35);
  const s3 = hasReachedCue(props, 'Dünya yüzeyinden başlayarak', 0.65);

  const layers = [
    { name: 'Ekzosfer', km: '600+ km', note: 'Uzaya geçiş bölgesi', color: 'bg-slate-100 border-slate-300 text-slate-900', show: s3 },
    { name: 'Termosfer', km: '85–600 km', note: 'Kutup ışıkları ve iyonlaşma', color: 'bg-indigo-50 border-indigo-200 text-indigo-950', show: s3 },
    { name: 'Mezosfer', km: '50–85 km', note: 'Gök taşlarının parçalandığı katman', color: 'bg-sky-50 border-sky-200 text-sky-950', show: s2 },
    { name: 'Stratosfer', km: '12–50 km', note: 'Ozon tabakası (O₃)', color: 'bg-teal-50 border-teal-200 text-teal-950', show: s2 },
    { name: 'Troposfer', km: '0–12 km', note: 'Hava olaylarının gerçekleştiği katman', color: 'bg-emerald-50 border-emerald-300 text-emerald-950', show: true },
  ];

  return (
    <IklimFrame
      eyebrow="Bölüm B · Atmosferin Katmanları"
      title="Atmosferin Dikey Yapısı"
      rightTag="5 Temel Katman"
      caption="Yerden uzaya doğru beş katman farklı sıcaklık ve gaz özelliklerine sahiptir."
      thumbnail={props.thumbnail}
      ariaLabel="Atmosferin Dikey Yapısı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] flex flex-col justify-center gap-2.5 min-h-0">
        {layers.map((layer) => (
          <CueReveal key={layer.name} visible={layer.show} fromY={10}>
            <div className={`rounded-2xl border px-6 py-3 flex items-center justify-between shadow-sm ${layer.color}`}>
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 rounded-full bg-white/90 border border-slate-200 text-[13px] font-black text-slate-700 w-[108px] text-center">
                  {layer.km}
                </span>
                <span className="text-[20px] font-black">{layer.name}</span>
              </div>
              <span className="text-[16px] font-bold">{layer.note}</span>
            </div>
          </CueReveal>
        ))}
      </div>
    </IklimFrame>
  );
}

/* SAHNE 08 – Troposfer */
export function Scene08Troposphere(props: PreviewSceneProps) {
  const gasCue = hasReachedCue(props, 'yüzde sekseni', 0.25);
  const rainCue = hasReachedCue(props, 'hava olayları troposferde', 0.55);
  const tempCue = hasReachedCue(props, 'yükseldikçe sıcaklık azalır', 0.78);
  const dropY = r2((props.progress * 120) % 45);

  return (
    <IklimFrame
      eyebrow="Katman 1 · 0–12 km"
      title="Troposfer: Hava Olaylarının Katmanı"
      rightTag="En Yoğun Katman"
      caption="Yerden yayılan ısı nedeniyle troposferde yükseldikçe sıcaklık azalır."
      thumbnail={props.thumbnail}
      ariaLabel="Troposfer"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 500 320" className="w-full h-[310px]">
            <rect x="0" y="0" width="500" height="320" rx="14" fill="#F0F9FF" />
            <rect x="0" y="270" width="500" height="50" fill="#86EFAC" />
            <text x="250" y="300" fontSize="15" fontWeight="800" fill="#065F46" textAnchor="middle">YERYÜZÜ (Isı Kaynağı)</text>

            {/* Cloud & falling rain */}
            <ellipse cx="180" cy="110" rx="68" ry="28" fill="#CBD5E1" />
            <ellipse cx="220" cy="105" rx="52" ry="24" fill="#E2E8F0" />
            {[150, 180, 210, 240].map((rx, idx) => (
              <line
                key={rx}
                x1={rx}
                y1={138 + ((dropY + idx * 11) % 40)}
                x2={rx - 4}
                y2={152 + ((dropY + idx * 11) % 40)}
                stroke="#0284C7"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}

            {/* Temperature profile */}
            <line x1="360" y1="250" x2="430" y2="50" stroke="#EF4444" strokeWidth="4" />
            <text x="395" y="40" fontSize="13" fontWeight="800" fill="#B91C1C" textAnchor="middle">12 km · -55 °C</text>
            <text x="395" y="264" fontSize="13" fontWeight="800" fill="#B91C1C" textAnchor="middle">0 km · +15 °C</text>
          </svg>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={gasCue}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm flex items-center gap-3">
              <Wind className="w-6 h-6 text-sky-700 shrink-0" />
              <div>
                <div className="text-[18px] font-black text-slate-900">Gazların ~%80’i Burada</div>
                <div className="text-[15px] font-medium text-slate-600">Su buharının tamamına yakını bu katmandadır.</div>
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={rainCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-4 flex items-center gap-3">
              <CloudRain className="w-6 h-6 text-sky-800 shrink-0" />
              <div className="text-[16px] font-bold text-sky-950">
                Bulut, yağmur, rüzgâr ve kar gibi tüm hava olayları burada oluşur.
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={tempCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-4 text-[16px] font-bold text-amber-950">
              Yükseldikçe sıcaklık yaklaşık her 200 m’de 1 °C azalır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 09 – Stratosfer */
export function Scene09Stratosphere(props: PreviewSceneProps) {
  const ozoneCue = hasReachedCue(props, 'Ozon tabakası', 0.25);
  const tempCue = hasReachedCue(props, 'yükseldikçe sıcaklık artar', 0.6);
  const uvY = r2(20 + clamp01(props.progress * 1.4) * 110);

  return (
    <IklimFrame
      eyebrow="Katman 2 · 12–50 km"
      title="Stratosfer: Ozon Kalkanı"
      rightTag="Sıcaklık Artar ↑"
      caption="Ozon tabakası UV ışınlarını soğurduğu için stratosferde yükseldikçe sıcaklık artar."
      thumbnail={props.thumbnail}
      ariaLabel="Stratosfer"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 500 320" className="w-full h-[310px]">
            <rect x="0" y="0" width="500" height="320" rx="14" fill="#F0FDFA" />
            <rect x="20" y="130" width="460" height="58" rx="10" fill="#99F6E4" stroke="#0D9488" strokeWidth="2" />
            <text x="250" y="164" fontSize="16" fontWeight="900" fill="#134E4A" textAnchor="middle">
              OZON TABAKASI (O₃) · UV KALKANI
            </text>
            {[120, 210, 300].map((x) => (
              <g key={x}>
                <line x1={x} y1="18" x2={x} y2={Math.min(128, uvY)} stroke="#7C3AED" strokeWidth="4" strokeDasharray="8 5" />
                <circle cx={x} cy={Math.min(128, uvY)} r="6" fill="#7C3AED" />
              </g>
            ))}
            <text x="250" y="245" fontSize="16" fontWeight="800" fill="#0F766E" textAnchor="middle">
              UV soğurulur → Sıcaklık yükseldikçe artar ↑
            </text>
          </svg>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={ozoneCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-5 flex items-start gap-3">
              <ShieldCheck className="w-7 h-7 text-teal-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[19px] font-black text-teal-950">Zararlı Morötesi (UV) Kalkanı</div>
                <p className="text-[15px] font-medium text-teal-900 mt-1">
                  Ozon gazı Güneş’ten gelen zararlı UV ışınlarının büyük bölümünü tutar.
                </p>
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={tempCue}>
            <div className="rounded-2xl bg-white border border-slate-200 p-5 text-[16px] font-bold text-slate-800 shadow-sm">
              Troposferin aksine, enerji ozonda tutulduğu için stratosferde yükseldikçe sıcaklık artar.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 10 – Mezosfer */
export function Scene10Mesosphere(props: PreviewSceneProps) {
  const breakCue = hasReachedCue(props, 'bu katmanda parçalanır', 0.55);
  const mx = r2(70 + clamp01(props.progress) * 320);
  const my = r2(35 + clamp01(props.progress) * 190);

  return (
    <IklimFrame
      eyebrow="Katman 3 · 50–85 km"
      title="Mezosfer: Gök Taşlarına Karşı Kalkan"
      rightTag="Sürtünme & Isınma"
      caption="Uzaydan gelen gök taşlarının büyük bölümü mezosferde yanarak parçalanır."
      thumbnail={props.thumbnail}
      ariaLabel="Mezosfer"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('meteor-trail.jpg')}
            alt="Atmosferde meteor izi"
            label="Gök Taşı Parçalanması"
            sublabel="Sürtünme etkisiyle ışıklı iz oluşturur"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <svg viewBox="0 0 460 190" className="w-full h-[180px]">
              <rect x="0" y="0" width="460" height="190" rx="12" fill="#EEF2FF" />
              <line x1="70" y1="35" x2={mx} y2={my} stroke="#F59E0B" strokeWidth="5" strokeLinecap="round" />
              <circle cx={mx} cy={my} r={breakCue ? 4 : 9} fill="#EA580C" />
              <text x="230" y="172" fontSize="14" fontWeight="800" fill="#3730A3" textAnchor="middle">
                Mezosfer (50–85 km) · Doğal Koruma
              </text>
            </svg>
          </div>
          <CueReveal visible={breakCue}>
            <div className="rounded-xl bg-indigo-50 border border-indigo-200 px-4 py-3 text-[16px] font-bold text-indigo-950 flex items-center gap-2">
              <Flame className="w-5 h-5 text-amber-600 shrink-0" />
              <span>Yeryüzüne ulaşabilecek gök taşlarına karşı doğal kalkan görevi görür.</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 11 – Termosfer */
export function Scene11Thermosphere(props: PreviewSceneProps) {
  const auroraCue = hasReachedCue(props, 'kutup ışıklarının', 0.35);
  const radioCue = hasReachedCue(props, 'radyo dalgalarının', 0.65);

  return (
    <IklimFrame
      eyebrow="Katman 4 · 85–600 km"
      title="Termosfer: Kutup Işıkları ve İyonlaşma"
      rightTag="İyonosfer"
      caption="Termosferdeki iyonlaşmış gazlar kutup ışıklarına ve radyo dalgası yansımasına yol açar."
      thumbnail={props.thumbnail}
      ariaLabel="Termosfer"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('aurora-borealis.jpg')}
            alt="Kutup ışıkları"
            label="Kutup Işıkları (Aurora)"
            sublabel="Güneş parçacıklarının iyonlaşmış gazlarla etkileşimi"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={auroraCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-200 p-4 flex items-center gap-3">
              <Sparkles className="w-6 h-6 text-teal-700 shrink-0" />
              <div className="text-[16px] font-bold text-teal-950">
                Gazların iyonlaşması kutup ışıklarının (Aurora) oluşumunu sağlar.
              </div>
            </div>
          </CueReveal>
          <CueReveal visible={radioCue}>
            <div className="rounded-2xl bg-white border border-sky-200 p-4 shadow-sm flex items-center gap-3">
              <Radio className="w-6 h-6 text-sky-700 shrink-0" />
              <div className="text-[16px] font-bold text-slate-900">
                İyonosfer tabakası radyo dalgalarını yansıtarak uzun mesafe iletişimini destekler.
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 12 – Ekzosfer */
export function Scene12Exosphere(props: PreviewSceneProps) {
  const spaceCue = hasReachedCue(props, 'geçiş bölgesidir', 0.55);
  const drift = r2(props.progress * 26);

  return (
    <IklimFrame
      eyebrow="Katman 5 · 600+ km"
      title="Ekzosfer: Uzaya Geçiş"
      rightTag="En Dış Katman"
      caption="Ekzosferde gaz parçacıkları çok seyrektir ve çekim etkisi giderek azalır."
      thumbnail={props.thumbnail}
      ariaLabel="Ekzosfer"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-7 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 560 310" className="w-full h-[300px]">
            <defs>
              <linearGradient id="exoGrad" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0%" stopColor="#BAE6FD" />
                <stop offset="100%" stopColor="#F8FAFC" />
              </linearGradient>
            </defs>
            <rect x="0" y="0" width="560" height="310" rx="14" fill="url(#exoGrad)" />
            {[
              [90, 250], [160, 230], [230, 260], [310, 240], [390, 255], [460, 235],
              [120, 175], [270, 165], [410, 180],
              [180, 95], [350, 75], [260, 42],
            ].map(([cx, cy], idx) => (
              <circle
                key={idx}
                cx={cx}
                cy={r2(cy - drift * (idx > 8 ? 0.8 : 0.3))}
                r={idx > 8 ? 5 : 7}
                fill="#0284C7"
                opacity={idx > 8 ? 0.45 : 0.8}
              />
            ))}
            <text x="280" y="34" fontSize="14" fontWeight="800" fill="#334155" textAnchor="middle">UZAY BOŞLUĞU</text>
            <text x="280" y="294" fontSize="14" fontWeight="800" fill="#0369A1" textAnchor="middle">ALT KATMANLARA DOĞRU YOĞUNLUK ARTAR</text>
          </svg>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Gaz molekülleri arasındaki mesafe çok büyüktür; yer çekimi zayıflar.
          </div>
          <CueReveal visible={spaceCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[16px] font-bold text-sky-950">
              Atmosfer ile uzay boşluğu arasındaki son geçiş kuşağıdır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 13 – Troposfer ve Stratosfer Karşılaştırması */
export function Scene13LayerComparison(props: PreviewSceneProps) {
  const stratoCue = hasReachedCue(props, 'Stratosferde ise', 0.48);

  return (
    <IklimFrame
      eyebrow="Katman Karşılaştırması"
      title="Troposfer ve Stratosfer"
      rightTag="Zıt Sıcaklık Eğilimi"
      caption="Troposferde yükseldikçe sıcaklık düşer; stratosferde ozon nedeniyle artar."
      thumbnail={props.thumbnail}
      ariaLabel="Troposfer ve Stratosfer Karşılaştırması"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border-2 border-sky-300 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[22px] font-black text-sky-900">Troposfer (0–12 km)</div>
          <div className="rounded-xl bg-sky-50 p-4 text-[16px] font-bold text-sky-950">
            • Su buharı yoğun → Bulut, yağmur, kar oluşur.
          </div>
          <div className="rounded-xl bg-blue-50 p-4 text-[17px] font-black text-blue-900">
            ↑ Yükseldikçe Sıcaklık AZALIR ↓
          </div>
        </div>

        <div className="col-span-6 min-h-0">
          <div
            className="rounded-2xl bg-white border-2 border-teal-300 p-6 shadow-sm flex flex-col gap-3 transition-opacity duration-300"
            style={{ opacity: stratoCue ? 1 : 0.3 }}
          >
            <div className="text-[22px] font-black text-teal-900">Stratosfer (12–50 km)</div>
            <div className="rounded-xl bg-teal-50 p-4 text-[16px] font-bold text-teal-950">
              • Ozon tabakası UV ışınlarını soğurur.
            </div>
            <div className="rounded-xl bg-amber-50 p-4 text-[17px] font-black text-amber-900">
              ↑ Yükseldikçe Sıcaklık ARTAR ↑
            </div>
          </div>
        </div>
      </div>
    </IklimFrame>
  );
}
