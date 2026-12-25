'use client';

import React from 'react';
import {
  cueProgress,
  cueStage,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AppWindow,
  KeyBadge,
  SD_COLORS,
  SlideHeader,
  SlideStageBg,
  StudentCharacter,
  ThinkTimer,
  TreeIllustration,
  useCueSfx,
} from './shared';

/* =========================================================================
 * SCENE 16 — Dosya Formatları (.PPTX, .ODP, .PDF)
 * ========================================================================= */
export function Scene16FileFormats(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const pdfFocus = hasReachedCue(props, 'PDF tercih', 0.45);
  useCueSfx(pdfFocus, isPlaying, 'pop', 0.22);

  const formats = [
    {
      ext: '.PPTX',
      title: 'Düzenlenebilir',
      detail: 'Slayt, yazı ve animasyon düzenlenir',
      color: SD_COLORS.orange,
      soft: SD_COLORS.orangeSoft,
      icon: '✎',
    },
    {
      ext: '.ODP',
      title: 'Düzenlenebilir',
      detail: 'Açık belge sunum biçimi',
      color: SD_COLORS.blue,
      soft: SD_COLORS.blueSoft,
      icon: '✎',
    },
    {
      ext: '.PDF',
      title: 'Sabit belge',
      detail: 'Düzen korunur • Animasyon çalışmaz',
      color: SD_COLORS.red,
      soft: SD_COLORS.redSoft,
      icon: '▣',
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Dosya Formatları">
      <SlideStageBg accent={SD_COLORS.blue} />
      <SlideHeader
        title="Dosya Formatları"
        subtitle="Amacımıza göre doğru dosya biçimini seçeriz"
        thumbnail={thumbnail}
        accent={SD_COLORS.blue}
      />

      {/* Save filename banner */}
      <g transform="translate(320, 118)">
        <rect width="640" height="48" rx="14" fill={SD_COLORS.panel} stroke={SD_COLORS.borderStrong} strokeWidth="2" />
        <text x="24" y="30" fill={SD_COLORS.textMuted} fontSize="15" fontWeight="700">
          Dosya Adı:
        </text>
        <text x="120" y="30" fill={SD_COLORS.text} fontSize="17" fontWeight="900">
          cevremizi-koruyalim
        </text>
      </g>

      {/* Three format cards */}
      {formats.map((f, idx) => {
        const x = 80 + idx * 384;
        return (
          <g key={f.ext} transform={`translate(${x}, 190)`}>
            <rect width="352" height="328" rx="22" fill={SD_COLORS.panel} stroke={f.color} strokeWidth="3" />
            <rect width="352" height="72" rx="22" fill={f.color} />
            <rect x="0" y="42" width="352" height="30" fill={f.color} />
            <text x="176" y="48" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
              {f.ext}
            </text>

            <circle cx="176" cy="144" r="40" fill={f.soft} stroke={f.color} strokeWidth="2.5" />
            <text x="176" y="156" textAnchor="middle" fill={f.color} fontSize="32" fontWeight="900">
              {f.icon}
            </text>

            <text x="176" y="222" textAnchor="middle" fill={SD_COLORS.text} fontSize="22" fontWeight="900">
              {f.title}
            </text>
            <text x="176" y="256" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="15.5" fontWeight="700">
              {f.detail}
            </text>

            <rect x="44" y="276" width="264" height="34" rx="17" fill={f.soft} stroke={f.color} strokeWidth="1.5" />
            <text x="176" y="299" textAnchor="middle" fill={f.color} fontSize="14" fontWeight="800">
              {f.ext === '.PDF' ? 'Yazdırma / Paylaşma' : 'Sonradan Düzenleme'}
            </text>
          </g>
        );
      })}

      <KeyBadge text=".PPTX ve .ODP düzenlenebilir  •  .PDF sabit belge (animasyon yok)" accent={SD_COLORS.blue} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 17 — Kaydetme ve Yedekleme (Dosya yönetimi simülasyonu)
 * ========================================================================= */
export function Scene17SaveAndBackup(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const renamed = hasReachedCue(props, 'anlamlı isimler', 0.22);
  const backupT = easeOutCubic(cueProgress(props, 'yedek kopyalarını', 0.45, 0.85, 1.1));
  useCueSfx(backupT > 0.3, isPlaying, 'pop', 0.24);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Kaydetme ve Yedekleme">
      <SlideStageBg accent={SD_COLORS.green} />
      <SlideHeader
        title="Kaydetme ve Yedekleme"
        subtitle="Anlamlı isim ver, çalışmalarını kaybetmemek için yedekle"
        thumbnail={thumbnail}
        accent={SD_COLORS.green}
      />

      {/* Top rename transformation bar */}
      <g transform="translate(150, 128)">
        <rect width="420" height="84" rx="18" fill={SD_COLORS.redSoft} stroke={SD_COLORS.red} strokeWidth="2.5" />
        <text x="210" y="32" textAnchor="middle" fill={SD_COLORS.red} fontSize="14" fontWeight="900">
          ✕ ANLAMSIZ İSİM
        </text>
        <text x="210" y="62" textAnchor="middle" fill={SD_COLORS.text} fontSize="22" fontWeight="800" textDecoration="line-through">
          sunumsonson2
        </text>

        <text x="490" y="50" textAnchor="middle" fill={SD_COLORS.green} fontSize="34" fontWeight="900">
          →
        </text>

        <rect x="560" width="420" height="84" rx="18" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="2.5" />
        <text x="770" y="32" textAnchor="middle" fill={SD_COLORS.green} fontSize="14" fontWeight="900">
          {renamed ? '✓ ANLAMLI İSİM' : 'YENİ DOSYA ADI'}
        </text>
        <text x="770" y="62" textAnchor="middle" fill={SD_COLORS.text} fontSize="22" fontWeight="900">
          cevremizi-koruyalim.pptx
        </text>
      </g>

      {/* Bottom backup copy flow */}
      <g transform="translate(180, 266)">
        {/* Primary location */}
        <rect width="320" height="236" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.blue} strokeWidth="3" />
        <text x="160" y="42" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="19" fontWeight="900">
          Bilgisayarım
        </text>
        <rect x="44" y="66" width="232" height="122" rx="14" fill={SD_COLORS.blueSoft} stroke={SD_COLORS.blue} strokeWidth="2" />
        <text x="160" y="122" textAnchor="middle" fill={SD_COLORS.blueDark} fontSize="24" fontWeight="900">
          .PPTX
        </text>
        <text x="160" y="152" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="14" fontWeight="700">
          cevremizi-koruyalim
        </text>

        {/* Animated copy line */}
        <line
          x1="336"
          y1="118"
          x2={336 + 248 * backupT}
          y2="118"
          stroke={SD_COLORS.green}
          strokeWidth="6"
          strokeDasharray="12 8"
        />
        <g transform={`translate(${lerp(350, 560, backupT)}, 96)`}>
          <rect x="-26" y="-14" width="52" height="28" rx="8" fill={SD_COLORS.green} />
          <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="900">
            Kopya
          </text>
        </g>

        {/* Backup location */}
        <g transform="translate(600, 0)">
          <rect width="320" height="236" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
          <text x="160" y="42" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="19" fontWeight="900">
            Yedek Konum
          </text>
          <rect x="44" y="66" width="232" height="122" rx="14" fill={SD_COLORS.greenSoft} stroke={SD_COLORS.green} strokeWidth="2" />
          <text x="160" y="122" textAnchor="middle" fill={SD_COLORS.green} fontSize="24" fontWeight="900">
            {backupT > 0.5 ? '✓ Yedeklendi' : 'Yedek Kopya'}
          </text>
          <text x="160" y="152" textAnchor="middle" fill={SD_COLORS.textSecondary} fontSize="14" fontWeight="700">
            USB / Bulut Depolama
          </text>
        </g>
      </g>

      <KeyBadge text="Anlamlı isim ver, yedekle." accent={SD_COLORS.green} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 18 — Sunumun Değerlendirilmesi (8 ölçüt kontrol listesi)
 * ========================================================================= */
const CRITERIA = [
  'İçerik konuya uygun mu?',
  'Yazılar okunabilir mi?',
  'Metin ve görseller dengeli mi?',
  'Tema tutarlı mı?',
  'Animasyonlar ölçülü mü?',
  'Türkçe karakterler doğru mu?',
  'Kaynakça eklenmiş mi?',
  'Dosya formatı amaca uygun mu?',
];

export function Scene18EvaluationChecklist(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const { stage } = cueStage(props, [
    { phrase: 'İçerik konuya', fallbackProgress: 0.2 },
    { phrase: 'yazılar okunuyor', fallbackProgress: 0.3 },
    { phrase: 'görseller dengeli', fallbackProgress: 0.4 },
    { phrase: 'tema tutarlı', fallbackProgress: 0.5 },
    { phrase: 'animasyonlar ölçülü', fallbackProgress: 0.58 },
    { phrase: 'Türkçe karakterler', fallbackProgress: 0.66 },
    { phrase: 'kaynakça var', fallbackProgress: 0.74 },
    { phrase: 'dosya formatı', fallbackProgress: 0.82 },
  ]);
  useCueSfx(stage === 8, isPlaying, 'victory', 0.22);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sunumun Değerlendirilmesi">
      <SlideStageBg accent={SD_COLORS.teal} />
      <SlideHeader
        title="Sunumun Değerlendirilmesi"
        subtitle="Teslim etmeden önce belirlenen ölçütlere göre kontrol et"
        thumbnail={thumbnail}
        accent={SD_COLORS.teal}
      />

      {/* Left: Completed mini presentation preview */}
      <AppWindow x={80} y={136} w={480} h={396} title="Çevremizi Koruyalım — Kontrol" accent={SD_COLORS.teal}>
        <rect x="28" y="88" width="424" height="236" rx="14" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
        <text x="60" y="148" fill="#FFFFFF" fontSize="24" fontWeight="900">
          Çevremizi Koruyalım
        </text>
        <text x="60" y="190" fill="#CCFBF1" fontSize="16" fontWeight="700">
          • Atıkları ayrıştıralım
        </text>
        <text x="60" y="220" fill="#CCFBF1" fontSize="16" fontWeight="700">
          • Ağaçları koruyalım
        </text>
        <text x="60" y="250" fill="#CCFBF1" fontSize="16" fontWeight="700">
          • Doğayı temiz tutalım
        </text>
        <g transform="translate(362, 224) scale(0.76)">
          <TreeIllustration />
        </g>
        <text x="240" y="362" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="16" fontWeight="900">
          {stage >= 8 ? 'Tüm ölçütler onaylandı ✓' : `Kontrol edilen: ${Math.min(8, stage)} / 8`}
        </text>
      </AppWindow>

      {/* Right: 8-item checklist */}
      <g transform="translate(596, 130)">
        <rect width="604" height="408" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.teal} strokeWidth="3" />
        {CRITERIA.map((item, idx) => {
          const checked = stage >= idx + 1;
          return (
            <g key={item} transform={`translate(24, ${18 + idx * 46})`}>
              <rect
                width="556"
                height="38"
                rx="10"
                fill={checked ? SD_COLORS.greenSoft : SD_COLORS.panelAlt}
                stroke={checked ? SD_COLORS.green : SD_COLORS.border}
                strokeWidth="1.8"
              />
              <circle cx="24" cy="19" r="11" fill={checked ? SD_COLORS.green : '#CBD5E1'} />
              <text x="24" y="24" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="900">
                {checked ? '✓' : idx + 1}
              </text>
              <text x="48" y="25" fill={SD_COLORS.text} fontSize="16" fontWeight="800">
                {item}
              </text>
            </g>
          );
        })}
      </g>

      <KeyBadge text="Kontrol etmeden teslim etme." accent={SD_COLORS.teal} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 19 — Yapıcı Geri Bildirim (İki karakterli diyalog)
 * ========================================================================= */
export function Scene19ConstructiveFeedback(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const goodActive = hasReachedCue(props, 'Önce başarılı', 0.44);
  useCueSfx(goodActive, isPlaying, 'pop', 0.24);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapıcı Geri Bildirim">
      <SlideStageBg accent={SD_COLORS.green} />
      <SlideHeader
        title="Yapıcı Geri Bildirim"
        subtitle="Arkadaşımızı kırmadan geliştirmeye destek oluruz"
        thumbnail={thumbnail}
        accent={SD_COLORS.green}
      />

      {/* LEFT: Kırıcı yorum */}
      <g transform="translate(80, 134)">
        <rect width="530" height="398" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.red} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.redSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.redSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.red} fontSize="20" fontWeight="900">
          ✕ Kırıcı Yorum
        </text>

        {/* Speech bubble */}
        <rect x="64" y="92" width="402" height="84" rx="20" fill="#FFFFFF" stroke={SD_COLORS.red} strokeWidth="2.5" />
        <text x="265" y="142" textAnchor="middle" fill={SD_COLORS.text} fontSize="21" fontWeight="800">
          “Sunumun çok kötü olmuş.”
        </text>

        <StudentCharacter x={180} y={266} scale={0.95} shirtColor="#64748B" mood="focused" />
        <StudentCharacter x={360} y={266} scale={0.95} shirtColor="#EF4444" mood="sad" />
        <text x="265" y="376" textAnchor="middle" fill={SD_COLORS.red} fontSize="16" fontWeight="800">
          Motivasyon düşer, çözüm sunmaz
        </text>
      </g>

      {/* RIGHT: Yapıcı geri bildirim */}
      <g transform="translate(670, 134)">
        <rect width="530" height="398" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
        <rect width="530" height="52" rx="22" fill={SD_COLORS.greenSoft} />
        <rect x="0" y="30" width="530" height="22" fill={SD_COLORS.greenSoft} />
        <text x="265" y="34" textAnchor="middle" fill={SD_COLORS.green} fontSize="20" fontWeight="900">
          ✓ Yapıcı Geri Bildirim
        </text>

        <rect x="44" y="84" width="442" height="106" rx="20" fill="#FFFFFF" stroke={SD_COLORS.green} strokeWidth="2.5" />
        <text x="265" y="122" textAnchor="middle" fill={SD_COLORS.text} fontSize="17.5" fontWeight="800">
          “Başlıkların çok güzel olmuş.
        </text>
        <text x="265" y="150" textAnchor="middle" fill={SD_COLORS.text} fontSize="17.5" fontWeight="800">
          Görselleri hizalarsan daha iyi olur.”
        </text>

        <StudentCharacter x={180} y={266} scale={0.95} shirtColor="#0D9488" mood="happy" />
        <StudentCharacter x={360} y={266} scale={0.95} shirtColor="#2563EB" mood="happy" />
        <text x="265" y="376" textAnchor="middle" fill={SD_COLORS.tealDark} fontSize="16" fontWeight="800">
          Hem güçlü yönü öğer hem öneri sunar
        </text>
      </g>

      <KeyBadge text="Önce güçlü yönler, sonra öneriler." accent={SD_COLORS.green} />
    </svg>
  );
}

/* =========================================================================
 * SCENE 20 — Etkileşimli Düşünme Sorusu (3-2-1 geri sayım + gerçek cue sync)
 * ========================================================================= */
export function Scene20InteractiveQuestion(props: PreviewSceneProps) {
  const { sceneTime, durationSec, isPlaying, thumbnail } = props;
  const thinkStart = hasReachedCue(props, 'Biraz düşün', 0.48);
  const revealed = hasReachedCue(props, 'Doğru cevap B', 0.62);
  useCueSfx(revealed, isPlaying, 'victory', 0.25);

  // Calculate countdown strictly between "Biraz düşün" and answer reveal
  const thinkWindowStart = durationSec * 0.48;
  const thinkWindowEnd = durationSec * 0.62;
  const rawRatio =
    thinkStart && !revealed
      ? Math.max(0, Math.min(1, 1 - (sceneTime - thinkWindowStart) / Math.max(1, thinkWindowEnd - thinkWindowStart)))
      : 0;
  const remaining = Math.max(1, Math.min(3, Math.ceil(rawRatio * 3)));

  const options = [
    { key: 'A', text: 'A) Çok fazla efekt kullanmak.' },
    { key: 'B', text: 'B) Bilgiyi sade ve anlaşılır anlatmak.' },
    { key: 'C', text: 'C) Her yazıyı farklı renkte göstermek.' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sıra Sende">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Sıra Sende!"
        subtitle="Doğru cevabı düşün ve seç"
        thumbnail={thumbnail}
      />

      {/* Question Card */}
      <g transform="translate(150, 118)">
        <rect width="980" height="82" rx="20" fill={SD_COLORS.panel} stroke={SD_COLORS.sky} strokeWidth="3" />
        <text x="490" y="50" textAnchor="middle" fill={SD_COLORS.text} fontSize="26" fontWeight="900">
          Bir sunumun başarılı olmasını sağlayan şey hangisidir?
        </text>
      </g>

      {/* Options */}
      {options.map((opt, idx) => {
        const isCorrect = opt.key === 'B';
        const showGreen = revealed && isCorrect;
        return (
          <g key={opt.key} transform={`translate(190, ${226 + idx * 78})`}>
            <rect
              width="900"
              height="62"
              rx="18"
              fill={showGreen ? SD_COLORS.greenSoft : SD_COLORS.panel}
              stroke={showGreen ? SD_COLORS.green : SD_COLORS.borderStrong}
              strokeWidth={showGreen ? '3.5' : '2.5'}
            />
            <text
              x="34"
              y="39"
              fill={showGreen ? SD_COLORS.tealDark : SD_COLORS.text}
              fontSize="22"
              fontWeight="800"
            >
              {showGreen ? `✓ ${opt.text}` : opt.text}
            </text>
          </g>
        );
      })}

      {/* Safe ThinkTimer (center y=532, far from header and y>=635 subtitle zone) */}
      {!revealed && thinkStart && (
        <ThinkTimer x={640} y={532} remaining={remaining} ratio={rawRatio} label="3-2-1 Düşün..." />
      )}

      {/* Explanation after reveal */}
      {revealed && (
        <KeyBadge
          text="Doğru cevap B! Sunumun amacı bilgiyi sade ve anlaşılır aktarmaktır."
          accent={SD_COLORS.green}
          y={532}
        />
      )}
    </svg>
  );
}

/* =========================================================================
 * SCENE 21 — Genel Özet (Kötü sunum -> Başarılı sunum dönüşümü)
 * ========================================================================= */
const SUMMARY_STEPS = ['Planla', 'Tasarla', 'Metin', 'Görsel', 'Efekt', 'Telif', 'Değerlendir'];

export function Scene21FinalSummary(props: PreviewSceneProps) {
  const { isPlaying, thumbnail } = props;
  const finalShow = hasReachedCue(props, 'Son olarak dosyamızı', 0.72);
  useCueSfx(finalShow, isPlaying, 'victory', 0.24);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Genel Özet">
      <SlideStageBg accent={SD_COLORS.sky} />
      <SlideHeader
        title="Genel Özet: Başarılı Bir Sunum"
        subtitle="Başlangıçtaki karışık sunum artık profesyonel bir dijital ürüne dönüştü"
        thumbnail={thumbnail}
      />

      {/* 7-step top roadmap */}
      <g transform="translate(88, 122)">
        {SUMMARY_STEPS.map((step, idx) => (
          <g key={step} transform={`translate(${idx * 160}, 0)`}>
            <rect width="144" height="44" rx="22" fill={SD_COLORS.sky} />
            <text x="72" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="900">
              {idx + 1}. {step}
            </text>
          </g>
        ))}
      </g>

      {/* BEFORE: Bad presentation */}
      <g transform="translate(96, 198)">
        <rect width="460" height="332" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.red} strokeWidth="3" />
        <text x="230" y="38" textAnchor="middle" fill={SD_COLORS.red} fontSize="18" fontWeight="900">
          ✕ ÖNCE: Karmaşık Sunum
        </text>
        <rect x="34" y="58" width="392" height="236" rx="14" fill="#FEF08A" stroke="#EF4444" strokeWidth="2.5" />
        <text x="70" y="120" fill="#DC2626" fontSize="26" fontWeight="900" fontFamily="Georgia, serif">
          Çevremiz!!!
        </text>
        <text x="110" y="148" fill="#7C3AED" fontSize="16" fontWeight="700" fontFamily="Courier New, monospace">
          karışık ve küçük metinler
        </text>
        <g transform="translate(362, 200) scale(0.85)">
          <TreeIllustration />
        </g>
      </g>

      {/* Big transformation arrow */}
      <text x="640" y="382" textAnchor="middle" fill={SD_COLORS.green} fontSize="54" fontWeight="900">
        →
      </text>

      {/* AFTER: Clean final presentation */}
      <g transform="translate(724, 198)">
        <rect width="460" height="332" rx="22" fill={SD_COLORS.panel} stroke={SD_COLORS.green} strokeWidth="3" />
        <text x="230" y="38" textAnchor="middle" fill={SD_COLORS.green} fontSize="18" fontWeight="900">
          ✓ SONRA: Etkili Sunum
        </text>
        <rect x="34" y="58" width="392" height="236" rx="14" fill="#0F766E" stroke="#115E59" strokeWidth="2.5" />
        <text x="64" y="114" fill="#FFFFFF" fontSize="24" fontWeight="900">
          Çevremizi Koruyalım
        </text>
        <text x="64" y="158" fill="#CCFBF1" fontSize="16" fontWeight="700">
          • Sade ve okunaklı metin
        </text>
        <text x="64" y="188" fill="#CCFBF1" fontSize="16" fontWeight="700">
          • Dengeli, orantılı görsel
        </text>
        <text x="64" y="218" fill="#CCFBF1" fontSize="16" fontWeight="700">
          • Kaynakça ve yedekleme
        </text>
        <g transform="translate(344, 192) scale(0.68)">
          <TreeIllustration />
        </g>
      </g>

      <KeyBadge text="Planla. Tasarla. Kontrol et." accent={SD_COLORS.green} />
    </svg>
  );
}
