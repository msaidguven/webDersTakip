'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, hasReachedCue, lerp } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AppWindow,
  BottomNote,
  FootballIcon,
  MouseCursor,
  SD_COLORS,
  SlideHeader,
  SlideStageBg,
} from './shared';

/** SAHNE 5 – Tema ve Şablon Arasındaki Fark */
export function Scene05ThemeVsTemplate(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const themeT = easeInOutCubic(cueProgress(props, 'Tema ise', 0.35, 0.7, 1.0));
  const mixedColors = ['#FDE68A', '#FBCFE8', '#C7D2FE'];
  const unifiedBg = SD_COLORS.skySoft;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Tema ve şablon farkı">
      <SlideStageBg accent={SD_COLORS.purple} />
      <SlideHeader
        title="Tema ve Şablon Arasındaki Fark"
        subtitle="Şablon yerleşim düzenini, tema genel görünümü belirler"
        thumbnail={thumbnail}
        accent={SD_COLORS.purple}
      />

      {/* Left: Template (layout wireframe) */}
      <g transform="translate(88, 128)">
        <rect width="530" height="476" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.purple} strokeWidth="3" />
        <rect x="24" y="22" width="160" height="36" rx="18" fill={SD_COLORS.purple} />
        <text x="104" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
          ŞABLON
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
          Slaytın yerleşim düzeni
        </text>

        {/* Wireframe skeleton */}
        <g transform="translate(34, 122)">
          <rect width="462" height="270" rx="16" fill="#F8FAFC" stroke={SD_COLORS.purple} strokeWidth="2.5" strokeDasharray="8 6" />
          {/* Title area */}
          <rect x="24" y="22" width="414" height="50" rx="10" fill={SD_COLORS.purpleSoft} stroke={SD_COLORS.purple} strokeWidth="2" />
          <text x="231" y="54" textAnchor="middle" fill={SD_COLORS.purple} fontSize="19" fontWeight="800">
            Başlık Alanı
          </text>
          {/* Image area */}
          <rect x="24" y="90" width="196" height="156" rx="10" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="2" />
          <text x="122" y="176" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="18" fontWeight="800">
            Görsel Alanı
          </text>
          {/* Text area */}
          <rect x="242" y="90" width="196" height="156" rx="10" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2" />
          <text x="340" y="176" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="18" fontWeight="800">
            Metin Alanı
          </text>
        </g>

        <text x="265" y="438" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="17" fontWeight="700">
          Önceden hazırlanmış kutu ve yerleşim yapısı
        </text>
      </g>

      {/* Right: Theme (color & font unity across 3 slides) */}
      <g transform="translate(662, 128)">
        <rect width="530" height="476" rx="24" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="3" />
        <rect x="24" y="22" width="140" height="36" rx="18" fill={SD_COLORS.sky} />
        <text x="94" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="16" fontWeight="800">
          TEMA
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="24" fontWeight="800">
          Renk ve yazı tipi bütünlüğü
        </text>

        <g transform="translate(34, 128)">
          {[0, 1, 2].map((idx) => {
            const bg = themeT > 0.5 ? unifiedBg : mixedColors[idx];
            const border = themeT > 0.5 ? SD_COLORS.sky : '#94A3B8';
            return (
              <g key={idx} transform={`translate(${idx * 158}, 0)`}>
                <rect width="146" height="205" rx="14" fill={bg} stroke={border} strokeWidth="2.8" />
                <rect x="14" y="18" width="118" height="24" rx="6" fill={themeT > 0.5 ? SD_COLORS.sky : ['#EA580C', '#BE185D', '#4338CA'][idx]} />
                <rect x="14" y="60" width="118" height="10" rx="5" fill={SD_COLORS.textSecondary} fillOpacity="0.45" />
                <rect x="14" y="82" width="96" height="10" rx="5" fill={SD_COLORS.textSecondary} fillOpacity="0.3" />
                <rect x="14" y="114" width="118" height="66" rx="8" fill={SD_COLORS.white} fillOpacity="0.7" stroke={border} strokeWidth="1.5" />
                <text x="73" y="153" textAnchor="middle" fill={SD_COLORS.text} fontSize="13" fontWeight="800">
                  Slayt {idx + 1}
                </text>
              </g>
            );
          })}
        </g>

        <rect x="34" y="360" width="462" height="46" rx="14" fill={themeT > 0.5 ? SD_COLORS.tealSoft : SD_COLORS.amberSoft} stroke={themeT > 0.5 ? SD_COLORS.teal : SD_COLORS.amber} strokeWidth="2" />
        <text x="265" y="389" textAnchor="middle" fill={SD_COLORS.text} fontSize="17" fontWeight="800">
          {themeT > 0.5 ? '✓ Tek tema uygulandı: Görsel bütünlük sağlandı' : 'Rastgele renk ve yazı tipleri'}
        </text>
        <text x="265" y="438" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="17" fontWeight="700">
          Arka plan, başlık renkleri ve yazı tipleri uyumlu olur
        </text>
      </g>

      <BottomNote text="Şablon = Slayt düzeni  •  Tema = Genel görünüm" accent={SD_COLORS.purple} appear={1} />
    </svg>
  );
}

/** SAHNE 6 – Renk Karşıtlığı ve Okunaklı Metin */
export function Scene06ContrastAndText(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const spellFixed = hasReachedCue(props, 'yazım denetimi', 0.8);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Renk karşıtlığı ve okunaklı metin">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Renk Karşıtlığı ve Okunaklı Metin"
        subtitle="Kontrast, önerilen punto değerleri, yazı tipleri ve yazım denetimi"
        thumbnail={thumbnail}
        accent={SD_COLORS.sky}
      />

      {/* Top row: Contrast comparison */}
      <g transform="translate(88, 118)">
        {/* Low contrast slide */}
        <g>
          <rect width="530" height="176" rx="20" fill="#FEF08A" stroke={SD_COLORS.red} strokeWidth="3" />
          <text x="265" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="30" fontWeight="800">
            Çevre Kirliliği
          </text>
          <text x="265" y="114" textAnchor="middle" fill="#FFFBEB" fontSize="20" fontWeight="600">
            Açık sarı üzerinde beyaz yazı okunmuyor
          </text>
          <rect x="18" y="18" width="166" height="30" rx="15" fill={SD_COLORS.red} />
          <text x="101" y="39" textAnchor="middle" fill={SD_COLORS.white} fontSize="13" fontWeight="800">
            ✕ DÜŞÜK KARŞITLIK
          </text>
        </g>

        {/* High contrast slide */}
        <g transform="translate(574, 0)">
          <rect width="530" height="176" rx="20" fill="#1E3A5F" stroke={SD_COLORS.green} strokeWidth="3" />
          <text x="265" y="76" textAnchor="middle" fill="#FFFFFF" fontSize="32" fontWeight="800">
            Çevre Kirliliği
          </text>
          <text x="265" y="114" textAnchor="middle" fill="#F8FAFC" fontSize="20" fontWeight="600">
            Lacivert üzerinde beyaz yazı çok net
          </text>
          <rect x="18" y="18" width="176" height="30" rx="15" fill={SD_COLORS.green} />
          <text x="106" y="39" textAnchor="middle" fill={SD_COLORS.white} fontSize="13" fontWeight="800">
            ✓ YÜKSEK KARŞITLIK
          </text>
        </g>
      </g>

      {/* Bottom left: Recommended font sizes */}
      <g transform="translate(88, 326)">
        <rect width="530" height="270" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
        <text x="26" y="38" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
          Önerilen Yazı Boyutları
        </text>
        <rect x="24" y="56" width="482" height="58" rx="12" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="2" />
        <text x="42" y="96" fill={SD_COLORS.blueDark} fontSize="32" fontWeight="800">
          Başlık: 32 punto
        </text>

        <rect x="24" y="128" width="482" height="52" rx="12" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="2" />
        <text x="42" y="162" fill={SD_COLORS.tealDark} fontSize="24" fontWeight="700">
          İçerik: yaklaşık 24 punto
        </text>

        <rect x="24" y="194" width="482" height="48" rx="12" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="1.8" />
        <text x="42" y="223" fill={SD_COLORS.red} fontSize="12" fontWeight="700">
          Gereğinden küçük metinler sınıfın arka sıralarından okunamaz.
        </text>
      </g>

      {/* Bottom right: Font families + Textbox + Spellcheck */}
      <g transform="translate(662, 326)">
        <rect width="530" height="270" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
        <text x="26" y="38" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
          Okunaklı Yazı Tipleri (En fazla 2 çeşit)
        </text>

        <g transform="translate(24, 58)">
          {[
            { name: 'Arial', ff: 'Arial, sans-serif' },
            { name: 'Calibri', ff: 'Calibri, sans-serif' },
            { name: 'Verdana', ff: 'Verdana, sans-serif' },
            { name: 'Tahoma', ff: 'Tahoma, sans-serif' },
          ].map((f, i) => (
            <g key={f.name} transform={`translate(${(i % 2) * 246}, ${Math.floor(i / 2) * 52})`}>
              <rect width="234" height="42" rx="10" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="1.5" />
              <text x="117" y="28" textAnchor="middle" fill={SD_COLORS.text} fontSize="20" fontWeight="700" fontFamily={f.ff}>
                {f.name}
              </text>
            </g>
          ))}
        </g>

        {/* Simulated textbox & spellcheck */}
        <g transform="translate(24, 174)">
          <rect width="482" height="72" rx="12" fill="#FFFFFF" stroke={spellFixed ? SD_COLORS.green : SD_COLORS.amber} strokeWidth="2.2" strokeDasharray={spellFixed ? undefined : '6 4'} />
          <text x="20" y="32" fill={SD_COLORS.textSecondary} fontSize="14" fontWeight="700">
            Ekle → Metin Kutusu
          </text>
          <text x="20" y="57" fill={spellFixed ? SD_COLORS.green : SD_COLORS.red} fontSize="21" fontWeight="800">
            {spellFixed ? '✓ Çevremizi temiz tutalım.' : '✕ Çevrmizi temiz tutalım.'}
          </text>
          {!spellFixed && <line x1="42" y1="62" x2="132" y2="62" stroke={SD_COLORS.red} strokeWidth="2.5" strokeDasharray="4 3" />}
        </g>
      </g>

      <BottomNote text="Yüksek karşıtlık + uygun punto + en fazla 2 yazı tipi + yazım denetimi" accent={SD_COLORS.sky} appear={1} />
    </svg>
  );
}

/** SAHNE 7 – Görselleri Doğru Yerleştir */
export function Scene07MediaAndAlign(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const alignT = easeInOutCubic(cueProgress(props, 'Hizalama araçları', 0.56, 0.86, 1.0));

  const items = [
    { label: 'Fotoğraf', color: SD_COLORS.sky, messyX: 52, messyY: 32, cleanX: 38, cleanY: 34, w: 220, h: 120 },
    { label: 'Şekil', color: SD_COLORS.purple, messyX: 195, messyY: 90, cleanX: 292, cleanY: 34, w: 220, h: 120 },
    { label: 'Tablo', color: SD_COLORS.teal, messyX: 430, messyY: 42, cleanX: 546, cleanY: 34, w: 220, h: 120 },
    { label: 'Ses', color: SD_COLORS.amber, messyX: 110, messyY: 165, cleanX: 165, cleanY: 178, w: 220, h: 112 },
    { label: 'Video', color: SD_COLORS.red, messyX: 520, messyY: 155, cleanX: 419, cleanY: 178, w: 220, h: 112 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Çoklu ortam ögeleri ve hizalama">
      <SlideStageBg accent={SD_COLORS.teal} />
      <SlideHeader
        title="Görselleri Doğru Yerleştir"
        subtitle="Ekle menüsüyle çoklu ortam ögeleri ve hizalama kılavuzları"
        thumbnail={thumbnail}
        accent={SD_COLORS.teal}
      />

      <AppWindow x={210} y={118} w={860} h={495} title="Çevre Bilinci.pptx — Slayt Düzenleme" activeMenu="Ekle">
        {/* Slide canvas inside window */}
        <g transform="translate(28, 92)">
          <rect width="804" height="328" rx="14" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2" />

          {/* Alignment guide lines */}
          {alignT > 0.08 && (
            <g opacity={alignT * 0.75}>
              <line x1="38" y1="0" x2="38" y2="328" stroke={SD_COLORS.teal} strokeWidth="1.5" strokeDasharray="6 6" />
              <line x1="766" y1="0" x2="766" y2="328" stroke={SD_COLORS.teal} strokeWidth="1.5" strokeDasharray="6 6" />
              <line x1="0" y1="34" x2="804" y2="34" stroke={SD_COLORS.teal} strokeWidth="1.5" strokeDasharray="6 6" />
              <line x1="0" y1="178" x2="804" y2="178" stroke={SD_COLORS.teal} strokeWidth="1.5" strokeDasharray="6 6" />
            </g>
          )}

          {/* Multimedia cards moving from messy to aligned */}
          {items.map((item) => {
            const x = lerp(item.messyX, item.cleanX, alignT);
            const y = lerp(item.messyY, item.cleanY, alignT);
            return (
              <g key={item.label} transform={`translate(${x}, ${y})`}>
                <rect width={item.w} height={item.h} rx="14" fill={SD_COLORS.panel} stroke={item.color} strokeWidth="3" />
                <rect x="14" y="14" width="38" height="38" rx="10" fill={item.color} fillOpacity="0.16" stroke={item.color} strokeWidth="1.8" />
                {item.label === 'Fotoğraf' && <polygon points="22,44 33,28 44,44" fill={item.color} />}
                {item.label === 'Şekil' && <circle cx="33" cy="33" r="10" fill={item.color} />}
                {item.label === 'Tablo' && (
                  <g stroke={item.color} strokeWidth="2">
                    <rect x="22" y="22" width="22" height="22" fill="none" />
                    <line x1="33" y1="22" x2="33" y2="44" />
                    <line x1="22" y1="33" x2="44" y2="33" />
                  </g>
                )}
                {item.label === 'Ses' && <path d="M26,38 L31,38 L39,44 L39,22 L31,28 L26,28 Z" fill={item.color} />}
                {item.label === 'Video' && <polygon points="27,23 44,33 27,43" fill={item.color} />}
                <text x="64" y="40" fill={SD_COLORS.text} fontSize="20" fontWeight="800">
                  {item.label}
                </text>
                <rect x="16" y="68" width={item.w - 32} height="10" rx="5" fill={SD_COLORS.border} fillOpacity="0.55" />
                <rect x="16" y="88" width={item.w - 64} height="8" rx="4" fill={SD_COLORS.border} fillOpacity="0.35" />
              </g>
            );
          })}
        </g>

        {/* Bottom toolbar inside window */}
        <g transform="translate(28, 434)">
          <rect width="804" height="44" rx="12" fill={alignT > 0.6 ? SD_COLORS.tealSoft : SD_COLORS.amberSoft} stroke={alignT > 0.6 ? SD_COLORS.teal : SD_COLORS.amber} strokeWidth="2" />
          <text x="402" y="28" textAnchor="middle" fill={SD_COLORS.text} fontSize="17" fontWeight="800">
            {alignT > 0.6
              ? '✓ Hizala tamamlandı: Çakışma ve taşma yok, düzenli yerleşim'
              : '⚠ Dağınık ögeler üst üste biniyor ve yazıları kapatıyor'}
          </text>
        </g>
      </AppWindow>

      <BottomNote text="Şekillerle bilgileri gruplandır, tablolarla sayısal verileri düzenli göster." accent={SD_COLORS.teal} appear={1} />
    </svg>
  );
}

/** SAHNE 8 – En-Boy Oranı: Görseli Sündürme! */
export function Scene08AspectRatio(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const stretchT = easeInOutCubic(cueProgress(props, 'Yan kenardan', 0.25, 0.5, 1.0));
  const keepT = easeInOutCubic(cueProgress(props, 'Köşeden boyutlandırdığımızda', 0.55, 0.8, 1.0));
  const blurCue = hasReachedCue(props, 'bulanıklaşabileceğini', 0.82);

  const stretchedScaleX = lerp(1, 1.62, stretchT);
  const keepScale = lerp(0.84, 1.24, keepT);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="En-boy oranı koruma">
      <SlideStageBg accent={SD_COLORS.orange} />
      <SlideHeader
        title="En-Boy Oranı: Görseli Sündürme!"
        subtitle="Yan kenardan çekince şekil bozulur, köşe tutamacından oran korunur"
        thumbnail={thumbnail}
        accent={SD_COLORS.orange}
      />

      {/* Left card: Side handle distortion */}
      <g transform="translate(88, 128)">
        <rect width="530" height="474" rx="24" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect x="24" y="22" width="230" height="36" rx="18" fill={SD_COLORS.red} />
        <text x="139" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          ✕ KENAR TUTAMACI
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
          Görsel yatay sündürülür ve bozulur
        </text>

        {/* Bounding box + stretched ball */}
        <g transform="translate(265, 275)">
          <rect x={-70 * stretchedScaleX} y="-70" width={140 * stretchedScaleX} height="140" fill="none" stroke={SD_COLORS.red} strokeWidth="2.5" strokeDasharray="6 4" />
          <FootballIcon scaleX={stretchedScaleX} scaleY={1} />
          {/* Side handle highlight */}
          <rect x={70 * stretchedScaleX - 8} y="-12" width="16" height="24" rx="4" fill={SD_COLORS.red} />
          <MouseCursor x={70 * stretchedScaleX + 4} y={6} clicking={stretchT > 0.1 && stretchT < 0.9} />
        </g>

        <text x="265" y="432" textAnchor="middle" fill={SD_COLORS.red} fontSize="18" fontWeight="800">
          Yuvarlak top oval hâle geldi!
        </text>
      </g>

      {/* Right card: Corner handle proportional scaling */}
      <g transform="translate(662, 128)">
        <rect width="530" height="474" rx="24" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect x="24" y="22" width="230" height="36" rx="18" fill={SD_COLORS.green} />
        <text x="139" y="46" textAnchor="middle" fill={SD_COLORS.white} fontSize="15" fontWeight="800">
          ✓ KÖŞE TUTAMACI
        </text>
        <text x="24" y="92" fill={SD_COLORS.text} fontSize="22" fontWeight="800">
          Genişlik ve yükseklik aynı oranda artar
        </text>

        {/* Bounding box + proportional ball */}
        <g transform="translate(265, 275)">
          <rect x={-70 * keepScale} y={-70 * keepScale} width={140 * keepScale} height={140 * keepScale} fill="none" stroke={SD_COLORS.green} strokeWidth="2.5" strokeDasharray="6 4" />
          <FootballIcon scaleX={keepScale} scaleY={keepScale} blurred={false} />
          {/* Corner handle */}
          <circle cx={70 * keepScale} cy={70 * keepScale} r="10" fill={SD_COLORS.green} />
          <MouseCursor x={70 * keepScale + 4} y={70 * keepScale + 4} clicking={keepT > 0.1 && keepT < 0.9} />
        </g>

        <text x="265" y="432" textAnchor="middle" fill={SD_COLORS.green} fontSize="18" fontWeight="800">
          Doğal şekil ve en-boy oranı korundu!
        </text>
      </g>

      <BottomNote
        text={blurCue ? 'Düşük kaliteli fotoğrafları çok büyütürsen bulanıklaşabilir!' : 'Görselleri her zaman köşe tutamaçlarından büyütüp küçült.'}
        accent={blurCue ? SD_COLORS.amber : SD_COLORS.green}
        appear={1}
      />
    </svg>
  );
}
