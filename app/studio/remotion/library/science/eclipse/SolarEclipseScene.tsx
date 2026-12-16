'use client';
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../../types/scenePlan';
import { LibrarySceneFrame } from '../../shared/LibrarySceneFrame';

const Starfield: React.FC = () => (
  <>
    {Array.from({ length: 65 }, (_, i) => (
      <circle
        key={i}
        cx={(i * 293 + 41) % 1900}
        cy={(i * 173 + 19) % 1060}
        r={i % 4 === 0 ? 2 : 1}
        fill="#dbeafe"
        opacity={0.5}
      />
    ))}
  </>
);

const Scene03TypesAndSafety: React.FC<{ t: number }> = ({ t }) => {
  const ringMoonScale = interpolate(t, [0, 0.5, 1], [0.88, 0.72, 0.72], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const partialShift = interpolate(t, [0, 1], [10, 26]);
  const warnPulse = 0.75 + 0.25 * Math.sin(t * Math.PI * 4);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="195" textAnchor="middle" fill="#fde68a" fontSize="30" fontWeight="700" letterSpacing="2">
        GÜNEŞ TUTULMASI TÜRLERİ VE GÜVENLİ GÖZLEM
      </text>

      {/* 1. Tam Tutulma */}
      <g transform="translate(360, 440)">
        <rect x="-220" y="-175" width="440" height="350" rx="22" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="0" cy="-25" r="78" fill="#fbbf24" opacity="0.25" />
        <circle cx="0" cy="-25" r="56" fill="#fde047" />
        <circle cx="0" cy="-25" r="56" fill="#020617" stroke="#fef08a" strokeWidth="3" />
        <text x="0" y="85" textAnchor="middle" fill="#f8fafc" fontSize="26" fontWeight="800">Tam Tutulma</text>
        <text x="0" y="122" textAnchor="middle" fill="#93c5fd" fontSize="20">Umbra (tam gölge) bölgesi</text>
      </g>

      {/* 2. Kısmi Tutulma */}
      <g transform="translate(960, 440)">
        <rect x="-220" y="-175" width="440" height="350" rx="22" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="0" cy="-25" r="56" fill="#fbbf24" />
        <circle cx={partialShift} cy={-25 - partialShift * 0.4} r="52" fill="#020617" />
        <text x="0" y="85" textAnchor="middle" fill="#f8fafc" fontSize="26" fontWeight="800">Kısmi Tutulma</text>
        <text x="0" y="122" textAnchor="middle" fill="#93c5fd" fontSize="20">Penumbra (yarı gölge) bölgesi</text>
      </g>

      {/* 3. Halka Tutulma */}
      <g transform="translate(1560, 440)">
        <rect x="-220" y="-175" width="440" height="350" rx="22" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.4" strokeWidth="2" />
        <circle cx="0" cy="-25" r="56" fill="#fbbf24" />
        <circle cx="0" cy="-25" r={56 * ringMoonScale} fill="#020617" />
        <text x="0" y="85" textAnchor="middle" fill="#f8fafc" fontSize="26" fontWeight="800">Halka Şeklinde</text>
        <text x="0" y="122" textAnchor="middle" fill="#93c5fd" fontSize="20">Ay Dünya&apos;ya daha uzaktır</text>
      </g>

      {/* Güvenli Gözlem Kutusu */}
      <g transform="translate(960, 770)">
        <rect x="-780" y="-90" width="1560" height="170" rx="20" fill="#450a0a" fillOpacity="0.72" stroke="#f87171" strokeOpacity={warnPulse} strokeWidth="3" />
        <text x="-730" y="-32" fill="#fecaca" fontSize="28" fontWeight="800">⚠ GÜVENLİ GÖZLEM UYARISI</text>
        <text x="-730" y="16" fill="#f8fafc" fontSize="23">• Çıplak gözle veya sıradan güneş gözlüğüyle Güneş&apos;e bakılmaz.</text>
        <text x="-730" y="54" fill="#bbf7d0" fontSize="23">✓ Yalnızca onaylı tutulma gözlüğü / özel Güneş filtresi veya izdüşüm yöntemi kullanılır.</text>
      </g>
    </svg>
  );
};

const Scene04LunarEclipse: React.FC<{ t: number }> = ({ t }) => {
  const moonY = interpolate(t, [0, 0.35, 0.75, 1], [370, 540, 540, 620], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const inShadow = Math.abs(moonY - 540) < 45;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="195" textAnchor="middle" fill="#e2e8f0" fontSize="30" fontWeight="700" letterSpacing="4">
        GÜNEŞ  →  DÜNYA  →  AY  (DOLUNAY · GECE)
      </text>
      {/* Güneş */}
      <circle cx="280" cy="540" r="120" fill="#f59e0b" opacity="0.24" />
      <circle cx="280" cy="540" r="88" fill="#fbbf24" />
      {/* Işık ışınları */}
      <path d="M 368 470 L 920 448 L 920 632 L 368 610 Z" fill="#fbbf24" opacity="0.1" />
      {/* Dünya'nın daralan umbra konisi */}
      <path d="M 920 448 L 1760 512 L 1760 568 L 920 632 Z" fill="#020617" opacity="0.9" />
      <path d="M 920 448 L 1760 512 M 920 632 L 1760 568" stroke="#60a5fa" strokeWidth="2" strokeDasharray="8 8" opacity="0.7" />
      {/* Dünya */}
      <circle cx="920" cy="540" r="92" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="4" />
      <path d="M 885 510 Q 915 485 940 500 T 975 495 M 870 555 Q 910 538 935 562 T 980 545" fill="none" stroke="#4ade80" strokeWidth="14" opacity="0.75" />
      {/* Gece yarımküresi vurgusu */}
      <path d="M 920 448 A 92 92 0 0 1 920 632 Z" fill="#020617" opacity="0.55" />
      {/* Ay */}
      <circle cx="1510" cy={moonY} r="36" fill={inShadow ? '#991b1b' : '#cbd5e1'} stroke="#f8fafc" strokeWidth="2.5" />
      {inShadow && <circle cx="1510" cy={moonY} r="44" fill="#ef4444" opacity="0.22" />}
      {/* Etiketler */}
      <text x="280" y="705" textAnchor="middle" fill="#fde68a" fontSize="24" fontWeight="800">GÜNEŞ</text>
      <text x="920" y="705" textAnchor="middle" fill="#93c5fd" fontSize="24" fontWeight="800">DÜNYA (ORTADA)</text>
      <text x="1510" y={moonY + 75} textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="800">AY (DOLUNAY)</text>
      <text x="960" y="885" textAnchor="middle" fill="#fcd34d" fontSize="22">
        Şematik, ölçekli değil · Dünya&apos;nın gölgesi Ay üzerine düşer; gece gözlemlenir.
      </text>
    </svg>
  );
};

const Scene05RedMoon: React.FC<{ t: number }> = ({ t }) => {
  const rayProgress = interpolate(t, [0, 0.7, 1], [0, 1, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const redMix = interpolate(t, [0.3, 0.85], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const moonFill = redMix > 0.5 ? '#b91c1c' : '#94a3b8';
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="195" textAnchor="middle" fill="#fca5a5" fontSize="30" fontWeight="700" letterSpacing="2">
        TAM AY TUTULMASINDA AY NEDEN KIZIL GÖRÜNÜR?
      </text>
      {/* Güneş ışınları */}
      <line x1="220" y1="435" x2="770" y2="435" stroke="#fde047" strokeWidth="4" opacity="0.85" />
      <line x1="220" y1="645" x2="770" y2="645" stroke="#fde047" strokeWidth="4" opacity="0.85" />
      {/* Dünya ve atmosfer halkası */}
      <circle cx="780" cy="540" r="118" fill="#38bdf8" opacity="0.24" />
      <circle cx="780" cy="540" r="96" fill="#1e3a8a" stroke="#7dd3fc" strokeWidth="3" />
      <text x="780" y="715" textAnchor="middle" fill="#93c5fd" fontSize="24" fontWeight="700">DÜNYA ATMOSFERİ</text>
      {/* Gölge konisi */}
      <path d="M 780 444 L 1650 515 L 1650 565 L 780 636 Z" fill="#020617" opacity="0.85" />
      {/* Atmosferden kırılan kızıl ışıklar */}
      <path
        d="M 780 434 Q 1080 465 1440 532"
        fill="none"
        stroke="#ef4444"
        strokeWidth="6"
        strokeDasharray="680"
        strokeDashoffset={680 * (1 - rayProgress)}
      />
      <path
        d="M 780 646 Q 1080 615 1440 548"
        fill="none"
        stroke="#ef4444"
        strokeWidth="6"
        strokeDasharray="680"
        strokeDashoffset={680 * (1 - rayProgress)}
      />
      {/* Kızıl Ay */}
      <circle cx="1475" cy="540" r="62" fill={moonFill} stroke="#fca5a5" strokeWidth="3" />
      <circle cx="1455" cy="522" r="14" fill="#7f1d1d" opacity="0.5" />
      <circle cx="1495" cy="558" r="18" fill="#7f1d1d" opacity="0.5" />
      <text x="1475" y="655" textAnchor="middle" fill="#fecaca" fontSize="24" fontWeight="800">KIZIL / BAKIR AY</text>
      <rect x="340" y="785" width="1240" height="82" rx="16" fill="#0f172a" stroke="#ef4444" strokeOpacity="0.5" strokeWidth="2" />
      <text x="960" y="835" textAnchor="middle" fill="#f8fafc" fontSize="23">
        Dünya atmosferi mavi ışığı dağıtır; kırılan kırmızı tonlar gölge içindeki Ay&apos;a ulaşır.
      </text>
    </svg>
  );
};

const Scene06OrbitTilt: React.FC<{ t: number }> = ({ t }) => {
  const moonOrbitY = interpolate(t, [0, 0.5, 1], [-125, 0, 125]);
  const aligned = Math.abs(moonOrbitY) < 25;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="195" textAnchor="middle" fill="#fde68a" fontSize="30" fontWeight="700" letterSpacing="2">
        NEDEN HER YENİ AY VE DOLUNAYDA TUTULMA OLMAZ?
      </text>
      {/* Dünya yörünge düzlemi */}
      <line x1="220" y1="540" x2="1700" y2="540" stroke="#38bdf8" strokeWidth="3" strokeDasharray="10 8" opacity="0.7" />
      <text x="430" y="518" fill="#7dd3fc" fontSize="21">Dünya&apos;nın Güneş çevresindeki yörünge düzlemi</text>
      {/* Ay'ın eğik yörünge düzlemi (~5° abartılı) */}
      <line x1="940" y1="360" x2="1560" y2="720" stroke="#f59e0b" strokeWidth="4" opacity="0.9" />
      <text x="1480" y="395" fill="#fcd34d" fontSize="22" fontWeight="700">Ay yörüngesi (~5° eğik)</text>
      {/* Güneş */}
      <circle cx="260" cy="540" r="85" fill="#fbbf24" />
      <text x="260" y="665" textAnchor="middle" fill="#fde68a" fontSize="22" fontWeight="700">GÜNEŞ</text>
      {/* Dünya */}
      <circle cx="1250" cy="540" r="76" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3" />
      <text x="1250" y="665" textAnchor="middle" fill="#93c5fd" fontSize="22" fontWeight="700">DÜNYA</text>
      {/* Ay eğik düzlemde hareket eder */}
      <circle cx={1250 - moonOrbitY * 1.6} cy={540 + moonOrbitY} r="30" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2.5" />
      <text x={1250 - moonOrbitY * 1.6} y={540 + moonOrbitY - 45} textAnchor="middle" fill="#f8fafc" fontSize="20" fontWeight="700">AY</text>
      {/* Durum kutusu */}
      <rect x="330" y="775" width="1260" height="90" rx="16" fill="#0f172a" stroke={aligned ? '#4ade80' : '#f59e0b'} strokeWidth="2.5" />
      <text x="960" y="818" textAnchor="middle" fill={aligned ? '#86efac' : '#fde68a'} fontSize="24" fontWeight="800">
        {aligned ? 'Düğüm noktasında hizalanma → Tutulma oluşabilir' : 'Eğiklik nedeniyle gölge Dünya veya Ay&apos;ı ıskalar'}
      </text>
      <text x="960" y="852" textAnchor="middle" fill="#cbd5e1" fontSize="20">
        Şematik, ölçekli değil · Yörünge eğikliği anlaşılması için abartılmıştır.
      </text>
    </svg>
  );
};

const Scene07ComparisonAreaDuration: React.FC<{ t: number }> = ({ t }) => {
  const pathX = interpolate(t, [0, 1], [360, 620]);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="190" textAnchor="middle" fill="#f8fafc" fontSize="30" fontWeight="700" letterSpacing="2">
        GÖZLEM ALANI VE SÜRE FARKI
      </text>
      {/* Sol: Güneş Tutulması */}
      <rect x="130" y="245" width="790" height="630" rx="26" fill="#0f172a" stroke="#fbbf24" strokeOpacity="0.6" strokeWidth="3" />
      <text x="525" y="305" textAnchor="middle" fill="#fde68a" fontSize="28" fontWeight="800">GÜNEŞ TUTULMASI</text>
      <circle cx="525" cy="495" r="135" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3" />
      {/* Dar tutulma izi */}
      <path d="M 405 480 Q 525 505 645 480" fill="none" stroke="#020617" strokeWidth="18" strokeLinecap="round" />
      <circle cx={pathX - 20} cy="492" r="14" fill="#fbbf24" stroke="#020617" strokeWidth="4" />
      <text x="525" y="690" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">• Dar bir hat boyunca gözlemlenir</text>
      <text x="525" y="732" textAnchor="middle" fill="#fde68a" fontSize="24" fontWeight="700">• Gündüz gerçekleşir · Kısa sürer (birkaç dakika)</text>
      <text x="525" y="774" textAnchor="middle" fill="#cbd5e1" fontSize="21">Sıralama: Güneş – Ay – Dünya</text>

      {/* Sağ: Ay Tutulması */}
      <rect x="1000" y="245" width="790" height="630" rx="26" fill="#0f172a" stroke="#f87171" strokeOpacity="0.6" strokeWidth="3" />
      <text x="1395" y="305" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800">AY TUTULMASI</text>
      <circle cx="1395" cy="495" r="135" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3" />
      {/* Geniş gece yarımküresi */}
      <path d="M 1395 360 A 135 135 0 0 1 1395 630 Z" fill="#020617" opacity="0.72" />
      <circle cx="1595" cy={455 + Math.sin(t * Math.PI) * 70} r="32" fill="#b91c1c" stroke="#fca5a5" strokeWidth="3" />
      <text x="1395" y="690" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">• Gece yaşayan geniş bölgeden izlenir</text>
      <text x="1395" y="732" textAnchor="middle" fill="#fca5a5" fontSize="24" fontWeight="700">• Daha uzun sürer (saatlerce izlenebilir)</text>
      <text x="1395" y="774" textAnchor="middle" fill="#cbd5e1" fontSize="21">Sıralama: Güneş – Dünya – Ay</text>
    </svg>
  );
};

const Scene08Models: React.FC<{ t: number }> = ({ t }) => {
  // t < 0.45: hatalı model (Güneş - Dünya - Ay diye etiketlenip Güneş tutulması sanılıyor)
  // t >= 0.45: Ay ile Dünya yer değiştiriyor -> Doğru Güneş Tutulması Modeli
  const swapProgress = interpolate(t, [0.4, 0.65], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const moonX = interpolate(swapProgress, [0, 1], [1420, 960]);
  const earthX = interpolate(swapProgress, [0, 1], [960, 1420]);
  const isFixed = swapProgress > 0.85;
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="195" textAnchor="middle" fill="#e2e8f0" fontSize="30" fontWeight="700" letterSpacing="2">
        KÜRESEL TUTULMA MODELİ OLUŞTURMA
      </text>
      <rect x="260" y="255" width="1400" height="80" rx="16" fill={isFixed ? '#064e3b' : '#7f1d1d'} stroke={isFixed ? '#34d399' : '#f87171'} strokeWidth="2.5" />
      <text x="960" y="305" textAnchor="middle" fill="#f8fafc" fontSize="25" fontWeight="800">
        {isFixed
          ? '✓ DÜZELTİLMİŞ GÜNEŞ TUTULMASI MODELİ: Küçük küre (Ay) ortada!'
          : '✗ HATALI GÜNEŞ TUTULMASI MODELİ: Orta küre (Dünya) ortada bırakılmış!'}
      </text>
      {/* Büyük küre: Güneş */}
      <circle cx="430" cy="545" r="120" fill="#fbbf24" />
      <text x="430" y="715" textAnchor="middle" fill="#fde68a" fontSize="23" fontWeight="800">Büyük Küre (Güneş)</text>
      {/* Orta küre: Dünya */}
      <circle cx={earthX} cy="545" r="74" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3" />
      <text x={earthX} y="670" textAnchor="middle" fill="#93c5fd" fontSize="23" fontWeight="800">Orta Küre (Dünya)</text>
      {/* Küçük küre: Ay */}
      <circle cx={moonX} cy="545" r="34" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="3" />
      <text x={moonX} y="630" textAnchor="middle" fill="#f8fafc" fontSize="23" fontWeight="800">Küçük Küre (Ay)</text>

      {isFixed && (
        <path d="M 994 522 L 1352 536 L 1352 554 L 994 568 Z" fill="#020617" opacity="0.88" />
      )}
      <text x="960" y="840" textAnchor="middle" fill="#cbd5e1" fontSize="22">
        Ay tutulmasında orta büyüklükteki Dünya ortada; Güneş tutulmasında küçük Ay ortada olur.
      </text>
    </svg>
  );
};

const Scene09History: React.FC<{ t: number }> = ({ t }) => {
  const orbitDeg = interpolate(t, [0, 1], [0, 260]);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="190" textAnchor="middle" fill="#fde68a" fontSize="30" fontWeight="700" letterSpacing="2">
        TARİHSEL ASTRONOMİ ÇALIŞMALARI
      </text>
      {/* Fergani */}
      <rect x="130" y="250" width="790" height="580" rx="24" fill="#0f172a" stroke="#f59e0b" strokeOpacity="0.6" strokeWidth="3" />
      <text x="525" y="315" textAnchor="middle" fill="#fde68a" fontSize="30" fontWeight="800">FERGANİ (8. Yüzyıl)</text>
      <circle cx="525" cy="495" r="120" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeDasharray="6 6" />
      <circle cx="525" cy="495" r="72" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
      <circle cx={525 + Math.cos((orbitDeg * Math.PI) / 180) * 120} cy={495 + Math.sin((orbitDeg * Math.PI) / 180) * 120} r="14" fill="#cbd5e1" />
      <text x="525" y="685" textAnchor="middle" fill="#f8fafc" fontSize="23">Güneş ve Ay tutulmalarının zamanlarını</text>
      <text x="525" y="720" textAnchor="middle" fill="#f8fafc" fontSize="23">belirlemeye yönelik astronomi hesaplamaları yaptı.</text>
      <text x="525" y="785" textAnchor="middle" fill="#94a3b8" fontSize="18">Temsili görsel</text>

      {/* Bettânî */}
      <rect x="1000" y="250" width="790" height="580" rx="24" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.6" strokeWidth="3" />
      <text x="1395" y="315" textAnchor="middle" fill="#7dd3fc" fontSize="30" fontWeight="800">BETTÂNÎ</text>
      <circle cx="1395" cy="495" r="90" fill="#fbbf24" />
      <circle cx="1395" cy="495" r="64" fill="#020617" />
      <ellipse cx="1395" cy="495" rx="155" ry="95" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
      <text x="1395" y="685" textAnchor="middle" fill="#f8fafc" fontSize="23">Halka şeklinde Güneş tutulmasını hesapladı;</text>
      <text x="1395" y="720" textAnchor="middle" fill="#f8fafc" fontSize="23">Ay ve gezegenlerin yörünge hesaplarına katkı sundu.</text>
      <text x="1395" y="785" textAnchor="middle" fill="#94a3b8" fontSize="18">Temsili görsel</text>
    </svg>
  );
};

const Scene10Summary: React.FC<{ t: number }> = ({ t }) => {
  const pulse = 1 + 0.04 * Math.sin(t * Math.PI * 4);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="190" textAnchor="middle" fill="#f8fafc" fontSize="32" fontWeight="800" letterSpacing="2">
        KONU ÖZETİ: GÜNEŞ VE AY TUTULMALARI
      </text>
      {/* Sol Kart */}
      <rect x="140" y="255" width="780" height="560" rx="24" fill="#0f172a" stroke="#fbbf24" strokeWidth="3" />
      <text x="530" y="315" textAnchor="middle" fill="#fde68a" fontSize="28" fontWeight="800">GÜNEŞ TUTULMASI</text>
      <g transform={`translate(530, 420) scale(${pulse})`}>
        <circle cx="-180" cy="0" r="48" fill="#fbbf24" />
        <circle cx="0" cy="0" r="22" fill="#cbd5e1" />
        <circle cx="180" cy="0" r="42" fill="#1d4ed8" />
      </g>
      <text x="530" y="540" textAnchor="middle" fill="#f8fafc" fontSize="23">• Sıralama: Güneş – Ay – Dünya</text>
      <text x="530" y="590" textAnchor="middle" fill="#f8fafc" fontSize="23">• Evre: Yeni ay (Gündüz)</text>
      <text x="530" y="640" textAnchor="middle" fill="#f8fafc" fontSize="23">• Ay&apos;ın gölgesi Dünya&apos;ya düşer</text>
      <text x="530" y="690" textAnchor="middle" fill="#fde68a" fontSize="23">• Dar alan · Kısa süre</text>

      {/* Sağ Kart */}
      <rect x="1000" y="255" width="780" height="560" rx="24" fill="#0f172a" stroke="#f87171" strokeWidth="3" />
      <text x="1390" y="315" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800">AY TUTULMASI</text>
      <g transform={`translate(1390, 420) scale(${pulse})`}>
        <circle cx="-180" cy="0" r="48" fill="#fbbf24" />
        <circle cx="0" cy="0" r="42" fill="#1d4ed8" />
        <circle cx="180" cy="0" r="22" fill="#b91c1c" />
      </g>
      <text x="1390" y="540" textAnchor="middle" fill="#f8fafc" fontSize="23">• Sıralama: Güneş – Dünya – Ay</text>
      <text x="1390" y="590" textAnchor="middle" fill="#f8fafc" fontSize="23">• Evre: Dolunay (Gece)</text>
      <text x="1390" y="640" textAnchor="middle" fill="#f8fafc" fontSize="23">• Dünya&apos;nın gölgesi Ay&apos;a düşer</text>
      <text x="1390" y="690" textAnchor="middle" fill="#fca5a5" fontSize="23">• Geniş alan · Uzun süre</text>
    </svg>
  );
};

export const SolarEclipseSchematic: React.FC<{ scene: SceneDefinition; chapterIndex?: number; totalChapters?: number }> = ({
  scene,
  chapterIndex = 1,
  totalChapters = 1,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = interpolate(frame, [0, Math.max(1, scene.duration * fps)], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const moonX = interpolate(t, [0, 1], [775, 905]);

  const renderBySceneId = () => {
    switch (scene.id) {
      case 'sahne-03':
        return <Scene03TypesAndSafety t={t} />;
      case 'sahne-04':
        return <Scene04LunarEclipse t={t} />;
      case 'sahne-05':
        return <Scene05RedMoon t={t} />;
      case 'sahne-06':
        return <Scene06OrbitTilt t={t} />;
      case 'sahne-07':
        return <Scene07ComparisonAreaDuration t={t} />;
      case 'sahne-08':
        return <Scene08Models t={t} />;
      case 'sahne-09':
        return <Scene09History t={t} />;
      case 'sahne-10':
        return <Scene10Summary t={t} />;
      default:
        return (
          <svg viewBox="0 0 1920 1080" width="100%" height="100%">
            <Starfield />
            <text x="960" y="125" textAnchor="middle" fill="#e2e8f0" fontSize="28" letterSpacing="5">
              GÜNEŞ  →  AY  →  DÜNYA
            </text>
            <circle cx="290" cy="540" r="112" fill="#f59e0b" opacity=".22" />
            <circle cx="290" cy="540" r="83" fill="#fbbf24" />
            <circle cx="266" cy="515" r="23" fill="#fde68a" opacity=".48" />
            <path d={`M 373 480 L ${moonX + 20} 510 L 1540 493 L 1540 587 L ${moonX + 20} 570 L 373 600 Z`} fill="#fbbf24" opacity=".10" />
            <path d={`M ${moonX + 28} 520 L 1545 531 L 1545 549 L ${moonX + 28} 560 Z`} fill="#020617" opacity=".92" />
            <path d={`M ${moonX + 28} 520 L 1545 531 M ${moonX + 28} 560 L 1545 549`} stroke="#818cf8" strokeWidth="2" strokeDasharray="8 10" opacity=".8" />
            <circle cx={moonX} cy="540" r="35" fill="#64748b" stroke="#cbd5e1" strokeWidth="3" />
            <circle cx={moonX - 10} cy="528" r="7" fill="#475569" />
            <circle cx={moonX + 12} cy="551" r="9" fill="#475569" />
            <circle cx="1600" cy="540" r="112" fill="#38bdf8" opacity=".12" />
            <circle cx="1600" cy="540" r="91" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="4" />
            <path d="M1530 525 Q1565 490 1590 505 T1640 496 M1520 558 Q1560 535 1580 555 T1650 540 M1575 595 Q1600 570 1640 580" fill="none" stroke="#4ade80" strokeWidth="13" opacity=".7" />
            <ellipse cx="1540" cy="540" rx="13" ry="24" fill="#020617" stroke="#fef08a" strokeWidth="3" />
            {[['GÜNEŞ', 290, 700], ['AY', moonX, 650], ['DÜNYA', 1600, 700]].map(([s, x, y]) => (
              <text key={String(s)} x={Number(x)} y={Number(y)} fill="#f8fafc" textAnchor="middle" fontSize="24" fontWeight="700">
                {s}
              </text>
            ))}
            <text x="960" y="890" textAnchor="middle" fill="#fcd34d" fontSize="22">
              Şematik, ölçekli değil · Gölge konisi Dünya’nın yalnızca küçük bir alanına düşer
            </text>
          </svg>
        );
    }
  };

  return (
    <LibrarySceneFrame
      scene={scene}
      chapterIndex={chapterIndex}
      totalChapters={totalChapters}
      chapterLabel={`FEN BİLİMLERİ · ${scene.section.toUpperCase()}`}
      accentColor="#FBBF24"
      theme="dark"
      eyebrow="BİLİMSEL MODEL VE ŞEMA"
      title={scene.title}
      subtitle=""
      bottomBanner={scene.overlays.explanationText}
    >
      <AbsoluteFill style={{ background: 'radial-gradient(ellipse at 52% 52%, #172554 0%, #030712 72%)' }}>
        {renderBySceneId()}
      </AbsoluteFill>
    </LibrarySceneFrame>
  );
};
