'use client';

import React from 'react';
import {
  CheckCircle2,
  Coins,
  PackageCheck,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Timer,
} from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap } from '../../kit';
import { clamp01, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, PhotoCard, r2, TarimFrame } from './shared';

/* SAHNE 05 – Gıda Güvencesinin Dört Boyutu (FAO) */
export function Scene05FourDimensions(props: PreviewSceneProps) {
  const b1 = hasReachedCue(props, 'Birincisi bulunabilirlik', 0.22);
  const b2 = hasReachedCue(props, 'İkincisi erişilebilirlik', 0.42);
  const b3 = hasReachedCue(props, 'Üçüncüsü kullanılabilirlik', 0.62);
  const b4 = hasReachedCue(props, 'Dördüncüsü ise istikrar', 0.80);

  const activeCount = [b1, b2, b3, b4].filter(Boolean).length;
  const ringDash = 264;
  const ringOffset = r2(ringDash * (1 - activeCount / 4));

  const dimensions = [
    {
      num: '1',
      title: 'Bulunabilirlik',
      desc: 'Yeterli miktarda gıda üretimi, ithalat ve stok arzı',
      Icon: PackageCheck,
      vis: b1,
      cls: 'bg-teal-50 border-teal-300 text-teal-950',
    },
    {
      num: '2',
      title: 'Erişilebilirlik',
      desc: 'Ekonomik alım gücü ve fiziksel ulaşım imkânı',
      Icon: Coins,
      vis: b2,
      cls: 'bg-amber-50 border-amber-300 text-amber-950',
    },
    {
      num: '3',
      title: 'Kullanılabilirlik',
      desc: 'Besin değerini koruma, temiz su ve hijyen koşulları',
      Icon: Sparkles,
      vis: b3,
      cls: 'bg-sky-50 border-sky-300 text-sky-950',
    },
    {
      num: '4',
      title: 'İstikrar',
      desc: 'Kriz ve mevsim değişimlerinde kesintisiz süreklilik',
      Icon: Timer,
      vis: b4,
      cls: 'bg-emerald-50 border-emerald-300 text-emerald-950',
    },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 2 · Gıda Güvencesi"
      title="Gıda Güvencesinin Dört Boyutu"
      rightTag="FAO Çerçevesi"
      caption="Dört boyutun tamamı birlikte sağlanmadıkça gerçek gıda güvencesi oluşmaz."
      thumbnail={props.thumbnail}
      ariaLabel="Gıda Güvencesinin Dört Boyutu"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 items-center">
        {/* Left: Core definition + dynamic 4-part ring */}
        <div className="col-span-5 min-h-0 flex flex-col items-center justify-center gap-4">
          <div className="relative w-[220px] h-[220px] flex items-center justify-center">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90" aria-hidden="true">
              <circle cx="60" cy="60" r="42" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="10" />
              <circle
                cx="60"
                cy="60"
                r="42"
                fill="none"
                stroke="#0F766E"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray={ringDash}
                strokeDashoffset={ringOffset}
                style={{ transition: 'stroke-dashoffset 450ms ease-out' }}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
              <span className="text-[30px] font-black text-teal-900">{activeCount}/4</span>
              <span className="text-[14px] font-extrabold text-slate-700 leading-tight mt-0.5">
                Gıda Güvencesi Boyutu
              </span>
            </div>
          </div>

          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm text-center">
            <div className="text-[16px] font-extrabold text-slate-900">
              Her Zaman · Yeterli · Besleyici Gıda
            </div>
            <div className="text-[14px] font-medium text-slate-600 mt-1">
              Sağlıklı ve aktif bir yaşam için dört temel şart
            </div>
          </div>
        </div>

        {/* Right: 4 sequential dimension cards */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-3">
          {dimensions.map((d) => (
            <CueReveal key={d.num} visible={d.vis} fromY={10}>
              <div className={`rounded-2xl border px-4 py-3 shadow-sm flex items-center gap-3.5 ${d.cls}`}>
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-[16px] font-black shrink-0">
                  {d.num}
                </div>
                <d.Icon className="w-6 h-6 shrink-0" />
                <div>
                  <div className="text-[18px] font-extrabold leading-tight">{d.title}</div>
                  <div className="text-[14px] font-semibold opacity-85 mt-0.5">{d.desc}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 06 – Gıda Güvencesi ve Gıda Güvenliği Ayrımı */
export function Scene06SecurityVsSafety(props: PreviewSceneProps) {
  const secCue = hasReachedCue(props, 'Gıda güvencesi, yeterli', 0.25);
  const safCue = hasReachedCue(props, 'Gıda güvenliği ise', 0.52);
  const bothCue = hasReachedCue(props, 'ikisi birlikte', 0.82);

  return (
    <TarimFrame
      eyebrow="Bölüm 2 · Kavram Ayrımı"
      title="Gıda Güvencesi ve Gıda Güvenliği"
      rightTag="Karıştırma!"
      caption="Gıda güvencesi erişimi, gıda güvenliği ise besinin sağlığa uygunluğunu ifade eder."
      thumbnail={props.thumbnail}
      ariaLabel="Gıda Güvencesi ve Gıda Güvenliği"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        {/* Left: Real fresh market photo */}
        <div className="col-span-5 min-h-0">
          <PhotoCard
            src={asset('food-market-produce.jpg')}
            alt="Taze sebze ve meyve pazarı"
            label="Sofraya Ulaşan Gıda"
            sublabel="Hem erişilebilir hem de hijyenik olmalıdır"
            heightClass="h-[280px]"
          />
        </div>

        {/* Right: Two distinct concept cards + synthesis */}
        <div className="col-span-7 min-h-0 flex flex-col justify-center gap-3.5">
          <CueReveal visible={secCue}>
            <div className="rounded-2xl bg-teal-50 border border-teal-300 p-4 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[19px] font-extrabold text-teal-950">
                  Gıda Güvencesi (Food Security)
                </div>
                <p className="text-[15px] font-semibold text-teal-900 mt-0.5 leading-snug">
                  Yeterli miktarda gıdaya ekonomik ve fiziksel olarak sürekli ulaşabilmektir.
                </p>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={safCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-300 p-4 shadow-sm flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-sky-600 text-white flex items-center justify-center shrink-0">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <div className="text-[19px] font-extrabold text-sky-950">
                  Gıda Güvenliği (Food Safety)
                </div>
                <p className="text-[15px] font-semibold text-sky-900 mt-0.5 leading-snug">
                  Besinlerin fiziksel, kimyasal ve biyolojik tehlikelerden arınmış, sağlığa uygun olmasıdır.
                </p>
              </div>
            </div>
          </CueReveal>

          <CueReveal visible={bothCue}>
            <div className="rounded-2xl bg-white border border-[#D6CCB8] px-5 py-3 shadow-sm text-[16px] font-extrabold text-slate-900 text-center">
              Sağlıklı bir toplum için güvence + güvenlik birlikte sağlanmalıdır.
            </div>
          </CueReveal>
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 07 – Küresel Üretim ve Kırılgan Kuşaklar (CenteredAtlasMap) */
export function Scene07GlobalMap(props: PreviewSceneProps) {
  const blackSeaCue = hasReachedCue(props, 'Karadeniz çevresindeki', 0.25);
  const asiaCue = hasReachedCue(props, 'Güney ve Doğu Asya', 0.48);
  const sahelCue = hasReachedCue(props, 'Sahel kuşağı', 0.70);

  const cLon = 46;
  const cLat = 26;
  const zoom = lerp(1.35, 1.55, easeOutCubic(clamp01(props.progress)));

  const zones = [
    {
      name: 'Karadeniz Tahıl Havzası',
      lon: 34,
      lat: 47,
      color: '#0F766E',
      tag: 'Tahıl İhracatı',
      vis: blackSeaCue,
      cls: 'bg-teal-50 border-teal-300 text-teal-950',
    },
    {
      name: 'Güney ve Doğu Asya',
      lon: 98,
      lat: 22,
      color: '#0284C7',
      tag: 'Pirinç Havzaları',
      vis: asiaCue,
      cls: 'bg-sky-50 border-sky-300 text-sky-950',
    },
    {
      name: 'Sahel ve Kurak Kuşak',
      lon: 14,
      lat: 14,
      color: '#E11D48',
      tag: 'Yüksek Risk',
      vis: sahelCue,
      cls: 'bg-rose-50 border-rose-300 text-rose-950',
    },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 3 · Küresel Dağılış"
      title="Küresel Üretim ve Kırılgan Kuşaklar"
      rightTag="Dünya Haritası"
      caption="Üretim fazlalığı olan bölgeler ile açlık riski yaşayan kuşaklar farklıdır."
      thumbnail={props.thumbnail}
      ariaLabel="Küresel Üretim ve Kırılgan Kuşaklar"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Map container with mandatory relative min-h-0 overflow-hidden */}
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {zones.map((z) => {
              if (!z.vis) return null;
              const [px, py] = projectCenteredMap(z.lon, z.lat, cLon, cLat, zoom);
              return (
                <g key={z.name}>
                  <circle cx={r2(px)} cy={r2(py)} r="24" fill={z.color} fillOpacity="0.22" />
                  <circle cx={r2(px)} cy={r2(py)} r="10" fill={z.color} stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect
                    x={r2(px - 88)}
                    y={r2(py - 40)}
                    width="176"
                    height="24"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={z.color}
                    strokeWidth="2"
                  />
                  <text
                    x={r2(px)}
                    y={r2(py - 24)}
                    fontSize="12"
                    fontWeight="800"
                    fill="#0F172A"
                    textAnchor="middle"
                  >
                    {z.name}
                  </text>
                </g>
              );
            })}
          </CenteredAtlasMap>
        </div>

        {/* Right: Regional cards */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-3.5">
          <div className="rounded-2xl bg-white border border-[#D6CCB8] p-4 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-teal-800">
              Mekânsal Dengesizlik
            </div>
            <p className="text-[16px] font-bold text-slate-900 mt-1 leading-snug">
              Arz merkezleri ile gıda kırılganlığı yaşayan bölgeler haritada ayrışır.
            </p>
          </div>

          {zones.map((z) => (
            <CueReveal key={z.name} visible={z.vis} fromY={10}>
              <div className={`rounded-xl border px-4 py-3 shadow-sm flex items-center justify-between ${z.cls}`}>
                <div>
                  <div className="text-[16px] font-extrabold">{z.name}</div>
                  <div className="text-[13px] font-semibold opacity-85">{z.tag}</div>
                </div>
                {z.color === '#E11D48' ? (
                  <ShieldAlert className="w-5 h-5 shrink-0" />
                ) : (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                )}
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </TarimFrame>
  );
}

/* SAHNE 08 – Türkiye'nin Tarımsal Potansiyeli (CenteredAtlasMap) */
export function Scene08TurkeyMap(props: PreviewSceneProps) {
  const konyaCue = hasReachedCue(props, 'Konya Ovası', 0.25);
  const cukurovaCue = hasReachedCue(props, 'Çukurova', 0.42);
  const gapCue = hasReachedCue(props, 'Güneydoğu Anadolu Projesi', 0.62);
  const karadenizCue = hasReachedCue(props, 'Doğu Karadeniz', 0.78);

  const cLon = 35.2;
  const cLat = 39.1;
  const zoom = 4.4;

  const hubs = [
    {
      name: 'Konya Ovası',
      detail: 'Temel tahıl üretimi',
      lon: 32.5,
      lat: 38.0,
      dx: -95,
      dy: -38,
      color: '#D97706',
      vis: konyaCue,
    },
    {
      name: 'Çukurova',
      detail: 'Alüvyal delta · Yıl boyu tarım',
      lon: 35.3,
      lat: 36.9,
      dx: -35,
      dy: 32,
      color: '#0F766E',
      vis: cukurovaCue,
    },
    {
      name: 'GAP Havzası',
      detail: 'Sulamayla artan verim',
      lon: 38.8,
      lat: 37.2,
      dx: 92,
      dy: 28,
      color: '#0284C7',
      vis: gapCue,
    },
    {
      name: 'Doğu Karadeniz',
      detail: 'Çay ve fındık kuşağı',
      lon: 40.5,
      lat: 40.9,
      dx: 0,
      dy: -36,
      color: '#059669',
      vis: karadenizCue,
    },
  ];

  return (
    <TarimFrame
      eyebrow="Bölüm 3 · Türkiye"
      title="Türkiye’nin Tarımsal Potansiyeli"
      rightTag="Bölgesel Çeşitlilik"
      caption="Farklı iklim ve yer şekilleri Türkiye’ye güçlü bir ürün çeşitliliği kazandırır."
      thumbnail={props.thumbnail}
      ariaLabel="Türkiye’nin Tarımsal Potansiyeli"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        {/* Centered Anatolia Map */}
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-[#D6CCB8] shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {hubs.map((h) => {
              if (!h.vis) return null;
              const [px, py] = projectCenteredMap(h.lon, h.lat, cLon, cLat, zoom);
              return (
                <g key={h.name}>
                  <circle cx={r2(px)} cy={r2(py)} r="16" fill={h.color} fillOpacity="0.22" />
                  <circle cx={r2(px)} cy={r2(py)} r="8" fill={h.color} stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect
                    x={r2(px + h.dx - 70)}
                    y={r2(py + h.dy - 12)}
                    width="140"
                    height="24"
                    rx="12"
                    fill="#FFFFFF"
                    stroke={h.color}
                    strokeWidth="2"
                  />
                  <text
                    x={r2(px + h.dx)}
                    y={r2(py + h.dy + 4)}
                    fontSize="12"
                    fontWeight="800"
                    fill="#0F172A"
                    textAnchor="middle"
                  >
                    {h.name}
                  </text>
                </g>
              );
            })}
          </CenteredAtlasMap>
        </div>

        {/* Right: 4 regional cards */}
        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-2.5">
          {hubs.map((h) => (
            <CueReveal key={h.name} visible={h.vis} fromY={10}>
              <div className="rounded-xl bg-white border border-[#D6CCB8] px-4 py-3 shadow-sm flex items-center gap-3">
                <span
                  className="w-3.5 h-3.5 rounded-full shrink-0"
                  style={{ backgroundColor: h.color }}
                />
                <div>
                  <div className="text-[16px] font-extrabold text-slate-900">{h.name}</div>
                  <div className="text-[14px] font-medium text-slate-600">{h.detail}</div>
                </div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </TarimFrame>
  );
}
