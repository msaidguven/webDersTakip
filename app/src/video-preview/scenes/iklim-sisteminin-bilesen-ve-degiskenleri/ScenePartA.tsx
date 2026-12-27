'use client';

import React from 'react';
import { Cloud, Droplets, Layers, Mountain, Snowflake, Trees, Wind } from 'lucide-react';
import { clamp01, easeOutCubic, hasReachedCue, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { asset, CueReveal, IklimFrame, PhotoCard, r2 } from './shared';

/* SAHNE 01 – Dünya'nın Birbirine Bağlı Sistemi */
export function Scene01Opening(props: PreviewSceneProps) {
  const independentCue = hasReachedCue(props, 'birbirinden bağımsız mı', 0.25);
  const fiveCue = hasReachedCue(props, 'beş doğal bileşenin', 0.62);
  const spin = r2(props.progress * 18);
  const flowDash = r2(props.progress * 180);

  return (
    <IklimFrame
      eyebrow="9. Sınıf · Coğrafya · 14. Hafta"
      title={fiveCue ? 'İklim Sisteminin Bileşen ve Değişkenleri' : 'Dünya’nın Birbirine Bağlı Sistemi'}
      rightTag="Merak Kancası"
      caption={fiveCue ? 'Beş doğal küre sürekli enerji ve madde alışverişi içindedir.' : undefined}
      thumbnail={props.thumbnail}
      ariaLabel="Dünya'nın Birbirine Bağlı Sistemi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        {/* Left: Real Earth from space with animated energy flows */}
        <div className="col-span-6 min-h-0 h-full flex items-center justify-center">
          <div className="relative w-[390px] h-[390px] rounded-full overflow-hidden border-4 border-sky-200 shadow-lg bg-sky-50">
            <img
              src={asset('earth-space.jpg')}
              alt="Uzaydan Dünya"
              className="w-full h-full object-contain"
              style={{ transform: `rotate(${spin}deg) scale(1.06)` }}
            />
            <svg viewBox="0 0 390 390" className="absolute inset-0 w-full h-full pointer-events-none">
              <circle
                cx="195"
                cy="195"
                r="186"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3"
                strokeDasharray="14 10"
                strokeDashoffset={-flowDash}
                opacity={fiveCue ? 0.9 : 0.45}
              />
            </svg>
          </div>
        </div>

        {/* Right: Hook question + 5 spheres reveal */}
        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-5 shadow-sm">
            <div className="text-[14px] font-extrabold uppercase tracking-wider text-sky-700">
              Temel Soru
            </div>
            <p className="text-[22px] font-extrabold text-slate-900 mt-1 leading-snug">
              Denizler, buzullar, dağlar ve atmosfer birbirinden bağımsız mı?
            </p>
          </div>

          <CueReveal visible={independentCue}>
            <div className="rounded-2xl bg-sky-50 border border-sky-200 px-5 py-3.5 text-[18px] font-bold text-sky-950">
              Hayır! Hepsi Dünya’nın iklimini birlikte yöneten tek bir sistemin parçasıdır.
            </div>
          </CueReveal>

          <CueReveal visible={fiveCue}>
            <div className="grid grid-cols-5 gap-2">
              {[
                { label: 'Atmosfer', Icon: Wind, cls: 'bg-sky-50 border-sky-200 text-sky-900' },
                { label: 'Hidrosfer', Icon: Droplets, cls: 'bg-cyan-50 border-cyan-200 text-cyan-900' },
                { label: 'Litosfer', Icon: Mountain, cls: 'bg-amber-50 border-amber-200 text-amber-900' },
                { label: 'Kriyosfer', Icon: Snowflake, cls: 'bg-indigo-50 border-indigo-200 text-indigo-900' },
                { label: 'Biyosfer', Icon: Trees, cls: 'bg-emerald-50 border-emerald-200 text-emerald-900' },
              ].map(({ label, Icon, cls }) => (
                <div key={label} className={`rounded-xl border p-2.5 flex flex-col items-center gap-1.5 ${cls}`}>
                  <Icon className="w-5 h-5" />
                  <span className="text-[13px] font-extrabold">{label}</span>
                </div>
              ))}
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 02 – Hidrosfer: Isı Depolayan Okyanuslar */
export function Scene02Hydrosphere(props: PreviewSceneProps) {
  const storeCue = hasReachedCue(props, 'büyük miktarda depolar', 0.28);
  const currentCue = hasReachedCue(props, 'Okyanus akıntıları', 0.52);
  const flow = r2(props.progress * 240);

  return (
    <IklimFrame
      eyebrow="Doğal Bileşen 1 · Su Küre"
      title="Hidrosfer: Isı Depolayan Okyanuslar"
      rightTag="Enerji Dengesi"
      caption="Okyanuslar Güneş enerjisini depolar ve akıntılarla kutuplara taşır."
      thumbnail={props.thumbnail}
      ariaLabel="Hidrosfer: Isı Depolayan Okyanuslar"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('ocean-satellite.jpg')}
            alt="Okyanus uydu görüntüsü"
            label="Hidrosfer (Su Küre)"
            sublabel="Dünya yüzeyinin %71’ini kaplayan ısı deposu"
            heightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <div className="text-[15px] font-extrabold text-sky-800 mb-2">
              Ekvator’dan Kutuplara Isı Taşınımı
            </div>
            <svg viewBox="0 0 480 150" className="w-full h-[140px]">
              <rect x="0" y="0" width="480" height="150" rx="14" fill="#F0F9FF" stroke="#BAE6FD" />
              <text x="48" y="34" fontSize="14" fontWeight="800" fill="#B45309" textAnchor="middle">EKVATOR</text>
              <text x="48" y="54" fontSize="13" fontWeight="700" fill="#DC2626" textAnchor="middle">Sıcak Su</text>
              <text x="424" y="34" fontSize="14" fontWeight="800" fill="#0369A1" textAnchor="middle">KUTUPLAR</text>
              <text x="424" y="54" fontSize="13" fontWeight="700" fill="#0284C7" textAnchor="middle">Soğuk Su</text>

              <path
                d="M 80 86 C 170 46, 300 46, 390 86"
                fill="none"
                stroke="#EA580C"
                strokeWidth="5"
                strokeDasharray="16 10"
                strokeDashoffset={currentCue ? -flow : 0}
              />
              <path
                d="M 390 112 C 300 136, 170 136, 80 112"
                fill="none"
                stroke="#0284C7"
                strokeWidth="4"
                strokeDasharray="14 10"
                strokeDashoffset={currentCue ? -flow : 0}
              />
              <text x="235" y="42" fontSize="13" fontWeight="800" fill="#C2410C" textAnchor="middle">
                Sıcak Okyanus Akıntısı →
              </text>
              <text x="235" y="142" fontSize="13" fontWeight="700" fill="#0369A1" textAnchor="middle">
                ← Soğuk Dip Akıntısı
              </text>
            </svg>
          </div>

          <CueReveal visible={storeCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[16px] font-bold text-amber-950">
              Güneş enerjisini yavaşça emer ve atmosfere dengeli biçimde geri verir.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 03 – Litosfer: Yer Kabuğunun İklime Etkisi */
export function Scene03Lithosphere(props: PreviewSceneProps) {
  const mountainCue = hasReachedCue(props, 'Dağların uzanışı', 0.3);
  const volcanoCue = hasReachedCue(props, 'volkanik faaliyetler', 0.6);
  const airX = r2(lerpRange(props.progress, 30, 175));

  return (
    <IklimFrame
      eyebrow="Doğal Bileşen 2 · Taş Küre"
      title="Litosfer: Yer Kabuğunun İklime Etkisi"
      rightTag="Yer Şekilleri"
      caption="Dağ sıraları hava akımlarını yönlendirir; volkanlar atmosfere gaz ve kül salar."
      thumbnail={props.thumbnail}
      ariaLabel="Litosfer: Yer Kabuğunun İklime Etkisi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('volcano-eruption.jpg')}
            alt="Volkanik faaliyet"
            label="Litosfer ve Volkanik Etki"
            sublabel="Atmosfere karışan parçacıklar güneş ışınımını etkileyebilir"
            heightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <CueReveal visible={true}>
            <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
              <div className="text-[15px] font-extrabold text-amber-900 mb-2">
                Dağ Engeli ve Hava Kütlesi
              </div>
              <svg viewBox="0 0 460 150" className="w-full h-[140px]">
                <rect x="0" y="0" width="460" height="150" rx="12" fill="#FFFBEB" stroke="#FDE68A" />
                <polygon points="160,136 250,42 340,136" fill="#94A3B8" stroke="#475569" strokeWidth="2" />
                <path
                  d="M 30 105 Q 130 105 190 52"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="4"
                  strokeDasharray="10 6"
                />
                <circle cx={airX} cy={airX > 130 ? r2(105 - (airX - 130) * 0.9) : 105} r="8" fill="#0284C7" />
                <text x="90" y="90" fontSize="13" fontWeight="800" fill="#0369A1" textAnchor="middle">Hava Kütlesi</text>
                <text x="250" y="32" fontSize="13" fontWeight="800" fill="#334155" textAnchor="middle">Dağ Sırası</text>
              </svg>
            </div>
          </CueReveal>

          <CueReveal visible={mountainCue}>
            <div className="rounded-xl bg-white border border-slate-200 px-4 py-3 text-[16px] font-bold text-slate-800">
              Dağların uzanış yönü nemli havanın iç kesimlere girişini belirler.
            </div>
          </CueReveal>

          <CueReveal visible={volcanoCue}>
            <div className="rounded-xl bg-amber-50 border border-amber-200 px-4 py-3 text-[16px] font-bold text-amber-950">
              Levha hareketleri ve volkanizma uzun vadeli iklim değişimlerine katkı sağlar.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

function lerpRange(p: number, a: number, b: number): number {
  return a + (b - a) * clamp01(p);
}

/* SAHNE 04 – Kriyosfer: Buzulların Yansıtıcı Gücü */
export function Scene04Cryosphere(props: PreviewSceneProps) {
  const albedoCue = hasReachedCue(props, 'albedo denir', 0.5);
  const darkCue = hasReachedCue(props, 'daha fazla enerji soğurulur', 0.72);
  const rayProgress = easeOutCubic(segment(props.progress, 0.1, 0.6));

  return (
    <IklimFrame
      eyebrow="Doğal Bileşen 3 · Buz Küre"
      title="Kriyosfer: Buzulların Yansıtıcı Gücü"
      rightTag="Albedo Etkisi"
      caption="Beyaz buzullar ışığı yansıtır; koyu okyanus yüzeyi ısıyı soğurur."
      thumbnail={props.thumbnail}
      ariaLabel="Kriyosfer: Albedo Etkisi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('glacier-ice.jpg')}
            alt="Buzul yüzeyi"
            label="Kriyosfer · Yüksek Albedo"
            sublabel="Kar ve buz yüzeyleri güneş ışınlarını büyük oranda geri yansıtır"
            heightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm">
            <svg viewBox="0 0 460 190" className="w-full h-[180px]">
              {/* Left: Glacier reflection */}
              <rect x="12" y="130" width="200" height="46" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="2" />
              <text x="112" y="158" fontSize="14" fontWeight="800" fill="#0369A1" textAnchor="middle">Buzul (%80 Yansıma)</text>
              <line x1="65" y1="20" x2="105" y2="128" stroke="#F59E0B" strokeWidth="4" />
              <line
                x1="105"
                y1="128"
                x2={r2(105 + 50 * rayProgress)}
                y2={r2(128 - 95 * rayProgress)}
                stroke="#F59E0B"
                strokeWidth="4"
                strokeDasharray="8 5"
              />

              {/* Right: Dark ocean absorption */}
              <rect
                x="248"
                y="130"
                width="200"
                height="46"
                rx="8"
                fill="#1E3A8A"
                opacity={darkCue ? 1 : 0.35}
              />
              <text x="348" y="158" fontSize="14" fontWeight="800" fill="#FFFFFF" textAnchor="middle">
                Koyu Su (Soğurma)
              </text>
              <line x1="305" y1="20" x2="345" y2="128" stroke="#F59E0B" strokeWidth="4" opacity={darkCue ? 1 : 0.35} />
            </svg>
          </div>

          <CueReveal visible={albedoCue}>
            <div className="rounded-xl bg-cyan-50 border border-cyan-200 px-4 py-3 text-[16px] font-bold text-cyan-950">
              Albedo: Yüzeylerin güneş ışınlarını yansıtma oranıdır.
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 05 – Biyosfer: Canlıların Karbon Dengesi */
export function Scene05Biosphere(props: PreviewSceneProps) {
  const phytoCue = hasReachedCue(props, 'fitoplanktonlar', 0.55);

  return (
    <IklimFrame
      eyebrow="Doğal Bileşen 4 · Canlı Küre"
      title="Biyosfer: Canlıların Karbon Dengesi"
      rightTag="Karbon Döngüsü"
      caption="Ormanlar ve deniz fitoplanktonları atmosferdeki CO₂ dengesini korur."
      thumbnail={props.thumbnail}
      ariaLabel="Biyosfer: Canlıların Karbon Dengesi"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('dense-forest.jpg')}
            alt="Yoğun orman örtüsü"
            label="Kara Ekosistemi · Ormanlar"
            sublabel="Fotosentezle atmosferden CO₂ tutar"
            heightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 min-h-0">
          <CueReveal visible={phytoCue} fromY={16}>
            <PhotoCard
              src={asset('phytoplankton-bloom.jpg')}
              alt="Fitoplankton uydu görüntüsü"
              label="Deniz Ekosistemi · Fitoplanktonlar"
              sublabel="Okyanuslarda karbon döngüsünün temel halkası"
              heightClass="h-[310px]"
              accent="border-emerald-300"
            />
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}

/* SAHNE 06 – Atmosfer: İklimin Dinamik Bileşeni */
export function Scene06Atmosphere(props: PreviewSceneProps) {
  const dynamicCue = hasReachedCue(props, 'en dinamik bileşenidir', 0.45);
  const moistureCue = hasReachedCue(props, 'Okyanuslardan buharlaşan su', 0.7);
  const drift = r2(props.progress * 60);

  return (
    <IklimFrame
      eyebrow="Doğal Bileşen 5 · Hava Küre"
      title="Atmosfer: İklimin Dinamik Bileşeni"
      rightTag="Isı & Nem Taşınımı"
      caption="Atmosfer ısıyı, nemi ve bulutları kıtalar arasında sürekli taşır."
      thumbnail={props.thumbnail}
      ariaLabel="Atmosfer: İklimin Dinamik Bileşeni"
    >
      <div className="absolute top-[134px] bottom-[144px] left-[56px] right-[56px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden items-center">
        <div className="col-span-6 min-h-0">
          <PhotoCard
            src={asset('atmosphere-iss.jpg')}
            alt="Uzaydan Dünya atmosferi"
            label="Dünya’yı Saran Gaz Tabakası"
            sublabel="Uluslararası Uzay İstasyonu’ndan ince atmosfer kuşağı"
            heightClass="h-[310px]"
          />
        </div>

        <div className="col-span-6 min-h-0 flex flex-col justify-center gap-4">
          <div className="rounded-2xl bg-white border border-sky-200 p-5 shadow-sm">
            <div className="flex items-center gap-3 text-sky-800 font-extrabold text-[18px]">
              <Cloud className="w-6 h-6" style={{ transform: `translateX(${drift * 0.2}px)` }} />
              <span>Sürekli Hareket Eden Hava Küresi</span>
            </div>
            <p className="text-[16px] text-slate-700 font-medium mt-2">
              Isıyı, su buharını ve bulutları hızla taşıyarak kısa ve uzun vadeli hava olaylarını oluşturur.
            </p>
          </div>

          <CueReveal visible={dynamicCue}>
            <div className="rounded-xl bg-sky-50 border border-sky-200 px-4 py-3 text-[16px] font-bold text-sky-950">
              Beş doğal bileşen içinde değişime en hızlı tepki veren dinamik katmandır.
            </div>
          </CueReveal>

          <CueReveal visible={moistureCue}>
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-[16px] font-bold text-emerald-950 flex items-center gap-2">
              <Layers className="w-5 h-5 shrink-0" />
              <span>Okyanus buharı atmosferle karalara yağış olarak taşınır.</span>
            </div>
          </CueReveal>
        </div>
      </div>
    </IklimFrame>
  );
}
