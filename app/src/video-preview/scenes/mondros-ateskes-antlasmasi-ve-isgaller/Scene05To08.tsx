'use client';
import React from 'react';
import { easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AnatoliaOutline } from './Scene01To04';

/* Scene 05 — 24. Madde: Vilayet-i Sitte */
export function Scene05Article24({ progress, thumbnail }: PreviewSceneProps) {
  const mapP = easeOutCubic(segment(progress, 0, 0.28));
  const cities = [
    { id: 'erzurum', label: 'Erzurum', x: 615, y: 215 },
    { id: 'sivas', label: 'Sivas', x: 470, y: 225 },
    { id: 'van', label: 'Van', x: 705, y: 255 },
    { id: 'bitlis', label: 'Bitlis', x: 655, y: 278 },
    { id: 'diyarbakir', label: 'Diyarbakır', x: 585, y: 312 },
    { id: 'elazig', label: 'Elazığ', x: 525, y: 278 },
  ];
  const ringP = easeOutCubic(segment(progress, 0.8, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="24. Madde: Vilayet-i Sitte">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">24. Madde: Vilayet-i Sitte</text>
          <text y="32" fill="#5b21b6" fontSize="20" fontWeight="600">Doğu Anadolu&apos;daki altı ile yönelik özel işgal hükmü</text>
        </g>
      )}

      {/* Left info card */}
      <g transform="translate(80, 185)" opacity={1}>
        <rect width="340" height="360" rx="22" fill="#f8f7ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3" />
        <text x="170" y="58" textAnchor="middle" fill="#6d28d9" fontSize="30" fontWeight="900">24. MADDE</text>
        <text x="170" y="96" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">VİLAYET-İ SİTTE</text>
        <line x1="40" y1="118" x2="300" y2="118" stroke="#7c3aed" strokeWidth="1.5" opacity="0.5" />
        <text x="170" y="160" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="600">Erzurum • Sivas • Van</text>
        <text x="170" y="192" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="600">Bitlis • Diyarbakır • Elazığ</text>
        <rect x="30" y="236" width="280" height="86" rx="14" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="1.5" />
        <text x="170" y="274" textAnchor="middle" fill="#4c1d95" fontSize="16" fontWeight="700">Bağımsız Ermeni devleti</text>
        <text x="170" y="300" textAnchor="middle" fill="#5b21b6" fontSize="16" fontWeight="700">kurma hedefiyle bağlantılı</text>
      </g>

      {/* Right Anatolia Map */}
      <g transform="translate(440, 150)" opacity={1}>
        <AnatoliaOutline fill="#1e293b" fillOpacity={0.75} stroke="#a78bfa" strokeWidth={2.5} />
        <ellipse cx="595" cy="260" rx="155" ry="95" fill="#7c3aed" fillOpacity={0.18 * ringP} stroke="#c4b5fd" strokeWidth="3" strokeDasharray="8 6" opacity={ringP} />
        {cities.map((c, idx) => {
          const p = easeOutBack(segment(progress, 0.25 + idx * 0.09, 0.45 + idx * 0.09));
          return (
            <g key={c.id} opacity={p}>
              <circle cx={c.x} cy={c.y} r={8 * p} fill="#38bdf8" stroke="#f8fafc" strokeWidth="2" />
              <text x={c.x} y={c.y - 14} textAnchor="middle" fill="#f8fafc" fontSize="14" fontWeight="700">
                {c.label}
              </text>
            </g>
          );
        })}
      </g>
    </svg>
  );
}

/* Scene 06 — Anadolu'da İlk İşgaller: Musul ve İstanbul */
export function Scene06FirstOccupations({ progress, thumbnail }: PreviewSceneProps) {
  const mapP = easeOutCubic(segment(progress, 0, 0.25));
  const musulP = easeOutBack(segment(progress, 0.2, 0.5));
  const istP = easeOutBack(segment(progress, 0.5, 0.8));
  const lineP = easeOutCubic(segment(progress, 0.78, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Anadolu'da İlk İşgaller Başlıyor">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Anadolu&apos;da İlk İşgaller Başlıyor</text>
          <text y="32" fill="#9a3412" fontSize="20" fontWeight="600">Musul ve İstanbul&apos;un işgal süreci</text>
        </g>
      )}

      <g transform="translate(240, 130)" opacity={1}>
        <AnatoliaOutline fill="#1e293b" fillOpacity={0.72} stroke="#fb923c" strokeWidth={2.5} />

        {/* Mosul */}
        <g transform="translate(665, 365)" opacity={musulP > 0.02 ? 1 : 0}>
          <circle r="24" fill="#ef4444" fillOpacity="0.24" stroke="#ea580c" strokeWidth="3" />
          <circle r="7" fill="#ea580c" />
          <rect x="28" y="-34" width="220" height="68" rx="12" fill="#fff7ed" stroke="#ea580c" strokeWidth="2.5" />
          <text x="44" y="-8" fill="#c2410c" fontSize="15" fontWeight="800">3 KASIM 1918</text>
          <text x="44" y="18" fill="#0f172a" fontSize="17" fontWeight="700">MUSUL (İngiltere)</text>
        </g>

        {/* Istanbul */}
        <g transform="translate(145, 175)" opacity={istP > 0.02 ? 1 : 0}>
          <circle r="26" fill="#0284c7" fillOpacity="0.22" stroke="#0284c7" strokeWidth="3" />
          <circle r="7" fill="#0284c7" />
          <rect x="-238" y="-36" width="210" height="72" rx="12" fill="#f0f9ff" stroke="#0284c7" strokeWidth="2.5" />
          <text x="-220" y="-8" fill="#0369a1" fontSize="15" fontWeight="800">13 KASIM 1918</text>
          <text x="-220" y="18" fill="#0f172a" fontSize="17" fontWeight="700">İSTANBUL (Donanma)</text>
        </g>
      </g>

      {/* Bottom Timeline */}
      <g transform="translate(220, 580)" opacity={lineP}>
        <line x1="0" y1="24" x2={840 * lineP} y2="24" stroke="#fb923c" strokeWidth="4" strokeLinecap="round" />
        <circle cx="140" cy="24" r="10" fill="#fb923c" />
        <text x="140" y="60" textAnchor="middle" fill="#9a3412" fontSize="18" fontWeight="800">3 Kasım 1918 • Musul</text>
        <circle cx="700" cy="24" r="10" fill="#0369a1" />
        <text x="700" y="60" textAnchor="middle" fill="#0c4a6e" fontSize="18" fontWeight="800">13 Kasım 1918 • İstanbul</text>
      </g>
    </svg>
  );
}

/* Scene 07 — Paris Barış Konferansı */
export function Scene07ParisConference({ progress, thumbnail }: PreviewSceneProps) {
  const hallP = easeOutCubic(segment(progress, 0, 0.25));
  const italyP = easeOutBack(segment(progress, 0.3, 0.55));
  const switchP = easeOutCubic(segment(progress, 0.55, 0.9));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Paris Barış Konferansı">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Paris Barış Konferansı</text>
          <text y="32" fill="#1e40af" fontSize="20" fontWeight="600">18 Ocak 1919 • İzmir&apos;in geleceği nasıl değişti?</text>
        </g>
      )}

      {/* Top Secret Treaty vs New Decision */}
      <g transform="translate(120, 175)" opacity={1}>
        <rect width="340" height="250" rx="22" fill="#f8fafc" fillOpacity="0.96" stroke="#64748b" strokeWidth="2.5" />
        <text x="170" y="54" textAnchor="middle" fill="#475569" fontSize="17" fontWeight="700">GİZLİ ANTLAŞMALAR</text>
        <text x="170" y="122" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900">İTALYA</text>
        <text x="170" y="164" textAnchor="middle" fill="#475569" fontSize="18" fontWeight="600">İzmir vaat edilmişti</text>
        {switchP > 0.3 && (
          <line x1="60" y1="120" x2="280" y2="120" stroke="#dc2626" strokeWidth="5" opacity={switchP} />
        )}
      </g>

      {/* Arrow */}
      <g transform="translate(500, 290)" opacity={italyP}>
        <line x1="0" y1="0" x2="280" y2="0" stroke="#2563eb" strokeWidth="6" strokeDasharray="10 8" />
        <polygon points="280,-12 308,0 280,12" fill="#2563eb" />
        <text x="145" y="-22" textAnchor="middle" fill="#1e40af" fontSize="17" fontWeight="800">İngiltere&apos;nin Desteği</text>
      </g>

      <g transform="translate(820, 175)" opacity={1}>
        <rect width="340" height="250" rx="22" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3" />
        <text x="170" y="54" textAnchor="middle" fill="#1d4ed8" fontSize="17" fontWeight="700">PARİS KARARI</text>
        <text x="170" y="122" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="900">YUNANİSTAN</text>
        <text x="170" y="164" textAnchor="middle" fill="#1e3a8a" fontSize="18" fontWeight="600">İzmir ve çevresi bırakıldı</text>
      </g>

      {/* Bottom takeaway */}
      <g transform="translate(220, 490)" opacity={switchP}>
        <rect width="840" height="92" rx="18" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="2.5" />
        <text x="420" y="54" textAnchor="middle" fill="#0c4a6e" fontSize="22" fontWeight="800">
          İtilaf Devletleri arasında ilk ciddi görüş ayrılığı yaşandı.
        </text>
      </g>
    </svg>
  );
}

/* Scene 08 — İzmir'in İşgali ve İlk Kurşun */
export function Scene08IzmirHasanTahsin({ progress, thumbnail }: PreviewSceneProps) {
  const harborP = easeOutCubic(segment(progress, 0, 0.35));
  const heroP = easeOutBack(segment(progress, 0.4, 0.78));
  const sparkP = easeOutCubic(segment(progress, 0.72, 1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İzmir'in İşgali ve İlk Kurşun">
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">İzmir&apos;in İşgali ve İlk Kurşun</text>
          <text y="32" fill="#991b1b" fontSize="20" fontWeight="600">15 Mayıs 1919 • Hasan Tahsin</text>
        </g>
      )}

      {/* Left: Harbor and occupation */}
      <g transform="translate(90, 175)" opacity={1}>
        <rect width="510" height="390" rx="22" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="2.5" />
        <text x="255" y="64" textAnchor="middle" fill="#b91c1c" fontSize="24" fontWeight="900">15 MAYIS 1919</text>
        <text x="255" y="102" textAnchor="middle" fill="#0f172a" fontSize="28" fontWeight="800">İZMİR&apos;İN İŞGALİ</text>
        <line x1="60" y1="130" x2="450" y2="130" stroke="#ef4444" strokeWidth="1.5" opacity="0.45" />
        <text x="255" y="190" textAnchor="middle" fill="#7f1d1d" fontSize="20" fontWeight="600">Yunan ordusu İzmir Limanı&apos;na çıktı.</text>
        <text x="255" y="232" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="600">Halkta büyük bir millî tepki oluştu.</text>
        <rect x="85" y="280" width="340" height="68" rx="14" fill="#dc2626" />
        <text x="255" y="322" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="700">Bağımsızlık düşüncesi güçlendi</text>
      </g>

      {/* Right: Hasan Tahsin & symbolic light */}
      <g transform="translate(680, 175)" opacity={1}>
        <rect width="510" height="390" rx="22" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3" />
        <circle cx="255" cy="128" r={54 + sparkP * 14} fill="#fef3c7" stroke="#d97706" strokeWidth="2.5" />
        <text x="255" y="138" textAnchor="middle" fill="#92400e" fontSize="34" fontWeight="900">HT</text>
        <text x="255" y="226" textAnchor="middle" fill="#b45309" fontSize="28" fontWeight="900">HASAN TAHSİN</text>
        <text x="255" y="264" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="700">Gazeteci • İlk Kurşun</text>
        <text x="255" y="316" textAnchor="middle" fill="#92400e" fontSize="18" fontWeight="700" opacity={sparkP}>
          Sembolik direnişin başlangıcı
        </text>
      </g>
    </svg>
  );
}
