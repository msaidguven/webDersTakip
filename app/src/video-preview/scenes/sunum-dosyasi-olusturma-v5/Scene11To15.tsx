'use client';

import React from 'react';
import {
  clamp01,
  cueStage,
  easeInOutCubic,
  easeOutCubic,
  hasReachedCue,
  lerp,
} from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CaptionLine,
  EcoGraphic,
  EditorShell,
  r2,
  ThinkTimer,
  useV5Sfx,
  V5_COLORS,
  V5Header,
  V5StageBg,
} from './shared';

/** SCENE 11 — Efektleri Ölçülü Kullan (knowledge-challenge) */
export function Scene11EfektleriOlculuKullan(props: PreviewSceneProps) {
  const showAnswer = hasReachedCue(props, 'Hayır. Sürekli', 0.45);
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Bir düşün', fallbackProgress: 0.28 },
    { phrase: 'Hayır. Sürekli', fallbackProgress: 0.45 },
  ]);
  const isThinking = stage === 1 && !showAnswer;
  const countdownVal = isThinking ? Math.max(1, 3 - Math.floor(stageProgress * 3)) : 1;

  useV5Sfx(showAnswer, props.isPlaying, 'victory', 0.2);

  const chaos = showAnswer ? 0 : 1;
  const bounceY = Number((Math.sin(props.sceneTime * 6.5) * 14 * chaos).toFixed(2));
  const spinDeg = Number(((props.sceneTime * 110) % 360 * chaos).toFixed(2));

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Aşırı efekt ve sade tasarım karşılaştırması">
      <V5StageBg idPrefix="s5-11" accent={V5_COLORS.warning} />
      <V5Header
        title="Efektleri Ölçülü Kullan"
        subtitle="Her kelimenin hareket ettiği sunumu takip etmek kolay mı?"
        thumbnail={props.thumbnail}
        accent={V5_COLORS.warning}
      />

      {/* Slide Stage */}
      <g transform="translate(240, 148)">
        <rect
          width="800"
          height="324"
          rx="18"
          fill={V5_COLORS.surface}
          stroke={showAnswer ? V5_COLORS.success : V5_COLORS.warning}
          strokeWidth="3"
        />

        {/* Animated text that calms down when answer opens */}
        <g transform={`translate(400, ${r2(104 + bounceY)})`}>
          <text textAnchor="middle" fill={V5_COLORS.text} fontSize="34" fontWeight="800">
            Geri Dönüşüm
          </text>
        </g>

        {/* Spinning geometric shape calming down */}
        <g transform={`translate(170, 214) rotate(${r2(spinDeg)})`}>
          <rect x="-36" y="-36" width="72" height="72" rx="14" fill={showAnswer ? V5_COLORS.successSoft : V5_COLORS.warningSoft} stroke={showAnswer ? V5_COLORS.success : V5_COLORS.warning} strokeWidth="2.5" />
          <text y="6" textAnchor="middle" fill={showAnswer ? V5_COLORS.success : V5_COLORS.warning} fontSize="15" fontWeight="800">
            Kâğıt
          </text>
        </g>

        <g transform={`translate(400, ${r2(214 - bounceY * 0.7)})`}>
          <rect x="-64" y="-36" width="128" height="72" rx="14" fill={V5_COLORS.accentSoft} stroke={V5_COLORS.accent} strokeWidth="2.5" />
          <text y="6" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="15" fontWeight="800">
            Cam
          </text>
        </g>

        <g transform={`translate(630, 214) rotate(${r2(-spinDeg * 0.8)})`}>
          <rect x="-36" y="-36" width="72" height="72" rx="14" fill={showAnswer ? V5_COLORS.successSoft : V5_COLORS.errorSoft} stroke={showAnswer ? V5_COLORS.success : V5_COLORS.error} strokeWidth="2.5" />
          <text y="6" textAnchor="middle" fill={showAnswer ? V5_COLORS.success : V5_COLORS.error} fontSize="15" fontWeight="800">
            Metal
          </text>
        </g>

        {/* Answer badge inside slide bottom only after pause */}
        {showAnswer && (
          <g transform="translate(400, 286)">
            <rect x="-230" y="-20" width="460" height="40" rx="20" fill={V5_COLORS.successSoft} stroke={V5_COLORS.success} strokeWidth="2" />
            <text y="6" textAnchor="middle" fill={V5_COLORS.success} fontSize="18" fontWeight="800">
              Hayır — Sade ve amaca uygun efekt kullan
            </text>
          </g>
        )}
      </g>

      <CaptionLine text={showAnswer ? 'Efektler süsleme değil, dikkat yönetimi içindir.' : 'Cevabını düşün...'} y={518} />
      {isThinking && <ThinkTimer y={578} value={countdownVal} progress={stageProgress} />}
    </svg>
  );
}

/** SCENE 12 — Telif Hakkı ve Dijital Etik (process-flow) */
export function Scene12TelifVeEtik(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Telif hakkı', fallbackProgress: 0.2 },
    { phrase: 'Creative Commons', fallbackProgress: 0.44 },
    { phrase: 'Her durumda lisans', fallbackProgress: 0.82 },
  ]);
  const lineT = stage === 0 ? 0.1 : stage === 1 ? lerp(0.1, 0.5, stageProgress) : stage === 2 ? lerp(0.5, 0.9, stageProgress) : 1;
  const approved = stage >= 3;
  useV5Sfx(approved, props.isPlaying, 'victory', 0.18);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Telif hakkı, Creative Commons ve kamu malı kontrolü">
      <V5StageBg idPrefix="s5-12" accent={V5_COLORS.success} />
      <V5Header
        title="Telif Hakkı ve Dijital Etik"
        subtitle="Lisans kontrolü ve emeğe saygı"
        thumbnail={props.thumbnail}
        accent={V5_COLORS.success}
      />

      {/* Left: Image undergoing license inspection */}
      <g transform="translate(260, 326)">
        <rect x="-130" y="-142" width="260" height="284" rx="16" fill={V5_COLORS.surface} stroke={approved ? V5_COLORS.success : V5_COLORS.warning} strokeWidth="3" />
        <EcoGraphic cx={0} cy={-26} scale={0.95} />
        <rect x="-98" y="54" width="196" height="36" rx="18" fill={approved ? V5_COLORS.successSoft : V5_COLORS.warningSoft} />
        <text y="78" textAnchor="middle" fill={approved ? V5_COLORS.success : V5_COLORS.warning} fontSize="15" fontWeight="800">
          {approved ? 'Kaynak ve lisans onaylı' : 'Kaynak belirtilmemiş'}
        </text>
        <text y="116" textAnchor="middle" fill={V5_COLORS.muted} fontSize="14" fontWeight="600">
          Eser sahibi bilgisi gerekli
        </text>
      </g>

      {/* Connecting flow line */}
      <line x1="390" y1="326" x2={r2(lerp(390, 500, clamp01(lineT * 2)))} y2="326" stroke={V5_COLORS.success} strokeWidth="4" strokeLinecap="round" />

      {/* Right: Rights & License Spectrum */}
      <g transform="translate(500, 174)">
        {/* Telif hakkı band */}
        <rect width="650" height="86" rx="14" fill={V5_COLORS.surface} stroke={stage >= 1 ? V5_COLORS.accent : V5_COLORS.border} strokeWidth={stage >= 1 ? '2.5' : '2'} />
        <text x="26" y="34" fill={V5_COLORS.accentDark} fontSize="19" fontWeight="800">
          Telif Hakkı
        </text>
        <text x="26" y="64" fill={V5_COLORS.text} fontSize="17" fontWeight="600">
          Manevi haklar (eserin sahibi)  •  Mali haklar (ekonomik kullanım)
        </text>

        {/* Creative Commons & Kamu Malı & Kişisel Fotoğraf */}
        <g transform="translate(0, 108)" opacity={r2(stage >= 2 ? 1 : 0.35)}>
          <rect width="206" height="190" rx="14" fill={V5_COLORS.surface} stroke={V5_COLORS.accent} strokeWidth="2" />
          <text x="103" y="38" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="17" fontWeight="800">
            Creative Commons
          </text>
          <text x="103" y="78" textAnchor="middle" fill={V5_COLORS.muted} fontSize="15" fontWeight="600">
            Belirli kullanım
          </text>
          <text x="103" y="102" textAnchor="middle" fill={V5_COLORS.muted} fontSize="15" fontWeight="600">
            koşulları sunar
          </text>
          <rect x="43" y="128" width="120" height="30" rx="15" fill={V5_COLORS.accentSoft} />
          <text x="103" y="148" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="13" fontWeight="800">
            Koşulu oku
          </text>

          <g transform="translate(222, 0)">
            <rect width="206" height="190" rx="14" fill={V5_COLORS.surface} stroke={V5_COLORS.success} strokeWidth="2" />
            <text x="103" y="38" textAnchor="middle" fill={V5_COLORS.success} fontSize="17" fontWeight="800">
              Kamu Malı
            </text>
            <text x="103" y="78" textAnchor="middle" fill={V5_COLORS.muted} fontSize="15" fontWeight="600">
              Daha geniş
            </text>
            <text x="103" y="102" textAnchor="middle" fill={V5_COLORS.muted} fontSize="15" fontWeight="600">
              kullanım sınırı
            </text>
            <rect x="43" y="128" width="120" height="30" rx="15" fill={V5_COLORS.successSoft} />
            <text x="103" y="148" textAnchor="middle" fill={V5_COLORS.success} fontSize="13" fontWeight="800">
              Kaynağı yaz
            </text>
          </g>

          <g transform="translate(444, 0)">
            <rect width="206" height="190" rx="14" fill={V5_COLORS.surface} stroke={V5_COLORS.borderStrong} strokeWidth="2" />
            <text x="103" y="38" textAnchor="middle" fill={V5_COLORS.text} fontSize="17" fontWeight="800">
              Kişisel Fotoğraf
            </text>
            <text x="103" y="78" textAnchor="middle" fill={V5_COLORS.muted} fontSize="15" fontWeight="600">
              Kendi çektiğin
            </text>
            <text x="103" y="102" textAnchor="middle" fill={V5_COLORS.muted} fontSize="15" fontWeight="600">
              özgün görsel
            </text>
            <rect x="43" y="128" width="120" height="30" rx="15" fill={V5_COLORS.surfaceSoft} />
            <text x="103" y="148" textAnchor="middle" fill={V5_COLORS.text} fontSize="13" fontWeight="800">
              Güvenli
            </text>
          </g>
        </g>
      </g>

      <CaptionLine text="Lisans koşullarını kontrol et ve kaynağı belirt." y={534} />
    </svg>
  );
}

/** SCENE 13 — Kaynakça Slaydı (macro-focus) */
export function Scene13KaynakcaSlaydi(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'kitapları', fallbackProgress: 0.2 },
    { phrase: 'Kaynakça, bilgilerin', fallbackProgress: 0.56 },
  ]);
  const listT = stage >= 1 ? (stage === 1 ? easeOutCubic(stageProgress) : 1) : 0;

  const items = [
    { type: 'Kitap', text: '5. Sınıf Bilişim Teknolojileri Ders Materyali' },
    { type: 'Web', text: 'MEB EBA Dijital İçerik Kaynakları' },
    { type: 'Görsel', text: 'Doğa Çizimi — Özgün çalışma / CC lisansı' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Kaynakça slaydının oluşturulması">
      <V5StageBg idPrefix="s5-13" accent={V5_COLORS.success} />
      <V5Header
        title="Kaynakça Slaydı"
        subtitle="Emeğe saygı ve güvenilirlik"
        thumbnail={props.thumbnail}
        accent={V5_COLORS.success}
      />

      <g transform="translate(220, 156)">
        <rect width="840" height="334" rx="18" fill={V5_COLORS.surface} stroke={V5_COLORS.success} strokeWidth="3" />
        <rect width="840" height="12" rx="6" fill={V5_COLORS.success} />
        <text x="48" y="68" fill={V5_COLORS.text} fontSize="32" fontWeight="800">
          Kaynakça
        </text>
        <line x1="48" y1="84" x2="792" y2="84" stroke={V5_COLORS.border} strokeWidth="2" />

        {items.map((it, idx) => {
          const itemT = clamp01((listT - idx * 0.22) / 0.4);
          return (
            <g
              key={it.type}
              transform={`translate(48, ${r2(114 + idx * 66 + lerp(16, 0, itemT))})`}
              opacity={r2(0.18 + itemT * 0.82)}
            >
              <rect width="88" height="38" rx="10" fill={V5_COLORS.successSoft} />
              <text x="44" y="25" textAnchor="middle" fill={V5_COLORS.success} fontSize="15" fontWeight="800">
                {it.type}
              </text>
              <text x="112" y="25" fill={V5_COLORS.text} fontSize="20" fontWeight="600">
                {it.text}
              </text>
            </g>
          );
        })}
      </g>

      <CaptionLine text="Kaynakça, emeğe saygı ve bilimsel güvenilirlik sağlar." y={534} />
    </svg>
  );
}

/** SCENE 14 — Dosya Formatları: PPTX, ODP, PDF (before-after) */
export function Scene14DosyaFormatlari(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Nokta PPTX', fallbackProgress: 0.24 },
    { phrase: 'PDF ise', fallbackProgress: 0.62 },
  ]);
  const activeFormat = stage === 0 ? 'pptx' : stage === 1 ? (stageProgress > 0.5 ? 'odp' : 'pptx') : 'pdf';
  const isPdf = activeFormat === 'pdf';
  useV5Sfx(stage === 2, props.isPlaying, 'tick', 0.2);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="PPTX, ODP ve PDF dosya formatları karşılaştırması">
      <V5StageBg idPrefix="s5-14" />
      <V5Header
        title="Dosya Formatları"
        subtitle="PPTX, ODP ve PDF kullanım farkı"
        thumbnail={props.thumbnail}
      />

      <EditorShell x={160} y={136} w={960} h={358} title={`Cevre_Bilinci_Sunumu.${activeFormat}`} activeMenu="Dosya">
        {/* Format Selector Tabs inside editor */}
        <g transform="translate(228, 198)">
          {(['pptx', 'odp', 'pdf'] as const).map((fmt, i) => {
            const act = activeFormat === fmt;
            return (
              <g key={fmt} transform={`translate(${i * 150}, 0)`}>
                <rect
                  width="126"
                  height="38"
                  rx="10"
                  fill={act ? (fmt === 'pdf' ? V5_COLORS.warningSoft : V5_COLORS.accentSoft) : V5_COLORS.surfaceSoft}
                  stroke={act ? (fmt === 'pdf' ? V5_COLORS.warning : V5_COLORS.accent) : V5_COLORS.border}
                  strokeWidth="2"
                />
                <text
                  x="63"
                  y="25"
                  textAnchor="middle"
                  fill={act ? (fmt === 'pdf' ? V5_COLORS.warning : V5_COLORS.accentDark) : V5_COLORS.muted}
                  fontSize="16"
                  fontWeight="800"
                >
                  .{fmt}
                </text>
              </g>
            );
          })}
        </g>

        {/* Live Output Window */}
        <g transform="translate(228, 256)">
          <rect
            width="824"
            height="208"
            rx="14"
            fill={isPdf ? '#F8FAFC' : '#FFFFFF'}
            stroke={isPdf ? V5_COLORS.warning : V5_COLORS.success}
            strokeWidth="2.5"
          />
          {/* Selectable handles only in editable PPTX / ODP */}
          {!isPdf && (
            <g>
              <rect x="44" y="42" width="380" height="82" rx="8" fill="none" stroke={V5_COLORS.accent} strokeWidth="2" strokeDasharray="6 4" />
              <circle cx="44" cy="42" r="5" fill={V5_COLORS.accent} />
              <circle cx="424" cy="124" r="5" fill={V5_COLORS.accent} />
            </g>
          )}
          <text x="64" y="92" fill={V5_COLORS.text} fontSize="28" fontWeight="800">
            Çevre Bilinci Sunumu
          </text>
          <text x="64" y="156" fill={isPdf ? V5_COLORS.warning : V5_COLORS.success} fontSize="19" fontWeight="800">
            {activeFormat === 'pptx' && 'Düzenlenebilir sunum dosyası'}
            {activeFormat === 'odp' && 'Düzenlenebilir açık belge sunumu'}
            {activeFormat === 'pdf' && 'Sabit belge • Animasyonlar çalışmaz'}
          </text>
          <EcoGraphic cx={664} cy={104} scale={0.85} />
        </g>
      </EditorShell>

      <CaptionLine text="Düzenlemek için .pptx/.odp, sabit paylaşım için .pdf kullan." y={534} />
    </svg>
  );
}

/** SCENE 15 — Kaydetme ve Yedekleme (process-flow) */
export function Scene15KaydetmeVeYedekleme(props: PreviewSceneProps) {
  const { stage, stageProgress } = cueStage(props, [
    { phrase: 'Cevre_Bilinci_Sunumu', fallbackProgress: 0.25 },
    { phrase: 'ikinci bir kopyasını', fallbackProgress: 0.56 },
  ]);
  const copyT = stage >= 2 ? easeInOutCubic(stageProgress) : 0;
  useV5Sfx(stage === 2, props.isPlaying, 'pop', 0.22);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full select-none" aria-label="Anlamlı dosya adı verme ve yedekleme">
      <V5StageBg idPrefix="s5-15" />
      <V5Header
        title="Kaydetme ve Yedekleme"
        subtitle="Anlamlı dosya adı ve güvenli kopya"
        thumbnail={props.thumbnail}
      />

      {/* Primary Storage Node */}
      <g transform="translate(290, 326)">
        <rect x="-170" y="-110" width="340" height="220" rx="18" fill={V5_COLORS.surface} stroke={V5_COLORS.accent} strokeWidth="3" />
        <text y="-64" textAnchor="middle" fill={V5_COLORS.accentDark} fontSize="18" fontWeight="800">
          Ana Konum
        </text>
        <rect x="-136" y="-28" width="272" height="52" rx="10" fill={V5_COLORS.accentSoft} stroke={V5_COLORS.accent} strokeWidth="2" />
        <text y="4" textAnchor="middle" fill={V5_COLORS.text} fontSize="17" fontWeight="800">
          {stage >= 1 ? 'Cevre_Bilinci_Sunumu' : 'Adsiz_Sunum'}
        </text>
        <text y="64" textAnchor="middle" fill={V5_COLORS.success} fontSize="16" fontWeight="700">
          {stage >= 1 ? 'Kaydedildi' : 'İsim bekleniyor'}
        </text>
      </g>

      {/* Transfer Track */}
      <line x1="460" y1="326" x2="820" y2="326" stroke={V5_COLORS.borderStrong} strokeWidth="5" strokeDasharray="10 8" />
      <line
        x1="460"
        y1="326"
        x2={r2(lerp(460, 820, copyT))}
        y2="326"
        stroke={V5_COLORS.success}
        strokeWidth="5"
        strokeLinecap="round"
      />
      {/* Moving backup copy token */}
      {copyT > 0.02 && copyT < 0.99 && (
        <g transform={`translate(${r2(lerp(480, 800, copyT))}, 326)`}>
          <rect x="-26" y="-18" width="52" height="36" rx="8" fill={V5_COLORS.success} />
          <text y="5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800">
            .pptx
          </text>
        </g>
      )}

      {/* Backup Storage Node */}
      <g transform="translate(990, 326)">
        <rect x="-170" y="-110" width="340" height="220" rx="18" fill={V5_COLORS.surface} stroke={copyT > 0.9 ? V5_COLORS.success : V5_COLORS.border} strokeWidth="3" />
        <text y="-64" textAnchor="middle" fill={V5_COLORS.success} fontSize="18" fontWeight="800">
          Yedek Konum
        </text>
        <rect x="-136" y="-28" width="272" height="52" rx="10" fill={copyT > 0.9 ? V5_COLORS.successSoft : V5_COLORS.surfaceSoft} stroke={copyT > 0.9 ? V5_COLORS.success : V5_COLORS.border} strokeWidth="2" />
        <text y="4" textAnchor="middle" fill={copyT > 0.9 ? V5_COLORS.success : V5_COLORS.muted} fontSize="17" fontWeight="800">
          {copyT > 0.9 ? 'Cevre_Bilinci_Sunumu' : 'Kopya bekleniyor'}
        </text>
        <text y="64" textAnchor="middle" fill={copyT > 0.9 ? V5_COLORS.success : V5_COLORS.muted} fontSize="16" fontWeight="700">
          {copyT > 0.9 ? 'Veri kaybına karşı güvenli' : 'Ayrı klasör / sürücü'}
        </text>
      </g>

      <CaptionLine text="Anlamlı isim ver ve ikinci bir kopyayı yedekle." y={534} />
    </svg>
  );
}
