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
  RecycleIcon,
  SD_COLORS,
  SlideHeader,
  SlideStageBg,
  TreeIllustration,
  useCueSfx,
} from './shared';

/* =========================================================================
 * SCENE 11 — En-Boy Oranı ve Boyutlandırma (Ağaç görseli dönüşümü)
 * ========================================================================= */
export function Scene11AspectRatio(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const stretchT = easeInOutCubic(cueProgress(props, 'Kenar tutamaçlarından', 0.16, 0.44, 1.0));
  const cornerT = easeInOutCubic(cueProgress(props, 'Köşe tutamaçlarını', 0.52, 0.84, 1.0));
  useCueSfx(cornerT > 0.2, isPlaying, 'pop', 0.24);

  const sideScaleX = Number(lerp(1, 1.56, stretchT).toFixed(2));
  const cornerScale = Number(lerp(0.86, 1.18, cornerT).toFixed(2));

  const cursorX = cornerT > 0.05 ? lerp(410, 1020, cornerT) : lerp(270, 445, stretchT);
  const cursorY = cornerT > 0.05 ? lerp(320, 420, cornerT) : 330;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="En-Boy Oranı ve Boyutlandırma">
      <SlideStageBg accent={SD_COLORS.orange} />
      <SlideHeader
        title="En-Boy Oranı ve Boyutlandırma"
        subtitle="Genişlik ve yükseklik dengesini korumak için köşe tutamacını kullan"
        thumbnail={thumbnail}
        accent={SD_COLORS.orange}
      />

      {/* LEFT: Side handle stretch */}
      <g transform="translate(80, 130)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.redSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.redSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.red} fontSize="20" fontWeight="900">
          ✕ Yan kenar: Şekil bozulur.
        </text>

        {/* Selection box */}
        <g transform="translate(265, 212)">
          <TreeIllustration scaleX={sideScaleX} scaleY={1} width={116} height={134} />
          <rect
            x={-58 * sideScaleX - 6}
            y={-73}
            width={116 * sideScaleX + 12}
            height={146}
            fill="none"
            stroke={SD_COLORS.red}
            strokeWidth="2.5"
            strokeDasharray="7 5"
          />
          {/* Right edge handle highlighted */}
          <rect x={58 * sideScaleX - 2} y="-8" width="16" height="16" rx="4" fill={SD_COLORS.red} stroke="#FFFFFF" strokeWidth="2" />
        </g>

        <text x="265" y="366" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16.5" fontWeight="700">
          Yatay sündürme görselin doğal hâlini bozar
        </text>
      </g>

      {/* RIGHT: Corner handle proportional */}
      <g transform="translate(670, 130)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.greenSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.greenSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.green} fontSize="20" fontWeight="900">
          ✓ Köşe: Oran korunur.
        </text>

        <g transform="translate(265, 212)">
          <TreeIllustration scaleX={cornerScale} scaleY={cornerScale} width={116} height={134} />
          <rect
            x={-58 * cornerScale - 6}
            y={-67 * cornerScale - 6}
            width={116 * cornerScale + 12}
            height={134 * cornerScale + 12}
            fill="none"
            stroke={SD_COLORS.green}
            strokeWidth="2.5"
            strokeDasharray="7 5"
          />
          {/* Four corner handles */}
          {[
            [-58 * cornerScale - 12, -67 * cornerScale - 12],
            [58 * cornerScale - 2, -67 * cornerScale - 12],
            [-58 * cornerScale - 12, 67 * cornerScale - 2],
            [58 * cornerScale - 2, 67 * cornerScale - 2],
          ].map(([hx, hy], idx) => (
            <rect
              key={idx}
              x={hx}
              y={hy}
              width="14"
              height="14"
              rx="4"
              fill={SD_COLORS.green}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
          ))}
        </g>

        <text x="265" y="366" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16.5" fontWeight="700">
          Genişlik ve yükseklik aynı oranda büyür
        </text>
      </g>

      <MouseCursor x={cursorX} y={cursorY} clicking={stretchT > 0.1 || cornerT > 0.1} />
      <KeyBadge text="Yan kenar: Şekil bozulur.  •  Köşe: Oran korunur." accent={SD_COLORS.green} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 12 — Geçiş ve Animasyon Farkı (Split-screen hareketli karşılaştırma)
 * ========================================================================= */
export function Scene12TransitionVsAnimation(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const transT = easeInOutCubic(cueProgress(props, 'Bir slayttan', 0.06, 0.42, 1.1));
  const animT = easeOutCubic(cueProgress(props, 'Slaytın içindeki', 0.44, 0.8, 1.0));
  useCueSfx(transT > 0.25, isPlaying, 'whoosh', 0.2);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Geçiş ve Animasyon Farkı">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Geçiş ve Animasyon Farkı"
        subtitle="Biri sayfalar arasında, diğeri sayfanın içindeki nesnelerde olur"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      {/* LEFT: GEÇİŞ = Slaytlar arası */}
      <g transform="translate(80, 130)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.blueSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.blueSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="20" fontWeight="900">
          GEÇİŞ = Slaytlar arası
        </text>

        <clipPath id="sd-trans-clip">
          <rect x="55" y="96" width="420" height="218" rx="14" />
        </clipPath>
        <rect x="55" y="96" width="420" height="218" rx="14" fill="#E2E8F0" stroke={SD_COLORS.borderStrong} strokeWidth="2" />
        <g clipPath="url(#sd-trans-clip)">
          {/* Slide 1 sliding left */}
          <g transform={`translate(${55 - transT * 420}, 96)`}>
            <rect width="420" height="218" fill="#0284C7" />
            <text x="210" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
              1. SLAYT
            </text>
            <text x="210" y="140" textAnchor="middle" fill="#E0F2FE" fontSize="18" fontWeight="700">
              Başlık Slaydı
            </text>
          </g>
          {/* Slide 2 entering */}
          <g transform={`translate(${475 - transT * 420}, 96)`}>
            <rect width="420" height="218" fill="#0D9488" />
            <text x="210" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="900">
              2. SLAYT
            </text>
            <text x="210" y="140" textAnchor="middle" fill="#CCFBF1" fontSize="18" fontWeight="700">
              Giriş Bölümü
            </text>
          </g>
        </g>

        <text x="265" y="362" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16.5" fontWeight="700">
          Bütün sayfa kayarak diğer slayta geçer
        </text>
      </g>

      {/* RIGHT: ANİMASYON = Nesne hareketi */}
      <g transform="translate(670, 130)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.purple} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.purpleSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.purpleSoft} />
        <text x="265" y="34" textAnchor="middle" fill="#5B21B6" fontSize="20" fontWeight="900">
          ANİMASYON = Nesne hareketi
        </text>

        <rect x="55" y="96" width="420" height="218" rx="14" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2" />
        <text x="86" y="142" fill={SD_COLORS.text} fontSize="22" fontWeight="900">
          Sabit Slayt
        </text>

        {/* Inside elements gently moving in */}
        <g transform={`translate(${86 + (1 - animT) * -22}, 168)`} opacity={0.35 + 0.65 * animT}>
          <rect width="184" height="36" rx="10" fill={SD_COLORS.purpleSoft} stroke={SD_COLORS.purple} strokeWidth="2" />
          <text x="92" y="24" textAnchor="middle" fill="#5B21B6" fontSize="14.5" fontWeight="800">
            Yazı animasyonu
          </text>
        </g>
        <g transform={`translate(${354}, ${212 + (1 - animT) * 20}) scale(0.76)`}>
          <TreeIllustration />
        </g>
        <g transform={`translate(${146}, ${252})`}>
          <RecycleIcon scale={0.9 + animT * 0.2} />
        </g>

        <text x="265" y="362" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="16.5" fontWeight="700">
          Slayt sabit kalır; içindeki öğeler hareket eder
        </text>
      </g>

      <KeyBadge text="GEÇİŞ = Slaytlar arası  •  ANİMASYON = Nesne hareketi" accent={SD_COLORS.blue} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 13 — Ölçülü Efekt Kullanımı (Doğru-yanlış karşılaştırması)
 * ========================================================================= */
export function Scene13BalancedEffects(props: PreviewSceneProps) {
  const { sceneTime, isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Sürekli hareket eden', fallbackProgress: 0.34 },
    { phrase: 'Efektleri süsleme', fallbackProgress: 0.62 },
  ]);
  useCueSfx(stage === 2, isPlaying, 'pop', 0.22);

  const shakeX = Number((Math.sin(sceneTime * 7.5) * 8).toFixed(2));
  const spinDeg = Number(((sceneTime * 45) % 360).toFixed(2));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Ölçülü Efekt Kullanımı">
      <SlideStageBg accent={SD_COLORS.red} />
      <SlideHeader
        title="Ölçülü Efekt Kullanımı"
        subtitle="Efektler süsleme değil, önemli bilgiyi vurgulamak içindir"
        thumbnail={thumbnail}
        accent={SD_COLORS.red}
      />

      {/* LEFT: Excessive effects */}
      <g transform="translate(80, 130)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.redSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.redSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.red} fontSize="20" fontWeight="900">
          ✕ Aşırı Efekt (Dikkat Dağıtır)
        </text>

        <rect x="52" y="88" width="426" height="236" rx="14" fill="#FFF1F2" stroke="#FDA4AF" strokeWidth="2" />
        <g transform={`translate(${265 + shakeX}, 152)`}>
          <rect x="-126" y="-22" width="252" height="44" rx="12" fill="#EF4444" />
          <text y="6" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="900">
            Zıplayan Başlık!
          </text>
        </g>
        <g transform={`translate(160, 250) rotate(${spinDeg})`}>
          <RecycleIcon scale={1.1} />
        </g>
        <g transform={`translate(${345 - shakeX}, 250)`}>
          <rect x="-78" y="-22" width="156" height="44" rx="12" fill="#F97316" />
          <text y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
            Dönen Kutu!
          </text>
        </g>

        <text x="265" y="366" textAnchor="middle" fill={SD_COLORS.red} fontSize="16.5" fontWeight="800">
          Her şey aynı anda hareket edince odak kaybolur
        </text>
      </g>

      {/* RIGHT: Calm & sequential */}
      <g transform="translate(670, 130)">
        <rect width="530" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.greenSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.greenSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.green} fontSize="20" fontWeight="900">
          ✓ Sade ve Sıralı Efekt
        </text>

        <rect x="52" y="88" width="426" height="236" rx="14" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2" />
        <text x="84" y="138" fill={SD_COLORS.text} fontSize="22" fontWeight="900">
          Çevreyi Koruma Adımları
        </text>
        {['1. Atıkları ayrıştır', '2. Ağaçları koru', '3. Doğayı temiz tut'].map((item, idx) => (
          <g key={item} transform={`translate(84, ${166 + idx * 46})`}>
            <rect
              width="362"
              height="36"
              rx="10"
              fill={stage >= idx ? SD_COLORS.greenSoft : SD_COLORS.panelAlt}
              stroke={stage >= idx ? SD_COLORS.green : SD_COLORS.border}
              strokeWidth="2"
            />
            <text x="16" y="24" fill={SD_COLORS.text} fontSize="16" fontWeight="800">
              {stage >= idx ? `✓ ${item}` : item}
            </text>
          </g>
        ))}

        <text x="265" y="366" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="16.5" fontWeight="800">
          Bilgiyi konuşma sırasıyla vurgular
        </text>
      </g>

      <KeyBadge text="Az efekt, daha güçlü anlatım." accent={SD_COLORS.green} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 14 — Telif Hakkı ve Dijital Etik (3 görsel seçeneği kararı)
 * ========================================================================= */
export function Scene14CopyrightAndEthics(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const checked = hasReachedCue(props, 'kullanım koşullarını', 0.42);
  const ccNote = hasReachedCue(props, 'Creative Commons', 0.62);
  useCueSfx(checked, isPlaying, 'pop', 0.22);

  const cards = [
    {
      title: 'Creative Commons',
      subtitle: 'Uygun lisanslı görsel',
      note: 'Şartlarını kontrol ederek kullan',
      badge: 'KOŞULLU İZİN',
      color: SD_COLORS.blue,
      soft: SD_COLORS.blueSoft,
      icon: 'CC',
    },
    {
      title: 'Kamu Malı / Kendi Fotoğrafın',
      subtitle: 'Serbest veya sana ait',
      note: 'Güvenle sunumda kullanılabilir',
      badge: 'UYGUN',
      color: SD_COLORS.green,
      soft: SD_COLORS.greenSoft,
      icon: '✓',
    },
    {
      title: 'Kaynağı Bilinmeyen',
      subtitle: 'İzinsiz rastgele görsel',
      note: 'Telif hakkı ihlali olabilir!',
      badge: 'KULLANMA',
      color: SD_COLORS.red,
      soft: SD_COLORS.redSoft,
      icon: '!',
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Telif Hakkı ve Dijital Etik">
      <SlideStageBg accent={SD_COLORS.tealDark} />
      <SlideHeader
        title="Telif Hakkı ve Dijital Etik"
        subtitle="İnternette gördüğümüz her görseli serbestçe kullanamayız"
        thumbnail={thumbnail}
        accent={SD_COLORS.tealDark}
      />

      {/* Three decision cards (all crisp opacity: 1) */}
      {cards.map((c, idx) => {
        const x = 80 + idx * 384;
        return (
          <g key={c.title} transform={`translate(${x}, 148)`}>
            <rect width="352" height="362" rx="22" fill={SD_COLORS.panel} stroke={c.color} strokeWidth="3" />
            <rect width="352" height="58" rx="22" fill={c.soft} />
            <rect x="0" y="34" width="352" height="24" fill={c.soft} />
            <text x="176" y="38" textAnchor="middle" fill={c.color} fontSize="18" fontWeight="900">
              {c.badge}
            </text>

            <g transform="translate(176, 152) scale(0.88)">
              <TreeIllustration />
            </g>

            {/* Small icon pill on corner */}
            <circle cx="290" cy="100" r="22" fill={c.color} />
            <text x="290" y="107" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
              {c.icon}
            </text>

            <text x="176" y="256" textAnchor="middle" fill={SD_COLORS.text} fontSize="19" fontWeight="900">
              {c.title}
            </text>
            <text x="176" y="284" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="700">
              {c.subtitle}
            </text>

            <rect x="24" y="302" width="304" height="40" rx="12" fill={c.soft} stroke={c.color} strokeWidth="1.5" />
            <text x="176" y="328" textAnchor="middle" fill={SD_COLORS.text} fontSize="14.5" fontWeight="800">
              {c.note}
            </text>
          </g>
        );
      })}

      <KeyBadge
        text={
          ccNote
            ? 'Creative Commons şartları değişebilir — her zaman kontrol et.'
            : 'Her görsel serbestçe kullanılamaz.'
        }
        accent={SD_COLORS.tealDark}
      />
    </svg>
  );
}

/* =========================================================================
 * SCENE 15 — Kaynakça Slaydı (Canlı slayt oluşturma)
 * ========================================================================= */
export function Scene15BibliographySlide(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'en son slayta', fallbackProgress: 0.34 },
    { phrase: 'emeğine saygı', fallbackProgress: 0.72 },
  ]);
  const lineDraw = easeOutCubic(cueProgress(props, 'Kaynak göstermek', 0.45, 0.85, 0.9));
  useCueSfx(stage === 2, isPlaying, 'pop', 0.22);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kaynakça Slaydı">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Kaynakça Slaydı"
        subtitle="Yararlandığımız bilgi ve görsellerin kaynağını son slaytta belirtiriz"
        thumbnail={thumbnail}
      />

      {/* Left: earlier slide image reference */}
      <g transform="translate(86, 178)">
        <rect width="268" height="284" rx="18" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2.5" />
        <text x="134" y="36" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="15" fontWeight="800">
          3. Slayttaki Görsel
        </text>
        <g transform="translate(134, 150) scale(1.02)">
          <TreeIllustration />
        </g>
        <text x="134" y="254" textAnchor="middle" fill={SD_COLORS.sky} fontSize="14.5" fontWeight="800">
          Örnek kaynak bilgisi →
        </text>
      </g>

      {/* Connector arrow */}
      <line
        x1="364"
        y1="320"
        x2={364 + 84 * lineDraw}
        y2="320"
        stroke={SD_COLORS.sky}
        strokeWidth="5"
        strokeDasharray="10 7"
      />

      {/* Right: Final Bibliography Slide inside AppWindow */}
      <AppWindow
        x={460}
        y={132}
        w={734}
        h={396}
        title="5. Slayt — Kaynakça"
        activeMenu="Giriş"
        accent={SD_COLORS.sky}
      >
        <rect x="34" y="88" width="666" height="280" rx="14" fill="#FFFFFF" stroke={SD_COLORS.sky} strokeWidth="2.5" />
        <text x="66" y="138" fill={SD_COLORS.text} fontSize="30" fontWeight="900">
          Kaynakça
        </text>
        <text x="234" y="135" fill={SD_COLORS.textMuted} fontSize="14" fontWeight="700">
          (Örnek kaynak bilgisi)
        </text>

        {[
          { label: 'Yararlanılan Kitap', val: 'Örnek Çevre Bilinci Ders Kitabı', color: SD_COLORS.blue },
          { label: 'İnternet Sayfası', val: 'Örnek eğitim kaynağı bağlantısı', color: SD_COLORS.teal },
          { label: 'Görsel Kaynağı', val: 'Örnek lisanslı ağaç görseli bilgisi', color: SD_COLORS.green },
        ].map((row, idx) => (
          <g key={row.label} transform={`translate(66, ${166 + idx * 62})`}>
            <rect width="602" height="48" rx="12" fill={SD_COLORS.panelAlt} stroke={row.color} strokeWidth="2" />
            <text x="18" y="30" fill={row.color} fontSize="15.5" fontWeight="900">
              {row.label}:
            </text>
            <text x="196" y="30" fill={SD_COLORS.text} fontSize="15.5" fontWeight="700">
              {row.val}
            </text>
          </g>
        ))}
      </AppWindow>

      <KeyBadge text="Kaynakça: Emeğe saygı. (İzin kontrolünün yanında eklenir.)" accent={SD_COLORS.sky} />
    </svg>
  );
}
