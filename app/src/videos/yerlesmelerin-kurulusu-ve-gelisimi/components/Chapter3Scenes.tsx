'use client';

import React, { useMemo } from 'react';
import { resolveMediaAssetUrl } from '@/app/src/lib/mediaArchive';
import { CinematicCameraLayer } from '@/app/src/video-core/motion';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { buildTurkeyMapPaths, getTurkeyDensityScore } from '../geoUtils';
import { easeOutCubic, segProgress } from '../sceneUtils';

const ISTANBUL_PHOTO = resolveMediaAssetUrl(
  '/video-assets/yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim/06-istanbul-bogazi-kopru.jpg',
);
const YAYLA_PHOTO = resolveMediaAssetUrl(
  '/video-assets/yeryuzu-sekilleri-ile-beseri-faaliyetler-arasindaki-etkilesim/04-rize-elevit-yaylasi.jpg',
);

function SceneHeader({ eyebrow, title, accent = '#047857' }: { eyebrow: string; title: string; accent?: string }) {
  return (
    <div className="relative z-10 shrink-0" style={{ marginBottom: '0.5cqw' }}>
      <div
        className="font-extrabold uppercase"
        style={{ color: accent, fontSize: '0.95cqw', letterSpacing: '0.16em' }}
      >
        {eyebrow}
      </div>
      <h3
        className="font-black text-[#0F2620]"
        style={{ fontSize: '2.25cqw', lineHeight: 1.15, marginTop: '0.15cqw' }}
      >
        {title}
      </h3>
    </div>
  );
}

/** 3.1 Gerçek Türkiye 10m Haritası: Batıdan doğuya ve kıyıdan içe yoğunluk azalması */
function TurkeyDensityScene({ progress, frame }: { progress: number; frame: VideoFrameContext }) {
  const t = frame.currentTimeSec;
  const map = useMemo(() => buildTurkeyMapPaths(1120, 420, 16), []);

  function fillForScore(score: number): string {
    if (score >= 0.78) return '#065F46';
    if (score >= 0.62) return '#047857';
    if (score >= 0.48) return '#34D399';
    if (score >= 0.34) return '#9BBCA7';
    return '#C8D6CD';
  }

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between"
      style={{
        background: 'linear-gradient(145deg, #DDE7E0 0%, #CEE0D5 60%, #E2DDD0 100%)',
        padding: '2.6cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Türkiye’de Yerleşmeler · Gerçek 10m Harita" title="Yerleşme Yoğunluğunun Dağılışı" accent="#047857" />
      <CinematicCameraLayer progress={progress} preset="zoom-in" className="flex-1 min-h-0">
        <svg viewBox="0 0 1280 540" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
          <defs>
            <clipPath id="c3TurkeyClip">
              <rect x="0" y="0" width="1120" height="430" rx="22" />
            </clipPath>
          </defs>
          <g transform="translate(80 12)">
            <rect x="0" y="0" width="1120" height="430" rx="22" fill="#CEE1EC" stroke="#047857" strokeOpacity="0.28" strokeWidth="2.4" />
            <g clipPath="url(#c3TurkeyClip)">
              {/* Neighboring countries softly */}
              {map.neighbors.map((n) => (
                <path key={n.isoA3} d={n.d} fill="#DCE3E0" stroke="#94A3B8" strokeWidth="0.6" />
              ))}
              {/* Turkey 81 provinces colored by west->east and coast->inland gradient */}
              {map.provinces.map((p) => {
                const score = getTurkeyDensityScore(p.lon, p.lat);
                return (
                  <path
                    key={p.name}
                    d={p.d}
                    fill={fillForScore(score)}
                    stroke="#EDF2EE"
                    strokeWidth="0.8"
                  />
                );
              })}
              {/* Lakes */}
              {map.lakes.map((l) => (
                <path key={l.name} d={l.d} fill="#0284C7" fillOpacity="0.7" />
              ))}
            </g>

            {/* Direction arrow: Batı -> Doğu */}
            <path
              d="M 150 384 L 970 384"
              stroke="#B45309"
              strokeWidth="4.5"
              strokeDasharray="12 10"
              strokeDashoffset={-t * 32}
            />
            <polygon points="984,384 964,372 964,396" fill="#B45309" />
            <rect x="355" y="362" width="410" height="40" rx="20" fill="#F4EFE4" stroke="#B45309" strokeWidth="2.2" />
            <text x="560" y="388" textAnchor="middle" fill="#92400E" fontSize="14.5" fontWeight="900">
              Batıdan Doğuya Yoğunluk Genellikle Azalır →
            </text>

            {/* Coastal highlight badge */}
            <rect x="18" y="18" width="276" height="52" rx="14" fill="#EDF2EE" stroke="#065F46" strokeWidth="2.2" />
            <text x="156" y="41" textAnchor="middle" fill="#065F46" fontSize="14" fontWeight="900">Kıyı Kesimleri: Yoğun</text>
            <text x="156" y="59" textAnchor="middle" fill="#1F3A32" fontSize="12" fontWeight="700">Elverişli sıcaklık ve yağış</text>

            {/* Rugged eastern highlight badge */}
            <rect x="816" y="18" width="286" height="52" rx="14" fill="#EDF2EE" stroke="#475569" strokeWidth="2.2" />
            <text x="959" y="41" textAnchor="middle" fill="#1E293B" fontSize="14" fontWeight="900">Dağlık &amp; İç Kesimler: Seyrek</text>
            <text x="959" y="59" textAnchor="middle" fill="#475569" fontSize="12" fontWeight="700">Yüksek ve engebeli yapı</text>
          </g>

          {/* Bottom legend scale */}
          <g transform="translate(245 466)">
            <rect x="0" y="0" width="790" height="50" rx="16" fill="#EDF2EE" stroke="#0F2620" strokeOpacity="0.18" strokeWidth="2" />
            <text x="28" y="30" fill="#0F2620" fontSize="14" fontWeight="900">Şematik Yoğunluk Eğilimi:</text>
            {[
              { x: 268, c: '#C8D6CD', l: 'Seyrek' },
              { x: 392, c: '#9BBCA7', l: 'Düşük' },
              { x: 516, c: '#34D399', l: 'Orta' },
              { x: 632, c: '#065F46', l: 'Yoğun' },
            ].map((item) => (
              <g key={item.l}>
                <rect x={item.x} y="13" width="26" height="24" rx="6" fill={item.c} stroke="#0F2620" strokeOpacity="0.25" />
                <text x={item.x + 36} y="30" fill="#0F2620" fontSize="13.5" fontWeight="800">{item.l}</text>
              </g>
            ))}
          </g>
        </svg>
      </CinematicCameraLayer>
    </div>
  );
}

/** 3.2 Kır ve Şehir Yerleşmeleri: Nüfus eşiği, alt tipler ve gerçek İstanbul Boğazı fotoğrafı */
function RuralUrbanScene({ progress }: { progress: number; frame: VideoFrameContext }) {
  const enter = easeOutCubic(segProgress(progress, 0.05, 0.4));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #DFE7E1 0%, #D2E0D6 100%)',
        padding: '2.5cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Yerleşme Tipleri · Sınıflandırma" title="Kır ve Şehir Yerleşmeleri" accent="#047857" />

      <div
        className="relative z-10 flex-1 min-h-0"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.8cqw',
          opacity: 0.78 + enter * 0.22,
        }}
      >
        {/* Left: Kır Yerleşmesi */}
        <div
          className="flex flex-col justify-between overflow-hidden"
          style={{
            padding: '1.6cqw 1.8cqw',
            borderRadius: '1.3cqw',
            backgroundColor: 'rgba(237, 242, 238, 0.96)',
            border: '2px solid rgba(4, 120, 87, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span
                className="rounded-full bg-[#047857] text-[#F8FAFC] font-extrabold uppercase"
                style={{ padding: '0.28cqw 0.95cqw', fontSize: '0.92cqw', letterSpacing: '0.1em' }}
              >
                Kır Yerleşmesi
              </span>
              <span
                className="rounded-full bg-[#FEF3C7] border border-[#B45309]/40 text-[#92400E] font-black"
                style={{ padding: '0.25cqw 0.85cqw', fontSize: '0.98cqw' }}
              >
                Nüfus &lt; 10.000
              </span>
            </div>
            <div
              className="font-black text-[#0F2620]"
              style={{ fontSize: '1.65cqw', marginTop: '0.75cqw' }}
            >
              Temel Geçim: Tarım ve Hayvancılık
            </div>
          </div>

          <svg viewBox="0 0 480 185" className="w-full h-auto my-auto">
            <rect x="6" y="6" width="468" height="173" rx="16" fill="#DCE8DF" stroke="#047857" strokeOpacity="0.22" strokeWidth="1.8" />
            <path d="M 6 122 Q 150 92, 310 120 T 474 108 L 474 179 L 6 179 Z" fill="#95B89E" />
            {/* Village houses */}
            <g transform="translate(88 76)">
              <rect x="0" y="20" width="66" height="44" rx="3" fill="#E7C8A0" stroke="#78350F" strokeWidth="2" />
              <polygon points="-6,20 33,-6 72,20" fill="#92400E" />
              <rect x="26" y="38" width="14" height="26" fill="#451A03" />
            </g>
            <g transform="translate(174 86)">
              <rect x="0" y="16" width="54" height="38" rx="3" fill="#F4EFE4" stroke="#78350F" strokeWidth="2" />
              <polygon points="-5,16 27,-4 59,16" fill="#B45309" />
            </g>
            {/* Wheat rows */}
            {[290, 322, 354, 386, 418].map((wx) => (
              <g key={wx} transform={`translate(${wx} 142)`}>
                <line x1="0" y1="0" x2="0" y2="-38" stroke="#A16207" strokeWidth="3.5" />
                <ellipse cx="0" cy="-42" rx="6" ry="12" fill="#D97706" />
              </g>
            ))}
          </svg>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8cqw' }}>
            {['Kasaba', 'Köy', 'Köy Altı'].map((label) => (
              <div
                key={label}
                className="text-center font-black text-[#065F46]"
                style={{
                  padding: '0.7cqw 0.5cqw',
                  fontSize: '1.15cqw',
                  borderRadius: '0.85cqw',
                  backgroundColor: '#D1FAE5',
                  border: '1.5px solid rgba(4, 120, 87, 0.35)',
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Şehir Yerleşmesi */}
        <div
          className="flex flex-col justify-between overflow-hidden"
          style={{
            padding: '1.6cqw 1.8cqw',
            borderRadius: '1.3cqw',
            backgroundColor: 'rgba(237, 242, 238, 0.96)',
            border: '2px solid rgba(3, 105, 161, 0.35)',
          }}
        >
          <div>
            <div className="flex items-center justify-between">
              <span
                className="rounded-full bg-[#0369A1] text-[#F8FAFC] font-extrabold uppercase"
                style={{ padding: '0.28cqw 0.95cqw', fontSize: '0.92cqw', letterSpacing: '0.1em' }}
              >
                Şehir Yerleşmesi
              </span>
              <span
                className="rounded-full bg-[#E0F2FE] border border-[#0369A1]/40 text-[#0C4A6E] font-black"
                style={{ padding: '0.25cqw 0.85cqw', fontSize: '0.98cqw' }}
              >
                Sanayi · Ticaret · Hizmet
              </span>
            </div>
            <div
              className="font-black text-[#0F2620]"
              style={{ fontSize: '1.65cqw', marginTop: '0.75cqw' }}
            >
              Küçük Şehirden Metropole
            </div>
          </div>

          {/* Real İstanbul Boğazı photo with illustrated SVG backdrop fallback */}
          <div
            className="relative overflow-hidden my-auto"
            style={{
              height: '14cqw',
              borderRadius: '0.95cqw',
              border: '1.5px solid rgba(3, 105, 161, 0.35)',
              backgroundColor: '#CFE0EA',
            }}
          >
            <svg viewBox="0 0 480 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect x="0" y="0" width="480" height="125" fill="#DCE8F0" />
              <rect x="0" y="125" width="480" height="75" fill="#0284C7" fillOpacity="0.68" />
              {/* Distant city skyline */}
              <rect x="20" y="74" width="28" height="52" fill="#334155" />
              <rect x="52" y="54" width="32" height="72" fill="#1E293B" />
              <rect x="88" y="68" width="26" height="58" fill="#475569" />
              <rect x="364" y="64" width="30" height="62" fill="#334155" />
              <rect x="398" y="48" width="34" height="78" fill="#1E293B" />
              <rect x="436" y="72" width="26" height="54" fill="#475569" />
              {/* Suspension bridge */}
              <line x1="165" y1="36" x2="165" y2="128" stroke="#475569" strokeWidth="7" />
              <line x1="315" y1="36" x2="315" y2="128" stroke="#475569" strokeWidth="7" />
              <path d="M 85 112 Q 125 65, 165 40 Q 240 105, 315 40 Q 355 65, 395 112" fill="none" stroke="#1E293B" strokeWidth="3" />
              <line x1="80" y1="108" x2="400" y2="108" stroke="#0F172A" strokeWidth="5" />
            </svg>
            <img
              src={ISTANBUL_PHOTO}
              alt="İstanbul Boğazı ve metropol yerleşmesi"
              className="relative z-10 w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div
              className="absolute z-20 rounded-full text-[#EDF2EE] font-extrabold"
              style={{
                bottom: '0.6cqw',
                left: '0.7cqw',
                backgroundColor: 'rgba(15, 38, 32, 0.88)',
                padding: '0.25cqw 0.8cqw',
                fontSize: '0.88cqw',
              }}
            >
              Örnek Metropol: İstanbul Boğazı
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '0.6cqw' }}>
            {['Küçük', 'Orta', 'Büyük', 'Metropol'].map((label, idx) => (
              <div
                key={label}
                className="text-center font-black"
                style={{
                  padding: '0.7cqw 0.35cqw',
                  fontSize: '1.05cqw',
                  borderRadius: '0.85cqw',
                  backgroundColor: idx === 3 ? '#0369A1' : '#E0F2FE',
                  color: idx === 3 ? '#F8FAFC' : '#0C4A6E',
                  border: '1px solid rgba(3, 105, 161, 0.35)',
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/** 3.3 Köy Altı Yerleşmeleri: Sürekli (mahalle, mezra) vs Geçici (yayla, oba, kom) */
function SubvillageScene({ progress }: { progress: number; frame: VideoFrameContext }) {
  const enter = easeOutCubic(segProgress(progress, 0.05, 0.45));

  return (
    <div
      className="relative w-full h-full flex flex-col justify-between overflow-hidden"
      style={{
        background: 'linear-gradient(150deg, #E2E9E1 0%, #CFDCD3 56%, #E5DFD2 100%)',
        padding: '2.5cqw 3.8cqw 2.0cqw',
      }}
    >
      <SceneHeader eyebrow="Köye Bağlı İdari Birimler" title="Köy Altı Yerleşmeleri: Sürekli ve Geçici" accent="#065F46" />

      <div
        className="relative z-10 flex-1 min-h-0"
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '1.8cqw',
          opacity: 0.78 + enter * 0.22,
        }}
      >
        {/* Left: Sürekli Köy Altı */}
        <div
          className="flex flex-col justify-between"
          style={{
            padding: '1.6cqw 1.8cqw',
            borderRadius: '1.3cqw',
            backgroundColor: 'rgba(237, 242, 238, 0.96)',
            border: '2px solid rgba(4, 120, 87, 0.4)',
          }}
        >
          <div>
            <span
              className="rounded-full bg-[#047857] text-[#F8FAFC] font-extrabold uppercase"
              style={{ padding: '0.28cqw 0.95cqw', fontSize: '0.92cqw', letterSpacing: '0.1em' }}
            >
              Sürekli Yerleşmeler
            </span>
            <p className="font-bold text-[#1F3A32]" style={{ fontSize: '1.22cqw', marginTop: '0.65cqw' }}>
              Yıl boyu sürekli kullanılan, tarım ve hayvancılığa dayalı köy altı birimleri.
            </p>
          </div>

          <svg viewBox="0 0 480 185" className="w-full h-auto my-auto">
            <rect x="6" y="6" width="468" height="173" rx="16" fill="#DCE8DF" stroke="#047857" strokeOpacity="0.22" strokeWidth="1.8" />
            <rect x="6" y="132" width="468" height="47" fill="#90B098" />
            {/* Permanent stone houses */}
            {[60, 175, 290].map((hx, i) => (
              <g key={hx} transform={`translate(${hx} ${i === 1 ? 74 : 84})`}>
                <rect x="0" y="0" width="84" height="58" rx="4" fill="#D6D3D1" stroke="#44403C" strokeWidth="2.4" />
                <polygon points="-8,0 42,-28 92,0" fill="#78350F" />
                <rect x="30" y="26" width="22" height="32" fill="#44403C" />
                <rect x="12" y="14" width="14" height="14" fill="#FDE68A" stroke="#44403C" strokeWidth="1.4" />
              </g>
            ))}
          </svg>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.0cqw' }}>
            <div
              className="text-center"
              style={{
                padding: '0.9cqw 0.8cqw',
                borderRadius: '0.85cqw',
                backgroundColor: '#D1FAE5',
                border: '1.5px solid rgba(4, 120, 87, 0.4)',
              }}
            >
              <div className="font-black text-[#065F46]" style={{ fontSize: '1.45cqw' }}>Mahalle</div>
              <div className="font-bold text-[#1F3A32]" style={{ fontSize: '0.95cqw' }}>Yıl boyu yaşam</div>
            </div>
            <div
              className="text-center"
              style={{
                padding: '0.9cqw 0.8cqw',
                borderRadius: '0.85cqw',
                backgroundColor: '#D1FAE5',
                border: '1.5px solid rgba(4, 120, 87, 0.4)',
              }}
            >
              <div className="font-black text-[#065F46]" style={{ fontSize: '1.45cqw' }}>Mezra</div>
              <div className="font-bold text-[#1F3A32]" style={{ fontSize: '0.95cqw' }}>Tarım &amp; hayvancılık</div>
            </div>
          </div>
        </div>

        {/* Right: Geçici Köy Altı + Real Rize Elevit Yaylası photo */}
        <div
          className="flex flex-col justify-between"
          style={{
            padding: '1.6cqw 1.8cqw',
            borderRadius: '1.3cqw',
            backgroundColor: 'rgba(237, 242, 238, 0.96)',
            border: '2px solid rgba(180, 83, 9, 0.4)',
          }}
        >
          <div>
            <span
              className="rounded-full bg-[#B45309] text-[#F8FAFC] font-extrabold uppercase"
              style={{ padding: '0.28cqw 0.95cqw', fontSize: '0.92cqw', letterSpacing: '0.1em' }}
            >
              Geçici Yerleşmeler
            </span>
            <p className="font-bold text-[#44403C]" style={{ fontSize: '1.22cqw', marginTop: '0.65cqw' }}>
              Yılın yalnızca belirli dönemlerinde yararlanılan mevsimlik yerleşmeler.
            </p>
          </div>

          <div
            className="relative overflow-hidden my-auto"
            style={{
              height: '14cqw',
              borderRadius: '0.95cqw',
              border: '1.5px solid rgba(180, 83, 9, 0.35)',
              backgroundColor: '#DCE8DF',
            }}
          >
            <svg viewBox="0 0 480 200" className="absolute inset-0 w-full h-full" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect x="0" y="0" width="480" height="200" fill="#DDE9E2" />
              <path d="M 0 110 L 95 42 L 195 102 L 310 34 L 480 115 L 480 200 L 0 200 Z" fill="#8EA898" />
              <path d="M 0 135 Q 150 96, 310 130 T 480 118 L 480 200 L 0 200 Z" fill="#6D9476" />
              {/* Wooden yayla cabins */}
              <g transform="translate(115 112)">
                <rect x="0" y="14" width="52" height="32" fill="#C49A6C" stroke="#78350F" strokeWidth="2" />
                <polygon points="-5,14 26,-6 57,14" fill="#78350F" />
              </g>
              <g transform="translate(215 104)">
                <rect x="0" y="14" width="48" height="30" fill="#B5895A" stroke="#78350F" strokeWidth="2" />
                <polygon points="-5,14 24,-6 53,14" fill="#92400E" />
              </g>
              <g transform="translate(320 118)">
                <rect x="0" y="12" width="44" height="26" fill="#C49A6C" stroke="#78350F" strokeWidth="2" />
                <polygon points="-4,12 22,-5 48,12" fill="#78350F" />
              </g>
            </svg>
            <img
              src={YAYLA_PHOTO}
              alt="Rize Elevit Yaylası geçici köy altı yerleşmesi"
              className="relative z-10 w-full h-full object-cover"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
            />
            <div
              className="absolute z-20 rounded-full text-[#F4EFE4] font-extrabold"
              style={{
                bottom: '0.6cqw',
                left: '0.7cqw',
                backgroundColor: 'rgba(28, 25, 23, 0.88)',
                padding: '0.25cqw 0.8cqw',
                fontSize: '0.88cqw',
              }}
            >
              Gerçek Örnek: Rize Elevit Yaylası
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '0.8cqw' }}>
            {[
              { name: 'Yayla', sub: 'Yüksek otlak' },
              { name: 'Oba', sub: 'Göçebe çadır' },
              { name: 'Kom', sub: 'Hayvancılık' },
            ].map((item) => (
              <div
                key={item.name}
                className="text-center"
                style={{
                  padding: '0.85cqw 0.5cqw',
                  borderRadius: '0.85cqw',
                  backgroundColor: '#FEF3C7',
                  border: '1.5px solid rgba(180, 83, 9, 0.4)',
                }}
              >
                <div className="font-black text-[#92400E]" style={{ fontSize: '1.35cqw' }}>{item.name}</div>
                <div className="font-bold text-[#44403C]" style={{ fontSize: '0.9cqw' }}>{item.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Chapter3Scenes({
  cue,
  progress,
  frame,
}: {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}) {
  switch (cue) {
    case 'c3-turkey-density':
      return <TurkeyDensityScene progress={progress} frame={frame} />;
    case 'c3-rural-urban':
      return <RuralUrbanScene progress={progress} frame={frame} />;
    case 'c3-subvillage':
      return <SubvillageScene progress={progress} frame={frame} />;
    default:
      return <TurkeyDensityScene progress={progress} frame={frame} />;
  }
}
