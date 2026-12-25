'use client';

import React from 'react';
import {
  clamp01,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CaptionLine,
  EcoGraphic,
  EditorShell,
  r2,
  useV5Sfx,
  V5_COLORS,
  V5Header,
  V5StageBg,
} from './shared';

/** SCENE 06 — Okunabilir Metin ve Renk Karşıtlığı (interface-simulation) */
export function Scene06KontrastVeTipografi(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'açık sarı zeminde', fallbackProgress: 0.25 },
    { phrase: 'Başlıklar en az', fallbackProgress: 0.54 },
    { phrase: 'Arial, Calibri', fallbackProgress: 0.78 },
  ]);
  const showGood = stage >= 1 && stageProgress > 0.32 ? true : stage >= 2;
  const ptT = stage >= 2 ? easeOutCubic(stage === 2 ? stageProgress : 1) : 0;
  const showFonts = stage >= 3;
  useV5Sfx(stage === 2, props.isPlaying, 'pop', 0.18);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Renk karşıtlığı, punto ve yazı tipi kuralları">
      <V5StageBg idPrefix="s5-06" />
      <V5Header
        title="Okunabilir Metin ve Karşıtlık"
        subtitle="Renk karşıtlığı, punto ve yazı tipi"
        thumbnail={props.thumbnail}
      />

      <EditorShell x={120} y={136} w={1040} h={362} title="Tipografi_Ayarlari" activeMenu="Tasarım">
        {/* Left: Poor Contrast Example */}
        <g transform="translate(174, 214)">
          <rect x="0" y="0" width="368" height="196" rx="14" fill="#FEF08A" stroke={V5_COLORS.error} strokeWidth="2.5" />
          <text x="184" y="92" textAnchor="middle" fill="#FFFFFF" fontSize="28" fontWeight="800">
            Zor Okunur
          </text>
          <text x="184" y="132" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="600">
            Açık sarı zemin + beyaz yazı
          </text>
          <text x="184" y="232" textAnchor="middle" fill={V5_COLORS.error} fontSize="17" fontWeight="800">
            Düşük karşıtlık
          </text>
        </g>

        {/* Right: High Contrast + Live Punto Resize */}
        <g transform="translate(578, 214)" opacity={r2(showGood ? 1 : 0.35)}>
          <rect x="0" y="0" width="528" height="196" rx="14" fill="#0F172A" stroke={V5_COLORS.success} strokeWidth="2.5" />
          <text
            x="32"
            y="78"
            fill="#FFFFFF"
            fontSize={r2(lerp(22, 34, ptT))}
            fontWeight="800"
            fontFamily="Calibri, Arial, sans-serif"
          >
            Çevre Bilinci (32 pt)
          </text>
          <text
            x="32"
            y="128"
            fill="#E2E8F0"
            fontSize={r2(lerp(16, 23, ptT))}
            fontWeight="500"
            fontFamily="Calibri, Arial, sans-serif"
          >
            Temiz gelecek için tasarruf (24 pt)
          </text>
          <text x="264" y="232" textAnchor="middle" fill={V5_COLORS.success} fontSize="17" fontWeight="800">
            Yüksek karşıtlık • Lacivert + beyaz
          </text>
        </g>

        {/* Font chips appearing cleanly inside the editor bar */}
        {showFonts && (
          <g transform="translate(174, 464)">
            <text x="0" y="12" fill={V5_COLORS.text} fontSize="15" fontWeight="800">
              En fazla 2 yazı tipi:
            </text>
            {['Arial', 'Calibri', 'Verdana', 'Tahoma'].map((f, i) => (
              <g key={f} transform={`translate(${176 + i * 116}, -8)`}>
                <rect width="102" height="28" rx="7" fill={i < 2 ? V5_COLORS.accentSoft : V5_COLORS.surfaceSoft} stroke={i < 2 ? V5_COLORS.accent : V5_COLORS.border} strokeWidth="1.5" />
                <text x="51" y="19" textAnchor="middle" fill={i < 2 ? V5_COLORS.accentDark : V5_COLORS.muted} fontSize="14" fontWeight="700" fontFamily={`${f}, sans-serif`}>
                  {f}
                </text>
              </g>
            ))}
          </g>
        )}
      </EditorShell>

      <CaptionLine text="Başlık en az 32 pt, içerik yaklaşık 24 pt, en fazla 2 yazı tipi." y={534} />
    </svg>
  );
}

/** SCENE 07 — Metin Kutusu ve Yazım Denetimi (macro-focus) */
export function Scene07MetinKutusuVeYazim(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Türkçe karakterleri', fallbackProgress: 0.36 },
    { phrase: 'yazım denetimini', fallbackProgress: 0.68 },
  ]);
  const drawT = stage === 0 ? easeOutCubic(stageProgress) : 1;
  const showTr = stage >= 1;
  const showSpellFix = stage >= 2 && stageProgress > 0.48;
  useV5Sfx(stage === 2, props.isPlaying, 'tick', 0.2);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Metin kutusu ekleme, Türkçe karakter ve yazım denetimi">
      <V5StageBg idPrefix="s5-07" />
      <V5Header
        title="Metin Kutusu ve Yazım Denetimi"
        subtitle="Ekleme, Türkçe karakterler ve son kontrol"
        thumbnail={props.thumbnail}
      />

      <EditorShell x={140} y={136} w={1000} h={362} title="Metin_Duzenleme" activeMenu="Ekle">
        {/* Dropdown menu simulation */}
        <g transform="translate(490, 182)">
          <rect width="176" height="42" rx="10" fill={V5_COLORS.accentSoft} stroke={V5_COLORS.accent} strokeWidth="2" />
          <text x="88" y="27" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="16" fontWeight="800">
            Metin Kutusu
          </text>
        </g>

        {/* Drawing text box area */}
        <g transform="translate(240, 244)">
          <rect
            width={r2(lerp(120, 800, drawT))}
            height={r2(lerp(40, 198, drawT))}
            rx="10"
            fill="#FFFFFF"
            stroke={V5_COLORS.accent}
            strokeWidth="2.5"
            strokeDasharray={stage === 0 ? '8 5' : undefined}
          />
          {drawT > 0.5 && (
            <g>
              <text x="34" y="64" fill={V5_COLORS.text} fontSize="34" fontWeight="800">
                Çevre{' '}
                <tspan fill={showSpellFix ? V5_COLORS.success : V5_COLORS.error}>
                  {showSpellFix ? 'bilinci' : 'bilinici'}
                </tspan>
              </text>
              {/* Wavy underline before fix */}
              {!showSpellFix && (
                <path
                  d="M148,72 Q158,80 168,72 T188,72 T208,72 T228,72 T248,72"
                  fill="none"
                  stroke={V5_COLORS.error}
                  strokeWidth="3"
                />
              )}
              <text x="34" y="108" fill={V5_COLORS.muted} fontSize="22" fontWeight="500">
                Kısa ve anlaşılır ifadeler kullanırız.
              </text>

              {showTr && (
                <g transform="translate(34, 146)">
                  <rect width="460" height="36" rx="8" fill={V5_COLORS.surfaceSoft} />
                  <text x="16" y="24" fill={V5_COLORS.accentDark} fontSize="19" fontWeight="700">
                    ı İ ş Ş ğ Ğ ü Ü ö Ö ç Ç
                  </text>
                </g>
              )}

              {stage >= 2 && (
                <g transform="translate(534, 134)">
                  <rect
                    width="230"
                    height="46"
                    rx="10"
                    fill={showSpellFix ? V5_COLORS.successSoft : V5_COLORS.errorSoft}
                    stroke={showSpellFix ? V5_COLORS.success : V5_COLORS.error}
                    strokeWidth="2"
                  />
                  <text
                    x="115"
                    y="29"
                    textAnchor="middle"
                    fill={showSpellFix ? V5_COLORS.success : V5_COLORS.error}
                    fontSize="16"
                    fontWeight="800"
                  >
                    {showSpellFix ? 'Yazım denetimi tamam' : 'İmla hatası bulundu'}
                  </text>
                </g>
              )}
            </g>
          )}
        </g>
      </EditorShell>

      <CaptionLine text="Yazım denetimi çalıştır, ardından gözle son kontrol yap." y={534} />
    </svg>
  );
}

/** SCENE 08 — Görsel Yerleştirme ve Hizalama (interface-simulation) */
export function Scene08CokluOrtamVeHizalama(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'ses ve video', fallbackProgress: 0.44 },
    { phrase: 'Hizalama çizgileri', fallbackProgress: 0.7 },
  ]);
  const alignT = stage >= 2 ? easeInOutCubic(stageProgress) : 0;
  useV5Sfx(stage === 2, props.isPlaying, 'pop', 0.2);

  // Initially overflowing & misaligned photo snapping cleanly inside slide bounds
  const photoX = lerp(956, 860, alignT);
  const photoY = lerp(240, 294, alignT);
  const shapeY = lerp(330, 294, alignT);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Çoklu ortam ekleme ve hizalama çizgileri">
      <V5StageBg idPrefix="s5-08" />
      <V5Header
        title="Görsel Yerleştirme ve Hizalama"
        subtitle="Çoklu ortam ve düzenli yerleşim"
        thumbnail={props.thumbnail}
      />

      <EditorShell x={120} y={136} w={1040} h={362} title="Medya_ve_Hizalama" activeMenu="Ekle">
        {/* Slide Boundary */}
        <rect x="200" y="206" width="840" height="260" rx="12" fill="#FFFFFF" stroke={V5_COLORS.borderStrong} strokeWidth="2" />

        {/* Alignment Guides appearing on cue */}
        {stage >= 2 && (
          <g opacity={r2(alignT)}>
            <line x1="200" y1="294" x2="1040" y2="294" stroke={V5_COLORS.accent} strokeWidth="2" strokeDasharray="6 4" />
            <line x1="200" y1="422" x2="1040" y2="422" stroke={V5_COLORS.accent} strokeWidth="2" strokeDasharray="6 4" />
          </g>
        )}

        {/* Shape grouping info */}
        <g transform={`translate(242, ${r2(shapeY)})`}>
          <rect width="190" height="128" rx="12" fill={V5_COLORS.accentSoft} stroke={V5_COLORS.accent} strokeWidth="2" />
          <text x="95" y="42" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="16" fontWeight="800">
            Şekil
          </text>
          <text x="95" y="72" textAnchor="middle" fill={V5_COLORS.text} fontSize="15" fontWeight="600">
            İlişkili bilgiyi
          </text>
          <text x="95" y="96" textAnchor="middle" fill={V5_COLORS.text} fontSize="15" fontWeight="600">
            gruplar
          </text>
        </g>

        {/* Numeric Table */}
        <g transform="translate(474, 294)">
          <rect width="260" height="128" rx="10" fill="#FFFFFF" stroke={V5_COLORS.borderStrong} strokeWidth="2" />
          <rect width="260" height="32" rx="10" fill={V5_COLORS.surfaceSoft} />
          <text x="72" y="21" textAnchor="middle" fill={V5_COLORS.text} fontSize="14" fontWeight="800">Atık Türü</text>
          <text x="200" y="21" textAnchor="middle" fill={V5_COLORS.text} fontSize="14" fontWeight="800">Oran</text>
          <line x1="140" y1="0" x2="140" y2="128" stroke={V5_COLORS.border} strokeWidth="1.5" />
          <line x1="0" y1="64" x2="260" y2="64" stroke={V5_COLORS.border} strokeWidth="1.5" />
          <line x1="0" y1="96" x2="260" y2="96" stroke={V5_COLORS.border} strokeWidth="1.5" />
          <text x="72" y="54" textAnchor="middle" fill={V5_COLORS.muted} fontSize="14">Kâğıt</text>
          <text x="200" y="54" textAnchor="middle" fill={V5_COLORS.success} fontSize="14" fontWeight="700">%45</text>
          <text x="72" y="86" textAnchor="middle" fill={V5_COLORS.muted} fontSize="14">Plastik</text>
          <text x="200" y="86" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="14" fontWeight="700">%35</text>
          <text x="72" y="118" textAnchor="middle" fill={V5_COLORS.muted} fontSize="14">Cam</text>
          <text x="200" y="118" textAnchor="middle" fill={V5_COLORS.text} fontSize="14" fontWeight="700">%20</text>
        </g>

        {/* Photo snapping inside boundary */}
        <g transform={`translate(${r2(photoX)}, ${r2(photoY + 64)})`}>
          <EcoGraphic cx={0} cy={0} scale={0.95} />
          {stage < 2 && (
            <text x="0" y="68" textAnchor="middle" fill={V5_COLORS.error} fontSize="13" fontWeight="800">
              Sınır dışında
            </text>
          )}
        </g>

        {/* Ses ve Video pill shown in insert strip */}
        {stage >= 1 && (
          <g transform="translate(242, 226)">
            <rect width="176" height="32" rx="16" fill={V5_COLORS.surfaceSoft} stroke={V5_COLORS.borderStrong} strokeWidth="1.5" />
            <text x="88" y="21" textAnchor="middle" fill={V5_COLORS.text} fontSize="14" fontWeight="700">
              + Ses  •  + Video
            </text>
          </g>
        )}
      </EditorShell>

      <CaptionLine text="Kılavuz çizgileri ögeleri hizalar ve taşmayı önler." y={534} />
    </svg>
  );
}

/** SCENE 09 — En-Boy Oranını Koru (spatial-transformation) */
export function Scene09EnBoyOrani(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Yan kenar tutamacından', fallbackProgress: 0.22 },
    { phrase: 'Geri alıp köşe', fallbackProgress: 0.48 },
    { phrase: 'düşük kaliteli', fallbackProgress: 0.78 },
  ]);

  const stretchT = stage === 1 ? easeInOutCubic(stageProgress) : 0;
  const cornerT = stage === 2 ? easeOutCubic(stageProgress) : stage >= 3 ? 1 : 0;
  const scaleX = stage === 1 ? lerp(1, 1.56, stretchT) : lerp(1, 1.24, cornerT);
  const scaleY = stage === 1 ? 1 : lerp(1, 1.24, cornerT);
  const isBlur = stage >= 3;
  useV5Sfx(stage === 1, props.isPlaying, 'tick', 0.2);
  useV5Sfx(stage === 2, props.isPlaying, 'pop', 0.22);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="En-boy oranını koruyarak boyutlandırma">
      <V5StageBg idPrefix="s5-09" />
      <V5Header
        title="En-Boy Oranını Koru"
        subtitle="Köşe tutamacı ve görsel kalitesi"
        thumbnail={props.thumbnail}
      />

      {/* Main transformation stage */}
      <g transform="translate(640, 326)">
        <rect x="-260" y="-142" width="520" height="284" rx="18" fill={V5_COLORS.surface} stroke={V5_COLORS.border} strokeWidth="2" />

        <EcoGraphic cx={0} cy={0} scaleX={scaleX} scaleY={scaleY} blur={isBlur} />

        {/* Dynamic selection frame + handles */}
        <rect
          x={r2(-78 * scaleX)}
          y={r2(-52 * scaleY)}
          width={r2(156 * scaleX)}
          height={r2(104 * scaleY)}
          fill="none"
          stroke={stage === 1 ? V5_COLORS.error : V5_COLORS.success}
          strokeWidth="2.5"
        />
        {/* Side handle highlighted when stretching */}
        <circle
          cx={r2(78 * scaleX)}
          cy="0"
          r={stage === 1 ? '10' : '6'}
          fill={stage === 1 ? V5_COLORS.error : '#FFFFFF'}
          stroke={stage === 1 ? '#FFFFFF' : V5_COLORS.borderStrong}
          strokeWidth="2"
        />
        {/* Corner handle highlighted when preserving ratio */}
        <circle
          cx={r2(78 * scaleX)}
          cy={r2(52 * scaleY)}
          r={stage === 2 ? '10' : '6'}
          fill={stage === 2 ? V5_COLORS.success : '#FFFFFF'}
          stroke={stage === 2 ? '#FFFFFF' : V5_COLORS.borderStrong}
          strokeWidth="2"
        />

        {/* Pixel grid overlay demonstrating blur when low-res image is enlarged */}
        {isBlur && (
          <g opacity="0.45">
            {Array.from({ length: 8 }).map((_, i) => (
              <line key={`pv-${i}`} x1={-88 + i * 25} y1="-64" x2={-88 + i * 25} y2="64" stroke="#0F172A" strokeWidth="1" />
            ))}
            {Array.from({ length: 5 }).map((_, i) => (
              <line key={`ph-${i}`} x1="-96" y1={-56 + i * 28} x2="96" y2={-56 + i * 28} stroke="#0F172A" strokeWidth="1" />
            ))}
          </g>
        )}

        {/* Status badge inside card */}
        <rect
          x="-118"
          y="92"
          width="236"
          height="34"
          rx="17"
          fill={stage === 1 ? V5_COLORS.errorSoft : isBlur ? V5_COLORS.warningSoft : V5_COLORS.successSoft}
        />
        <text
          x="0"
          y="115"
          textAnchor="middle"
          fill={stage === 1 ? V5_COLORS.error : isBlur ? V5_COLORS.warning : V5_COLORS.success}
          fontSize="16"
          fontWeight="800"
        >
          {stage === 1
            ? 'Kenar tutamacı → Bozuldu'
            : isBlur
              ? 'Düşük kalite → Bulanıklaştı'
              : 'Köşe tutamacı → Oran korundu'}
        </text>
      </g>

      <CaptionLine text="Doğal şekil için köşe tutamacından boyutlandır." y={534} />
    </svg>
  );
}

/** SCENE 10 — Geçiş ve Animasyon Farkı (before-after) */
export function Scene10GecisVeAnimasyon(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'animasyon denir', fallbackProgress: 0.45 },
    { phrase: 'Biri sayfalar', fallbackProgress: 0.75 },
  ]);
  const slideMove = stage === 0 ? easeInOutCubic(clamp01(stageProgress * 1.4)) : 1;
  const objMove = stage >= 1 ? easeOutCubic(clamp01(stage === 1 ? stageProgress * 1.4 : 1)) : 0;
  useV5Sfx(stage === 0 && slideMove > 0.1, props.isPlaying, 'whoosh', 0.18);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Slayt geçişi ve nesne animasyonu farkı">
      <V5StageBg idPrefix="s5-10" />
      <V5Header
        title="Geçiş ve Animasyon Farkı"
        subtitle="Sayfalar arası ve sayfa içi hareket"
        thumbnail={props.thumbnail}
      />

      {/* Left: Slide Transition (Whole slide changes A -> B) */}
      <g>
        <rect x="130" y="168" width="470" height="310" rx="16" fill={V5_COLORS.surface} stroke={stage === 0 ? V5_COLORS.accent : V5_COLORS.border} strokeWidth={stage === 0 ? '3' : '2'} />
        <text x="365" y="210" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="22" fontWeight="800">
          Slayt Geçişi
        </text>
        <clipPath id="s5-10-clip">
          <rect x="172" y="232" width="386" height="190" rx="12" />
        </clipPath>
        <g clipPath="url(#s5-10-clip)">
          <g transform={`translate(${r2(172 - slideMove * 386)}, 232)`}>
            <rect width="386" height="190" rx="12" fill="#E0F2FE" />
            <text x="193" y="106" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="34" fontWeight="900">
              SLAYT A
            </text>
          </g>
          <g transform={`translate(${r2(172 + (1 - slideMove) * 386)}, 232)`}>
            <rect width="386" height="190" rx="12" fill="#0F172A" />
            <text x="193" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="34" fontWeight="900">
              SLAYT B
            </text>
          </g>
        </g>
        <text x="365" y="454" textAnchor="middle" fill={V5_COLORS.muted} fontSize="17" fontWeight="700">
          Tüm sayfa değişir
        </text>
      </g>

      {/* Right: Object Animation (Slide stays, single text moves) */}
      <g>
        <rect x="680" y="168" width="470" height="310" rx="16" fill={V5_COLORS.surface} stroke={stage >= 1 ? V5_COLORS.success : V5_COLORS.border} strokeWidth={stage >= 1 ? '3' : '2'} />
        <text x="915" y="210" textAnchor="middle" fill={V5_COLORS.success} fontSize="22" fontWeight="800">
          Nesne Animasyonu
        </text>
        <rect x="722" y="232" width="386" height="190" rx="12" fill="#F8FAFC" stroke={V5_COLORS.borderStrong} strokeWidth="2" />
        <text x="752" y="280" fill={V5_COLORS.text} fontSize="20" fontWeight="800">
          Sabit Slayt
        </text>
        <g transform={`translate(${r2(lerp(820, 752, objMove))}, 318)`} opacity={r2(0.25 + objMove * 0.75)}>
          <rect width="230" height="54" rx="10" fill={V5_COLORS.successSoft} stroke={V5_COLORS.success} strokeWidth="2" />
          <text x="115" y="34" textAnchor="middle" fill={V5_COLORS.success} fontSize="19" fontWeight="800">
            Hareket eden yazı
          </text>
        </g>
        <text x="915" y="454" textAnchor="middle" fill={V5_COLORS.muted} fontSize="17" fontWeight="700">
          Sayfa içi tek öge hareket eder
        </text>
      </g>

      <CaptionLine text="Geçiş sayfalar arasında, animasyon sayfa içinde gerçekleşir." y={534} />
    </svg>
  );
}
