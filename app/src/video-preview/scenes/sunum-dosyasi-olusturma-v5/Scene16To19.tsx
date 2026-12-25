'use client';

import React from 'react';
import {
  clamp01,
  cueStage,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CaptionLine,
  EcoGraphic,
  r2,
  ThinkTimer,
  useV5Sfx,
  V5_COLORS,
  V5Header,
  V5StageBg,
} from './shared';

/** SCENE 16 — Sunumu Değerlendir (data-visualization) */
export function Scene16SunumuDegerlendir(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'İçerik uyumu', fallbackProgress: 0.22 },
    { phrase: 'Animasyonların uygunluğuna', fallbackProgress: 0.56 },
  ]);

  const criteria = [
    'İçerik uyumu',
    'Görsel-metin dengesi',
    'Tema tutarlılığı',
    'Mesajın açıklığı',
    'Animasyon uygunluğu',
    'Türkçe karakter',
    'Yazım denetimi',
    'Görsel oranları',
    'Kaynakça ve format',
  ];

  const scannedCount =
    stage === 0
      ? 0
      : stage === 1
        ? Math.min(4, Math.floor(stageProgress * 4) + 1)
        : Math.min(9, 4 + Math.floor(stageProgress * 5) + 1);
  const meterRatio = scannedCount / criteria.length;
  useV5Sfx(scannedCount === 9, props.isPlaying, 'victory', 0.18);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Sunumu 9 ölçüt üzerinden değerlendirme">
      <V5StageBg idPrefix="s5-16" accent={V5_COLORS.success} />
      <V5Header
        title="Sunumu Değerlendir"
        subtitle="Belirlenen ölçütlere göre inceleme"
        thumbnail={props.thumbnail}
        accent={V5_COLORS.success}
      />

      {/* Left: Evaluated Slide Preview */}
      <g transform="translate(120, 156)">
        <rect width="460" height="320" rx="16" fill={V5_COLORS.surface} stroke={V5_COLORS.success} strokeWidth="2.5" />
        <rect x="28" y="34" width="230" height="28" rx="6" fill={V5_COLORS.accentSoft} />
        <text x="42" y="54" fill={V5_COLORS.accentDark} fontSize="16" fontWeight="800">
          Çevre Bilinci Sunumu
        </text>
        <text x="28" y="108" fill={V5_COLORS.text} fontSize="22" fontWeight="800">
          Düzenli ve anlaşılır
        </text>
        <rect x="28" y="130" width="180" height="10" rx="5" fill="#CBD5E1" />
        <rect x="28" y="152" width="150" height="10" rx="5" fill="#CBD5E1" />
        <EcoGraphic cx={346} cy={176} scale={0.86} />

        {/* Live Scan Line sweeping down the slide */}
        <line
          x1="20"
          y1={r2(lerp(40, 286, meterRatio))}
          x2="440"
          y2={r2(lerp(40, 286, meterRatio))}
          stroke={V5_COLORS.success}
          strokeWidth="3"
          opacity="0.7"
        />

        {/* Progress Meter */}
        <text x="28" y="256" fill={V5_COLORS.muted} fontSize="15" fontWeight="700">
          Kontrol ilerlemesi
        </text>
        <rect x="28" y="268" width="404" height="18" rx="9" fill={V5_COLORS.surfaceSoft} />
        <rect x="28" y="268" width={Math.max(12, Math.round(404 * meterRatio))} height="18" rx="9" fill={V5_COLORS.success} />
      </g>

      {/* Right: 9 Criteria Checklist Bars */}
      <g transform="translate(626, 154)">
        {criteria.map((c, idx) => {
          const done = idx < scannedCount;
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const cx = col * 274;
          const cy = row * 64;
          return (
            <g key={c} transform={`translate(${cx}, ${cy})`}>
              <rect
                width="260"
                height="50"
                rx="12"
                fill={done ? V5_COLORS.successSoft : V5_COLORS.surface}
                stroke={done ? V5_COLORS.success : V5_COLORS.border}
                strokeWidth="2"
              />
              <circle cx="24" cy="25" r="10" fill={done ? V5_COLORS.success : V5_COLORS.surfaceSoft} stroke={done ? V5_COLORS.success : V5_COLORS.borderStrong} strokeWidth="2" />
              {done && <path d="M19,25 L23,29 L29,21" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />}
              <text x="44" y="31" fill={done ? V5_COLORS.text : V5_COLORS.muted} fontSize="16" fontWeight="700">
                {c}
              </text>
            </g>
          );
        })}
      </g>

      <CaptionLine text="Ölçütleri tek tek incele, eksikleri iyileştir." y={534} />
    </svg>
  );
}

/** SCENE 17 — Yapıcı Geri Bildirim (before-after) */
export function Scene17YapiciGeriBildirim(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Önce güçlü yönü', fallbackProgress: 0.25 },
    { phrase: 'Ardından geliştirme önerisi', fallbackProgress: 0.56 },
  ]);
  const strongT = stage >= 1 ? (stage === 1 ? easeOutCubic(stageProgress) : 1) : 0;
  const improveT = stage >= 2 ? easeOutCubic(stageProgress) : 0;
  useV5Sfx(stage === 2, props.isPlaying, 'pop', 0.2);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Yapıcı geri bildirim verme">
      <V5StageBg idPrefix="s5-17" accent={V5_COLORS.success} />
      <V5Header
        title="Yapıcı Geri Bildirim"
        subtitle="Önce güçlü yönler, ardından geliştirme önerisi"
        thumbnail={props.thumbnail}
        accent={V5_COLORS.success}
      />

      {/* Step 1: Strong point */}
      <g transform={`translate(180, ${r2(lerp(178, 168, strongT))})`} opacity={r2(0.32 + strongT * 0.68)}>
        <rect width="920" height="134" rx="18" fill={V5_COLORS.successSoft} stroke={V5_COLORS.success} strokeWidth="2.5" />
        <rect x="30" y="24" width="160" height="32" rx="16" fill={V5_COLORS.success} />
        <text x="110" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
          1. Güçlü Yön
        </text>
        <text x="30" y="96" fill={V5_COLORS.text} fontSize="24" fontWeight="700">
          “Sunumunda görselleri anlaşılır ve düzenli kullanmışsın.”
        </text>
      </g>

      {/* Step 2: Improvement suggestion */}
      <g transform={`translate(180, ${r2(lerp(336, 326, improveT))})`} opacity={r2(0.28 + improveT * 0.72)}>
        <rect width="920" height="148" rx="18" fill={V5_COLORS.accentSoft} stroke={V5_COLORS.accent} strokeWidth="2.5" />
        <rect x="30" y="24" width="214" height="32" rx="16" fill={V5_COLORS.accent} />
        <text x="137" y="46" textAnchor="middle" fill="#FFFFFF" fontSize="15" fontWeight="800">
          2. Geliştirme Önerisi
        </text>
        <text x="30" y="92" fill={V5_COLORS.text} fontSize="22" fontWeight="700">
          “Kaynakça bölümüne görsellerin adreslerini de eklersen
        </text>
        <text x="30" y="124" fill={V5_COLORS.text} fontSize="22" fontWeight="700">
          çalışman daha güvenilir olur.”
        </text>
      </g>

      <CaptionLine text="Yalnızca hata bulma; gelişime destek ol." y={534} />
    </svg>
  );
}

/** SCENE 18 — Kısa Kontrol 1: Tema, Slayt Geçişi, Köşe Tutamacı (knowledge-challenge) */
export function Scene18SonKontrol1(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'İkinci soru', fallbackProgress: 0.42 },
    { phrase: 'Üçüncü soru', fallbackProgress: 0.68 },
  ]);

  const ans1 = hasReachedCue(props, 'Doğru cevap Tema', 0.36);
  const ans2 = hasReachedCue(props, 'Doğru cevap Slayt', 0.64);
  const ans3 = hasReachedCue(props, 'Doğru cevap Köşe', 0.95);

  const think1 = hasReachedCue(props, 'Bir düşün', 0.27);
  const think2 = hasReachedCue(props, 'Düşün', 0.54, 2);
  const think3 = hasReachedCue(props, 'Düşün', 0.85, 3);
  const isThinking = (stage === 0 && !ans1 && think1) || (stage === 1 && !ans2 && think2) || (stage === 2 && !ans3 && think3);
  useV5Sfx(ans1 || ans2 || ans3, props.isPlaying, 'tick', 0.16);

  const activeQ =
    stage === 0
      ? {
          tag: 'Kontrol 1 / 3',
          q: 'Arka plan, renk ve yazı tipini birlikte belirleyen tasarım?',
          ans: 'Tema',
          revealed: ans1,
        }
      : stage === 1
        ? {
            tag: 'Kontrol 2 / 3',
            q: 'Bir slayttan diğerine geçerken gerçekleşen hareket?',
            ans: 'Slayt geçişi',
            revealed: ans2,
          }
        : {
            tag: 'Kontrol 3 / 3',
            q: 'Görsel oranını koruyarak büyütmek için hangi tutamaç?',
            ans: 'Köşe tutamacı',
            revealed: ans3,
          };

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Hızlı öğrenme kontrolü">
      <V5StageBg idPrefix="s5-18" />
      <V5Header
        title="Kısa Kontrol"
        subtitle={activeQ.tag}
        thumbnail={props.thumbnail}
      />

      <g transform="translate(200, 152)">
        <rect width="880" height="316" rx="20" fill={V5_COLORS.surface} stroke={activeQ.revealed ? V5_COLORS.success : V5_COLORS.accent} strokeWidth="3" />
        <text x="440" y="96" textAnchor="middle" fill={V5_COLORS.text} fontSize="27" fontWeight="800">
          {activeQ.q}
        </text>

        {/* Visual context cue */}
        {stage === 0 && (
          <g transform="translate(360, 134)">
            <circle cx="0" cy="18" r="18" fill="#0F172A" />
            <circle cx="54" cy="18" r="18" fill="#0284C7" />
            <circle cx="108" cy="18" r="18" fill="#38BDF8" />
            <rect x="148" y="4" width="60" height="28" rx="6" fill={V5_COLORS.surfaceSoft} />
            <text x="178" y="24" textAnchor="middle" fill={V5_COLORS.text} fontSize="15" fontWeight="800">Aa</text>
          </g>
        )}
        {stage === 1 && (
          <g transform="translate(310, 128)">
            <rect width="106" height="58" rx="8" fill={V5_COLORS.accentSoft} stroke={V5_COLORS.accent} strokeWidth="2" />
            <text x="53" y="35" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="16" fontWeight="800">A</text>
            <path d="M120,29 L146,29" stroke={V5_COLORS.accent} strokeWidth="3" strokeLinecap="round" />
            <rect x="158" width="106" height="58" rx="8" fill={V5_COLORS.dark} />
            <text x="211" y="35" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="800">B</text>
          </g>
        )}
        {stage === 2 && (
          <g transform="translate(440, 158)">
            <EcoGraphic cx={0} cy={0} scale={0.55} />
            <circle cx="44" cy="30" r="7" fill={V5_COLORS.success} />
          </g>
        )}

        {/* Answer pill ONLY after pause */}
        {activeQ.revealed && (
          <g transform="translate(440, 248)">
            <rect x="-176" y="-26" width="352" height="52" rx="26" fill={V5_COLORS.successSoft} stroke={V5_COLORS.success} strokeWidth="2.5" />
            <text y="8" textAnchor="middle" fill={V5_COLORS.success} fontSize="24" fontWeight="900">
              {activeQ.ans}
            </text>
          </g>
        )}
      </g>

      <CaptionLine text={activeQ.revealed ? 'Doğru yanıt ekranda.' : 'Cevabı aklında tut.'} y={518} />
      {isThinking && <ThinkTimer y={578} value="?" progress={clamp01(stageProgress)} />}
    </svg>
  );
}

/** SCENE 19 — Format, Etik ve Ana Fikir (spatial-transformation) */
export function Scene19SonKontrol2(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Başkasına ait', fallbackProgress: 0.34 },
    { phrase: 'Unutma: En iyi', fallbackProgress: 0.68 },
  ]);
  const ansPdf = hasReachedCue(props, 'Evet, PDF', 0.28);
  const ansEthic = hasReachedCue(props, 'Lisans ve kullanım', 0.56);
  const closingT = stage >= 2 ? easeOutCubic(stageProgress) : 0;
  useV5Sfx(stage >= 2, props.isPlaying, 'victory', 0.22);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="PDF, telif hakkı kontrolü ve kapanış">
      <V5StageBg idPrefix="s5-19" accent={V5_COLORS.success} />
      <V5Header
        title="Format, Etik ve Ana Fikir"
        subtitle="Son kontrol ve özet"
        thumbnail={props.thumbnail}
        accent={V5_COLORS.success}
      />

      {stage < 2 ? (
        <g>
          {/* Left: PDF Question */}
          <g transform="translate(130, 178)">
            <rect width="480" height="286" rx="18" fill={V5_COLORS.surface} stroke={ansPdf ? V5_COLORS.success : V5_COLORS.border} strokeWidth="2.5" />
            <text x="240" y="64" textAnchor="middle" fill={V5_COLORS.text} fontSize="22" fontWeight="800">
              Animasyonsuz, sabit çıktı formatı?
            </text>
            <rect x="130" y="136" width="220" height="72" rx="18" fill={ansPdf ? V5_COLORS.warningSoft : V5_COLORS.surfaceSoft} stroke={ansPdf ? V5_COLORS.warning : V5_COLORS.border} strokeWidth="2" />
            <text x="240" y="182" textAnchor="middle" fill={ansPdf ? V5_COLORS.warning : V5_COLORS.muted} fontSize="30" fontWeight="900">
              {ansPdf ? 'PDF' : '?'}
            </text>
          </g>

          {/* Right: Copyright Question */}
          <g transform="translate(670, 178)">
            <rect width="480" height="286" rx="18" fill={V5_COLORS.surface} stroke={ansEthic ? V5_COLORS.success : V5_COLORS.border} strokeWidth="2.5" />
            <text x="240" y="64" textAnchor="middle" fill={V5_COLORS.text} fontSize="21" fontWeight="800">
              Başkasının görselini kullanırken?
            </text>
            <rect x="44" y="136" width="392" height="84" rx="16" fill={ansEthic ? V5_COLORS.successSoft : V5_COLORS.surfaceSoft} stroke={ansEthic ? V5_COLORS.success : V5_COLORS.border} strokeWidth="2" />
            <text x="240" y="172" textAnchor="middle" fill={ansEthic ? V5_COLORS.success : V5_COLORS.muted} fontSize="18" fontWeight="800">
              {ansEthic ? 'Lisans ve kullanım koşulunu kontrol et' : '?'}
            </text>
            {ansEthic && (
              <text x="240" y="200" textAnchor="middle" fill={V5_COLORS.success} fontSize="18" fontWeight="800">
                Kaynak bilgisini belirt
              </text>
            )}
          </g>
        </g>
      ) : (
        <g transform={`translate(640, 316) scale(${r2(lerp(0.94, 1, closingT))})`} opacity={r2(closingT)}>
          <rect x="-460" y="-138" width="920" height="276" rx="22" fill={V5_COLORS.surface} stroke={V5_COLORS.success} strokeWidth="3" />
          <EcoGraphic cx={0} cy={-56} scale={0.72} />
          <text y="34" textAnchor="middle" fill={V5_COLORS.text} fontSize="30" fontWeight="800">
            En iyi sunum;
          </text>
          <text y="74" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="26" fontWeight="700">
            gereksiz süslemelerden uzak, bilgiyi doğru ve
          </text>
          <text y="108" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="26" fontWeight="700">
            anlaşılır biçimde aktaran sunumdur.
          </text>
        </g>
      )}

      <CaptionLine text="Planlı • Okunaklı • Etik • Değerlendirilmiş" y={534} />
    </svg>
  );
}
