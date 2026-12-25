'use client';

import React from 'react';
import { clamp01, cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CactusIllustration,
  DaisyIllustration,
  TulipIllustration,
  V4AiCore,
  V4BottomBanner,
  V4_COLORS,
  V4LabBackground,
  V4SceneHeader,
} from './shared';

/**
 * SAHNE 0 — Açılış: Yanlış Tahmin (Selamlamasız, ilk saniyede görsel problem)
 */
export function V4Scene00OpeningProblem(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yanlış Tahmin">
        <V4LabBackground accent={V4_COLORS.orange} />
        <CactusIllustration x={420} y={360} scale={1.9} />
        <rect x="650" y="290" width="320" height="120" rx="22" fill={V4_COLORS.redSoft} stroke={V4_COLORS.red} strokeWidth="4" />
        <text x="810" y="345" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="22" fontWeight="700">
          Tahmin:
        </text>
        <text x="810" y="385" textAnchor="middle" fill={V4_COLORS.white} fontSize="34" fontWeight="900">
          Domates ✕
        </text>
      </svg>
    );
  }

  // 1) Fotoğraf sisteme girer (0..0.18)
  const photoSlide = easeOutCubic(segment(progress, 0, 0.16));
  // 2) Tarama çizgisi geçer (0.14..0.32)
  const scanT = segment(progress, 0.14, 0.30);
  // 3) Yanlış etiket "Domates" belirir (0.28..0.44)
  const wrongBadge = easeOutBack(cueProgress(props, 'yanlış', 0.26, 0.38));
  // 4) Soru & iki olası neden -> sonra kamera yanlış etikete yaklaşır -> başlık gelir
  const questionAppear = easeOutCubic(cueProgress(props, 'Peki', 0.40, 0.50));
  const titleStage = easeOutCubic(cueProgress(props, 'Bu sorunun cevabı', 0.78, 0.90));

  // Kamera yaklaşma efekti (odak yanlış etikete kayar)
  const zoomT = easeInOutCubic(cueProgress(props, 'öğretilen', 0.62, 0.76)) * (1 - titleStage);
  const camScale = lerp(1, 1.18, zoomT);
  const camX = lerp(0, -140, zoomT);
  const camY = lerp(0, -25, zoomT);

  const problemOpacity = 1 - titleStage;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Açılış: Yanlış Tahmin">
      <V4LabBackground accent={V4_COLORS.orange} />

      {/* Ana Problem Sahnesi */}
      {problemOpacity > 0.02 && (
        <g
          opacity={problemOpacity}
          transform={`translate(${640 + camX}, ${360 + camY}) scale(${camScale}) translate(-640, -360)`}
        >
          {/* Sol: Kaktüs fotoğrafı */}
          <g transform={`translate(${lerp(180, 390, photoSlide)}, 320)`} opacity={photoSlide}>
            <rect
              x="-135"
              y="-145"
              width="270"
              height="290"
              rx="24"
              fill={V4_COLORS.panel}
              stroke={V4_COLORS.blue}
              strokeWidth="3"
            />
            <CactusIllustration x={0} y={-14} scale={1.55} />
            <text x="0" y="118" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="20" fontWeight="700">
              Bitki Fotoğrafı
            </text>

            {/* Tarama çizgisi */}
            {scanT > 0 && scanT < 1 && (
              <line
                x1="-110"
                y1={lerp(-115, 85, scanT)}
                x2="110"
                y2={lerp(-115, 85, scanT)}
                stroke={V4_COLORS.turquoise}
                strokeWidth="4"
              />
            )}
          </g>

          {/* Veri akışı oku */}
          <g opacity={photoSlide}>
            <line
              x1="540"
              y1="320"
              x2="680"
              y2="320"
              stroke={V4_COLORS.blue}
              strokeWidth="4"
              strokeDasharray="10 8"
            />
            <polygon points="680,312 696,320 680,328" fill={V4_COLORS.blue} />
          </g>

          {/* Sağ: Yapay Zekâ Bitki Tanıma Sistemi & Yanlış Etiket */}
          <g transform="translate(885, 320)">
            <rect
              x="-175"
              y="-145"
              width="350"
              height="290"
              rx="24"
              fill={V4_COLORS.panel}
              stroke={wrongBadge > 0.2 ? V4_COLORS.red : V4_COLORS.border}
              strokeWidth="3.5"
            />
            <text x="0" y="-100" textAnchor="middle" fill={V4_COLORS.mutedGray} fontSize="18" fontWeight="700">
              YAPAY ZEKÂ TANIMA SİSTEMİ
            </text>

            {/* Yanlış etiket kutusu */}
            <g transform={`scale(${lerp(0.75, 1, wrongBadge)})`} opacity={wrongBadge}>
              <rect
                x="-135"
                y="-52"
                width="270"
                height="104"
                rx="18"
                fill={V4_COLORS.redSoft}
                stroke={V4_COLORS.red}
                strokeWidth="3.5"
              />
              <text x="0" y="-12" textAnchor="middle" fill={V4_COLORS.orange} fontSize="18" fontWeight="700">
                Üretilen Etiket
              </text>
              <text x="0" y="30" textAnchor="middle" fill={V4_COLORS.white} fontSize="36" fontWeight="900">
                Domates
              </text>
              {/* Küçük dijital hata rozeti */}
              <circle cx="114" cy="-34" r="18" fill={V4_COLORS.red} />
              <text x="114" y="-27" textAnchor="middle" fill={V4_COLORS.pureWhite} fontSize="20" fontWeight="900">
                !
              </text>
            </g>

            <text x="0" y="106" textAnchor="middle" fill={V4_COLORS.orange} fontSize="19" fontWeight="700">
              Gerçekte bu bir kaktüs!
            </text>
          </g>

          {/* Alt Soru & 2 olası neden */}
          {questionAppear > 0.02 && (
            <g transform={`translate(640, ${555 + (1 - questionAppear) * 18})`} opacity={questionAppear}>
              <text x="0" y="0" textAnchor="middle" fill={V4_COLORS.white} fontSize="28" fontWeight="800">
                Sence yapay zekâ neden yanlış karar verdi?
              </text>
              <g transform="translate(-165, 36)">
                <rect x="-125" y="0" width="250" height="48" rx="24" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="2.5" />
                <text x="0" y="31" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="700">
                  Yetersiz veri?
                </text>
              </g>
              <g transform="translate(165, 36)">
                <rect x="-125" y="0" width="250" height="48" rx="24" fill={V4_COLORS.redSoft} stroke={V4_COLORS.red} strokeWidth="2.5" />
                <text x="0" y="31" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="700">
                  Yanlış etiket?
                </text>
              </g>
            </g>
          )}
        </g>
      )}

      {/* Kapanışta Konu Başlığı (İlk 10 sn sonrasında belirir, liste/tanım yok) */}
      {titleStage > 0.02 && (
        <g opacity={titleStage} transform={`translate(640, ${350 + (1 - titleStage) * 20})`}>
          <rect
            x="-420"
            y="-95"
            width="840"
            height="190"
            rx="32"
            fill={V4_COLORS.panel}
            stroke={V4_COLORS.turquoise}
            strokeWidth="3.5"
          />
          <text x="0" y="-22" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="20" fontWeight="800" letterSpacing="1.6">
            6. SINIF • BİLİŞİM TEKNOLOJİLERİ VE YAZILIM
          </text>
          <text x="0" y="36" textAnchor="middle" fill={V4_COLORS.white} fontSize="48" fontWeight="900">
            Yapay Zekâda Verinin Rolü
          </text>
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 1 — Yapay Zekâ Nasıl Öğrenir?
 */
export function V4Scene01HowAiLearns(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Nasıl Öğrenir?">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Yapay Zekâ Nasıl Öğrenir?" thumbnail={false} />
        <V4AiCore x={640} y={370} scale={1.1} />
      </svg>
    );
  }

  const coreIn = easeOutBack(segment(progress, 0, 0.14));
  const photoMove = easeInOutCubic(cueProgress(props, 'fotoğraf', 0.12, 0.34));
  const voiceMove = easeInOutCubic(cueProgress(props, 'sesli', 0.28, 0.50));
  const textMove = easeInOutCubic(cueProgress(props, 'soruya', 0.44, 0.66));
  const processPulse = segment(progress, 0.55, 0.85);
  const outputIn = easeOutBack(cueProgress(props, 'girdi', 0.72, 0.90));

  const renderPacket = (t: number, startY: number, label: string, color: string, icon: 'photo' | 'wave' | 'text') => {
    const arrive = clamp01(t);
    if (arrive <= 0.01) return null;
    const x = lerp(220, 520, arrive);
    const y = lerp(startY, 360, arrive);
    const scale = lerp(1, 0.72, Math.max(0, (arrive - 0.7) / 0.3));
    const opacity = arrive > 0.92 ? lerp(1, 0, (arrive - 0.92) / 0.08) : 1;

    return (
      <g transform={`translate(${x}, ${y}) scale(${scale})`} opacity={opacity}>
        <rect x="-110" y="-38" width="220" height="76" rx="18" fill={V4_COLORS.panel} stroke={color} strokeWidth="2.5" />
        {icon === 'photo' && (
          <g transform="translate(-72, 0)">
            <rect x="-18" y="-15" width="36" height="30" rx="6" fill={V4_COLORS.turquoiseSoft} stroke={V4_COLORS.turquoise} strokeWidth="2" />
            <circle cx="-6" cy="-4" r="4" fill={V4_COLORS.orange} />
            <polygon points="-14,11 -2,-2 6,6 12,1 15,11" fill={V4_COLORS.turquoise} />
          </g>
        )}
        {icon === 'wave' && (
          <g transform="translate(-72, 0)" stroke={V4_COLORS.blue} strokeWidth="3.5" strokeLinecap="round">
            <line x1="-14" y1="-8" x2="-14" y2="8" />
            <line x1="-5" y1="-15" x2="-5" y2="15" />
            <line x1="4" y1="-11" x2="4" y2="11" />
            <line x1="13" y1="-6" x2="13" y2="6" />
          </g>
        )}
        {icon === 'text' && (
          <g transform="translate(-72, 0)">
            <rect x="-18" y="-14" width="36" height="28" rx="6" fill={V4_COLORS.orangeSoft} stroke={V4_COLORS.orange} strokeWidth="2" />
            <line x1="-10" y1="-4" x2="10" y2="-4" stroke={V4_COLORS.white} strokeWidth="2.5" />
            <line x1="-10" y1="5" x2="4" y2="5" stroke={V4_COLORS.orange} strokeWidth="2.5" />
          </g>
        )}
        <text x="18" y="6" textAnchor="middle" fill={V4_COLORS.white} fontSize="18" fontWeight="700">
          {label}
        </text>
      </g>
    );
  };

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Nasıl Öğrenir">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader title="Yapay Zekâ Nasıl Öğrenir?" subtitle="Verilerden örüntüleri yakalar ve sonuç üretir" />

      {/* Sol akış yolları */}
      <g stroke={V4_COLORS.border} strokeWidth="2" strokeDasharray="7 7" opacity="0.7">
        <path d="M 240 230 Q 410 230 540 345" fill="none" />
        <path d="M 240 360 L 540 360" fill="none" />
        <path d="M 240 490 Q 410 490 540 375" fill="none" />
      </g>

      {/* Hareketli veri paketleri */}
      {renderPacket(photoMove, 230, 'Bitki Fotoğrafı', V4_COLORS.turquoise, 'photo')}
      {renderPacket(voiceMove, 360, 'Ses Dalgası', V4_COLORS.blue, 'wave')}
      {renderPacket(textMove, 490, 'Metin Komutu', V4_COLORS.orange, 'text')}

      {/* Merkez: 2.5D Yapay Zekâ İşlem Merkezi */}
      <V4AiCore x={640} y={360} scale={coreIn} pulse={processPulse} label="İŞLEM MERKEZİ" />

      {/* Sağ: Çıktı oku ve Sonuç Kartı */}
      {outputIn > 0.02 && (
        <g opacity={outputIn}>
          <line x1="740" y1="360" x2="860" y2="360" stroke={V4_COLORS.turquoise} strokeWidth="4" />
          <polygon points="860,351 878,360 860,369" fill={V4_COLORS.turquoise} />
          <g transform={`translate(${lerp(940, 1020, outputIn)}, 360)`}>
            <rect
              x="-135"
              y="-95"
              width="270"
              height="190"
              rx="22"
              fill={V4_COLORS.panel}
              stroke={V4_COLORS.turquoise}
              strokeWidth="3"
            />
            <rect x="-85" y="-68" width="170" height="32" rx="16" fill={V4_COLORS.turquoiseSoft} />
            <text x="0" y="-46" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="15" fontWeight="800">
              ÜRETİLEN SONUÇ
            </text>
            <text x="0" y="4" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="800">
              Tahmin &amp; Sınıflandırma
            </text>
            <text x="0" y="40" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="16" fontWeight="600">
              Örüntüleri işleyerek karar üretir
            </text>
          </g>
        </g>
      )}

      <V4BottomBanner text="Veri → İşleme → Sonuç" accent={V4_COLORS.turquoise} appear={segment(progress, 0.2, 0.4)} />
    </svg>
  );
}

/**
 * SAHNE 2 — Veri ve Girdi Arasındaki Fark (28 °C + Fotoğraf Sorusu)
 */
export function V4Scene02DataVsInput(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri ve Girdi Farkı">
        <V4LabBackground accent={V4_COLORS.blue} />
        <V4SceneHeader title="Veri ve Girdi Arasındaki Fark" />
        <rect x="260" y="290" width="240" height="140" rx="22" fill={V4_COLORS.panel} stroke={V4_COLORS.blue} strokeWidth="3" />
        <text x="380" y="370" textAnchor="middle" fill={V4_COLORS.white} fontSize="42" fontWeight="900">
          28 °C
        </text>
        <V4AiCore x={880} y={360} scale={0.95} />
      </svg>
    );
  }

  // Bölüm 1: 28 °C veri -> girdi, Bölüm 2: Fotoğraf sorusu + cevap
  const part2 = easeOutCubic(cueProgress(props, 'fotoğraf bilgisayarda', 0.58, 0.66));
  const part1Opacity = 1 - part2;

  const thermoIn = easeOutCubic(segment(progress, 0, 0.14));
  const cardMove = easeInOutCubic(cueProgress(props, 'girdi', 0.24, 0.46));
  const isInputNow = cardMove > 0.65;

  const qIn = easeOutCubic(segment(progress, 0.60, 0.70));
  const ansIn = easeOutBack(cueProgress(props, 'tek başına', 0.80, 0.92));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Veri ve Girdi Arasındaki Fark">
      <V4LabBackground accent={V4_COLORS.blue} />
      <V4SceneHeader title="Veri ve Girdi Arasındaki Fark" subtitle="Veri ham bilgidir; sisteme sunulduğunda girdi olur" />

      {/* BÖLÜM 1: Termometre 28°C -> Veri Kartı -> Sisteme Hareket -> Girdi */}
      {part1Opacity > 0.02 && (
        <g opacity={part1Opacity}>
          {/* Sol: Termometre */}
          <g transform="translate(220, 355)" opacity={thermoIn}>
            <rect x="-75" y="-120" width="150" height="240" rx="24" fill={V4_COLORS.panel} stroke={V4_COLORS.border} strokeWidth="3" />
            <rect x="-12" y="-80" width="24" height="120" rx="12" fill={V4_COLORS.navyDeep} stroke={V4_COLORS.mutedGray} strokeWidth="2" />
            <rect x="-6" y="-42" width="12" height="82" rx="6" fill={V4_COLORS.orange} />
            <circle cx="0" cy="48" r="20" fill={V4_COLORS.orange} />
            <text x="0" y="96" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="18" fontWeight="700">
              Termometre
            </text>
          </g>

          {/* Hareket eden 28 °C Kartı */}
          <g transform={`translate(${lerp(450, 740, cardMove)}, 355)`} opacity={thermoIn}>
            <rect
              x="-115"
              y="-75"
              width="230"
              height="150"
              rx="22"
              fill={isInputNow ? V4_COLORS.turquoiseSoft : V4_COLORS.panel}
              stroke={isInputNow ? V4_COLORS.turquoise : V4_COLORS.blue}
              strokeWidth="3.5"
            />
            <rect
              x="-72"
              y="-56"
              width="144"
              height="30"
              rx="15"
              fill={isInputNow ? V4_COLORS.turquoise : V4_COLORS.blue}
            />
            <text x="0" y="-35" textAnchor="middle" fill={V4_COLORS.pureWhite} fontSize="16" fontWeight="900">
              {isInputNow ? 'GİRDİ' : 'VERİ'}
            </text>
            <text x="0" y="22" textAnchor="middle" fill={V4_COLORS.white} fontSize="42" fontWeight="900">
              28 °C
            </text>
            <text x="0" y="54" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="15" fontWeight="600">
              {isInputNow ? 'Sisteme aktarıldı' : 'Ham ölçüm değeri'}
            </text>
          </g>

          {/* Sağ: Yapay Zekâ Sistemi */}
          <V4AiCore
            x={1010}
            y={355}
            scale={0.95}
            pulse={cardMove}
            statusColor={isInputNow ? V4_COLORS.turquoise : V4_COLORS.blue}
          />

          <V4BottomBanner
            text={isInputNow ? 'Sisteme aktarıldığında: Girdi' : 'Veri: 28 °C'}
            accent={isInputNow ? V4_COLORS.turquoise : V4_COLORS.blue}
          />
        </g>
      )}

      {/* BÖLÜM 2: Kısa Soru & 2 sn Düşünme & Cevap */}
      {part2 > 0.02 && (
        <g opacity={part2}>
          <g transform={`translate(640, ${270 + (1 - qIn) * 16})`}>
            <rect
              x="-440"
              y="-90"
              width="880"
              height="180"
              rx="26"
              fill={V4_COLORS.panel}
              stroke={V4_COLORS.orange}
              strokeWidth="3"
            />
            <text x="0" y="-36" textAnchor="middle" fill={V4_COLORS.orange} fontSize="18" fontWeight="800">
              DÜŞÜNME SORUSU
            </text>
            <text x="0" y="14" textAnchor="middle" fill={V4_COLORS.white} fontSize="28" fontWeight="800">
              Bir fotoğraf bilgisayarda kayıtlı duruyorsa
            </text>
            <text x="0" y="54" textAnchor="middle" fill={V4_COLORS.lightGray} fontSize="28" fontWeight="800">
              veri midir, yoksa girdi midir?
            </text>
          </g>

          {/* Cevap Kartı (Düşünme süresi sonrası açılır) */}
          {ansIn > 0.02 && (
            <g transform={`translate(640, ${500 + (1 - ansIn) * 18})`} opacity={ansIn}>
              <rect
                x="-480"
                y="-70"
                width="960"
                height="140"
                rx="24"
                fill={V4_COLORS.turquoiseSoft}
                stroke={V4_COLORS.turquoise}
                strokeWidth="3"
              />
              <text x="0" y="-14" textAnchor="middle" fill={V4_COLORS.turquoise} fontSize="24" fontWeight="900">
                Fotoğraf tek başına VERİDİR.
              </text>
              <text x="0" y="28" textAnchor="middle" fill={V4_COLORS.white} fontSize="20" fontWeight="700">
                Bir yapay zekâ sistemine analiz edilmesi için gönderildiğinde GİRDİ olur.
              </text>
            </g>
          )}
        </g>
      )}
    </svg>
  );
}

/**
 * SAHNE 3 — Etiketleme: Yapay Zekâya Doğru İsimleri Öğretmek
 */
export function V4Scene03Labeling(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Etiketleme">
        <V4LabBackground accent={V4_COLORS.turquoise} />
        <V4SceneHeader title="Etiketleme: Veriye Doğru İsim Verme" />
        <CactusIllustration x={360} y={340} scale={1.3} />
        <DaisyIllustration x={640} y={340} scale={1.3} />
        <TulipIllustration x={920} y={340} scale={1.3} />
      </svg>
    );
  }

  // Yanlış etiketler, sürükle-bırak animasyonu, doğru onay
  const dragT = easeInOutCubic(cueProgress(props, 'etiketleme denir', 0.36, 0.64, 1.4));
  const confirmed = dragT > 0.85;
  const shake = progress > 0.14 && progress < 0.36 ? Number((Math.sin(progress * 90) * 5).toFixed(2)) : 0;

  // Başlangıçta yanlış konumlar:
  // Kaktüs x=310, Papatya x=640, Lale x=970
  // Başlangıç etiketleri: "Papatya" (310'da), "Lale" (640'da), "Kaktüs" (970'de)
  // Doğru konumlar: "Kaktüs" -> 310, "Papatya" -> 640, "Lale" -> 970
  const labels = [
    { name: 'Kaktüs', startX: 970, endX: 310, arcY: -65 },
    { name: 'Papatya', startX: 310, endX: 640, arcY: 45 },
    { name: 'Lale', startX: 640, endX: 970, arcY: 45 },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Etiketleme">
      <V4LabBackground accent={confirmed ? V4_COLORS.turquoise : V4_COLORS.red} />
      <V4SceneHeader
        title="Etiketleme: Doğru İsimleri Öğretmek"
        subtitle="Yanlış etiketler yapay zekâyı yanıltır; doğru etiketler güvenilir öğrenme sağlar"
        accent={confirmed ? V4_COLORS.turquoise : V4_COLORS.orange}
      />

      {/* Sabit 3 bitki kartı */}
      {[
        { x: 310, node: <CactusIllustration x={0} y={-20} scale={1.35} /> },
        { x: 640, node: <DaisyIllustration x={0} y={-20} scale={1.35} /> },
        { x: 970, node: <TulipIllustration x={0} y={-20} scale={1.35} /> },
      ].map((item, idx) => (
        <g key={idx} transform={`translate(${item.x + shake}, 310)`}>
          <rect
            x="-120"
            y="-120"
            width="240"
            height="210"
            rx="24"
            fill={V4_COLORS.panel}
            stroke={confirmed ? V4_COLORS.turquoise : V4_COLORS.red}
            strokeWidth="3"
          />
          {item.node}
        </g>
      ))}

      {/* Hareket eden etiket rozetleri (kartların üzerinde z-order) */}
      {labels.map((lbl) => {
        const curX = lerp(lbl.startX, lbl.endX, dragT);
        const curY = Number((475 + Math.sin(dragT * Math.PI) * lbl.arcY).toFixed(2));
        const badgeFill = confirmed ? V4_COLORS.turquoiseSoft : dragT > 0.05 && dragT < 0.9 ? V4_COLORS.blueSoft : V4_COLORS.redSoft;
        const badgeStroke = confirmed ? V4_COLORS.turquoise : dragT > 0.05 && dragT < 0.9 ? V4_COLORS.blue : V4_COLORS.red;

        return (
          <g key={lbl.name} transform={`translate(${curX + shake}, ${curY})`}>
            <rect
              x="-96"
              y="-30"
              width="192"
              height="60"
              rx="18"
              fill={badgeFill}
              stroke={badgeStroke}
              strokeWidth="3"
            />
            <text x="0" y="7" textAnchor="middle" fill={V4_COLORS.white} fontSize="22" fontWeight="800">
              {lbl.name} {confirmed ? '✓' : dragT < 0.1 ? '✕' : ''}
            </text>
          </g>
        );
      })}

      <V4BottomBanner
        text="Etiketleme = Veriye doğru isim verme"
        accent={confirmed ? V4_COLORS.turquoise : V4_COLORS.orange}
        appear={segment(progress, 0.05, 0.2)}
      />
    </svg>
  );
}
