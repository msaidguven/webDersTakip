'use client';

import React from 'react';
import { cueProgress, cueStage, easeInOutCubic, easeOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { AppWindow, BottomNote, MouseCursor, SD_COLORS, SlideHeader, SlideStageBg } from './shared';

/** SAHNE 9 – Geçiş mi, Animasyon mu? */
export function Scene09TransitionVsAnimation(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const slideSwapT = easeInOutCubic(cueProgress(props, 'geçiş denir', 0.18, 0.48, 1.1));
  const titleIn = easeOutCubic(cueProgress(props, 'yazı, resim', 0.48, 0.65, 0.6));
  const shapeIn = easeOutCubic(cueProgress(props, 'animasyon adı verilir', 0.62, 0.82, 0.6));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Slayt geçişi ve nesne animasyonu farkı">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Geçiş mi, Animasyon mu?"
        subtitle="Biri slaytlar arasında, diğeri tek slayt içindeki nesnelerde gerçekleşir"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      {/* Left: Slide Transition */}
      <g transform="translate(88, 128)">
        <rect width="530" height="474" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="3" />
        <rect x="24" y="22" width="170" height="36" rx="18" fill={SD_COLORS.blue} />
        <text x="109" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
          SLAYT GEÇİŞİ
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
          Bütün sayfa değişir
        </text>

        {/* Transition viewport */}
        <clipPath id="sd-trans-clip">
          <rect x="44" y="122" width="442" height="260" rx="16" />
        </clipPath>
        <g clipPath="url(#sd-trans-clip)">
          {/* Slide 1 moving left */}
          <g transform={`translate(${44 - slideSwapT * 442}, 122)`}>
            <rect width="442" height="260" rx="16" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2.5" />
            <text x="221" y="116" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="28" fontWeight="900">
              SLAYT 1
            </text>
            <text x="221" y="152" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="17" fontWeight="700">
              Giriş Bölümü
            </text>
          </g>
          {/* Slide 2 entering from right */}
          <g transform={`translate(${44 + (1 - slideSwapT) * 442}, 122)`}>
            <rect width="442" height="260" rx="16" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2.5" />
            <text x="221" y="116" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="28" fontWeight="900">
              SLAYT 2
            </text>
            <text x="221" y="152" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="17" fontWeight="700">
              Gelişme Bölümü
            </text>
          </g>
        </g>
        <rect x="44" y="122" width="442" height="260" rx="16" fill="none" stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />

        <text x="265" y="428" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="19" fontWeight="800">
          Geçiş: Slayttan slayda →
        </text>
      </g>

      {/* Right: Object Animation */}
      <g transform="translate(662, 128)">
        <rect width="530" height="474" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.purple} strokeWidth="3" />
        <rect x="24" y="22" width="210" height="36" rx="18" fill={SD_COLORS.purple} />
        <text x="129" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
          NESNE ANİMASYONU
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
          Tek slayt sabit, içindekiler hareket eder
        </text>

        {/* Single static slide */}
        <g transform="translate(44, 122)">
          <rect width="442" height="260" rx="16" fill={SD_COLORS.purpleSoft} stroke={SD_COLORS.purple} strokeWidth="2.5" />
          {/* Animated Title */}
          <g transform={`translate(${lerp(-28, 0, titleIn)}, 0)`}>
            <rect x="34" y="28" width="260" height="44" rx="10" fill={SD_COLORS.purple} />
            <text x="164" y="57" textAnchor="middle" fill={SD_COLORS.white} fontSize="19" fontWeight="800">
              1. Başlık
            </text>
          </g>
          {/* Animated Image */}
          <g transform={`translate(0, ${lerp(24, 0, titleIn)})`}>
            <rect x="34" y="96" width="180" height="128" rx="12" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="2.5" />
            <polygon points="62,196 112,130 156,178 178,154 198,196" fill={SD_COLORS.sky} fillOpacity="0.6" />
            <text x="124" y="216" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="14" fontWeight="800">
              2. Resim
            </text>
          </g>
          {/* Animated Shape */}
          <g transform={`translate(${lerp(28, 0, shapeIn)}, 0)`}>
            <circle cx="316" cy="158" r="56" fill={SD_COLORS.amberSoft} stroke={SD_COLORS.amber} strokeWidth="3" />
            <text x="316" y="164" textAnchor="middle" fill={SD_COLORS.amber} fontSize="16" fontWeight="800">
              3. Şekil
            </text>
          </g>
        </g>

        <text x="265" y="428" textAnchor="middle" fill={SD_COLORS.purple} fontSize="19" fontWeight="800">
          Animasyon: Slayt içindeki nesnelere
        </text>
      </g>

      <BottomNote text="Geçiş sayfalar arasında, animasyon ise sayfanın içindeki nesnelerde gerçekleşir." accent={SD_COLORS.blue} appear={1} />
    </svg>
  );
}

/** SAHNE 10 – Fazla Animasyon Sunumu Güzelleştirir mi? */
export function Scene10BalancedAnimation(props: PreviewSceneProps) {
  const { thumbnail, sceneTime } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Hayır', fallbackProgress: 0.25 },
    { phrase: 'konuşmacı bir maddeyi', fallbackProgress: 0.58 },
    { phrase: 'Az sayıda', fallbackProgress: 0.84 },
  ]);
  const freeze = stage >= 1;
  const spin = freeze ? 0 : Math.sin(sceneTime * 5) * 10;
  const bounce = freeze ? 0 : Math.abs(Math.sin(sceneTime * 6)) * 12;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Ölçülü animasyon kullanımı">
      <SlideStageBg accent={SD_COLORS.red} />
      <SlideHeader
        title="Fazla Animasyon Sunumu Güzelleştirir mi?"
        subtitle="Animasyon süs değil, anlaşılırlık aracıdır"
        thumbnail={thumbnail}
        accent={SD_COLORS.red}
      />

      {/* Left: Too much animation */}
      <g transform="translate(88, 128)">
        <rect width="530" height="474" rx="24" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect x="24" y="22" width="220" height="36" rx="18" fill={SD_COLORS.red} />
        <text x="134" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          ✕ AŞIRI ANİMASYON
        </text>

        <g transform="translate(44, 100)">
          <rect width="442" height="296" rx="16" fill="#FFFFFF" stroke={SD_COLORS.red} strokeWidth="2" />
          <text
            x="221"
            y={74 - bounce}
            textAnchor="middle"
            fill="#DC2626"
            fontSize="26"
            fontWeight="900"
            transform={`rotate(${spin} 221 68)`}
          >
            ZIPLAYAN BAŞLIK!
          </text>
          <text
            x="140"
            y={155 + bounce * 0.6}
            textAnchor="middle"
            fill="#7C3AED"
            fontSize="20"
            fontWeight="800"
            transform={`rotate(${-spin * 1.2} 140 150)`}
          >
            Dönen Madde 1
          </text>
          <text
            x="315"
            y={205 - bounce * 0.5}
            textAnchor="middle"
            fill="#EA580C"
            fontSize="20"
            fontWeight="800"
            transform={`rotate(${spin * 0.8} 315 200)`}
          >
            Uçan Madde 2
          </text>
          <text
            x="221"
            y={256}
            textAnchor="middle"
            fill="#0284C7"
            fontSize="20"
            fontWeight="800"
          >
            Yanıp Sönen Madde 3
          </text>
        </g>

        <text x="265" y="438" textAnchor="middle" fill={SD_COLORS.red} fontSize="18" fontWeight="800">
          İzleyicinin dikkatini dağıtır ve yorar
        </text>
      </g>

      {/* Right: Calm, sequential reveal */}
      <g transform="translate(662, 128)">
        <rect width="530" height="474" rx="24" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect x="24" y="22" width="220" height="36" rx="18" fill={SD_COLORS.green} />
        <text x="134" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          ✓ ÖLÇÜLÜ ANİMASYON
        </text>

        <g transform="translate(44, 100)">
          <rect width="442" height="296" rx="16" fill="#FFFFFF" stroke={SD_COLORS.green} strokeWidth="2" />
          <text x="28" y="54" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
            Çevreyi Koruma Yolları
          </text>
          <line x1="28" y1="70" x2="414" y2="70" stroke={SD_COLORS.green} strokeWidth="2.5" />

          {[
            '1. Atıkları geri dönüşüme at',
            '2. Suyu ve elektriği tasarruflu kullan',
            '3. Toplu taşımayı tercih et',
          ].map((item, idx) => (
            <g key={item} transform={`translate(28, ${104 + idx * 62})`}>
              <rect width="386" height="46" rx="12" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="1.8" />
              <text x="18" y="30" fill={SD_COLORS.text} fontSize="18" fontWeight="700">
                {item}
              </text>
            </g>
          ))}
        </g>

        <text x="265" y="438" textAnchor="middle" fill={SD_COLORS.green} fontSize="18" fontWeight="800">
          Az sayıda, sade ve tutarlı efekt kullan
        </text>
      </g>

      <BottomNote text="Hayır! Fazla animasyon dikkat dağıtır; sade ve anlatımla uyumlu efektler doğrudur." accent={SD_COLORS.green} appear={stage >= 1 ? 1 : 0.9} />
    </svg>
  );
}

/** SAHNE 11 – Dijital Etik ve Telif Hakkı */
export function Scene11CopyrightAndEthics(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const showLicenses = hasReachedCue(props, 'Creative Commons', 0.42);
  const showSources = hasReachedCue(props, 'kaynakça slaydında', 0.78);

  const licenses = [
    {
      title: 'Creative Commons',
      desc: 'Koşullarını kontrol et!',
      note: 'Her zaman koşulsuz izin değildir.',
      color: SD_COLORS.sky,
      bg: SD_COLORS.skySoft,
      icon: 'CC',
    },
    {
      title: 'Kamu Malı',
      desc: 'Açık lisansla aynı değil',
      note: 'Telif süresi dolmuş / bırakılmış eser.',
      color: SD_COLORS.teal,
      bg: SD_COLORS.tealSoft,
      icon: 'KM',
    },
    {
      title: 'Kendi Fotoğrafın',
      desc: 'Senin emeğin ve eserin',
      note: 'Güvenle kullanabilirsin.',
      color: SD_COLORS.green,
      bg: SD_COLORS.greenSoft,
      icon: '★',
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Telif hakkı ve dijital etik">
      <SlideStageBg accent={SD_COLORS.tealDark} />
      <SlideHeader
        title="Dijital Etik ve Telif Hakkı"
        subtitle="İnternetteki her görsel izinsiz kullanılamaz; lisans ve kaynak kontrol edilir"
        thumbnail={thumbnail}
        accent={SD_COLORS.tealDark}
      />

      {/* Top problem area: web photo + © badge */}
      <g transform="translate(88, 118)">
        <rect width="1104" height="178" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.amber} strokeWidth="2.8" />
        {/* Nature photo mock */}
        <g transform="translate(26, 22)">
          <rect width="210" height="134" rx="14" fill="#BAE6FD" stroke={SD_COLORS.borderStrong} strokeWidth="2" />
          <circle cx="164" cy="40" r="18" fill="#FACC15" />
          <polygon points="18,120 74,56 122,102 152,72 194,120" fill="#059669" />
          <circle cx="32" cy="30" r="16" fill={SD_COLORS.red} />
          <text x="32" y="36" textAnchor="middle" fill={SD_COLORS.white} fontSize="18" fontWeight="900">
            ©
          </text>
        </g>

        <text x="268" y="64" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
          İnternette bulduğumuz her görseli istediğimiz gibi kullanabilir miyiz?
        </text>
        <text x="268" y="102" fill={SD_COLORS.textSecondary} fontSize="18" fontWeight="700">
          Bir eseri üreten kişinin üzerindeki manevi ve mali haklara telif hakkı denir.
        </text>
        <rect x="268" y="118" width="490" height="36" rx="18" fill={SD_COLORS.amberSoft} stroke={SD_COLORS.amber} strokeWidth="1.8" />
        <text x="513" y="142" textAnchor="middle" fill={SD_COLORS.amber} fontSize="15" fontWeight="800">
          ⚠ Kaynakça göstermek tek başına izin yerine geçmez!
        </text>
      </g>

      {/* Three license cards (constant opacity=1) */}
      <g transform="translate(88, 322)">
        {licenses.map((lic, i) => (
          <g key={lic.title} transform={`translate(${i * 380}, 0)`}>
            <rect width="344" height="178" rx="20" fill={lic.bg} stroke={lic.color} strokeWidth="2.8" />
            <circle cx="44" cy="46" r="24" fill={lic.color} />
            <text x="44" y="53" textAnchor="middle" fill={SD_COLORS.white} fontSize="17" fontWeight="900">
              {lic.icon}
            </text>
            <text x="82" y="52" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
              {lic.title}
            </text>
            <text x="24" y="102" fill={SD_COLORS.text} fontSize="18" fontWeight="700">
              {lic.desc}
            </text>
            <text x="24" y="132" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="600">
              {lic.note}
            </text>
            {showLicenses && (
              <rect x="24" y="148" width="124" height="6" rx="3" fill={lic.color} />
            )}
          </g>
        ))}
      </g>

      {/* Bibliography slide strip */}
      <g transform="translate(88, 524)">
        <rect width="1104" height="78" rx="18" fill={SD_COLORS.panel} stroke={showSources ? SD_COLORS.teal : SD_COLORS.borderStrong} strokeWidth="2.5" />
        <rect x="22" y="19" width="150" height="40" rx="12" fill={SD_COLORS.teal} />
        <text x="97" y="45" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          KAYNAKÇA
        </text>
        <text x="196" y="45" fill={SD_COLORS.text} fontSize="19" fontWeight="700">
          Yararlanılan bilgi ve görsellerin kaynak adreslerini son slaytta belirt.
        </text>
      </g>

      <BottomNote text="Emeğe saygı: Lisansı kontrol et, izin al ve kaynakçayı ekle." accent={SD_COLORS.tealDark} appear={1} />
    </svg>
  );
}

/** SAHNE 12 – Sunum Dosyası Hangi Formatla Kaydedilir? */
export function Scene12FileFormats(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const pdfCue = hasReachedCue(props, 'PDF formatını', 0.55);
  const backupT = easeInOutCubic(cueProgress(props, 'yedeğini almalıyız', 0.8, 0.98, 0.9));

  const formats = [
    {
      ext: '.PPTX',
      title: 'Düzenlenebilir Sunum',
      desc: 'Slayt, metin ve animasyonlar değiştirilebilir.',
      color: SD_COLORS.blue,
      bg: SD_COLORS.blueSoft,
      tag: 'Düzenlemek için',
    },
    {
      ext: '.ODP',
      title: 'Açık Belge Biçimi',
      desc: 'Açık kaynaklı ve düzenlenebilir sunum dosyası.',
      color: SD_COLORS.teal,
      bg: SD_COLORS.tealSoft,
      tag: 'Düzenlemek için',
    },
    {
      ext: '.PDF',
      title: 'Sabit Belge Görünümü',
      desc: 'Animasyonlar çalışmaz, görünüm bozulmadan açılır.',
      color: SD_COLORS.red,
      bg: SD_COLORS.redSoft,
      tag: 'Paylaşmak / Yazdırmak',
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="PPTX, ODP ve PDF dosya formatları">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Sunum Dosyası Hangi Formatla Kaydedilir?"
        subtitle="Amacına göre format seç, anlamlı isim ver ve yedeğini al"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      <AppWindow x={88} y={118} w={1104} h={492} title="Farklı Kaydet — Dosya Türü Seçimi" activeMenu="Dosya">
        {/* Three format cards */}
        <g transform="translate(34, 96)">
          {formats.map((f, i) => (
            <g key={f.ext} transform={`translate(${i * 352}, 0)`}>
              <rect width="328" height="232" rx="20" fill={f.bg} stroke={f.color} strokeWidth="3" />
              <rect x="20" y="20" width="110" height="40" rx="12" fill={f.color} />
              <text x="75" y="47" textAnchor="middle" fill={SD_COLORS.white} fontSize="20" fontWeight="900">
                {f.ext}
              </text>
              <text x="20" y="96" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
                {f.title}
              </text>
              <foreignObject x="20" y="112" width="288" height="60">
                <div style={{ color: SD_COLORS.textSecondary, fontSize: '16px', fontWeight: 600, lineHeight: 1.35, fontFamily: 'system-ui, sans-serif' }}>
                  {f.desc}
                </div>
              </foreignObject>
              <rect x="20" y="180" width="220" height="32" rx="16" fill={SD_COLORS.panel} stroke={f.color} strokeWidth="1.8" />
              <text x="130" y="201" textAnchor="middle" fill={f.color} fontSize="14" fontWeight="800">
                {f.tag}
              </text>
            </g>
          ))}
        </g>

        {/* Bottom row: Meaningful naming & backup flow */}
        <g transform="translate(34, 358)">
          <rect width="1036" height="106" rx="18" fill={SD_COLORS.panelAlt} stroke={SD_COLORS.borderStrong} strokeWidth="2" />
          <text x="24" y="34" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="800">
            DOSYA ADI VE YEDEKLEME
          </text>
          <rect x="24" y="48" width="330" height="42" rx="10" fill="#FFFFFF" stroke={SD_COLORS.blue} strokeWidth="2" />
          <text x="40" y="75" fill={SD_COLORS.text} fontSize="18" fontWeight="800">
            Cevre_Bilinci_Sunumu.{pdfCue ? 'pdf' : 'pptx'}
          </text>

          {/* Animated backup copy arrow */}
          <line x1="382" y1="69" x2="626" y2="69" stroke={SD_COLORS.teal} strokeWidth="4" strokeDasharray="8 6" />
          <polygon points="622,59 642,69 622,79" fill={SD_COLORS.teal} />
          <rect
            x={lerp(390, 560, backupT)}
            y="53"
            width="42"
            height="32"
            rx="6"
            fill={SD_COLORS.tealSoft}
            stroke={SD_COLORS.teal}
            strokeWidth="2"
          />

          <rect x="664" y="44" width="346" height="50" rx="12" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2" />
          <text x="837" y="75" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="17" fontWeight="800">
            ✓ Yedek Konum (Bulut / Harici Disk)
          </text>
        </g>

        <MouseCursor x={lerp(200, 820, backupT)} y={lerp(220, 415, backupT)} clicking={backupT > 0.2 && backupT < 0.7} />
      </AppWindow>

      <BottomNote text="Düzenlemek için PPTX/ODP  •  Sabit görünüm ve yazdırmak için PDF" accent={SD_COLORS.blue} appear={1} />
    </svg>
  );
}
