'use client';
import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { SceneDefinition } from '../../../../types/scenePlan';
import { LibrarySceneFrame } from '../../shared/LibrarySceneFrame';

const Starfield: React.FC = () => (
  <>
    {Array.from({ length: 70 }, (_, i) => (
      <circle
        key={i}
        cx={(i * 293 + 41) % 1900}
        cy={(i * 173 + 19) % 1060}
        r={i % 4 === 0 ? 2 : 1.1}
        fill="#dbeafe"
        opacity={0.45}
      />
    ))}
  </>
);

// SAHNE 3: Güneş Tutulmasının Dünya Üzerindeki Etkisi + Güvenli Gözlem
const Scene03EarthEffectAndSafety: React.FC<{ t: number }> = ({ t }) => {
  // Dünya yüzeyinde ilerleyen sınırlı gölge (29 Mart 2006 Antalya-Ordu hattı referanslı)
  const shadowX = interpolate(t, [0.05, 0.85], [310, 810], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const shadowY = interpolate(t, [0.05, 0.85], [565, 455], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  // Gölge bölgesindeki gözlemci için Güneş'in örtülme aşaması
  const moonCoverX = interpolate(t, [0.05, 0.45, 0.6, 0.95], [-108, 0, 0, 108], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const totality = interpolate(Math.abs(moonCoverX), [0, 26, 70], [1, 0.25, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <defs>
        <clipPath id="earthCloseupClip">
          <circle cx="560" cy="545" r="320" />
        </clipPath>
        <radialGradient id="earthOceanGrad" cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="45%" stopColor="#0284c7" />
          <stop offset="100%" stopColor="#1e3a8a" />
        </radialGradient>
        <radialGradient id="umbraSpotGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#020617" stopOpacity="0.96" />
          <stop offset="42%" stopColor="#020617" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#020617" stopOpacity="0" />
        </radialGradient>
      </defs>

      <Starfield />

      {/* SOL: Uzaydan Dünya'nın Aydınlık Yüzüne Yakın Plan */}
      <g>
        <circle cx="560" cy="545" r="342" fill="#38bdf8" opacity="0.14" />
        <circle cx="560" cy="545" r="320" fill="url(#earthOceanGrad)" stroke="#7dd3fc" strokeWidth="3.5" />

        <g clipPath="url(#earthCloseupClip)">
          {/* Kıtalar */}
          <path d="M 270 430 Q 370 360 490 400 T 660 390 L 720 480 Q 610 530 480 510 T 300 540 Z" fill="#22c55e" opacity="0.82" />
          <path d="M 410 560 Q 540 535 670 570 T 830 550 L 860 720 Q 690 770 520 710 Z" fill="#16a34a" opacity="0.78" />
          {/* Türkiye benzeri dar tutulma hattı çizgisi */}
          <path d="M 310 565 Q 560 505 810 455" fill="none" stroke="#fde047" strokeWidth="4" strokeDasharray="10 8" opacity="0.85" />
          {/* Yarı gölge + tam gölge lekesi */}
          <ellipse cx={shadowX} cy={shadowY} rx="92" ry="72" fill="url(#umbraSpotGrad)" />
          <ellipse cx={shadowX} cy={shadowY} rx="24" ry="18" fill="#020617" stroke="#fde047" strokeWidth="2.5" />
        </g>

        <text x="560" y="190" textAnchor="middle" fill="#fde68a" fontSize="26" fontWeight="800" letterSpacing="1.5">
          DÜNYA&apos;NIN AYDINLIK YÜZÜ (GÜNDÜZ)
        </text>
        <text x="560" y="905" textAnchor="middle" fill="#cbd5e1" fontSize="21">
          Ay&apos;ın gölgesi dar bir hat boyunca (ör. 29 Mart 2006 Antalya–Ordu hattı) hızla ilerler.
        </text>
      </g>

      {/* SAĞ ÜST: Gölge Bölgesinden Gökyüzü Görünümü */}
      <g transform="translate(1390, 385)">
        <rect x="-410" y="-195" width="820" height="360" rx="24" fill="#0f172a" stroke="#fbbf24" strokeOpacity="0.65" strokeWidth="2.5" />
        <text x="0" y="-142" textAnchor="middle" fill="#fde68a" fontSize="24" fontWeight="800">
          GÖLGE BÖLGESİNDEN GÖKYÜZÜ GÖRÜNÜMÜ
        </text>
        {/* Korona halkası */}
        <circle cx="0" cy="-10" r="108" fill="#fef08a" opacity={0.18 + totality * 0.45} />
        <circle cx="0" cy="-10" r="78" fill="#fbbf24" />
        <circle cx={moonCoverX} cy="-10" r="76" fill="#020617" stroke="#fde047" strokeWidth={totality > 0.6 ? 2.5 : 0} />
        <text x="0" y="112" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="700">
          {totality > 0.65
            ? 'Tam Tutulma: Ay, Güneş diskini örter; korona görünür'
            : 'Kısmi Örtülme: Ay, Güneş’in önünden geçer'}
        </text>
      </g>

      {/* SAĞ ALT: Güvenli Gözlem */}
      <g transform="translate(1390, 725)">
        <rect x="-410" y="-120" width="820" height="240" rx="22" fill="#450a0a" fillOpacity="0.88" stroke="#f87171" strokeWidth="2.5" />
        <text x="-370" y="-65" fill="#fecaca" fontSize="25" fontWeight="800">
          ⚠ GÜVENLİ GÖZLEM ZORUNLUDUR
        </text>
        <text x="-370" y="-15" fill="#f8fafc" fontSize="21">
          • Güneş&apos;e çıplak gözle veya sıradan güneş gözlüğüyle bakılmaz.
        </text>
        <text x="-370" y="30" fill="#bbf7d0" fontSize="21">
          ✓ Yalnızca onaylı tutulma gözlüğü / özel Güneş filtresi kullanılır.
        </text>
        <text x="-370" y="75" fill="#bbf7d0" fontSize="21">
          ✓ İğne deliği veya kartonla izdüşüm yöntemiyle güvenle izlenir.
        </text>
      </g>
    </svg>
  );
};

// SAHNE 4: Yeni Ay Evresi ve Güneş Tutulması + ~5° Yörünge Eğikliği
const Scene04NewMoonAndTilt: React.FC<{ t: number }> = ({ t }) => {
  // t 0..0.55: Yeni Ay eğik yörüngede Dünya doğrultusunu ıskalıyor
  // t 0.55..1: Düğüm noktasında hizalanma -> Güneş tutulması
  const orbitShift = interpolate(t, [0, 0.35, 0.65, 1], [-115, -115, 0, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const aligned = Math.abs(orbitShift) < 12;

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="185" textAnchor="middle" fill="#fde68a" fontSize="29" fontWeight="800" letterSpacing="1.5">
        YENİ AY EVRESİ VE YÖRÜNGE EĞİKLİĞİ (~5°)
      </text>

      {/* Üst Bilgi Bandı */}
      <rect x="210" y="218" width="1500" height="68" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="2" />
      <text x="960" y="260" textAnchor="middle" fill="#e0f2fe" fontSize="22" fontWeight="700">
        Yeni Ay’da Ay, Güneş ile Dünya arasındadır (karanlık yüzü Dünya’ya bakar). Ancak her Yeni Ay’da tutulma olmaz!
      </text>

      {/* Dünya'nın yörünge düzlemi */}
      <line x1="180" y1="535" x2="1740" y2="535" stroke="#38bdf8" strokeWidth="3" strokeDasharray="12 8" opacity="0.75" />
      <text x="530" y="512" fill="#7dd3fc" fontSize="21" fontWeight="700">Dünya&apos;nın yörünge düzlemi</text>

      {/* Ay'ın ~5° eğik yörüngesi (şematik abartılı) */}
      <line x1="940" y1="355" x2="1620" y2="715" stroke="#f59e0b" strokeWidth="4" />
      <text x="1500" y="395" fill="#fcd34d" fontSize="22" fontWeight="700">Ay yörüngesi (~5° eğik)</text>

      {/* Güneş */}
      <circle cx="270" cy="535" r="95" fill="#fbbf24" />
      <circle cx="270" cy="535" r="122" fill="#fbbf24" opacity="0.18" />
      <text x="270" y="680" textAnchor="middle" fill="#fde68a" fontSize="23" fontWeight="800">GÜNEŞ</text>

      {/* Dünya */}
      <circle cx="1360" cy="535" r="78" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3.5" />
      <path d="M 1360 457 A 78 78 0 0 1 1360 613 Z" fill="#020617" opacity="0.55" />
      <text x="1360" y="665" textAnchor="middle" fill="#93c5fd" fontSize="23" fontWeight="800">DÜNYA</text>

      {/* Ay (eğik yörüngede yukarıdan hizaya iner) */}
      <g transform={`translate(${1100 + orbitShift * 1.1}, ${535 + orbitShift})`}>
        {/* Gölge konisi */}
        <path
          d="M 28 -18 L 285 -5 L 285 5 L 28 18 Z"
          fill={aligned ? '#020617' : '#64748b'}
          opacity={aligned ? 0.88 : 0.38}
        />
        <circle cx="0" cy="0" r="32" fill="#64748b" stroke="#f8fafc" strokeWidth="2.5" />
        {/* Aydınlık taraf Güneş'e dönük */}
        <path d="M 0 -32 A 32 32 0 0 0 0 32 Z" fill="#e2e8f0" />
        <text x="0" y="-48" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">AY (YENİ AY)</text>
      </g>

      {/* Sonuç Kutusu */}
      <rect x="270" y="770" width="1380" height="96" rx="18" fill="#0f172a" stroke={aligned ? '#4ade80' : '#f59e0b'} strokeWidth="2.5" />
      <text x="960" y="814" textAnchor="middle" fill={aligned ? '#86efac' : '#fde68a'} fontSize="24" fontWeight="800">
        {aligned
          ? '✓ Düğüm Noktasında Tam Hizalanma → Ay’ın gölgesi Dünya’ya ulaşır (Güneş Tutulması)'
          : '• Eğiklik Nedeniyle Çoğu Yeni Ay’da Gölge Dünya’nın Üstünden/Altından Geçer'}
      </text>
      <text x="960" y="848" textAnchor="middle" fill="#cbd5e1" fontSize="19">
        Şematik, ölçekli değil · Yörünge eğikliği net görülmesi için abartılmıştır.
      </text>
    </svg>
  );
};

// SAHNE 6: Dolunay Evresi ve Ay Tutulması + Yeni Ay vs Dolunay İki Kamera Karşılaştırması
const Scene06FullMoonAndTilt: React.FC<{ t: number }> = ({ t }) => {
  const moonShift = interpolate(t, [0, 0.35, 0.65, 1], [-105, -105, 0, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const inShadow = Math.abs(moonShift) < 15;

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="185" textAnchor="middle" fill="#fca5a5" fontSize="29" fontWeight="800" letterSpacing="1.5">
        DOLUNAY EVRESİ VE AY TUTULMASI (EĞİK YÖRÜNGE)
      </text>

      {/* Sağ Üst: İkinci Kamera Görünümü (Yeni Ay ile Karşılaştırma) */}
      <g transform="translate(1480, 315)">
        <rect x="-310" y="-100" width="620" height="190" rx="18" fill="#0f172a" stroke="#fbbf24" strokeWidth="2.5" />
        <text x="0" y="-62" textAnchor="middle" fill="#fde68a" fontSize="20" fontWeight="800">
          KARIŞTIRMA: YENİ AY (Güneş – Ay – Dünya)
        </text>
        <circle cx="-170" cy="18" r="36" fill="#fbbf24" />
        <circle cx="-15" cy="18" r="16" fill="#94a3b8" stroke="#f8fafc" strokeWidth="2" />
        <circle cx="150" cy="18" r="32" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="2" />
        <text x="0" y="72" textAnchor="middle" fill="#cbd5e1" fontSize="18">
          Yeni Ay’da Ay ortadadır; Dolunay’da Dünya ortadadır.
        </text>
      </g>

      {/* Dünya Yörünge Düzlemi */}
      <line x1="160" y1="545" x2="1740" y2="545" stroke="#38bdf8" strokeWidth="3" strokeDasharray="12 8" opacity="0.7" />

      {/* Güneş */}
      <circle cx="250" cy="545" r="90" fill="#fbbf24" />
      <text x="250" y="685" textAnchor="middle" fill="#fde68a" fontSize="23" fontWeight="800">GÜNEŞ</text>

      {/* Dünya (ortada) + gölge konisi */}
      <path d="M 880 462 L 1660 518 L 1660 572 L 880 628 Z" fill="#020617" opacity="0.88" />
      <circle cx="880" cy="545" r="84" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3.5" />
      <path d="M 880 461 A 84 84 0 0 1 880 629 Z" fill="#020617" opacity="0.58" />
      <text x="880" y="680" textAnchor="middle" fill="#93c5fd" fontSize="23" fontWeight="800">DÜNYA (ORTADA)</text>

      {/* Ay'ın eğik yörüngesi */}
      <line x1="1260" y1="365" x2="1560" y2="710" stroke="#f59e0b" strokeWidth="3.5" />

      {/* Ay */}
      <g transform={`translate(${1415 + moonShift * 0.75}, ${545 + moonShift})`}>
        <circle cx="0" cy="0" r="34" fill={inShadow ? '#b91c1c' : '#e2e8f0'} stroke="#f8fafc" strokeWidth="2.5" />
        <text x="0" y="-48" textAnchor="middle" fill="#f8fafc" fontSize="21" fontWeight="800">AY (DOLUNAY)</text>
      </g>

      {/* Sonuç Kutusu */}
      <rect x="240" y="775" width="1440" height="90" rx="18" fill="#0f172a" stroke={inShadow ? '#f87171' : '#f59e0b'} strokeWidth="2.5" />
      <text x="960" y="818" textAnchor="middle" fill={inShadow ? '#fca5a5' : '#fde68a'} fontSize="24" fontWeight="800">
        {inShadow
          ? '✓ Düğüm Noktasında Hizalanma → Ay Dünya gölgesine girer (Ay Tutulması · Gece)'
          : '• Yörünge Eğikliği Nedeniyle Çoğu Dolunay’da Ay Gölgenin Üstünden/Altından Geçer'}
      </text>
      <text x="960" y="850" textAnchor="middle" fill="#cbd5e1" fontSize="19">
        Dünya’nın gece tarafındaki geniş bölgeden izlenir. Şematik, ölçekli değildir.
      </text>
    </svg>
  );
};

// SAHNE 7: Güneş Tutulması ve Ay Tutulmasının Eş Zamanlı Karşılaştırılması
const Scene07SimultaneousComparison: React.FC<{ t: number }> = ({ t }) => {
  const solarMoonY = interpolate(t, [0, 0.5, 1], [-48, 0, 48]);
  const lunarMoonY = interpolate(t, [0, 0.5, 1], [-55, 0, 55]);
  const solarAligned = Math.abs(solarMoonY) < 16;
  const lunarAligned = Math.abs(lunarMoonY) < 22;

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="180" textAnchor="middle" fill="#f8fafc" fontSize="30" fontWeight="800" letterSpacing="1.5">
        GÜNEŞ TUTULMASI VE AY TUTULMASI KARŞILAŞTIRMASI
      </text>

      {/* SOL: GÜNEŞ TUTULMASI */}
      <g transform="translate(110, 225)">
        <rect x="0" y="0" width="810" height="650" rx="24" fill="#0f172a" stroke="#fbbf24" strokeWidth="3" />
        <text x="405" y="54" textAnchor="middle" fill="#fde68a" fontSize="28" fontWeight="800">
          GÜNEŞ TUTULMASI
        </text>
        {/* Eş zamanlı animasyon */}
        <circle cx="135" cy="215" r="56" fill="#fbbf24" />
        <circle cx="660" cy="215" r="54" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3" />
        <path d={`M 390 ${215 + solarMoonY - 18} L 615 ${215 + solarMoonY - 5} L 615 ${215 + solarMoonY + 5} L 390 ${215 + solarMoonY + 18} Z`} fill="#020617" opacity={solarAligned ? 0.92 : 0.35} />
        <circle cx="385" cy={215 + solarMoonY} r="22" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2.5" />
        <text x="135" y="305" textAnchor="middle" fill="#fde68a" fontSize="19" fontWeight="700">Güneş</text>
        <text x="385" y="305" textAnchor="middle" fill="#f8fafc" fontSize="19" fontWeight="700">Ay (Ortada)</text>
        <text x="660" y="305" textAnchor="middle" fill="#93c5fd" fontSize="19" fontWeight="700">Dünya</text>

        <line x1="60" y1="340" x2="750" y2="340" stroke="#334155" strokeWidth="2" />
        <text x="70" y="395" fill="#f8fafc" fontSize="24" fontWeight="700">• Sıralama: Güneş – Ay – Dünya</text>
        <text x="70" y="448" fill="#f8fafc" fontSize="24" fontWeight="700">• Ay&apos;ın gölgesi Dünya&apos;ya düşer</text>
        <text x="70" y="501" fill="#fde68a" fontSize="24" fontWeight="700">• Gündüz ve Yeni Ay evresinde gerçekleşir</text>
        <text x="70" y="554" fill="#cbd5e1" fontSize="24">• Dar bir bölgede gözlemlenir · Kısa sürer</text>
      </g>

      {/* SAĞ: AY TUTULMASI */}
      <g transform="translate(1000, 225)">
        <rect x="0" y="0" width="810" height="650" rx="24" fill="#0f172a" stroke="#f87171" strokeWidth="3" />
        <text x="405" y="54" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800">
          AY TUTULMASI
        </text>
        {/* Eş zamanlı animasyon */}
        <circle cx="135" cy="215" r="56" fill="#fbbf24" />
        <path d="M 415 161 L 725 188 L 725 242 L 415 269 Z" fill="#020617" opacity="0.88" />
        <circle cx="415" cy="215" r="54" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3" />
        <circle cx="660" cy={215 + lunarMoonY} r="22" fill={lunarAligned ? '#b91c1c' : '#e2e8f0'} stroke="#f8fafc" strokeWidth="2.5" />
        <text x="135" y="305" textAnchor="middle" fill="#fde68a" fontSize="19" fontWeight="700">Güneş</text>
        <text x="415" y="305" textAnchor="middle" fill="#93c5fd" fontSize="19" fontWeight="700">Dünya (Ortada)</text>
        <text x="660" y="305" textAnchor="middle" fill="#f8fafc" fontSize="19" fontWeight="700">Ay</text>

        <line x1="60" y1="340" x2="750" y2="340" stroke="#334155" strokeWidth="2" />
        <text x="70" y="395" fill="#f8fafc" fontSize="24" fontWeight="700">• Sıralama: Güneş – Dünya – Ay</text>
        <text x="70" y="448" fill="#f8fafc" fontSize="24" fontWeight="700">• Dünya&apos;nın gölgesi Ay&apos;a düşer</text>
        <text x="70" y="501" fill="#fca5a5" fontSize="24" fontWeight="700">• Gece ve Dolunay evresinde gerçekleşir</text>
        <text x="70" y="554" fill="#cbd5e1" fontSize="24">• Geniş bir bölgeden izlenir · Daha uzun sürer</text>
      </g>
    </svg>
  );
};

// SAHNE 8: Tutulma Modellerinin Oluşturulması (Büyük/Orta/Küçük Küre + Hatalı Modelin Düzeltilmesi)
const Scene08Models: React.FC<{ t: number }> = ({ t }) => {
  const swap = interpolate(t, [0.36, 0.58], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });
  const earthX = interpolate(swap, [0, 1], [930, 1380]);
  const moonX = interpolate(swap, [0, 1], [1380, 930]);
  const isFixed = swap > 0.88;

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="180" textAnchor="middle" fill="#e2e8f0" fontSize="29" fontWeight="800" letterSpacing="1.5">
        KÜRESEL TUTULMA MODELLERİ (FB.6.1.4)
      </text>

      {/* Durum Başlığı */}
      <rect x="230" y="215" width="1460" height="72" rx="16" fill={isFixed ? '#064e3b' : '#7f1d1d'} stroke={isFixed ? '#34d399' : '#f87171'} strokeWidth="2.5" />
      <text x="960" y="260" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="800">
        {isFixed
          ? '✓ DÜZELTİLMİŞ GÜNEŞ TUTULMASI MODELİ: Küçük küre (Ay) ortada → Gölgesi Dünya’ya düşer'
          : '✗ HATALI GÜNEŞ TUTULMASI MODELİ: Orta küre (Dünya) ortaya konmuş!'}
      </text>

      {/* Büyük Küre: Güneş */}
      <circle cx="430" cy="465" r="118" fill="#fbbf24" />
      <text x="430" y="622" textAnchor="middle" fill="#fde68a" fontSize="22" fontWeight="800">Büyük Küre (Güneş)</text>

      {/* Gölge konisi (model düzelince Ay'dan Dünya'ya düşer) */}
      {isFixed && (
        <path d="M 962 436 L 1315 454 L 1315 476 L 962 494 Z" fill="#020617" opacity="0.9" />
      )}

      {/* Orta Küre: Dünya */}
      <circle cx={earthX} cy="465" r="70" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="3.5" />
      <text x={earthX} y="572" textAnchor="middle" fill="#93c5fd" fontSize="22" fontWeight="800">Orta Küre (Dünya)</text>

      {/* Küçük Küre: Ay */}
      <circle cx={moonX} cy="465" r="32" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="3" />
      <text x={moonX} y="535" textAnchor="middle" fill="#f8fafc" fontSize="22" fontWeight="800">Küçük Küre (Ay)</text>

      {/* Alt Şerit: Doğru Ay Tutulması Modeli Referansı */}
      <g transform="translate(280, 685)">
        <rect x="0" y="0" width="1360" height="175" rx="20" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="45" y="48" fill="#7dd3fc" fontSize="23" fontWeight="800">AY TUTULMASI MODELİ:</text>
        <text x="45" y="90" fill="#f8fafc" fontSize="21">Orta küre (Dünya) ortadadır; Dünya&apos;nın gölgesi küçük küre (Ay) üzerine düşer.</text>
        <circle cx="980" cy="90" r="40" fill="#fbbf24" />
        <path d="M 1140 64 L 1280 78 L 1280 102 L 1140 116 Z" fill="#020617" opacity="0.9" />
        <circle cx="1140" cy="90" r="26" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="2" />
        <circle cx="1260" cy="90" r="14" fill="#b91c1c" stroke="#fca5a5" strokeWidth="2" />
        <text x="45" y="138" fill="#cbd5e1" fontSize="19">
          Modeldeki top büyüklükleri yalnızca büyüklük farkını gösterir; gerçek uzaklık oranları ölçekli değildir.
        </text>
      </g>
    </svg>
  );
};

// SAHNE 9: Astronomi Tarihi: Fergani ve Bettânî
const Scene09History: React.FC<{ t: number }> = ({ t }) => {
  const orbitDeg = interpolate(t, [0, 1], [0, 290]);
  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="185" textAnchor="middle" fill="#fde68a" fontSize="30" fontWeight="800" letterSpacing="1.5">
        TARİHSEL ASTRONOMİ ÇALIŞMALARI
      </text>

      {/* Fergani */}
      <g transform="translate(120, 235)">
        <rect x="0" y="0" width="800" height="610" rx="24" fill="#0f172a" stroke="#f59e0b" strokeWidth="2.5" />
        <text x="400" y="58" textAnchor="middle" fill="#fde68a" fontSize="30" fontWeight="800">FERGANİ (9. Yüzyıl)</text>
        <circle cx="400" cy="245" r="122" fill="none" stroke="#60a5fa" strokeWidth="2.5" strokeDasharray="8 6" />
        <circle cx="400" cy="245" r="76" fill="none" stroke="#fbbf24" strokeWidth="2.5" />
        <line x1="250" y1="245" x2="550" y2="245" stroke="#475569" strokeWidth="2" />
        <line x1="400" y1="100" x2="400" y2="390" stroke="#475569" strokeWidth="2" />
        <circle cx="400" cy="245" r="16" fill="#fbbf24" />
        <circle
          cx={400 + Math.cos((orbitDeg * Math.PI) / 180) * 122}
          cy={245 + Math.sin((orbitDeg * Math.PI) / 180) * 122}
          r="15"
          fill="#cbd5e1"
        />
        <text x="400" y="445" textAnchor="middle" fill="#f8fafc" fontSize="23" fontWeight="700">
          Güneş ve Ay tutulmalarının zamanlarını
        </text>
        <text x="400" y="482" textAnchor="middle" fill="#f8fafc" fontSize="23" fontWeight="700">
          belirlemeye yönelik yöntemler geliştirdi.
        </text>
        <text x="400" y="560" textAnchor="middle" fill="#94a3b8" fontSize="18">
          Temsili bilimsel gözlem çizimi
        </text>
      </g>

      {/* Bettânî */}
      <g transform="translate(1000, 235)">
        <rect x="0" y="0" width="800" height="610" rx="24" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
        <text x="400" y="58" textAnchor="middle" fill="#7dd3fc" fontSize="30" fontWeight="800">BETTÂNÎ</text>
        <ellipse cx="400" cy="245" rx="165" ry="102" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="8 6" />
        {/* Halka şeklinde Güneş tutulması geometrisi */}
        <circle cx="400" cy="245" r="82" fill="#fbbf24" />
        <circle cx="400" cy="245" r="58" fill="#020617" />
        <text x="400" y="445" textAnchor="middle" fill="#f8fafc" fontSize="23" fontWeight="700">
          Halka şeklinde Güneş tutulmasını hesapladı;
        </text>
        <text x="400" y="482" textAnchor="middle" fill="#f8fafc" fontSize="23" fontWeight="700">
          Ay ve gezegen yörünge hesaplarına katkı sundu.
        </text>
        <text x="400" y="560" textAnchor="middle" fill="#94a3b8" fontSize="18">
          Temsili geometrik hesaplama çizimi
        </text>
      </g>
    </svg>
  );
};

// SAHNE 10: Genel Tekrar ve Bilimsel Özet (Sabit netlik opacity: 1, scale(1), parlama yok)
const Scene10Summary: React.FC<{ t: number }> = ({ t }) => {
  const solarMoonX = interpolate(t, [0, 0.5, 1], [-18, 0, 18]);
  const lunarMoonY = interpolate(t, [0, 0.5, 1], [-22, 0, 22]);

  return (
    <svg viewBox="0 0 1920 1080" width="100%" height="100%">
      <Starfield />
      <text x="960" y="180" textAnchor="middle" fill="#f8fafc" fontSize="31" fontWeight="800" letterSpacing="1.5">
        GENEL TEKRAR VE BİLİMSEL ÖZET
      </text>

      {/* Sol Kart: Güneş Tutulması */}
      <g transform="translate(130, 225)">
        <rect x="0" y="0" width="790" height="585" rx="24" fill="#0f172a" stroke="#fbbf24" strokeWidth="3" />
        <text x="395" y="55" textAnchor="middle" fill="#fde68a" fontSize="28" fontWeight="800">GÜNEŞ TUTULMASI</text>
        <circle cx="170" cy="175" r="46" fill="#fbbf24" />
        <path d={`M ${395 + solarMoonX} 156 L 560 166 L 560 184 L ${395 + solarMoonX} 194 Z`} fill="#020617" opacity="0.9" />
        <circle cx={395 + solarMoonX} cy="175" r="20" fill="#cbd5e1" stroke="#f8fafc" strokeWidth="2" />
        <circle cx="600" cy="175" r="42" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="2.5" />

        <text x="395" y="290" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">• Güneş – Ay – Dünya</text>
        <text x="395" y="345" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">• Evre: Yeni Ay (Gündüz)</text>
        <text x="395" y="400" textAnchor="middle" fill="#fde68a" fontSize="24" fontWeight="700">• Ay&apos;ın gölgesi Dünya&apos;ya düşer</text>
        <text x="395" y="455" textAnchor="middle" fill="#cbd5e1" fontSize="22">• Dar bölgede, kısa süre izlenir</text>
      </g>

      {/* Sağ Kart: Ay Tutulması */}
      <g transform="translate(1000, 225)">
        <rect x="0" y="0" width="790" height="585" rx="24" fill="#0f172a" stroke="#f87171" strokeWidth="3" />
        <text x="395" y="55" textAnchor="middle" fill="#fca5a5" fontSize="28" fontWeight="800">AY TUTULMASI</text>
        <circle cx="170" cy="175" r="46" fill="#fbbf24" />
        <path d="M 395 133 L 645 154 L 645 196 L 395 217 Z" fill="#020617" opacity="0.9" />
        <circle cx="395" cy="175" r="42" fill="#1d4ed8" stroke="#7dd3fc" strokeWidth="2.5" />
        <circle cx="600" cy={175 + lunarMoonY} r="20" fill={Math.abs(lunarMoonY) < 12 ? '#b91c1c' : '#e2e8f0'} stroke="#f8fafc" strokeWidth="2" />

        <text x="395" y="290" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">• Güneş – Dünya – Ay</text>
        <text x="395" y="345" textAnchor="middle" fill="#f8fafc" fontSize="24" fontWeight="700">• Evre: Dolunay (Gece)</text>
        <text x="395" y="400" textAnchor="middle" fill="#fca5a5" fontSize="24" fontWeight="700">• Dünya&apos;nın gölgesi Ay&apos;a düşer</text>
        <text x="395" y="455" textAnchor="middle" fill="#cbd5e1" fontSize="22">• Geniş bölgeden, daha uzun izlenir</text>
      </g>

      <text x="960" y="870" textAnchor="middle" fill="#93c5fd" fontSize="22" fontWeight="700">
        Her iki olayda da yörünge eğikliği (~5°) nedeniyle her Yeni Ay ve Dolunay’da tutulma gerçekleşmez.
      </text>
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

  const renderBySceneId = () => {
    switch (scene.id) {
      case 'sahne-03':
        return <Scene03EarthEffectAndSafety t={t} />;
      case 'sahne-04':
        return <Scene04NewMoonAndTilt t={t} />;
      case 'sahne-06':
        return <Scene06FullMoonAndTilt t={t} />;
      case 'sahne-07':
        return <Scene07SimultaneousComparison t={t} />;
      case 'sahne-08':
        return <Scene08Models t={t} />;
      case 'sahne-09':
        return <Scene09History t={t} />;
      case 'sahne-10':
        return <Scene10Summary t={t} />;
      default:
        return <Scene07SimultaneousComparison t={t} />;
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
