'use client';

import React from 'react';
import { AlertTriangle, Droplets, Layers, Waves } from 'lucide-react';
import type { PreviewSceneProps } from '../../types';
import { VideoStageFrame } from '../../kit';
import { clamp01, cueProgress, easeOutCubic, hasReachedCue } from '../../timeline';
import { assetPath, CueReveal, GEO_COLORS, GeoPhotoCard, r2 } from './shared';

/** SAHNE 16 – BARAJLARIN VADİLERE ETKİSİ (spatial-transformation) */
export function Scene16BarajlarinEtkisi(props: PreviewSceneProps) {
  const showBaraj = hasReachedCue(props, 'baraj yapıldığında', 0.2);
  const showRezervuar = hasReachedCue(props, 'rezervuar gölünün', 0.56);

  const damP = cueProgress(props, 'baraj yapıldığında', 0.16, 0.45, 0.9);
  const waterP = cueProgress(props, 'rezervuar gölünün', 0.48, 0.85, 1.1);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Mühendislik Müdahalesi • Akarsular"
      title="Barajların Vadilere Etkisi"
      rightTag="Rezervuar Oluşumu"
      caption="Barajlar akarsuların akış rejimini kontrol eder ve vadi tabanının bir bölümünü rezervuara dönüştürür."
      thumbnail={props.thumbnail}
      ariaLabel="Baraj duvarı, su yükselmesi ve gerçek baraj rezervuarı hava fotoğrafı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: Real Aerial Dam Photo */}
        <div className="col-span-6 min-h-0">
          <GeoPhotoCard
            src={assetPath('10-baraj-rezervuar.jpg')}
            alt="Baraj duvarı ve vadiyi dolduran rezervuar gölü hava fotoğrafı"
            title="Baraj ve Rezervuar Gölü"
            badge="Hava Fotoğrafı"
            subtitle="Vadi tabanında biriken su kütlesi ve akış kontrol yapısı"
            accentColor={GEO_COLORS.sky}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.06}
            className="h-full"
          />
        </div>

        {/* Right: Animated Valley Cutaway */}
        <div className="col-span-6 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden flex flex-col min-h-0">
          <div className="px-4 py-2.5 bg-sky-50 border-b border-sky-200 flex items-center justify-between shrink-0">
            <span className="text-[17px] font-black text-sky-950">Vadi Kesitinde Değişim</span>
            <Waves className="w-5 h-5 text-sky-700" />
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <rect x="0" y="0" width="560" height="320" fill="#F8FAFC" />
              {/* Reservoir water rising behind dam */}
              <rect
                x="20"
                y={r2(248 - 102 * waterP)}
                width="315"
                height={r2(32 + 102 * waterP)}
                fill="#38BDF8"
                opacity="0.72"
              />
              {/* Valley slope */}
              <path
                d="M 0 110 L 95 250 L 335 268 L 560 280 L 560 320 L 0 320 Z"
                fill="#D6D3D1"
                stroke="#64748B"
                strokeWidth="2.5"
              />
              {/* Dam wall */}
              {showBaraj && (
                <polygon
                  points={`325,268 355,268 345,${r2(268 - 135 * damP)} 328,${r2(268 - 135 * damP)}`}
                  fill="#475569"
                  stroke="#0F172A"
                  strokeWidth="2"
                />
              )}
              {/* Controlled downstream flow */}
              <path
                d="M 355 262 L 545 274"
                stroke="#0284C7"
                strokeWidth="6"
                strokeLinecap="round"
              />
              <text x="175" y="105" textAnchor="middle" fill="#0369A1" fontSize="17" fontWeight="900">
                {showRezervuar ? 'Yükselen Su → Rezervuar Gölü' : 'Doğal Akarsu Vadisi'}
              </text>
              <text x="450" y="240" textAnchor="middle" fill="#334155" fontSize="14" fontWeight="800">
                Kontrollü Akış →
              </text>
            </svg>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 17 – MADEN OCAKLARININ TOPOĞRAFYAYA ETKİSİ (macro-focus) */
export function Scene17MadenOcaklari(props: PreviewSceneProps) {
  const showKazi = hasReachedCue(props, 'kademeli olarak kazılır', 0.25);
  const showIz = hasReachedCue(props, 'kalıcı izler', 0.56);
  const pitP = cueProgress(props, 'kademeli olarak kazılır', 0.22, 0.72, 1.2);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Doğal Profilin Değişimi • Madencilik"
      title="Açık Maden Ocaklarının Etkisi"
      rightTag="Basamaklı Kazı"
      caption="Madencilik faaliyetleri sırasında açılan basamaklı çukurlar arazi profilinde kalıcı izler bırakır."
      thumbnail={props.thumbnail}
      ariaLabel="Açık maden ocağı hava fotoğrafı ve basamaklı kazı profili"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        <div className="col-span-7 min-h-0">
          <GeoPhotoCard
            src={assetPath('11-acik-maden-ocagi.jpg')}
            alt="Geniş ve basamaklı açık maden ocağı hava fotoğrafı"
            title="Açık Maden Ocağı (Bingham Canyon)"
            badge="Hava Fotoğrafı"
            subtitle="Kademeli kazılarla derinleşen dev amfi görünümlü maden çukuru"
            accentColor={GEO_COLORS.amber}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.1}
            className="h-full"
          />
        </div>

        <div className="col-span-5 flex flex-col gap-4 min-h-0">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden">
            <svg viewBox="0 0 460 250" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <rect x="0" y="0" width="460" height="250" fill="#FAF6EE" />
              {/* Original surface dashed */}
              <line x1="25" y1="85" x2="435" y2="85" stroke="#059669" strokeWidth="2.5" strokeDasharray="7 5" />
              <text x="230" y="68" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="800">
                İlk Doğal Arazi Yüzeyi
              </text>
              {/* Stepped pit */}
              <path
                d={`M 25 85 L 90 85 L 90 ${r2(85 + 32 * pitP)} L 140 ${r2(85 + 32 * pitP)} L 140 ${r2(85 + 68 * pitP)} L 195 ${r2(85 + 68 * pitP)} L 195 ${r2(85 + 105 * pitP)} L 265 ${r2(85 + 105 * pitP)} L 265 ${r2(85 + 68 * pitP)} L 320 ${r2(85 + 68 * pitP)} L 320 ${r2(85 + 32 * pitP)} L 370 ${r2(85 + 32 * pitP)} L 370 85 L 435 85 L 435 245 L 25 245 Z`}
                fill="#D6D3D1"
                stroke="#B45309"
                strokeWidth="2.5"
              />
              {showKazi && (
                <text x="230" y="226" textAnchor="middle" fill="#78350F" fontSize="15" fontWeight="900">
                  Basamaklı Kazı Çukuru
                </text>
              )}
            </svg>
          </div>

          <CueReveal visible={showIz} className="shrink-0">
            <div className="p-4 rounded-2xl bg-amber-50/95 border-2 border-amber-500/45 shadow-sm">
              <div className="text-[16px] font-black text-amber-950 mb-1">
                Kalıcı Topoğrafik İz
              </div>
              <p className="text-[14px] font-semibold text-amber-900 leading-snug">
                Yüzey eğimi, drenaj ağı ve doğal görünüm uzun süreli olarak değişir.
              </p>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 18 – YOL YAPIMI: YARMA VE DOLGU (process-flow) */
export function Scene18YarmaVeDolgu(props: PreviewSceneProps) {
  const showYarma = hasReachedCue(props, 'yarma çalışması', 0.3);
  const showDolgu = hasReachedCue(props, 'dolgu adı verilir', 0.62);

  const yarmaP = cueProgress(props, 'yarma çalışması', 0.24, 0.52, 0.9);
  const dolguP = cueProgress(props, 'dolgu adı verilir', 0.56, 0.85, 0.9);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Ulaşım Altyapısı • Profil Düzenleme"
      title="Yol Yapımı: Yarma ve Dolgu"
      rightTag="Kesit Süreci"
      caption="Ulaşım projeleri yamaçların kazılması (yarma) ve çukurların doldurulması (dolgu) ile profili değiştirir."
      thumbnail={props.thumbnail}
      ariaLabel="Dağlık arazide yarma ve dolgu yol yapımı kesiti"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] flex flex-col gap-4 min-h-0 overflow-hidden">
        <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden">
          <svg viewBox="0 0 1120 360" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
            <rect x="0" y="0" width="1120" height="360" fill="#F8F5EE" />
            {/* Original mountain-valley profile */}
            <path
              d="M 40 240 L 210 110 L 380 215 L 590 275 L 820 210 L 1060 155 L 1060 340 L 40 340 Z"
              fill="#E5E0D5"
              stroke="#78716C"
              strokeWidth="2.5"
            />
            {/* Yarma (cut) on left slope */}
            {showYarma && (
              <g>
                <polygon
                  points={`165,145 270,145 270,${r2(145 + 65 * yarmaP)} 165,${r2(145 + 65 * yarmaP)}`}
                  fill="#F8F5EE"
                  stroke="#B45309"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                />
                <rect x="155" y="205" width="125" height="10" rx="3" fill="#334155" />
                <g transform="translate(218, 86)">
                  <rect x="-105" y="-20" width="210" height="36" rx="18" fill="#FEF3C7" stroke="#B45309" strokeWidth="2" />
                  <text x="0" y="4" textAnchor="middle" fill="#78350F" fontSize="16" fontWeight="900">
                    1. YARMA (Yamaç Kazısı)
                  </text>
                </g>
              </g>
            )}
            {/* Dolgu (fill) in valley */}
            {showDolgu && (
              <g>
                <polygon
                  points={`470,210 730,210 660,${r2(210 + 60 * dolguP)} 540,${r2(210 + 60 * dolguP)}`}
                  fill="#FCD34D"
                  opacity={r2(0.85 * dolguP)}
                  stroke="#B45309"
                  strokeWidth="2"
                />
                <rect x="465" y="205" width="275" height="10" rx="3" fill="#334155" />
                <g transform="translate(600, 148)">
                  <rect x="-125" y="-20" width="250" height="36" rx="18" fill="#CCFBF1" stroke="#0F766E" strokeWidth="2" />
                  <text x="0" y="4" textAnchor="middle" fill="#0F172A" fontSize="16" fontWeight="900">
                    2. DOLGU (Malzeme Ekleme)
                  </text>
                </g>
              </g>
            )}
            {/* Road level reference */}
            <line x1="90" y1="210" x2="960" y2="210" stroke="#0F766E" strokeWidth="2" strokeDasharray="8 6" />
          </svg>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 19 – ŞEHİRLEŞME VE EROZYON RİSKİ (before-after) */
export function Scene19SehirlesmeErozyon(props: PreviewSceneProps) {
  const showAzalma = hasReachedCue(props, 'bitki kökleri azalır', 0.25);
  const showErozyon = hasReachedCue(props, 'erozyon riskinin artmasına', 0.54);
  const rainP = cueProgress(props, 'erozyon riskinin artmasına', 0.5, 0.95, 1.2);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Çevresel Risk • Arazi Kullanımı"
      title="Şehirleşme ve Erozyon Riski"
      rightTag="Öncesi &amp; Sonrası"
      caption="Doğal bitki örtüsünün tahrip edilmesi özellikle eğimli arazilerde erozyon riskini artırır."
      thumbnail={props.thumbnail}
      ariaLabel="Bitki örtülü yamaç ile bitki örtüsü tahrip edilmiş erozyon riskli yamaç karşılaştırması"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-2 grid-rows-[minmax(0,1fr)] gap-6 min-h-0">
        {/* Before: Protected Vegetated Slope */}
        <div className="flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border-2 border-emerald-500/45 shadow-sm">
          <div className="px-4 py-2.5 bg-emerald-50 border-b border-emerald-200 flex items-center justify-between shrink-0">
            <span className="text-[17px] font-black text-emerald-950">Doğal Bitki Örtüsü</span>
            <span className="px-2.5 py-0.5 rounded-full bg-emerald-700 text-white text-[12px] font-bold">
              Toprak Korunur
            </span>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <rect x="0" y="0" width="560" height="320" fill="#ECFDF5" />
              <path d="M 0 110 L 560 265 L 560 320 L 0 320 Z" fill="#A7F3D0" stroke="#059669" strokeWidth="2.5" />
              {/* Trees & deep roots */}
              {[95, 210, 325, 435].map((x, idx) => {
                const y = 110 + (x / 560) * 155;
                return (
                  <g key={x}>
                    <rect x={x - 4} y={y - 28} width="8" height="28" fill="#78350F" />
                    <circle cx={x} cy={y - 38} r="20" fill={idx % 2 === 0 ? '#059669' : '#10B981'} />
                    {/* Roots holding soil */}
                    <path
                      d={`M ${x} ${y} L ${x - 14} ${y + 26} M ${x} ${y} L ${x + 14} ${y + 24}`}
                      stroke="#78350F"
                      strokeWidth="2.5"
                    />
                  </g>
                );
              })}
              <text x="280" y="54" textAnchor="middle" fill="#065F46" fontSize="18" fontWeight="900">
                Kök Ağı Toprağı Tutar
              </text>
            </svg>
          </div>
        </div>

        {/* After: Bare Urbanized Slope + Erosion */}
        <div
          className="flex flex-col min-h-0 overflow-hidden rounded-2xl bg-white/95 border-2 border-rose-500/50 shadow-sm transition-opacity duration-500"
          style={{ opacity: showAzalma ? 1 : 0.35 }}
        >
          <div className="px-4 py-2.5 bg-rose-50 border-b border-rose-200 flex items-center justify-between shrink-0">
            <span className="text-[17px] font-black text-rose-950">Bitki Örtüsü Tahribi</span>
            <span className="px-2.5 py-0.5 rounded-full bg-rose-700 text-white text-[12px] font-bold">
              Erozyon Riski
            </span>
          </div>
          <div className="flex-1 min-h-0 overflow-hidden">
            <svg viewBox="0 0 560 320" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <rect x="0" y="0" width="560" height="320" fill="#FFF1F2" />
              <path d="M 0 110 L 560 265 L 560 320 L 0 320 Z" fill="#FECDD3" stroke="#BE123C" strokeWidth="2.5" />
              {/* Rain drops */}
              {showErozyon &&
                [110, 195, 280, 365, 450].map((x, i) => {
                  const dy = ((rainP * 140 + i * 25) % 90);
                  return (
                    <line
                      key={x}
                      x1={x}
                      y1={40 + dy}
                      x2={x - 6}
                      y2={56 + dy}
                      stroke="#0284C7"
                      strokeWidth="3"
                      strokeLinecap="round"
                    />
                  );
                })}
              {/* Soil particles sliding downslope */}
              {showErozyon &&
                [0, 1, 2, 3, 4].map((i) => {
                  const t = (rainP + i * 0.2) % 1;
                  const sx = 90 + t * 380;
                  const sy = 110 + (sx / 560) * 155;
                  return <circle key={i} cx={r2(sx)} cy={r2(sy)} r="6" fill="#9F1239" />;
                })}
              <text x="280" y="54" textAnchor="middle" fill="#881337" fontSize="18" fontWeight="900">
                Yağışla Toprak Hızla Taşınır
              </text>
            </svg>
          </div>
        </div>
      </div>
    </VideoStageFrame>
  );
}

/** SAHNE 20 – HOLLANDA POLDER ARAZİLERİ (spatial-transformation) */
export function Scene20HollandaPolder(props: PreviewSceneProps) {
  const showBent = hasReachedCue(props, 'bentler ve setler', 0.16);
  const showPolderPhoto = hasReachedCue(props, 'polder denir', 0.45);
  const showDikkat = hasReachedCue(props, 'Dikkat edin', 0.6);
  const drainP = cueProgress(props, 'bentler ve setler', 0.14, 0.46, 1.1);

  return (
    <VideoStageFrame
      theme="sosyal"
      eyebrow="Beşerî Arazi Kazanımı • Hollanda"
      title="Hollanda Polder Arazileri"
      rightTag="Set &amp; Kanal Sistemi"
      caption="Polderler, insanların setler ve kanallar yardımıyla denizden kazandığı beşerî arazilerdir."
      thumbnail={props.thumbnail}
      ariaLabel="Hollanda polder arazileri kesiti, gerçek hava fotoğrafı ve Dikkat uyarısı"
    >
      <div className="absolute top-[128px] left-[56px] right-[56px] bottom-[144px] grid grid-cols-12 grid-rows-[minmax(0,1fr)] gap-6 min-h-0 overflow-hidden">
        {/* Left: Real Aerial Polder Photo */}
        <div className="col-span-6 min-h-0">
          <GeoPhotoCard
            src={assetPath('09-hollanda-polder.jpg')}
            alt="Hollanda polder arazileri geometrik tarlalar ve drenaj kanalları"
            title="Hollanda Polder Arazisi"
            badge="Hava Fotoğrafı"
            subtitle="Bentlerle denizden ayrılmış, kanallarla kurutulmuş geometrik tarım parselleri"
            accentColor={GEO_COLORS.teal}
            imgHeightClass="h-[320px]"
            panProgress={props.progress}
            zoomScale={1.06}
            className="h-full"
          />
        </div>

        {/* Right: Polder Formation Cross-Section + Dikkat Kutusu */}
        <div className="col-span-6 flex flex-col gap-3.5 min-h-0">
          <div className="flex-1 min-h-0 rounded-2xl bg-white/95 border border-[#D6CCB8] shadow-sm overflow-hidden">
            <svg viewBox="0 0 540 230" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
              <rect x="0" y="0" width="540" height="230" fill="#F8FAFC" />
              {/* Sea on left */}
              <rect x="0" y="95" width="185" height="135" fill="#38BDF8" opacity="0.8" />
              <text x="95" y="80" textAnchor="middle" fill="#0369A1" fontSize="14" fontWeight="900">
                Deniz Seviyesi
              </text>
              {/* Dike / Bent */}
              {showBent && (
                <polygon points="175,230 225,230 210,72 190,72" fill="#64748B" stroke="#0F172A" strokeWidth="2" />
              )}
              <text x="200" y="56" textAnchor="middle" fill="#0F172A" fontSize="14" fontWeight="900">
                Bent / Set
              </text>
              {/* Reclaimed Polder land */}
              <rect x="225" y="152" width="315" height="78" fill="#86EFAC" stroke="#059669" strokeWidth="2" />
              {/* Drained water level dropping */}
              <rect
                x="225"
                y={r2(95 + 57 * drainP)}
                width="315"
                height={r2(57 * (1 - drainP))}
                fill="#7DD3FC"
                opacity="0.7"
              />
              <text x="382" y="196" textAnchor="middle" fill="#065F46" fontSize="15" fontWeight="900">
                {showPolderPhoto ? 'Kazanılan Polder Tarım Alanı' : 'Su Kanallarla Uzaklaştırılır'}
              </text>
            </svg>
          </div>

          <CueReveal visible={showDikkat} className="shrink-0">
            <div className="p-4 rounded-2xl bg-amber-50 border-2 border-amber-500 shadow-sm flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-700 shrink-0 mt-0.5" />
              <div>
                <div className="text-[16px] font-black text-amber-950">
                  DİKKAT: Doğal Delta Değildir!
                </div>
                <p className="text-[14px] font-bold text-amber-900 leading-snug mt-0.5">
                  Polder doğal bir alüvyal birikim alanı değil; insanların setler ve bentlerle denizden kazandığı beşerî arazidir.
                </p>
              </div>
            </div>
          </CueReveal>
        </div>
      </div>
    </VideoStageFrame>
  );
}
