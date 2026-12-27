'use client';

import React from 'react';
import { ArrowDown, ArrowUp, Gauge } from 'lucide-react';
import { CenteredAtlasMap, projectCenteredMap } from '../../kit';
import { clamp01, hasReachedCue } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, IklimFrame, PhotoCard, r2, ThinkTimerPill } from './shared';

/* SAHNE 26 – Hava Basıncı Nedir? */
export function Scene26AirPressure(props: PreviewSceneProps) {
  const massCue = hasReachedCue(props, 'Üzerimizdeki hava kütlesi', 0.55);
  const dy = r2((props.progress * 40) % 16);

  return (
    <IklimFrame
      eyebrow="Bölüm D · Basınç ve Merkezler"
      title="Hava Basıncı Nedir?"
      rightTag="Ağırlık Kuvveti"
      caption="Atmosfer gazlarının yer çekimi etkisiyle birim yüzeye uyguladığı ağırlık kuvvetidir."
      thumbnail={props.thumbnail}
      ariaLabel="Hava Basıncı Nedir"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 310" className="w-full h-[300px]">
            <rect x="0" y="0" width="460" height="310" rx="14" fill="#F0F9FF" />
            <rect x="40" y="250" width="380" height="34" rx="8" fill="#0F766E" />
            <text x="230" y="272" fontSize="14" fontWeight="800" fill="#FFFFFF" textAnchor="middle">
              BİRİM YÜZEY (1 cm²)
            </text>
            {[110, 170, 230, 290, 350].map((x, idx) => (
              <g key={x}>
                <line x1={x} y1={40 + dy} x2={x} y2={230} stroke="#0284C7" strokeWidth="3.5" strokeDasharray="8 6" />
                <circle cx={x} cy={80 + idx * 24 + dy} r="7" fill="#0369A1" />
                <polygon points={`${x - 6},225 ${x + 6},225 ${x},242`} fill="#0284C7" />
              </g>
            ))}
          </svg>
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-5 shadow-sm text-[18px] font-bold text-slate-900">
            Gaz molekülleri yer çekimiyle yüzeye sürekli ağırlık ve çarpışma kuvveti uygular.
          </div>
          <CueReveal visible={massCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              Deniz seviyesinde üzerimizdeki hava sütunu en yüksek basıncı oluşturur.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 27 – Barometre ve Standart Basınç */
export function Scene27Barometer(props: PreviewSceneProps) {
  const stdCue = hasReachedCue(props, 'bin on üç milibardır', 0.58);
  const mb = Math.round(990 + clamp01(props.progress * 1.1) * 23);

  return (
    <IklimFrame
      eyebrow="Basınç Ölçümü"
      title="Barometre ve Standart Basınç"
      rightTag="1013 mb / hPa"
      caption="Deniz seviyesinde, 15 °C sıcaklıkta ve 45° enleminde standart basınç 1013 mb’dır."
      thumbnail={props.thumbnail}
      ariaLabel="Barometre ve Standart Basınç"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('barometer.jpg')}
            alt="Aneroid barometre"
            label="Barometre"
            sublabel="Milibar (mb) veya Hektopaskal (hPa) ile ölçüm yapar"
            fit="contain"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-6 shadow-sm flex items-center justify-between">
            <div className="flex items-center gap-3 text-sky-900 font-black text-[22px]">
              <Gauge className="w-8 h-8 text-sky-700" />
              <span>Basınç Göstergesi</span>
            </div>
            <span className="text-[32px] font-black text-sky-800">{mb} mb</span>
          </div>
          <CueReveal visible={stdCue}>
            <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-5 text-[17px] font-bold text-emerald-950">
              1013 mb üzerindeki değerler Yüksek Basınç (YB), altındakiler Alçak Basınç (AB) olarak kabul edilir.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 28 – İzobar Haritası */
export function Scene28Isobar(props: PreviewSceneProps) {
  const highLowCue = hasReachedCue(props, 'yüksek ve alçak basınç', 0.45);

  return (
    <IklimFrame
      eyebrow="Basınç Haritaları"
      title="İzobar Haritası"
      rightTag="Eş Basınç Eğrileri"
      caption="İzobar çizgileri aynı basınç değerine sahip noktaları birleştirir."
      thumbnail={props.thumbnail}
      ariaLabel="İzobar Haritası"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('isobar-map.jpg')}
            alt="Meteoroloji izobar haritası"
            label="Sinoptik İzobar Haritası"
            sublabel="Eş basınç eğrileri (mb / hPa)"
            fit="contain"
            heightClass="h-[310px]"
          />
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Haritada çizgiler sıklaştıkça basınç farkı büyür ve rüzgâr hızlanır.
          </div>
          <CueReveal visible={highLowCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              İzobar halkalarının merkezine doğru değer artıyorsa YB, azalıyorsa AB merkezidir.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 29 – Termik Alçak Basınç */
export function Scene29ThermalLow(props: PreviewSceneProps) {
  const riseCue = hasReachedCue(props, 'hava yükselir', 0.45);
  const offset = r2((props.progress * 90) % 36);

  return (
    <IklimFrame
      eyebrow="Basınç Oluşumu"
      title="Termik Alçak Basınç"
      rightTag="Isınma → Yükselme"
      caption="Isınan hava genleşir, yoğunluğu azalır ve yükselerek yüzeyde alçak basınç oluşturur."
      thumbnail={props.thumbnail}
      ariaLabel="Termik Alçak Basınç"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-rose-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 310" className="w-full h-[300px]">
            <rect x="0" y="0" width="460" height="310" rx="14" fill="#FFF1F2" />
            <rect x="30" y="245" width="400" height="40" rx="10" fill="#FB923C" />
            <text x="230" y="271" fontSize="15" fontWeight="900" fill="#FFFFFF" textAnchor="middle">SICAK YÜZEY (TERMİK AB)</text>
            {[140, 230, 320].map((x) => (
              <g key={x} transform={`translate(${x}, ${r2(210 - offset)})`}>
                <line x1="0" y1="0" x2="0" y2="-95" stroke="#DC2626" strokeWidth="5" />
                <polygon points="-8,-90 8,-90 0,-108" fill="#DC2626" />
              </g>
            ))}
          </svg>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            1. Yüzey ısınır ve hava genleşir.
          </div>
          <CueReveal visible={riseCue}>
            <div className="rounded-2xl bg-rose-50 border border-rose-200 p-5 text-[17px] font-bold text-rose-950 flex items-center gap-3">
              <ArrowUp className="w-6 h-6 text-rose-700 shrink-0" />
              <span>2. Hafifleyen hava yükselir → Yüzeyde Termik Alçak Basınç oluşur.</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 30 – Termik Yüksek Basınç */
export function Scene30ThermalHigh(props: PreviewSceneProps) {
  const sinkCue = hasReachedCue(props, 'alçalmaya başlar', 0.45);
  const offset = r2((props.progress * 90) % 36);

  return (
    <IklimFrame
      eyebrow="Basınç Oluşumu"
      title="Termik Yüksek Basınç"
      rightTag="Soğuma → Alçalma"
      caption="Soğuyan hava yoğunlaşır, ağırlaşır ve alçalarak yüzeyde yüksek basınç oluşturur."
      thumbnail={props.thumbnail}
      ariaLabel="Termik Yüksek Basınç"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-sky-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 310" className="w-full h-[300px]">
            <rect x="0" y="0" width="460" height="310" rx="14" fill="#F0F9FF" />
            <rect x="30" y="245" width="400" height="40" rx="10" fill="#0284C7" />
            <text x="230" y="271" fontSize="15" fontWeight="900" fill="#FFFFFF" textAnchor="middle">SOĞUK YÜZEY (TERMİK YB)</text>
            {[140, 230, 320].map((x) => (
              <g key={x} transform={`translate(${x}, ${r2(70 + offset)})`}>
                <line x1="0" y1="0" x2="0" y2="95" stroke="#0369A1" strokeWidth="5" />
                <polygon points="-8,90 8,90 0,108" fill="#0369A1" />
              </g>
            ))}
          </svg>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            1. Soğuyan hava büzüşür ve yoğunluğu artar.
          </div>
          <CueReveal visible={sinkCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950 flex items-center gap-3">
              <ArrowDown className="w-6 h-6 text-sky-700 shrink-0" />
              <span>2. Ağırlaşan hava alçalır → Yüzeyde Termik Yüksek Basınç oluşur.</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 31 – Ekvator ve Kutupların Basınç Özellikleri */
export function Scene31EquatorPolesPressure(props: PreviewSceneProps) {
  const poleCue = hasReachedCue(props, 'Kutuplarda ise', 0.48);

  return (
    <IklimFrame
      eyebrow="Küresel Basınç Kuşakları"
      title="Ekvator ve Kutupların Basınç Özellikleri"
      rightTag="Termik Kuşaklar"
      caption="Ekvator yıl boyu sıcak olduğu için Termik AB; Kutuplar soğuk olduğu için Termik YB alanıdır."
      thumbnail={props.thumbnail}
      ariaLabel="Ekvator ve Kutuplar Basıncı"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-amber-50 border-2 border-amber-300 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[22px] font-black text-amber-950">0° Ekvator · Termik Alçak Basınç</div>
          <p className="text-[17px] font-bold text-amber-900">
            Yıl boyu yüksek enerji alır; ısınan hava sürekli yükselir, bulutluluk ve yağış fazladır.
          </p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={poleCue}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-sky-950">90° Kutuplar · Termik Yüksek Basınç</div>
              <p className="text-[17px] font-bold text-sky-900">
                Çok düşük sıcaklık nedeniyle soğuk hava sürekli alçalır; kalıcı yüksek basınç oluşur.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 32 – Dinamik Basınç Kuşakları */
export function Scene32DynamicPressureBelts(props: PreviewSceneProps) {
  const belt60Cue = hasReachedCue(props, 'altmış derece enlemlerinde', 0.55);

  return (
    <IklimFrame
      eyebrow="Küresel Basınç Kuşakları"
      title="Dinamik Basınç Kuşakları"
      rightTag="30° ve 60° Enlemleri"
      caption="Dünya’nın dönüşüyle 30°’de Dinamik YB, 60°’de Dinamik AB kuşakları oluşur."
      thumbnail={props.thumbnail}
      ariaLabel="Dinamik Basınç Kuşakları"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border-2 border-amber-300 p-6 shadow-sm flex flex-col gap-3">
          <div className="text-[22px] font-black text-amber-900">30° Enlemleri · Dinamik Yüksek Basınç</div>
          <p className="text-[17px] font-bold text-slate-700">
            Üst atmosferden gelen hava alçalır; bu kuşakta büyük çöller (Sahra, Arabistan) yer alır.
          </p>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={belt60Cue}>
            <div className="rounded-2xl bg-sky-50 border-2 border-sky-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[22px] font-black text-sky-900">60° Enlemleri · Dinamik Alçak Basınç</div>
              <p className="text-[17px] font-bold text-sky-950">
                Karşılaşan hava kütleleri yükselir; ılıman kuşak yağışları görülür.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 33 – Alçak Basınç Merkezi */
export function Scene33Cyclone(props: PreviewSceneProps) {
  const rainCue = hasReachedCue(props, 'bulutlanma ve yağış', 0.55);

  return (
    <IklimFrame
      eyebrow="Basınç Merkezlerinin Özellikleri"
      title="Alçak Basınç Merkezi (Siklon)"
      rightTag="Çevreden Merkeze"
      caption="Alçak basınçta hava çevreden merkeze toplanır, yükselir ve yağış bırakır."
      thumbnail={props.thumbnail}
      ariaLabel="Alçak Basınç Merkezi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 310" className="w-full h-[300px]">
            <circle cx="230" cy="175" r="95" fill="#FEE2E2" stroke="#DC2626" strokeWidth="2.5" strokeDasharray="8 6" />
            <text x="230" y="182" fontSize="22" fontWeight="900" fill="#991B1B" textAnchor="middle">AB</text>
            {[0, 90, 180, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cosR = r2(Math.cos(rad));
              const sinR = r2(Math.sin(rad));
              const x1 = r2(230 + cosR * 140);
              const y1 = r2(175 + sinR * 110);
              const x2 = r2(230 + cosR * 52);
              const y2 = r2(175 + sinR * 42);
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#DC2626" strokeWidth="4" />;
            })}
          </svg>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-rose-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Yatay hareket: Çevreden merkeze doğrudur.
          </div>
          <CueReveal visible={rainCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-5 text-[17px] font-bold text-sky-950">
              Merkezde yükselen hava soğuyarak bulut ve yağış olasılığını artırır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 34 – Yüksek Basınç Merkezi */
export function Scene34Anticyclone(props: PreviewSceneProps) {
  const clearCue = hasReachedCue(props, 'açık, kararlı hava', 0.55);

  return (
    <IklimFrame
      eyebrow="Basınç Merkezlerinin Özellikleri"
      title="Yüksek Basınç Merkezi (Antisiklon)"
      rightTag="Merkezden Çevreye"
      caption="Yüksek basınçta hava merkezde alçalır, çevreye dağılır ve gökyüzü açıktır."
      thumbnail={props.thumbnail}
      ariaLabel="Yüksek Basınç Merkezi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
          <svg viewBox="0 0 460 310" className="w-full h-[300px]">
            <circle cx="230" cy="175" r="95" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="8 6" />
            <text x="230" y="182" fontSize="22" fontWeight="900" fill="#0369A1" textAnchor="middle">YB</text>
            {[0, 90, 180, 270].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cosR = r2(Math.cos(rad));
              const sinR = r2(Math.sin(rad));
              const x1 = r2(230 + cosR * 52);
              const y1 = r2(175 + sinR * 42);
              const x2 = r2(230 + cosR * 140);
              const y2 = r2(175 + sinR * 110);
              return <line key={deg} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#0284C7" strokeWidth="4" />;
            })}
          </svg>
        </div>
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-5 shadow-sm text-[17px] font-bold text-slate-900">
            Yatay hareket: Merkezden çevreye doğrudur.
          </div>
          <CueReveal visible={clearCue}>
            <div className="rounded-2xl bg-amber-50 border border-amber-200 p-5 text-[17px] font-bold text-amber-950">
              Alçalan hava ısındığı için bulut oluşumu zorlaşır; gökyüzü açık kalır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 35 – Türkiye'yi Etkileyen Basınç Merkezleri */
export function Scene35TurkeyPressureCenters(props: PreviewSceneProps) {
  const siberiaCue = hasReachedCue(props, 'Sibirya yüksek basıncı', 0.28);
  const azoresCue = hasReachedCue(props, 'Asor yüksek basıncı', 0.54);
  const basraCue = hasReachedCue(props, 'Basra alçak basıncı', 0.78);

  const zoom = 1.45;
  const cLon = 38;
  const cLat = 40;
  const tr = projectCenteredMap(35, 39, cLon, cLat, zoom);
  const centers = [
    { name: 'İzlanda (Dinamik AB)', lon: 31, lat: 45, color: '#0284C7', show: true },
    { name: 'Sibirya (Termik YB)', lon: 50, lat: 46, color: '#1D4ED8', show: siberiaCue },
    { name: 'Asor (Dinamik YB)', lon: 31, lat: 34, color: '#D97706', show: azoresCue },
    { name: 'Basra (Termik AB)', lon: 46, lat: 32, color: '#DC2626', show: basraCue },
  ];

  return (
    <IklimFrame
      eyebrow="Türkiye Coğrafyası"
      title="Türkiye’yi Etkileyen Basınç Merkezleri"
      rightTag="4 Ana Merkez"
      caption="İzlanda, Sibirya, Asor ve Basra basınç merkezleri Türkiye’nin mevsimlik havasını belirler."
      thumbnail={props.thumbnail}
      ariaLabel="Türkiye Basınç Merkezleri Haritası"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-5 min-h-0">
        <div className="col-span-7 relative min-h-0 overflow-hidden rounded-2xl border border-slate-300 shadow-sm">
          <CenteredAtlasMap centerLon={cLon} centerLat={cLat} zoom={zoom}>
            {centers.map((c) => {
              if (!c.show) return null;
              const [px, py] = projectCenteredMap(c.lon, c.lat, cLon, cLat, zoom);
              return (
                <g key={c.name}>
                  <line x1={px} y1={py} x2={tr[0]} y2={tr[1]} stroke={c.color} strokeWidth="3.5" strokeDasharray="8 6" />
                  <circle cx={px} cy={py} r="10" fill={c.color} stroke="#FFFFFF" strokeWidth="2.5" />
                  <rect x={r2(px - 75)} y={r2(py - 32)} width="150" height="22" rx="11" fill="#FFFFFF" stroke={c.color} strokeWidth="1.5" />
                  <text x={px} y={r2(py - 17)} fontSize="11" fontWeight="800" fill="#0F172A" textAnchor="middle">
                    {c.name.split(' ')[0]}
                  </text>
                </g>
              );
            })}
            <circle cx={tr[0]} cy={tr[1]} r="8" fill="#0F766E" stroke="#FFFFFF" strokeWidth="2" />
          </CenteredAtlasMap>
        </div>

        <div className="col-span-5 min-h-0 flex flex-col justify-center gap-2.5">
          {centers.map((c) => (
            <CueReveal key={c.name} visible={c.show} fromY={8}>
              <div className="rounded-xl bg-white border border-slate-200 px-4 py-2.5 shadow-sm">
                <div className="text-[16px] font-black" style={{ color: c.color }}>{c.name}</div>
              </div>
            </CueReveal>
          ))}
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 36 – Basınç ve Yükselti */
export function Scene36PressureAltitude(props: PreviewSceneProps) {
  const dropCue = hasReachedCue(props, 'hava basıncı da azalır', 0.55);
  const alt = Math.round(clamp01(props.progress) * 3000);
  const mb = Math.round(1013 - alt * 0.11);

  return (
    <IklimFrame
      eyebrow="Basınç – Yükselti"
      title="Basınç ve Yükselti"
      rightTag="Yükseklik ↑ Basınç ↓"
      caption="Yükselti arttıkça atmosfer gazlarının yoğunluğu ve hava basıncı azalır."
      thumbnail={props.thumbnail}
      ariaLabel="Basınç ve Yükselti"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 rounded-2xl bg-white border border-slate-200 p-6 shadow-sm flex flex-col gap-4">
          <div className="flex justify-between text-[20px] font-black text-slate-800">
            <span>Yükselti: {alt} m</span>
            <span className="text-sky-800">{mb} mb</span>
          </div>
          <div className="h-4 rounded-full bg-slate-100 overflow-hidden">
            <div className="h-full bg-sky-600" style={{ width: `${Math.round((mb / 1013) * 100)}%` }} />
          </div>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={dropCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 p-6 text-[18px] font-bold text-sky-950">
              Üzerimizdeki hava sütunu inceldikçe birim yüzeye binen ağırlık azalır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 37 – Günlük Hayattan Basınç: Kulak Tıkanması */
export function Scene37EarPressure(props: PreviewSceneProps) {
  const answered = hasReachedCue(props, 'Çünkü yükseldikçe dış', 0.5);

  return (
    <IklimFrame
      eyebrow="Günlük Hayattan Basınç"
      title="Kulak Tıkanması"
      rightTag="Düşün ve Yorumla"
      thumbnail={props.thumbnail}
      ariaLabel="Kulak Tıkanması Sorusu"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border-2 border-indigo-200 p-6 shadow-sm">
            <p className="text-[22px] font-extrabold text-slate-900 leading-snug">
              Uçakla yükselirken veya yüksek bir dağa tırmanırken kulaklarımızda neden tıkanma hissederiz?
            </p>
          </div>
          <div className="min-h-[48px]">
            <ThinkTimerPill
              props={props}
              answerPhrase="Çünkü yükseldikçe dış"
              fallbackAnswerProgress={0.5}
            />
          </div>
        </div>
        <div className="col-span-6 min-h-0">
          <CueReveal visible={answered}>
            <div className="rounded-2xl bg-emerald-50 border-2 border-emerald-300 p-6 shadow-sm flex flex-col gap-3">
              <div className="text-[20px] font-black text-emerald-950">İç Basınç &gt; Dış Basınç</div>
              <p className="text-[17px] font-bold text-emerald-900 leading-snug">
                Yükseldikçe dış hava basıncı düşer; iç kulaktaki basınç farkı kulak zarında gerilme oluşturur.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}
