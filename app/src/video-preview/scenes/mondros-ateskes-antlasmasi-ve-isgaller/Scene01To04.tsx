'use client';
import React from 'react';
import { easeInOutCubic, easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { TURKEY_MAP_PATHS } from './turkeyPaths';

function DocGrid({ color = '#38bdf8', opacity = 0.08 }: { color?: string; opacity?: number }) {
  return (
    <g opacity={opacity}>
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke={color} strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke={color} strokeWidth="1" />
      ))}
    </g>
  );
}

export function AnatoliaOutline({
  stroke = '#7dd3fc',
  fill = '#1e3a5f',
  fillOpacity = 0.72,
  strokeWidth = 1.4,
}: {
  stroke?: string;
  fill?: string;
  fillOpacity?: number;
  strokeWidth?: number;
}) {
  // Real MIT-licensed Turkey SVG map rendered inline (81 provinces, Trakya, Boğazlar, Kıbrıs)
  // viewBox 1007.478 x 527.323 scaled and translated to fit existing city pins (~70..790 x ~90..450)
  return (
    <g
      transform="translate(62, 65) scale(0.7295)"
      fill={fill}
      fillOpacity={fillOpacity}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    >
      {TURKEY_MAP_PATHS.map((d, idx) => (
        <path key={idx} d={d} />
      ))}
    </g>
  );
}

function WarshipSilhouette({ x, y, scale = 1, opacity = 0.55 }: { x: number; y: number; scale?: number; opacity?: number }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
      <path d="M -90 0 L 95 0 L 78 18 L -76 18 Z" fill="#0f172a" stroke="#475569" strokeWidth="1.5" />
      <rect x="-48" y="-14" width="60" height="14" rx="2" fill="#1e293b" />
      <rect x="-32" y="-32" width="12" height="18" fill="#0f172a" />
      <rect x="-10" y="-38" width="12" height="24" fill="#0f172a" />
      <line x1="18" y1="-14" x2="18" y2="-44" stroke="#64748b" strokeWidth="2" />
      <line x1="-22" y1="-14" x2="-22" y2="-40" stroke="#64748b" strokeWidth="1.5" />
    </g>
  );
}

/* Scene 01 — Bir Antlaşma, Bir Milletin Geleceği */
export function Scene01Intro({ progress, thumbnail }: PreviewSceneProps) {
  const mapP = easeOutCubic(segment(progress, 0, 0.35));
  const shipP = easeInOutCubic(segment(progress, 0.15, 0.75));
  const docP = easeOutBack(segment(progress, 0.42, 0.82));
  const hiP = easeOutCubic(segment(progress, 0.78, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Bir Antlaşma, Bir Milletin Geleceği">
      <defs>
        <radialGradient id="md1Glow" cx="35%" cy="48%" r="55%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#07111f" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="md1Parchment" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="100%" stopColor="#e7d3b0" />
        </linearGradient>
      </defs>
      <DocGrid />
      <circle cx="460" cy="360" r="420" fill="url(#md1Glow)" opacity={0.7 + mapP * 0.3} />

      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Bir Antlaşma, Bir Milletin Geleceği</text>
          <text y="32" fill="#1e3a5f" fontSize="20" fontWeight="600">30 Ekim 1918 • Mondros Ateşkes Antlaşması</text>
        </g>
      )}

      {/* Left: Ottoman / Anatolia Silhouette */}
      <g transform={`translate(32, 168) scale(${0.76 + mapP * 0.12})`} opacity={1}>
        <AnatoliaOutline fill="#1e3a5f" fillOpacity={0.62} stroke="#0284c7" strokeWidth={2.5} />
        <text x="445" y="262" textAnchor="middle" fill="#e0f2fe" fontSize="28" fontWeight="800" letterSpacing="5" opacity={mapP}>
          ANADOLU
        </text>
        <text x="278" y="218" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700" letterSpacing="2" opacity={mapP * 0.75}>
          KARADENİZ
        </text>
        <text x="470" y="388" textAnchor="middle" fill="#bae6fd" fontSize="13" fontWeight="700" letterSpacing="2" opacity={mapP * 0.75}>
          AKDENİZ
        </text>
        <circle cx="152" cy="176" r="6" fill="#fbbf24" stroke="#0f172a" strokeWidth="1.5" />
        <rect x="112" y="138" width="80" height="24" rx="12" fill="#0f172a" fillOpacity="0.88" />
        <text x="152" y="155" textAnchor="middle" fill="#fde68a" fontSize="13" fontWeight="700">İstanbul</text>
      </g>

      {/* Distant warships parallax */}
      <WarshipSilhouette x={160 + shipP * 90} y={555} scale={0.85} opacity={0.75} />
      <WarshipSilhouette x={340 + shipP * 60} y={585} scale={1.1} opacity={0.7} />
      <line x1="60" y1="608" x2="620" y2="608" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.3" />

      {/* Right: Sealed Armistice Document */}
      <g transform={`translate(${810 + (1 - docP) * 40}, 190)`} opacity={1}>
        <rect width="360" height="410" rx="14" fill="url(#md1Parchment)" stroke="#b45309" strokeWidth="3" />
        <rect x="20" y="20" width="320" height="370" rx="8" fill="none" stroke="#92400e" strokeWidth="1.2" strokeDasharray="6 4" />
        <text x="180" y="76" textAnchor="middle" fill="#451a03" fontSize="18" fontWeight="800" letterSpacing="2">
          MONDROS
        </text>
        <text x="180" y="104" textAnchor="middle" fill="#78350f" fontSize="22" fontWeight="800">
          Ateşkes Antlaşması
        </text>
        <line x1="60" y1="128" x2="300" y2="128" stroke="#92400e" strokeWidth="1.5" />
        {[165, 195, 225, 255, 285].map((y) => (
          <line key={y} x1="56" y1={y} x2="304" y2={y} stroke="#78350f" strokeWidth="3" strokeOpacity="0.35" strokeLinecap="round" />
        ))}
        {/* Wax seal */}
        <circle cx="270" cy="340" r={30 + hiP * 4} fill="#991b1b" stroke="#fecaca" strokeWidth="2" />
        <text x="270" y="346" textAnchor="middle" fill="#fef2f2" fontSize="13" fontWeight="800">1918</text>
        <text x="128" y="344" textAnchor="middle" fill="#451a03" fontSize="16" fontWeight="700">30 Ekim 1918</text>
        {hiP > 0.1 && (
          <rect x="-8" y="-8" width="376" height="426" rx="18" fill="none" stroke="#38bdf8" strokeWidth="4" opacity={hiP * 0.85} />
        )}
      </g>

      {!thumbnail && (
        <text x="640" y="622" textAnchor="middle" fill="#334155" fontSize="20" fontWeight="700" opacity={hiP}>
          Bir ateşkes, değişen bir gelecek...
        </text>
      )}
    </svg>
  );
}

/* Scene 02 — Mondros Ateşkes Antlaşması İmzalanıyor */
export function Scene02Signing({ progress, thumbnail }: PreviewSceneProps) {
  const mapP = easeOutCubic(segment(progress, 0, 0.3));
  const raufP = easeOutBack(segment(progress, 0.32, 0.62));
  const calP = easeOutBack(segment(progress, 0.44, 0.74));
  const paperP = easeOutCubic(segment(progress, 0.68, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Mondros Ateşkes Antlaşması İmzalanıyor">
      <DocGrid />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Mondros Ateşkes Antlaşması İmzalanıyor</text>
          <text y="32" fill="#1e3a5f" fontSize="20" fontWeight="600">30 Ekim 1918 • Limni Adası • Mondros Limanı</text>
        </g>
      )}

      {/* Top mini map strip: Aegean Sea & Limnos */}
      <g transform="translate(120, 130)" opacity={1}>
        <rect width="1040" height="120" rx="18" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="2.5" />
        <text x="36" y="46" fill="#0369a1" fontSize="16" fontWeight="800">EGE DENİZİ</text>
        <text x="36" y="76" fill="#334155" fontSize="18" fontWeight="600">Limni Adası — Mondros Limanı</text>
        <circle cx="560" cy="60" r={10 + mapP * 6} fill="#0284c7" fillOpacity="0.2" stroke="#0284c7" strokeWidth="2.5" />
        <circle cx="560" cy="60" r="6" fill="#d97706" />
        <text x="588" y="66" fill="#0f172a" fontSize="18" fontWeight="800">Mondros Limanı (Agamemnon Zırhlısı)</text>
      </g>

      {/* Negotiation cards */}
      <g transform={`translate(${120 - (1 - raufP) * 50}, 295)`} opacity={1}>
        <rect width="380" height="270" rx="22" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="2.5" />
        <circle cx="190" cy="84" r="44" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2.5" />
        <text x="190" y="92" textAnchor="middle" fill="#0369a1" fontSize="28" fontWeight="800">RB</text>
        <text x="190" y="166" textAnchor="middle" fill="#0369a1" fontSize="16" fontWeight="700">OSMANLI DEVLETİ</text>
        <text x="190" y="200" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">Rauf Bey</text>
        <text x="190" y="232" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="600">Bahriye Nazırı</text>
      </g>

      <g transform={`translate(${780 + (1 - calP) * 50}, 295)`} opacity={1}>
        <rect width="380" height="270" rx="22" fill="#f8fafc" fillOpacity="0.96" stroke="#64748b" strokeWidth="2.5" />
        <circle cx="190" cy="84" r="44" fill="#e2e8f0" stroke="#64748b" strokeWidth="2.5" />
        <text x="190" y="92" textAnchor="middle" fill="#334155" fontSize="28" fontWeight="800">AC</text>
        <text x="190" y="166" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="700">İTİLAF DEVLETLERİ</text>
        <text x="190" y="200" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">Amiral Calthorpe</text>
        <text x="190" y="232" textAnchor="middle" fill="#475569" fontSize="16" fontWeight="600">İngiliz Temsilcisi</text>
      </g>

      {/* Center treaty document */}
      <g transform={`translate(540, ${340 + (1 - paperP) * 20})`} opacity={1}>
        <rect width="200" height="190" rx="14" fill="#fef3c7" stroke="#d97706" strokeWidth="3" />
        <text x="100" y="54" textAnchor="middle" fill="#78350f" fontSize="18" fontWeight="800">MONDROS</text>
        <line x1="30" y1="74" x2="170" y2="74" stroke="#b45309" strokeWidth="2" />
        <text x="100" y="112" textAnchor="middle" fill="#451a03" fontSize="18" fontWeight="800">30 Ekim</text>
        <text x="100" y="140" textAnchor="middle" fill="#451a03" fontSize="24" fontWeight="900">1918</text>
      </g>
    </svg>
  );
}

/* Scene 03 — 7. Madde: İşgallerin Kapısını Açan Hüküm */
export function Scene03Article7({ progress, thumbnail }: PreviewSceneProps) {
  const docP = easeOutCubic(segment(progress, 0, 0.28));
  const mapP = easeOutCubic(segment(progress, 0.2, 0.48));
  const markP = easeOutBack(segment(progress, 0.48, 0.8));
  const arrP = easeOutCubic(segment(progress, 0.7, 1));

  const points = [
    { x: 145, y: 185, label: 'İstanbul' },
    { x: 130, y: 270, label: 'İzmir' },
    { x: 350, y: 345, label: 'Adana' },
    { x: 640, y: 345, label: 'Musul' },
    { x: 430, y: 155, label: 'Samsun' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="7. Madde: İşgallerin Kapısını Açan Hüküm">
      <DocGrid color="#f59e0b" />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">7. Madde: İşgallerin Kapısını Açan Hüküm</text>
          <text y="32" fill="#92400e" fontSize="20" fontWeight="600">Güvenliği tehdit eden stratejik noktalar işgal edilebilecek</text>
        </g>
      )}

      {/* Left: Article 7 Document */}
      <g transform="translate(80, 175)" opacity={1}>
        <rect width="340" height="390" rx="20" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3" />
        <text x="170" y="64" textAnchor="middle" fill="#b45309" fontSize="34" fontWeight="900">7. MADDE</text>
        <line x1="40" y1="88" x2="300" y2="88" stroke="#d97706" strokeWidth="2" opacity="0.5" />
        <text x="170" y="140" textAnchor="middle" fill="#334155" fontSize="19" fontWeight="600">İtilaf Devletleri,</text>
        <text x="170" y="172" textAnchor="middle" fill="#334155" fontSize="19" fontWeight="600">güvenliklerini tehdit eden</text>
        <text x="170" y="204" textAnchor="middle" fill="#78350f" fontSize="20" fontWeight="800">herhangi bir stratejik noktayı</text>
        <text x="170" y="236" textAnchor="middle" fill="#b91c1c" fontSize="21" fontWeight="800">işgal edebilecektir.</text>
        <rect x="34" y="286" width="272" height="66" rx="12" fill="#fef2f2" stroke="#ef4444" strokeWidth="2" />
        <text x="170" y="326" textAnchor="middle" fill="#b91c1c" fontSize="18" fontWeight="800">GENEL İŞGAL TEHLİKESİ</text>
      </g>

      {/* Right: Anatolia Map with strategic points */}
      <g transform="translate(440, 145)" opacity={1}>
        <AnatoliaOutline fill="#27211d" fillOpacity={0.7} stroke="#fbbf24" strokeWidth={2.5} />
        {points.map((pt, i) => (
          <g key={pt.label}>
            <circle cx={pt.x} cy={pt.y} r={18 * markP} fill="#ef4444" fillOpacity="0.28" stroke="#ef4444" strokeWidth="2.5" opacity={markP} />
            <circle cx={pt.x} cy={pt.y} r={6} fill="#fca5a5" />
            <text x={pt.x} y={pt.y - 24} textAnchor="middle" fill="#fef2f2" fontSize="15" fontWeight="700" opacity={markP}>{pt.label}</text>
            {arrP > 0.05 && (
              <line
                x1={i % 2 === 0 ? pt.x - 45 : pt.x + 45}
                y1={pt.y + 42}
                x2={pt.x}
                y2={pt.y + 8}
                stroke="#f87171"
                strokeWidth="3"
                strokeDasharray="6 4"
                opacity={arrP}
              />
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 04 — 5. ve 12. Maddeler */
export function Scene04Articles5And12({ progress, thumbnail }: PreviewSceneProps) {
  const leftP = easeOutCubic(segment(progress, 0, 0.35));
  const fadeSoldiers = 1 - easeOutCubic(segment(progress, 0.25, 0.58));
  const rightP = easeOutCubic(segment(progress, 0.38, 0.72));
  const lockP = easeOutBack(segment(progress, 0.68, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Ordusuz ve Denetim Altındaki Bir Ülke">
      <DocGrid color="#f97316" />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Ordusuz ve Denetim Altındaki Bir Ülke</text>
          <text y="32" fill="#9a3412" fontSize="20" fontWeight="600">5. Madde ve 12. Maddenin sonuçları</text>
        </g>
      )}

      {/* Left: Article 5 */}
      <g transform="translate(80, 155)" opacity={1}>
        <rect width="530" height="410" rx="22" fill="#fff7ed" fillOpacity="0.96" stroke="#ea580c" strokeWidth="2.5" />
        <text x="265" y="54" textAnchor="middle" fill="#c2410c" fontSize="28" fontWeight="900">5. MADDE</text>
        <text x="265" y="88" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">Osmanlı ordusu derhal terhis edilecek</text>
        {/* Barracks */}
        <rect x="135" y="135" width="260" height="120" rx="10" fill="#ffedd5" stroke="#fb923c" strokeWidth="2" />
        <polygon points="120,135 265,98 410,135" fill="#fed7aa" stroke="#ea580c" strokeWidth="1.5" />
        {/* Demobilizing soldier silhouettes */}
        {Array.from({ length: 6 }).map((_, i) => (
          <g key={i} transform={`translate(${125 + i * 54}, 305)`} opacity={Math.max(0.2, fadeSoldiers)}>
            <circle cx="0" cy="-22" r="10" fill="#ea580c" />
            <rect x="-8" y="-10" width="16" height="28" rx="4" fill="#c2410c" />
          </g>
        ))}
        <text x="265" y="372" textAnchor="middle" fill="#9a3412" fontSize="17" fontWeight="700">
          Düzenli askerî savunma gücü zayıfladı
        </text>
      </g>

      {/* Right: Article 12 */}
      <g transform="translate(670, 155)" opacity={1}>
        <rect width="530" height="410" rx="22" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="2.5" />
        <text x="265" y="54" textAnchor="middle" fill="#b91c1c" fontSize="28" fontWeight="900">12. MADDE</text>
        <text x="265" y="88" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">Haberleşme ve ulaşım denetim altında</text>
        {[
          { x: 110, y: 175, label: 'Telgraf' },
          { x: 265, y: 175, label: 'Posta' },
          { x: 420, y: 175, label: 'Demir Yolu' },
          { x: 185, y: 280, label: 'Limanlar' },
          { x: 345, y: 280, label: 'Tüneller' },
        ].map((n) => (
          <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
            <rect x="-64" y="-26" width="128" height="52" rx="12" fill="#ffffff" stroke="#ef4444" strokeWidth="2" />
            <text y="6" textAnchor="middle" fill="#0f172a" fontSize="16" fontWeight="700">{n.label}</text>
            <circle cx="52" cy="-18" r={10 * lockP} fill="#dc2626" opacity={lockP} />
            <text x="52" y="-13" textAnchor="middle" fill="#fff" fontSize="12" fontWeight="800" opacity={lockP}>×</text>
          </g>
        ))}
        <text x="265" y="372" textAnchor="middle" fill="#991b1b" fontSize="17" fontWeight="700">
          İletişim ve örgütlenme imkânı kısıtlandı
        </text>
      </g>

      {!thumbnail && (
        <text x="640" y="614" textAnchor="middle" fill="#7c2d12" fontSize="22" fontWeight="800" opacity={lockP}>
          Askerî savunma ve örgütlenme ciddi biçimde zayıfladı
        </text>
      )}
    </svg>
  );
}
