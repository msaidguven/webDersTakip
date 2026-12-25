'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AppWindow,
  KeyBadge,
  MouseCursor,
  SD_COLORS,
  SlideHeader,
  SlideStageBg,
  StudentCharacter,
  TreeIllustration,
  useCueSfx,
} from './shared';

/* =========================================================================
 * SCENE 06 — Doğru Tema ve Renk Kontrastı (Split-screen görsel deney)
 * ========================================================================= */
export function Scene06ColorContrast(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const highActive = hasReachedCue(props, 'Koyu lacivert', 0.45);
  const unity = hasReachedCue(props, 'aynı temayı', 0.76);
  useCueSfx(highActive, isPlaying, 'pop', 0.24);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Doğru Tema ve Renk Kontrastı">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Doğru Tema ve Renk Kontrastı"
        subtitle="Yazı ile arka plan arasında yeterli renk karşıtlığı olmalı"
        thumbnail={thumbnail}
      />

      {/* LEFT: Low contrast */}
      <g transform="translate(80, 126)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.redSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.redSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.red} fontSize="20" fontWeight="900">
          ✕ Düşük Karşıtlık (Zor Okunur)
        </text>

        <rect x="44" y="78" width="442" height="196" rx="16" fill="#FEF08A" stroke="#EAB308" strokeWidth="2.5" />
        <text x="265" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
          Çevremizi Koruyalım
        </text>
        <text x="265" y="200" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="700">
          Doğayı temiz tutmak görevimizdir.
        </text>

        <StudentCharacter x={140} y={322} scale={0.76} shirtColor="#EA580C" mood="squint" />
        <text x="330" y="330" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16.5" fontWeight="700">
          Açık sarı zemin + beyaz yazı
        </text>
        <text x="330" y="356" textAnchor="middle" fill={SD_COLORS.red} fontSize="16" fontWeight="800">
          Gözü yorar, zor okunur!
        </text>
      </g>

      {/* RIGHT: High contrast */}
      <g transform="translate(670, 126)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.greenSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.greenSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.green} fontSize="20" fontWeight="900">
          ✓ Yüksek Karşıtlık (Net Okunur)
        </text>

        <rect x="44" y="78" width="442" height="196" rx="16" fill="#0F172A" stroke={highActive ? '#10B981' : '#334155'} strokeWidth="2.5" />
        <text x="265" y="154" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
          Çevremizi Koruyalım
        </text>
        <text x="265" y="200" textAnchor="middle" fill="#E2E8F0" fontSize="20" fontWeight="700">
          Doğayı temiz tutmak görevimizdir.
        </text>

        {/* Three matching mini slides proving theme consistency */}
        <g transform="translate(56, 304)">
          {['Giriş', 'Gelişme', 'Özet'].map((lbl, i) => (
            <g key={lbl} transform={`translate(${i * 144}, 0)`}>
              <rect
                width="130"
                height="72"
                rx="10"
                fill="#0F172A"
                stroke={unity ? SD_COLORS.green : '#475569'}
                strokeWidth="2.5"
              />
              <rect x="14" y="16" width="80" height="8" rx="4" fill="#38BDF8" />
              <text x="65" y="52" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="700">
                {lbl}
              </text>
            </g>
          ))}
        </g>
      </g>

      <KeyBadge text="Yüksek karşıtlık, kolay okuma. • Aynı tema bütünlük sağlar." accent={SD_COLORS.green} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 07 — Metin Kutusu, Punto ve Yazı Tipi (Canlı tasarım simülasyonu)
 * ========================================================================= */
export function Scene07TextBoxAndFonts(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Başlıklar en az', fallbackProgress: 0.28 },
    { phrase: 'içerik metinleri', fallbackProgress: 0.48 },
    { phrase: 'en fazla iki farklı', fallbackProgress: 0.72 },
  ]);
  const titleSizeT = easeOutCubic(cueProgress(props, '32 punto', 0.28, 0.46, 0.8));
  const bodySizeT = easeOutCubic(cueProgress(props, '24 punto', 0.48, 0.66, 0.8));
  useCueSfx(stage >= 1, isPlaying, 'pop', 0.22);

  const cursorX = stage === 0 ? 290 : stage === 1 ? 560 : 720;
  const cursorY = stage === 0 ? 176 : stage === 1 ? 266 : 365;
  const headingPx = Number(lerp(20, 32, titleSizeT).toFixed(1));
  const bodyPx = Number(lerp(16, 22, bodySizeT).toFixed(1));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Metin Kutusu, Punto ve Yazı Tipi">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Metin Kutusu, Punto ve Yazı Tipi"
        subtitle="Önerilen ölçülerle uzaktan rahat okunan slaytlar"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      <AppWindow
        x={96}
        y={116}
        w={800}
        h={426}
        activeMenu="Ekle"
        title="Sunum Stüdyosu — Başlık Slaydı"
        accent={SD_COLORS.blue}
      >
        {/* Ribbon toolbar */}
        <rect x="0" y="68" width="800" height="46" fill="#F1F5F9" />
        <rect
          x="166"
          y="76"
          width="142"
          height="30"
          rx="8"
          fill={stage === 0 ? SD_COLORS.blue : '#FFFFFF'}
          stroke={SD_COLORS.blue}
          strokeWidth="2"
        />
        <text
          x="237"
          y="96"
          textAnchor="middle"
          fill={stage === 0 ? '#FFFFFF' : SD_COLORS.blueDark}
          fontSize="13.5"
          fontWeight="800"
        >
          [T] Metin Kutusu
        </text>
        <text x="390" y="96" fill={SD_COLORS.textSecondary} fontSize="13.5" fontWeight="700">
          Başlık: Arial {Math.round(headingPx)} pt
        </text>
        <text x="580" y="96" fill={SD_COLORS.textSecondary} fontSize="13.5" fontWeight="700">
          İçerik: Verdana {stage >= 2 ? 24 : 18} pt
        </text>

        {/* Live Slide Canvas */}
        <rect x="34" y="132" width="732" height="270" rx="14" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2" />

        {/* Heading text box */}
        <rect x="66" y="158" width="668" height="72" rx="10" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2" strokeDasharray={stage === 0 ? '7 5' : 'none'} />
        <text x="90" y="206" fill={SD_COLORS.text} fontSize={headingPx} fontWeight="900" fontFamily="Arial, sans-serif">
          Çevremizi Koruyalım
        </text>

        {/* Body text box */}
        <rect x="66" y="248" width="668" height="128" rx="10" fill="#F8FAFC" stroke={SD_COLORS.teal} strokeWidth="2" />
        <text x="90" y="286" fill={SD_COLORS.textSecondary} fontSize={bodyPx} fontWeight="700" fontFamily="Verdana, sans-serif">
          • Doğayı temiz tutalım.
        </text>
        <text x="90" y="320" fill={SD_COLORS.textSecondary} fontSize={bodyPx} fontWeight="700" fontFamily="Verdana, sans-serif">
          • Atıkları ayrıştıralım.
        </text>
        <text x="90" y="354" fill={SD_COLORS.textSecondary} fontSize={bodyPx} fontWeight="700" fontFamily="Verdana, sans-serif">
          • Ağaçları koruyalım.
        </text>
      </AppWindow>

      {/* Right info rules column */}
      <g transform="translate(926, 134)">
        <rect width="268" height="114" rx="18" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="2.5" />
        <text x="22" y="38" fill={SD_COLORS.blueDark} fontSize="16" fontWeight="900">
          Başlık (Önerilen)
        </text>
        <text x="22" y="84" fill={SD_COLORS.text} fontSize="34" fontWeight="900">
          ≥ 32 pt
        </text>

        <rect y="132" width="268" height="114" rx="18" fill={SD_COLORS.panel} stroke={SD_COLORS.teal} strokeWidth="2.5" />
        <text x="22" y="170" fill={SD_COLORS.tealDark} fontSize="16" fontWeight="900">
          İçerik (Önerilen)
        </text>
        <text x="22" y="216" fill={SD_COLORS.text} fontSize="34" fontWeight="900">
          ~ 24 pt
        </text>

        <rect y="264" width="268" height="122" rx="18" fill={SD_COLORS.panel} stroke={SD_COLORS.purple} strokeWidth="2.5" />
        <text x="22" y="302" fill="#5B21B6" fontSize="16" fontWeight="900">
          Yazı Tipi Sınırı
        </text>
        <text x="22" y="340" fill={SD_COLORS.text} fontSize="24" fontWeight="900">
          En fazla 2 farklı
        </text>
        <text x="22" y="368" fill={SD_COLORS.textSecondary} fontSize="14.5" fontWeight="700">
          Örn: Arial + Verdana
        </text>
      </g>

      <MouseCursor x={cursorX} y={cursorY} clicking={stage === 0} />
      <KeyBadge text="Başlık: En az 32 punto  •  İçerik: ~24 punto  •  En fazla 2 yazı tipi" accent={SD_COLORS.blue} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 08 — Yazım Denetimi (Canlı belge düzeltme simülasyonu)
 * ========================================================================= */
export function Scene08SpellCheck(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const fixed = hasReachedCue(props, 'fark edebiliriz', 0.44);
  const eyeCheck = hasReachedCue(props, 'kendimiz de dikkatlice', 0.72);
  useCueSfx(fixed, isPlaying, 'pop', 0.24);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yazım Denetimi">
      <SlideStageBg accent={SD_COLORS.green} />
      <SlideHeader
        title="Yazım Denetimi"
        subtitle="Otomatik denetim yardımcı olur; son kontrolü gözümüzle yaparız"
        thumbnail={thumbnail}
        accent={SD_COLORS.green}
      />

      <AppWindow
        x={140}
        y={130}
        w={1000}
        h={388}
        title="Yazım ve Türkçe Karakter Kontrolü"
        activeMenu="Giriş"
        accent={SD_COLORS.green}
      >
        <rect x="44" y="106" width="912" height="172" rx="16" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />

        {!fixed ? (
          <g transform="translate(500, 206)" textAnchor="middle">
            <text fontSize="38" fontWeight="800" fill={SD_COLORS.text}>
              <tspan fill={SD_COLORS.red} textDecoration="underline">Dogayı</tspan>
              {' korumak hepimizin '}
              <tspan fill={SD_COLORS.red} textDecoration="underline">gorevidir.</tspan>
            </text>
          </g>
        ) : (
          <g transform="translate(500, 206)" textAnchor="middle">
            <text fontSize="38" fontWeight="800" fill={SD_COLORS.text}>
              <tspan fill={SD_COLORS.green}>Doğayı</tspan>
              {' korumak hepimizin '}
              <tspan fill={SD_COLORS.green}>görevidir.</tspan>
            </text>
          </g>
        )}

        {/* Two bottom status pills inside app window */}
        <g transform="translate(44, 304)">
          <rect width="440" height="62" rx="14" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="2" />
          <text x="220" y="38" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="800">
            {fixed ? '✓ Yazım denetimi uygulandı' : '1. Yazım hatalarını bul'}
          </text>
        </g>
        <g transform="translate(516, 304)">
          <rect
            width="440"
            height="62"
            rx="14"
            fill={eyeCheck ? SD_COLORS.blueSoft : SD_COLORS.panelAlt}
            stroke={SD_COLORS.blue}
            strokeWidth="2"
          />
          <text x="220" y="38" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="18" fontWeight="800">
            {eyeCheck ? '✓ Gözle son kontrol tamam' : '2. Kendin tekrar oku'}
          </text>
        </g>
      </AppWindow>

      <KeyBadge text="Kontrol et, düzelt, tekrar oku." accent={SD_COLORS.green} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 09 — Görsel ve Çoklu Ortam Kullanımı (Sıralı, temiz tek odak)
 * ========================================================================= */
export function Scene09Multimedia(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'şekiller bilgileri', fallbackProgress: 0.36 },
    { phrase: 'tablolar ise', fallbackProgress: 0.6 },
    { phrase: 'ses ve videolardan', fallbackProgress: 0.8 },
  ]);
  useCueSfx(stage >= 1, isPlaying, 'pop', 0.22, 1 + stage * 0.08);

  const tabs = [
    { label: 'Fotoğraf', color: '#059669' },
    { label: 'Şekil', color: '#2563EB' },
    { label: 'Tablo', color: '#7C3AED' },
    { label: 'Ses & Video', color: '#EA580C' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Görsel ve Çoklu Ortam Kullanımı">
      <SlideStageBg accent={SD_COLORS.teal} />
      <SlideHeader
        title="Görsel ve Çoklu Ortam Kullanımı"
        subtitle="Her öğe konuyu daha kolay anlamamıza yardımcı olur"
        thumbnail={thumbnail}
        accent={SD_COLORS.teal}
      />

      {/* Top category selector chips (all opaque) */}
      <g transform="translate(170, 122)">
        {tabs.map((t, i) => {
          const isActive = stage === i;
          return (
            <g key={t.label} transform={`translate(${i * 242}, 0)`}>
              <rect
                width="214"
                height="48"
                rx="24"
                fill={isActive ? t.color : SD_COLORS.panel}
                stroke={t.color}
                strokeWidth="2.5"
              />
              <text
                x="107"
                y="31"
                textAnchor="middle"
                fill={isActive ? '#FFFFFF' : SD_COLORS.text}
                fontSize="17"
                fontWeight="800"
              >
                {t.label}
              </text>
            </g>
          );
        })}
      </g>

      <AppWindow
        x={170}
        y={190}
        w={940}
        h={356}
        activeMenu="Ekle"
        title="Sunum Stüdyosu — Çoklu Ortam Ekle"
        accent={SD_COLORS.teal}
      >
        <rect x="34" y="88" width="872" height="244" rx="14" fill="#FFFFFF" stroke={SD_COLORS.border} strokeWidth="2" />

        {stage === 0 && (
          <g transform="translate(470, 208)">
            <g transform="translate(-140, 0)">
              <TreeIllustration width={130} height={140} />
            </g>
            <text x="120" y="-12" textAnchor="middle" fill={SD_COLORS.text} fontSize="24" fontWeight="900">
              Fotoğraf
            </text>
            <text x="120" y="22" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="18" fontWeight="600">
              Konuyu somut ve anlaşılır kılar
            </text>
          </g>
        )}

        {stage === 1 && (
          <g transform="translate(470, 208)">
            <g transform="translate(-260, -40)">
              <rect width="150" height="80" rx="14" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2.5" />
              <text x="75" y="47" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="18" fontWeight="800">
                Topla
              </text>
            </g>
            <text x="-82" y="8" textAnchor="middle" fill={SD_COLORS.blue} fontSize="30" fontWeight="900">
              →
            </text>
            <g transform="translate(-52, -40)">
              <rect width="150" height="80" rx="14" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2.5" />
              <text x="75" y="47" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="800">
                Ayrıştır
              </text>
            </g>
            <text x="126" y="8" textAnchor="middle" fill={SD_COLORS.teal} fontSize="30" fontWeight="900">
              →
            </text>
            <g transform="translate(156, -40)">
              <rect width="150" height="80" rx="14" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="2.5" />
              <text x="75" y="47" textAnchor="middle" fill={SD_COLORS.green} fontSize="18" fontWeight="800">
                Dönüştür
              </text>
            </g>
          </g>
        )}

        {stage === 2 && (
          <g transform="translate(220, 128)">
            <rect width="500" height="164" rx="12" fill="#FFFFFF" stroke={SD_COLORS.purple} strokeWidth="2.5" />
            <rect width="500" height="44" rx="12" fill={SD_COLORS.purple} />
            <rect x="0" y="28" width="500" height="16" fill={SD_COLORS.purple} />
            <text x="125" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
              Atık Türü (Örnek)
            </text>
            <text x="375" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">
              Kutu Rengi
            </text>
            {[
              ['Kâğıt', 'Mavi'],
              ['Plastik', 'Sarı'],
              ['Cam', 'Yeşil'],
            ].map(([a, b], idx) => (
              <g key={a} transform={`translate(0, ${44 + idx * 40})`}>
                <line x1="0" y1="0" x2="500" y2="0" stroke="#E2E8F0" strokeWidth="1.5" />
                <text x="125" y="27" textAnchor="middle" fill={SD_COLORS.text} fontSize="16" fontWeight="700">
                  {a}
                </text>
                <text x="375" y="27" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="700">
                  {b}
                </text>
              </g>
            ))}
          </g>
        )}

        {stage >= 3 && (
          <g transform="translate(470, 210)">
            <g transform="translate(-140, 0)">
              <circle r="54" fill={SD_COLORS.orangeSoft} stroke={SD_COLORS.orange} strokeWidth="3" />
              <text y="12" textAnchor="middle" fill={SD_COLORS.orange} fontSize="42" fontWeight="900">
                ♪
              </text>
              <text y="82" textAnchor="middle" fill={SD_COLORS.text} fontSize="17" fontWeight="800">
                Ses Ekle
              </text>
            </g>
            <g transform="translate(140, 0)">
              <circle r="54" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="3" />
              <polygon points="-14,-20 26,0 -14,20" fill={SD_COLORS.sky} />
              <text y="82" textAnchor="middle" fill={SD_COLORS.text} fontSize="17" fontWeight="800">
                Video Ekle
              </text>
            </g>
          </g>
        )}
      </AppWindow>

      <KeyBadge text="Görsel, şekil, tablo ve medya." accent={SD_COLORS.teal} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 10 — Hizalama ve Düzen (Önce-sonra dönüşüm animasyonu)
 * ========================================================================= */
export function Scene10AlignmentAndLayout(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const alignT = easeInOutCubic(cueProgress(props, 'Hizalama araçları', 0.35, 0.78, 1.2));
  useCueSfx(alignT > 0.25, isPlaying, 'whoosh', 0.2);

  const imgX = lerp(520, 628, alignT);
  const imgY = lerp(176, 152, alignT);
  const boxX = lerp(136, 94, alignT);
  const boxY = lerp(240, 152, alignT);
  const titleY = lerp(110, 96, alignT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Hizalama ve Düzen">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Hizalama ve Düzen"
        subtitle="Öğeler kenardan taşmamalı ve yazıları kapatmamalı"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      <AppWindow
        x={180}
        y={122}
        w={920}
        h={418}
        title={alignT > 0.5 ? 'Hizalama Kılavuzları Açık — Düzenli Slayt' : 'Dağınık Yerleşim'}
        accent={SD_COLORS.blue}
      >
        <rect x="44" y="80" width="832" height="316" rx="14" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />

        {/* Alignment guide lines */}
        {alignT > 0.15 && (
          <g opacity={alignT}>
            <line x1="94" y1="80" x2="94" y2="396" stroke="#0EA5E9" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="44" y1="152" x2="876" y2="152" stroke="#0EA5E9" strokeWidth="1.5" strokeDasharray="6 6" />
            <line x1="826" y1="80" x2="826" y2="396" stroke="#0EA5E9" strokeWidth="1.5" strokeDasharray="6 6" />
          </g>
        )}

        {/* Title bar */}
        <text x="94" y={titleY + 26} fill={SD_COLORS.text} fontSize="28" fontWeight="900">
          Atık Ayrıştırma Adımları
        </text>

        {/* Text box */}
        <g transform={`translate(${boxX}, ${boxY})`}>
          <rect width="460" height="202" rx="14" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2.5" />
          <text x="26" y="48" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
            • Kâğıt ve plastikleri ayır.
          </text>
          <text x="26" y="92" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
            • Camları güvenli kutuya bırak.
          </text>
          <text x="26" y="136" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
            • Doğayı temiz tut.
          </text>
        </g>

        {/* Image that starts overlapping / overflowing then snaps inside */}
        <g transform={`translate(${imgX}, ${imgY})`}>
          <rect width="198" height="202" rx="14" fill="#F0FDF4" stroke={alignT > 0.6 ? SD_COLORS.green : SD_COLORS.red} strokeWidth="2.5" />
          <g transform="translate(99, 101) scale(1.12)">
            <TreeIllustration width={116} height={128} />
          </g>
        </g>
      </AppWindow>

      <KeyBadge text="Dengeli yerleşim, temiz tasarım." accent={SD_COLORS.blue} />
    </svg>
  );
}
