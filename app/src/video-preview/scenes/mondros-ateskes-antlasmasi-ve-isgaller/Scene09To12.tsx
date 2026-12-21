'use client';
import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnatoliaOutline } from './Scene01To04';

/* Scene 09 — Amiral Bristol Raporu */
export function Scene09BristolReport({ progress, thumbnail }: PreviewSceneProps) {
  const docP = easeOutBack(segment(progress, 0, 0.45));
  const f1 = easeOutCubic(segment(progress, 0.4, 0.65));
  const f2 = easeOutCubic(segment(progress, 0.55, 0.8));
  const f3 = easeOutCubic(segment(progress, 0.7, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Amiral Bristol Raporu">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Amiral Bristol Raporu</text>
          <text y="32" fill="#065f46" fontSize="20" fontWeight="600">Batı Anadolu&apos;daki Yunan işgalinin haksızlığını belgeleyen ilk resmî rapor</text>
        </g>
      )}

      {/* Left: Report file */}
      <g transform="translate(110, 175)" opacity={1}>
        <rect width="380" height="400" rx="18" fill="#ecfdf5" stroke="#059669" strokeWidth="4" />
        <text x="190" y="76" textAnchor="middle" fill="#065f46" fontSize="22" fontWeight="900">AMİRAL BRİSTOL</text>
        <text x="190" y="108" textAnchor="middle" fill="#047857" fontSize="26" fontWeight="900">RAPORU</text>
        <line x1="56" y1="136" x2="324" y2="136" stroke="#10b981" strokeWidth="2" />
        {[178, 214, 250, 286].map((y) => (
          <line key={y} x1="56" y1={y} x2="324" y2={y} stroke="#047857" strokeWidth="4" strokeOpacity="0.3" strokeLinecap="round" />
        ))}
        <circle cx="290" cy="340" r="30" fill="#059669" />
        <text x="290" y="346" textAnchor="middle" fill="#ecfdf5" fontSize="14" fontWeight="800">RESMÎ</text>
      </g>

      {/* Right: Three findings */}
      <g transform="translate(560, 185)">
        {[
          { y: 0, title: '1. İnceleme', desc: 'Batı Anadolu’daki olaylar yerinde incelendi.', p: f1 },
          { y: 135, title: '2. Belgeleme', desc: 'Yunan işgalinin haksızlığı ortaya kondu.', p: f2 },
          { y: 270, title: '3. Uluslararası Kamuoyu', desc: 'İlk uluslararası resmî belge oldu.', p: f3 },
        ].map((item) => (
          <g key={item.title} transform={`translate(${(1 - item.p) * 30}, ${item.y})`} opacity={item.p > 0.02 ? 1 : 0}>
            <rect width="600" height="106" rx="18" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="2.5" />
            <text x="32" y="44" fill="#047857" fontSize="22" fontWeight="800">{item.title}</text>
            <text x="32" y="78" fill="#065f46" fontSize="19" fontWeight="600">{item.desc}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 10 — İstanbul Hükûmetinin Tutumu */
export function Scene10IstanbulGov({ progress, thumbnail }: PreviewSceneProps) {
  const cardP = easeOutCubic(segment(progress, 0, 0.3));
  const step1 = easeOutCubic(segment(progress, 0.3, 0.55));
  const step2 = easeOutCubic(segment(progress, 0.5, 0.75));
  const step3 = easeOutCubic(segment(progress, 0.7, 0.95));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İstanbul Hükûmetinin Tutumu">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">İstanbul Hükûmetinin Tutumu</text>
          <text y="32" fill="#92400e" fontSize="20" fontWeight="600">Damat Ferit Paşa yönetimi</text>
        </g>
      )}

      <g transform="translate(100, 185)" opacity={1}>
        <rect width="420" height="370" rx="22" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="2.5" />
        <text x="210" y="76" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="900">İSTANBUL HÜKÛMETİ</text>
        <text x="210" y="120" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="700">Sadrazam Damat Ferit Paşa</text>
        <line x1="60" y1="150" x2="360" y2="150" stroke="#d97706" strokeWidth="1.5" opacity="0.45" />
        <text x="210" y="220" textAnchor="middle" fill="#78350f" fontSize="24" fontWeight="800">Teslimiyetçi</text>
        <text x="210" y="264" textAnchor="middle" fill="#78350f" fontSize="24" fontWeight="800">Uzlaşmacı</text>
        <text x="210" y="308" textAnchor="middle" fill="#78350f" fontSize="24" fontWeight="800">Pasif</text>
      </g>

      <g transform="translate(580, 185)">
        {[
          { y: 0, text: 'İşgallerin geçici olduğuna inanma', p: step1 },
          { y: 132, text: 'İtilaf Devletlerini kızdırmama politikası', p: step2 },
          { y: 264, text: 'Halkı sessiz kalmaya çağırma', p: step3 },
        ].map((item, idx) => (
          <g key={item.text} transform={`translate(${(1 - item.p) * 32}, ${item.y})`} opacity={item.p > 0.02 ? 1 : 0}>
            <rect width="600" height="104" rx="18" fill="#ffffff" fillOpacity="0.96" stroke="#d97706" strokeWidth="2" />
            <text x="36" y="60" fill="#b45309" fontSize="26" fontWeight="900">0{idx + 1}</text>
            <text x="92" y="60" fill="#0f172a" fontSize="22" fontWeight="700">{item.text}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 11 — Mustafa Kemal'in Kararlı Duruşu */
export function Scene11MustafaKemal({ progress, thumbnail }: PreviewSceneProps) {
  const heroP = easeOutBack(segment(progress, 0, 0.4));
  const quoteP = easeOutCubic(segment(progress, 0.35, 0.72));
  const routeP = easeOutCubic(segment(progress, 0.65, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Mustafa Kemal'in Kararlı Duruşu">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Mustafa Kemal&apos;in Kararlı Duruşu</text>
          <text y="32" fill="#0369a1" fontSize="20" fontWeight="600">İstanbul • 13 Kasım 1918</text>
        </g>
      )}

      {/* Quote Banner */}
      <g transform="translate(140, 155)" opacity={1}>
        <rect width="1000" height="130" rx="22" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="3" />
        <text x="500" y="62" textAnchor="middle" fill="#0f172a" fontSize="38" fontWeight="900">
          “Geldikleri gibi giderler!”
        </text>
        <text x="500" y="102" textAnchor="middle" fill="#0369a1" fontSize="20" fontWeight="700">
          Mustafa Kemal Paşa • Teslimiyete karşı bağımsızlık kararlılığı
        </text>
      </g>

      {/* Route to Anatolia */}
      <g transform="translate(240, 315)" opacity={1}>
        <AnatoliaOutline fill="#0f2942" fillOpacity={0.78} stroke="#38bdf8" strokeWidth={2.5} />
        <circle cx="145" cy="180" r="10" fill="#fbbf24" />
        <text x="145" y="158" textAnchor="middle" fill="#fde68a" fontSize="15" fontWeight="800">İstanbul</text>
        <path
          d="M 155 178 C 240 135, 340 120, 430 165"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="5"
          strokeDasharray="10 8"
          opacity={routeP}
        />
        <circle cx="430" cy="165" r={16 * routeP} fill="#38bdf8" fillOpacity="0.3" stroke="#38bdf8" strokeWidth="3" opacity={routeP} />
        <text x="430" y="138" textAnchor="middle" fill="#e0f2fe" fontSize="17" fontWeight="800" opacity={routeP}>
          Anadolu’ya Geçiş
        </text>
      </g>
    </svg>
  );
}

/* Scene 12 — Türk Halkı İşgallere Karşı Ayakta */
export function Scene12PeoplesAttitude({ progress, thumbnail }: PreviewSceneProps) {
  const leftP = easeOutCubic(segment(progress, 0, 0.4));
  const rightP = easeOutCubic(segment(progress, 0.38, 0.8));
  const linkP = easeOutCubic(segment(progress, 0.72, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Türk Halkı İşgallere Karşı Ayakta">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Türk Halkı İşgallere Karşı Ayakta</text>
          <text y="32" fill="#065f46" fontSize="20" fontWeight="600">Mitingler ve Müdafaa-i Hukuk cemiyetleri</text>
        </g>
      )}

      {/* Left: Sultanahmet Rally */}
      <g transform="translate(80, 170)" opacity={1}>
        <rect width="510" height="410" rx="22" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="2.5" />
        <text x="255" y="62" textAnchor="middle" fill="#047857" fontSize="26" fontWeight="900">SULTANAHMET MİTİNGİ</text>
        <text x="255" y="98" textAnchor="middle" fill="#065f46" fontSize="19" fontWeight="600">Kitlesel gösteriler ve protestolar</text>
        {Array.from({ length: 12 }).map((_, i) => {
          const row = Math.floor(i / 6);
          const col = i % 6;
          return (
            <g key={i} transform={`translate(${95 + col * 64}, ${185 + row * 72})`}>
              <circle cx="0" cy="0" r="12" fill="#059669" />
              <rect x="-10" y="14" width="20" height="28" rx="6" fill="#047857" />
            </g>
          );
        })}
        <text x="255" y="362" textAnchor="middle" fill="#065f46" fontSize="18" fontWeight="700">
          Bağımsızlık isteği meydanlarda yükseldi
        </text>
      </g>

      {/* Right: Defense of Rights Societies */}
      <g transform="translate(690, 170)" opacity={1}>
        <rect width="510" height="410" rx="22" fill="#f0fdf4" fillOpacity="0.96" stroke="#10b981" strokeWidth="2.5" />
        <text x="255" y="62" textAnchor="middle" fill="#047857" fontSize="24" fontWeight="900">MÜDAFAA-İ HUKUK</text>
        <text x="255" y="94" textAnchor="middle" fill="#065f46" fontSize="19" fontWeight="600">Bölgesel cemiyetler ağı</text>
        {[
          { x: 140, y: 185, l: 'Trakya' },
          { x: 365, y: 185, l: 'Doğu' },
          { x: 140, y: 295, l: 'İzmir' },
          { x: 365, y: 295, l: 'Kilikyalılar' },
        ].map((c) => (
          <g key={c.l}>
            <line x1="255" y1="240" x2={c.x} y2={c.y} stroke="#10b981" strokeWidth="2.5" strokeDasharray="6 4" opacity={linkP} />
            <rect x={c.x - 68} y={c.y - 26} width="136" height="52" rx="14" fill="#ffffff" stroke="#059669" strokeWidth="2" />
            <text x={c.x} y={c.y + 6} textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="700">{c.l}</text>
          </g>
        ))}
        <circle cx="255" cy="240" r="18" fill="#059669" />
      </g>
    </svg>
  );
}
