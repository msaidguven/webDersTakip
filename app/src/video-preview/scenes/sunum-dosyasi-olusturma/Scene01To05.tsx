'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeInOutCubic,
  easeOutBack,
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
  StudentCharacter,
  TreeIllustration,
  useCueSfx,
} from './shared';

/* =========================================================================
 * SCENE 01 — Kötü Sunum Problemi (Tam ekran problem canlandırması + donma)
 * ========================================================================= */
export function Scene01BadPresentation(props: PreviewSceneProps) {
  const { sceneTime, isPlaying, thumbnail } = props;
  const frozen = hasReachedCue(props, 'Peki, bu karışıklığı', 0.72);
  const notJustText = hasReachedCue(props, 'yalnızca slaytlara', 0.45);
  useCueSfx(frozen, isPlaying, 'pop', 0.25);

  const chaosT = frozen ? 1 : sceneTime;
  const wobbleX = Number((Math.sin(chaosT * 4.2) * (frozen ? 0 : 14)).toFixed(2));
  const wobbleY = Number((Math.cos(chaosT * 3.5) * (frozen ? 0 : 8)).toFixed(2));
  const blink = frozen ? 0 : Math.floor(chaosT * 2.2) % 3;
  const badBg = blink === 0 ? '#FEF08A' : blink === 1 ? '#FBCFE8' : '#BBF7D0';
  const freezeAppear = frozen ? 1 : 0;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kötü Sunum Problemi">
      <SlideStageBg accent={SD_COLORS.amber} />
      <SlideHeader
        title="Bu Sunumda Neler Yanlış?"
        subtitle="Tasarım ve planlama olmadan hazırlanan bir slayt"
        thumbnail={thumbnail}
        accent={SD_COLORS.amber}
      />

      {/* Bad app window */}
      <AppWindow x={150} y={118} w={760} h={420} title="sunum-son-son2 (karmaşık)" accent={SD_COLORS.amber}>
        <rect x="24" y="84" width="712" height="314" rx="10" fill={badBg} stroke="#EF4444" strokeWidth="3" />

        {/* Overlapping mismatched titles */}
        <g transform={`translate(${120 + wobbleX}, ${142 + wobbleY})`}>
          <text fill="#DC2626" fontSize="34" fontWeight="900" fontFamily="Georgia, serif">
            Çevremiz!!!
          </text>
        </g>
        <g transform={`translate(${185 - wobbleX * 0.7}, ${160 - wobbleY})`}>
          <text fill="#7C3AED" fontSize="22" fontWeight="700" fontFamily="Courier New, monospace">
            çok uzun başlık ve rastgele yazı
          </text>
        </g>

        {/* Tiny unreadable text block */}
        <g transform="translate(46, 206)">
          <rect width="340" height="106" rx="8" fill="#FFFFFF" fillOpacity="0.65" stroke="#0EA5E9" strokeWidth="2" />
          <text x="12" y="24" fill="#334155" fontSize="11">
            Çevremizi korumak için çok dikkatli olmalıyız çünkü doğa bize
          </text>
          <text x="12" y="40" fill="#EA580C" fontSize="12" fontWeight="700">
            HER ŞEYİ VERİR ve bu metin çok küçük olduğu için
          </text>
          <text x="12" y="56" fill="#16A34A" fontSize="10">
            arka sıralardan okunması neredeyse imkânsızdır...
          </text>
          <text x="12" y="76" fill="#DB2777" fontSize="15" fontWeight="900">
            ÇÖP ATMA! AĞAÇ DİK! GERİ DÖNÜŞTÜR!
          </text>
        </g>

        {/* Overflowing tree image outside right border */}
        <g transform={`translate(${668 + wobbleX * 0.5}, ${248 + wobbleY}) scale(1.25)`}>
          <TreeIllustration width={104} height={116} />
        </g>

        {/* Chaotic bouncing badge */}
        <g transform={`translate(${458 + Number((Math.sin(chaosT * 5) * (frozen ? 0 : 18)).toFixed(2))}, ${322})`}>
          <rect x="-78" y="-22" width="156" height="44" rx="10" fill="#F97316" stroke="#7C2D12" strokeWidth="2" />
          <text y="6" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
            ZIPLAYAN!
          </text>
        </g>

        {/* Problem callout tags after cue */}
        {notJustText && (
          <g>
            <rect x="44" y="330" width="210" height="36" rx="18" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="2" />
            <text x="149" y="354" textAnchor="middle" fill={SD_COLORS.red} fontSize="14" fontWeight="800">
              Uyumsuz renk ve yazı
            </text>
            <rect x="526" y="102" width="194" height="36" rx="18" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="2" />
            <text x="623" y="126" textAnchor="middle" fill={SD_COLORS.red} fontSize="14" fontWeight="800">
              Slayttan taşan görsel
            </text>
          </g>
        )}

        {/* Freeze overlay badge */}
        {frozen && (
          <g transform="translate(380, 244)">
            <rect x="-215" y="-38" width="430" height="76" rx="20" fill="#0F172A" fillOpacity="0.92" stroke="#FBBF24" strokeWidth="3" />
            <text y="-6" textAnchor="middle" fill="#FDE68A" fontSize="16" fontWeight="800">
              GÖRÜNTÜ DURDURULDU
            </text>
            <text y="20" textAnchor="middle" fill="#FFFFFF" fontSize="22" fontWeight="900">
              Bu karışıklığı nasıl düzeltiriz?
            </text>
          </g>
        )}
      </AppWindow>

      {/* Confused student on the right */}
      <StudentCharacter
        x={1068}
        y={330}
        scale={1.45}
        shirtColor="#0284C7"
        mood={frozen ? 'focused' : 'confused'}
      />
      <rect x="970" y="482" width="196" height="44" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2" />
      <text x="1068" y="510" textAnchor="middle" fill={SD_COLORS.text} fontSize="15" fontWeight="800">
        {frozen ? 'Birlikte düzeltelim!' : 'Nereden başlamalı?'}
      </text>

      <KeyBadge
        text="İyi bir sunum yalnızca yazı ve resim eklemek değildir."
        accent={SD_COLORS.amber}
        appear={freezeAppear > 0 ? 1 : notJustText ? 1 : 0.9}
      />
    </svg>
  );
}

/* =========================================================================
 * SCENE 02 — Sunum ve Sunum Dosyası (Split-screen kavramsal karşılaştırma)
 * ========================================================================= */
export function Scene02PresentationVsFile(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'bilgisayarda kayıtlı', fallbackProgress: 0.36 },
    { phrase: 'Yani sunum', fallbackProgress: 0.68 },
  ]);
  const slideSwitch = cueProgress(props, 'slayt ve görsellerin', 0.14, 0.34, 1.4);
  const linkProgress = cueProgress(props, 'Yani sunum', 0.68, 0.92, 0.9);
  useCueSfx(stage === 2, isPlaying, 'pop', 0.24);

  const activeMiniSlide = slideSwitch < 0.5 ? 0 : 1;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sunum ve Sunum Dosyası">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Sunum ve Sunum Dosyası"
        subtitle="İki kavram birbiriyle bağlantılıdır ama aynı şey değildir"
        thumbnail={thumbnail}
      />

      {/* LEFT CARD: Sunum = Anlatım */}
      <g transform="translate(86, 130)">
        <rect width="500" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="3" />
        <rect width="500" height="58" rx="22" fill={SD_COLORS.skySoft} />
        <rect x="0" y="36" width="500" height="22" fill={SD_COLORS.skySoft} />
        <text x="250" y="38" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="22" fontWeight="900">
          SUNUM = Anlatım
        </text>

        {/* Classroom board */}
        <rect x="190" y="96" width="268" height="176" rx="14" fill="#FFFFFF" stroke={SD_COLORS.sky} strokeWidth="2.5" />
        <rect x="206" y="114" width="236" height="26" rx="6" fill={activeMiniSlide === 0 ? '#0284C7' : '#059669'} />
        <text x="324" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="14" fontWeight="800">
          {activeMiniSlide === 0 ? 'Çevremizi Koruyalım' : 'Geri Dönüşüm'}
        </text>
        {activeMiniSlide === 0 ? (
          <g transform="translate(324, 206) scale(0.55)">
            <TreeIllustration />
          </g>
        ) : (
          <RecycleIcon x={324} y={206} scale={1.4} />
        )}

        <StudentCharacter x={108} y={214} scale={1.08} shirtColor="#0284C7" mood="happy" pointing />

        <rect x="44" y="328" width="412" height="50" rx="14" fill={SD_COLORS.skySoft} stroke={SD_COLORS.sky} strokeWidth="1.8" />
        <text x="250" y="359" textAnchor="middle" fill={SD_COLORS.text} fontSize="16.5" fontWeight="700">
          Sınıfta arkadaşlarına anlatım süreci
        </text>
      </g>

      {/* Connector bridge */}
      <g transform="translate(640, 330)">
        <line
          x1="-52"
          y1="0"
          x2={-52 + 104 * easeOutCubic(linkProgress)}
          y2="0"
          stroke={SD_COLORS.teal}
          strokeWidth="5"
          strokeDasharray="10 8"
        />
        <circle r="24" fill={SD_COLORS.white} stroke={SD_COLORS.teal} strokeWidth="3" />
        <text y="7" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="22" fontWeight="900">
          ≠
        </text>
      </g>

      {/* RIGHT CARD: Sunum Dosyası = Dijital Belge */}
      <g transform="translate(694, 130)">
        <rect width="500" height="404" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.teal} strokeWidth="3" />
        <rect width="500" height="58" rx="22" fill={SD_COLORS.tealSoft} />
        <rect x="0" y="36" width="500" height="22" fill={SD_COLORS.tealSoft} />
        <text x="250" y="38" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="22" fontWeight="900">
          SUNUM DOSYASI = Dijital belge
        </text>

        {/* File folder card */}
        <g transform="translate(150, 96)">
          <rect width="200" height="176" rx="16" fill="#FFFFFF" stroke={SD_COLORS.teal} strokeWidth="2.5" />
          <rect x="0" y="0" width="200" height="42" rx="16" fill={SD_COLORS.teal} />
          <rect x="0" y="24" width="200" height="18" fill={SD_COLORS.teal} />
          <text x="100" y="28" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="900">
            .PPTX / .ODP
          </text>
          {/* Mini slide rows inside file */}
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(24, ${58 + i * 34})`}>
              <rect width="152" height="24" rx="6" fill={SD_COLORS.panelAlt} stroke={SD_COLORS.border} strokeWidth="1.5" />
              <circle cx="14" cy="12" r="5" fill={SD_COLORS.teal} />
              <rect x="26" y="8" width="96" height="8" rx="4" fill={SD_COLORS.borderStrong} />
            </g>
          ))}
        </g>

        <rect x="78" y="286" width="344" height="28" rx="10" fill="#E2E8F0" />
        <text x="250" y="305" textAnchor="middle" fill={SD_COLORS.text} fontSize="13.5" fontWeight="700">
          cevremizi-koruyalim.pptx
        </text>

        <rect x="44" y="328" width="412" height="50" rx="14" fill={SD_COLORS.tealSoft} stroke={SD_COLORS.teal} strokeWidth="1.8" />
        <text x="250" y="359" textAnchor="middle" fill={SD_COLORS.text} fontSize="16.5" fontWeight="700">
          Bilgisayarda kayıtlı slayt belgesi
        </text>
      </g>

      <KeyBadge
        text="Sunum = Anlatım süreci  •  Sunum dosyası = Dijital belge"
        accent={SD_COLORS.sky}
        appear={stage >= 2 ? 1 : 0.92}
      />
    </svg>
  );
}

/* =========================================================================
 * SCENE 03 — Amaç ve Hedef Kitle (Split-screen adaptasyon)
 * ========================================================================= */
export function Scene03AudienceAndPurpose(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const adaptT = cueProgress(props, 'Hedef kitle değiştikçe', 0.62, 0.9, 1.0);
  const adapted = easeOutCubic(adaptT);
  useCueSfx(adaptT > 0.15, isPlaying, 'whoosh', 0.2);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Amaç ve Hedef Kitle">
      <SlideStageBg accent={SD_COLORS.teal} />
      <SlideHeader
        title="Amaç ve Hedef Kitle"
        subtitle="Konu aynı olsa da kime anlattığımıza göre dil ve görseller değişir"
        thumbnail={thumbnail}
        accent={SD_COLORS.teal}
      />

      {/* Left: 5. Sınıf Öğrencileri */}
      <g transform="translate(80, 128)">
        <rect width="530" height="414" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect width="530" height="54" rx="22" fill={SD_COLORS.greenSoft} />
        <rect x="0" y="32" width="530" height="22" fill={SD_COLORS.greenSoft} />
        <text x="265" y="36" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="20" fontWeight="900">
          Hedef Kitle: 5. Sınıf Öğrencileri
        </text>

        {/* Mini slide preview */}
        <rect x="44" y="84" width="442" height="240" rx="16" fill="#FFFFFF" stroke={SD_COLORS.green} strokeWidth="2.5" />
        <rect x="44" y="84" width="442" height="48" rx="16" fill={SD_COLORS.green} />
        <rect x="44" y="114" width="442" height="18" fill={SD_COLORS.green} />
        <text x="265" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="20" fontWeight="800">
          Çevremizi Koruyalım!
        </text>

        {/* Before adaptation: same plain text; After: short + icons */}
        {adapted < 0.4 ? (
          <g transform="translate(74, 178)">
            <text fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
              Okulumuzda atık ayrıştırma bilincinin
            </text>
            <text y="28" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
              artırılması ve sürdürülebilir çevre
            </text>
            <text y="56" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
              uygulamalarının yaygınlaştırılması.
            </text>
          </g>
        ) : (
          <g opacity={easeOutCubic((adapted - 0.35) / 0.65)}>
            <g transform="translate(132, 224) scale(0.68)">
              <TreeIllustration />
            </g>
            <RecycleIcon x={260} y={224} scale={1.55} />
            <g transform="translate(342, 188)">
              <rect width="120" height="72" rx="14" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="2" />
              <text x="60" y="32" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="15" fontWeight="900">
                Sade Dil
              </text>
              <text x="60" y="54" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="14" fontWeight="700">
                + Bol Görsel
              </text>
            </g>
          </g>
        )}

        <rect x="44" y="346" width="442" height="46" rx="14" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="1.5" />
        <text x="265" y="375" textAnchor="middle" fill={SD_COLORS.text} fontSize="16" fontWeight="700">
          Amaç: Arkadaşlara çevre bilinci kazandırmak
        </text>
      </g>

      {/* Right: Okul Müdürü */}
      <g transform="translate(670, 128)">
        <rect width="530" height="414" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="3" />
        <rect width="530" height="54" rx="22" fill={SD_COLORS.blueSoft} />
        <rect x="0" y="32" width="530" height="22" fill={SD_COLORS.blueSoft} />
        <text x="265" y="36" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="20" fontWeight="900">
          Hedef Kitle: Okul Müdürü
        </text>

        <rect x="44" y="84" width="442" height="240" rx="16" fill="#FFFFFF" stroke={SD_COLORS.blue} strokeWidth="2.5" />
        <rect x="44" y="84" width="442" height="48" rx="16" fill="#1E3A5F" />
        <rect x="44" y="114" width="442" height="18" fill="#1E3A5F" />
        <text x="265" y="116" textAnchor="middle" fill="#FFFFFF" fontSize="19" fontWeight="800">
          Çevre Bilinci Etkinlik Planı
        </text>

        {adapted < 0.4 ? (
          <g transform="translate(74, 178)">
            <text fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
              Okulumuzda atık ayrıştırma bilincinin
            </text>
            <text y="28" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
              artırılması ve sürdürülebilir çevre
            </text>
            <text y="56" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
              uygulamalarının yaygınlaştırılması.
            </text>
          </g>
        ) : (
          <g opacity={easeOutCubic((adapted - 0.35) / 0.65)}>
            {/* Formal structured bars */}
            <g transform="translate(72, 166)">
              <rect width="190" height="28" rx="8" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="1.5" />
              <text x="12" y="19" fill={SD_COLORS.blueDark} fontSize="13.5" fontWeight="800">
                1. Proje Amacı
              </text>
              <rect y="40" width="190" height="28" rx="8" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="1.5" />
              <text x="12" y="59" fill={SD_COLORS.blueDark} fontSize="13.5" fontWeight="800">
                2. Uygulama Adımları
              </text>
              <rect y="80" width="190" height="28" rx="8" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="1.5" />
              <text x="12" y="99" fill={SD_COLORS.blueDark} fontSize="13.5" fontWeight="800">
                3. İhtiyaç Planı
              </text>
            </g>
            {/* Simple bar graphic representing structured summary */}
            <g transform="translate(292, 174)">
              <rect x="0" y="58" width="28" height="42" rx="4" fill="#93C5FD" />
              <rect x="44" y="34" width="28" height="66" rx="4" fill="#3B82F6" />
              <rect x="88" y="12" width="28" height="88" rx="4" fill="#1E40AF" />
              <line x1="-10" y1="100" x2="132" y2="100" stroke={SD_COLORS.borderStrong} strokeWidth="2" />
              <text x="60" y="120" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="12" fontWeight="700">
                Resmî & Düzenli
              </text>
            </g>
          </g>
        )}

        <rect x="44" y="346" width="442" height="46" rx="14" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="1.5" />
        <text x="265" y="375" textAnchor="middle" fill={SD_COLORS.text} fontSize="16" fontWeight="700">
          Amaç: Etkinlik önerisini düzenli sunmak
        </text>
      </g>

      <KeyBadge text="Önce hedef kitleni tanı." accent={SD_COLORS.teal} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 04 — İçerik Taslağı ve Beş Temel Bölüm
 * ========================================================================= */
const FIVE_SECTIONS = [
  { num: '1', label: 'Başlık', desc: 'Çevremizi Koruyalım', color: '#0284C7', soft: '#F0F9FF' },
  { num: '2', label: 'Giriş', desc: 'Konuya giriş', color: '#0D9488', soft: '#ECFDF5' },
  { num: '3', label: 'Gelişme', desc: 'Atık & ağaç bilgisi', color: '#2563EB', soft: '#EFF6FF' },
  { num: '4', label: 'Özet', desc: 'Ana mesajlar', color: '#7C3AED', soft: '#F5F3FF' },
  { num: '5', label: 'Kaynakça', desc: 'Emeğe saygı', color: '#059669', soft: '#ECFDF5' },
];

export function Scene04OutlineAndFiveSections(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'Başlık,', fallbackProgress: 0.45 },
    { phrase: 'giriş,', fallbackProgress: 0.56 },
    { phrase: 'gelişme,', fallbackProgress: 0.67 },
    { phrase: 'özet', fallbackProgress: 0.78 },
    { phrase: 'kaynakça', fallbackProgress: 0.88 },
  ]);
  useCueSfx(stage >= 1, isPlaying, 'pop', 0.2, 1 + stage * 0.06);

  const lineFill = easeOutCubic(Math.min(1, stage / 5));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İçerik Taslağı ve Beş Temel Bölüm">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="İçerik Taslağı ve Beş Temel Bölüm"
        subtitle="Rastgele slayt açmak yerine önce akışı planlarız"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      {/* Plan paper strip on top */}
      <g transform="translate(150, 128)">
        <rect width="980" height="106" rx="18" fill="#FFFDF5" stroke="#D6C7A1" strokeWidth="2.5" />
        <line x1="28" y1="38" x2="952" y2="38" stroke="#E5DEC9" strokeWidth="1.5" />
        <line x1="28" y1="74" x2="952" y2="74" stroke="#E5DEC9" strokeWidth="1.5" />
        <circle cx="52" cy="53" r="14" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2" />
        <text x="52" y="59" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="15" fontWeight="900">
          ✎
        </text>
        <text x="82" y="45" fill={SD_COLORS.text} fontSize="18" fontWeight="800">
          Plan Kâğıdı — Çevremizi Koruyalım
        </text>
        <text x="82" y="75" fill={SD_COLORS.textSecondary} fontSize="16" fontWeight="600">
          1. Başlık  →  2. Giriş  →  3. Gelişme  →  4. Özet  →  5. Kaynakça
        </text>
      </g>

      {/* Progress track connecting 5 slides */}
      <line x1="165" y1="378" x2="1115" y2="378" stroke="#CBD5E1" strokeWidth="8" strokeLinecap="round" />
      <line
        x1="165"
        y1="378"
        x2={165 + 950 * lineFill}
        y2="378"
        stroke={SD_COLORS.blue}
        strokeWidth="8"
        strokeLinecap="round"
      />

      {/* Five slide thumbnails (always crisp opacity: 1) */}
      {FIVE_SECTIONS.map((sec, idx) => {
        const x = 80 + idx * 230;
        const active = stage >= idx + 1;
        const lift = active ? -8 : 0;
        return (
          <g key={sec.label} transform={`translate(${x}, ${276 + lift})`}>
            <rect
              width="200"
              height="208"
              rx="18"
              fill={SD_COLORS.panel}
              stroke={sec.color}
              strokeWidth="3"
            />
            <rect width="200" height="44" rx="18" fill={sec.color} />
            <rect x="0" y="26" width="200" height="18" fill={sec.color} />
            <text x="100" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="17" fontWeight="900">
              {sec.num}. {sec.label}
            </text>

            {/* Mini slide wireframe */}
            <rect x="18" y="64" width="164" height="92" rx="10" fill={sec.soft} stroke={sec.color} strokeWidth="1.5" />
            <rect x="30" y="78" width="100" height="10" rx="5" fill={sec.color} opacity="0.7" />
            <rect x="30" y="98" width="140" height="8" rx="4" fill={SD_COLORS.borderStrong} opacity="0.45" />
            <rect x="30" y="114" width="118" height="8" rx="4" fill={SD_COLORS.borderStrong} opacity="0.45" />
            <rect x="30" y="130" width="84" height="8" rx="4" fill={SD_COLORS.borderStrong} opacity="0.45" />

            <text x="100" y="185" textAnchor="middle" fill={SD_COLORS.text} fontSize="15" fontWeight="800">
              {sec.desc}
            </text>
          </g>
        );
      })}

      <KeyBadge text="Önce planla, sonra oluştur." accent={SD_COLORS.blue} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 05 — Şablon ve Tema Farkı (Canlı uygulama penceresi)
 * ========================================================================= */
export function Scene05TemplateVsTheme(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const templateT = cueProgress(props, 'Şablon', 0.08, 0.36, 1.0, 2);
  const themeT = cueProgress(props, 'Tema', 0.42, 0.78, 1.0, 1);
  useCueSfx(themeT > 0.25, isPlaying, 'pop', 0.22);

  const layoutShift = easeInOutCubic(templateT);
  const themeBlend = themeT > 0.35;

  const cursorX = themeT > 0.05 ? lerp(320, 960, easeOutBack(Math.min(1, themeT))) : lerp(180, 320, layoutShift);
  const cursorY = themeT > 0.05 ? 490 : 490;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Şablon ve Tema Farkı">
      <SlideStageBg accent={SD_COLORS.purple} />
      <SlideHeader
        title="Şablon ve Tema Farkı"
        subtitle="Şablon yerleşimi belirler, tema genel görünümü günceller"
        thumbnail={thumbnail}
        accent={SD_COLORS.purple}
      />

      {/* LEFT: ŞABLON = Yerleşim */}
      <g transform="translate(80, 128)">
        <rect width="530" height="398" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.blueSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.blueSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="21" fontWeight="900">
          ŞABLON = Yerleşim
        </text>

        <rect x="44" y="78" width="442" height="248" rx="14" fill="#FFFFFF" stroke={SD_COLORS.borderStrong} strokeWidth="2" />
        {/* Moving layout blocks */}
        <rect
          x={lerp(66, 66, layoutShift)}
          y={lerp(98, 98, layoutShift)}
          width={lerp(398, 192, layoutShift)}
          height={42}
          rx="8"
          fill="#DBEAFE"
          stroke={SD_COLORS.blue}
          strokeWidth="2"
        />
        <text x={lerp(265, 162, layoutShift)} y="124" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="14" fontWeight="800">
          Başlık Alanı
        </text>

        <rect
          x={lerp(66, 66, layoutShift)}
          y={lerp(154, 156, layoutShift)}
          width={lerp(398, 192, layoutShift)}
          height={lerp(72, 146, layoutShift)}
          rx="8"
          fill="#EFF6FF"
          stroke={SD_COLORS.blue}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <text x={lerp(265, 162, layoutShift)} y={lerp(195, 234, layoutShift)} textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="13.5" fontWeight="700">
          Metin Alanı
        </text>

        <rect
          x={lerp(66, 276, layoutShift)}
          y={lerp(240, 98, layoutShift)}
          width={lerp(398, 190, layoutShift)}
          height={lerp(68, 204, layoutShift)}
          rx="8"
          fill="#E0F2FE"
          stroke={SD_COLORS.sky}
          strokeWidth="2"
          strokeDasharray="6 4"
        />
        <text x={lerp(265, 371, layoutShift)} y={lerp(279, 205, layoutShift)} textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="13.5" fontWeight="700">
          Görsel Alanı
        </text>

        {/* Layout switch button */}
        <rect x="145" y="344" width="240" height="36" rx="18" fill={SD_COLORS.blue} />
        <text x="265" y="368" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
          {layoutShift > 0.5 ? '2 Sütunlu Düzen ✓' : 'Üst-Alt Düzen'}
        </text>
      </g>

      {/* RIGHT: TEMA = Genel görünüm */}
      <g transform="translate(670, 128)">
        <rect width="530" height="398" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.purple} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.purpleSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.purpleSoft} />
        <text x="265" y="34" textAnchor="middle" fill="#5B21B6" fontSize="21" fontWeight="900">
          TEMA = Genel görünüm
        </text>

        <rect
          x="44"
          y="78"
          width="442"
          height="248"
          rx="14"
          fill={themeBlend ? '#0F766E' : '#FFFFFF'}
          stroke={themeBlend ? '#115E59' : SD_COLORS.borderStrong}
          strokeWidth="2.5"
        />
        <text
          x="265"
          y="150"
          textAnchor="middle"
          fill={themeBlend ? '#FFFFFF' : SD_COLORS.text}
          fontSize="28"
          fontWeight="900"
          fontFamily={themeBlend ? 'Verdana, sans-serif' : 'Arial, sans-serif'}
        >
          Çevremizi Koruyalım
        </text>
        <rect x="125" y="170" width="280" height="6" rx="3" fill={themeBlend ? '#5EEAD4' : '#CBD5E1'} />
        <text
          x="265"
          y="214"
          textAnchor="middle"
          fill={themeBlend ? '#CCFBF1' : SD_COLORS.textSecondary}
          fontSize="18"
          fontWeight="700"
        >
          Arka plan + Renk paleti + Yazı tipi
        </text>
        {/* Palette swatches */}
        <g transform="translate(185, 246)">
          {(themeBlend ? ['#0F766E', '#14B8A6', '#FDE68A', '#FFFFFF'] : ['#94A3B8', '#CBD5E1', '#E2E8F0', '#F8FAFC']).map(
            (c, i) => (
              <circle key={c + i} cx={i * 52} cy="0" r="16" fill={c} stroke="#0F172A" strokeWidth="1.5" />
            )
          )}
        </g>

        <rect x="145" y="344" width="240" height="36" rx="18" fill={SD_COLORS.purple} />
        <text x="265" y="368" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
          {themeBlend ? 'Doğa Teması Uygulandı ✓' : 'Varsayılan Görünüm'}
        </text>
      </g>

      <MouseCursor x={cursorX} y={cursorY} clicking={themeT > 0.2 && themeT < 0.4} />
      <KeyBadge text="Şablon = Slayt düzeni  •  Tema = Renk ve yazı bütünlüğü" accent={SD_COLORS.purple} />
    </svg>
  );
}
