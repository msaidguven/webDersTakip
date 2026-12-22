'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  CatIllustration,
  COLORS,
  DarkGridBg,
  DarkSceneHeader,
  DataPacket,
  DogIllustration,
  StatusBadge,
  ThinkingRing,
} from './shared';

/** Sahne 1: Kedi mi, köpek mi? */
export function V2Scene01CatOrDog(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const dogMove = easeInOutCubic(cueProgress(props, 'köpek fotoğrafı', 0.04, 0.2, 0.8));
  const scanPass = cueProgress(props, 'gösterdiğini', 0.14, 0.26, 0.65);
  const wrongResult = easeOutBack(cueProgress(props, 'bir kedi', 0.22, 0.36, 0.7));
  const openBox = easeOutCubic(cueProgress(props, 'veride', 0.38, 0.56, 0.9));
  const blurCards = easeOutCubic(cueProgress(props, 'öğreneceğiz', 0.54, 0.72, 0.85));
  const titleReveal = easeOutBack(cueProgress(props, 'Bugün', 0.56, 0.72, 0.8));
  const goal1 = easeOutCubic(cueProgress(props, 'girdileri', 0.66, 0.78, 0.5));
  const goal2 = easeOutCubic(cueProgress(props, 'doğrulayacağımızı', 0.76, 0.88, 0.5));
  const goal3 = easeOutCubic(cueProgress(props, 'kaydedeceğimizi', 0.84, 0.96, 0.5));
  const zoomBack = easeOutCubic(segment(progress, 0.15, 0.92));

  const camScale = lerp(1.07, 1.0, zoomBack);
  const dogX = lerp(215, 495, dogMove);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="440" y="180" width="400" height="320" rx="28" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="5" />
        <g transform="translate(240, 340)">
          <DogIllustration scale={1.7} />
        </g>
        <g transform="translate(1030, 330)">
          <rect x="-120" y="-60" width="240" height="120" rx="24" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="5" />
          <text y="12" textAnchor="middle" fill="#fca5a5" fontSize="42" fontWeight="900">
            KEDİ ✕
          </text>
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <defs>
        <filter id="v2-soft-blur">
          <feGaussianBlur stdDeviation={blurCards > 0.3 ? '1.6' : '0'} />
        </filter>
      </defs>
      <DarkGridBg />
      <g transform={`translate(640, 360) scale(${camScale}) translate(-640, -360)`}>
        <DarkSceneHeader
          title="Neden yanıldı?"
          subtitle="Cevap, onun neyle öğrendiğinde saklı: veride"
          thumbnail={thumbnail}
        />

        {/* Flow line */}
        <line x1="290" y1="300" x2="960" y2="300" stroke={COLORS.borderSubtle} strokeWidth="4" strokeDasharray="10 8" />

        {/* Left: Dog photo card moving toward scanner */}
        <g transform={`translate(${dogX}, 300)`}>
          <rect x="-86" y="-88" width="172" height="176" rx="22" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
          <g transform="translate(0, -10)">
            <DogIllustration scale={1.3} />
          </g>
          <text y="66" textAnchor="middle" fill={COLORS.textPrimary} fontSize="17" fontWeight="800">
            Köpek Fotoğrafı
          </text>
        </g>

        {/* Center: AI Box with scanner beam & inner training cards */}
        <g transform="translate(640, 300)">
          <rect x="-155" y="-122" width="310" height="244" rx="26" fill={COLORS.surfaceAlt} stroke={COLORS.data} strokeWidth="3.5" />
          <text y="-90" textAnchor="middle" fill={COLORS.data} fontSize="17" fontWeight="800">
            YAPAY ZEKÂ KUTUSU
          </text>

          {/* Scanner beam */}
          {scanPass > 0 && scanPass < 1 && (
            <rect
              x="-135"
              y={-68 + scanPass * 136}
              width="270"
              height="10"
              rx="5"
              fill={COLORS.data}
              opacity="0.8"
            />
          )}

          {/* Inner training cards revealed at "veride", then slightly blurred */}
          <g opacity={openBox} filter="url(#v2-soft-blur)">
            <rect x="-132" y="-70" width="264" height="168" rx="16" fill="#081223" stroke={COLORS.borderSubtle} strokeWidth="2" />
            <text x="0" y="-46" textAnchor="middle" fill={COLORS.textSecondary} fontSize="13" fontWeight="700">
              İçindeki Öğrenme Verisi
            </text>
            {[
              [-86, -10],
              [-28, -10],
              [30, -10],
              [88, -10],
              [-86, 46],
              [-28, 46],
              [30, 46],
            ].map(([cx, cy], idx) => (
              <g key={idx} transform={`translate(${cx}, ${cy})`}>
                <rect x="-21" y="-21" width="42" height="42" rx="10" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="1.8" />
                <g transform="translate(0, 6)">
                  <CatIllustration scale={0.46} />
                </g>
              </g>
            ))}
            <g transform="translate(88, 46)">
              <rect x="-21" y="-21" width="42" height="42" rx="10" fill={COLORS.warnFill} stroke={COLORS.warn} strokeWidth="2" />
              <g transform="translate(0, 5)">
                <DogIllustration scale={0.43} />
              </g>
            </g>
            <text x="0" y="88" textAnchor="middle" fill="#fcd34d" fontSize="13" fontWeight="700">
              Çok Kedi · Az Köpek Kartı
            </text>
          </g>

          {openBox < 0.25 && (
            <g>
              <circle cx="0" cy="10" r="44" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2.5" />
              <text x="0" y="18" textAnchor="middle" fill={COLORS.textPrimary} fontSize="20" fontWeight="900">
                TARAMA
              </text>
            </g>
          )}
        </g>

        {/* Right: Output speech bubble */}
        <g transform={`translate(1030, 300) scale(${0.85 + 0.15 * wrongResult})`} opacity={wrongResult > 0.05 ? 1 : 0.2}>
          <rect x="-125" y="-76" width="250" height="152" rx="24" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="3.5" />
          <text y="-20" textAnchor="middle" fill="#fca5a5" fontSize="15" fontWeight="700">
            SİSTEM TAHMİNİ
          </text>
          <text y="24" textAnchor="middle" fill={COLORS.textPrimary} fontSize="42" fontWeight="900">
            KEDİ
          </text>
          <g transform="translate(76, -50)">
            <circle r="18" fill={COLORS.err} />
            <text y="6" textAnchor="middle" fill="#ffffff" fontSize="20" fontWeight="900">
              ✕
            </text>
          </g>
        </g>

        {/* Topic Title & 3 Target Icons (Tanı, Doğrula, Kaydet) after question */}
        <g transform={`translate(120, ${455 + (1 - titleReveal) * 18})`} opacity={titleReveal}>
          <rect width="1040" height="150" rx="24" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
          <text x="40" y="54" fill={COLORS.textPrimary} fontSize="34" fontWeight="900">
            Yapay Zekâda Verinin Rolü
          </text>
          <text x="40" y="84" fill={COLORS.data} fontSize="16" fontWeight="700">
            Bugünkü yolculuğumuzun üç hedefi:
          </text>

          {[
            { x: 560, label: '1. Tanı', sub: 'Girdi türlerini bil', active: goal1, color: COLORS.data },
            { x: 720, label: '2. Doğrula', sub: 'Kaynağı kontrol et', active: goal2, color: COLORS.ok },
            { x: 880, label: '3. Kaydet', sub: 'Tablo & grafik kur', active: goal3, color: COLORS.warn },
          ].map((g) => (
            <g key={g.label} transform={`translate(${g.x}, 24) scale(${0.85 + 0.15 * g.active})`} opacity={g.active}>
              <rect width="144" height="102" rx="16" fill={COLORS.surfaceAlt} stroke={g.color} strokeWidth="2.5" />
              <text x="72" y="46" textAnchor="middle" fill={g.color} fontSize="20" fontWeight="900">
                {g.label}
              </text>
              <text x="72" y="76" textAnchor="middle" fill={COLORS.textSecondary} fontSize="13" fontWeight="700">
                {g.sub}
              </text>
            </g>
          ))}
        </g>
      </g>
    </svg>
  );
}

/** Sahne 2: Veri ve girdi */
export function V2Scene02DataVsInput(props: PreviewSceneProps) {
  const { progress, sceneTime, durationSec, thumbnail } = props;
  const examplesIn = easeOutCubic(cueProgress(props, 'örnektir', 0.08, 0.24, 0.7));
  const transformToInput = easeInOutCubic(cueProgress(props, 'girdi olur', 0.3, 0.48, 0.8));
  const flowStopped = easeOutCubic(cueProgress(props, 'verilmezse', 0.54, 0.7, 0.75));
  const thinkStartCue = cueProgress(props, 'Düşün', 0.72, 0.75, 0.2);
  const answerCue = easeOutBack(cueProgress(props, 'İşlenmek üzere', 0.86, 0.96, 0.65));

  const panX = lerp(14, -14, easeInOutCubic(progress));
  const packetX = lerp(240, 520, transformToInput);

  // 3s thinking window progress between "Düşün" and "İşlenmek üzere"
  const thinkWindowRatio =
    thinkStartCue > 0 && answerCue <= 0.02
      ? Math.min(1, Math.max(0, (sceneTime - durationSec * 0.72) / 3.0))
      : 0;
  const showThinking = thinkStartCue > 0.1 && answerCue <= 0.05;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="110" y="260" width="240" height="170" rx="22" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="4" />
        <text x="230" y="355" textAnchor="middle" fill={COLORS.data} fontSize="34" fontWeight="900">
          VERİ
        </text>
        <rect x="490" y="260" width="280" height="170" rx="22" fill={COLORS.surfaceAlt} stroke={COLORS.data} strokeWidth="4" />
        <text x="630" y="355" textAnchor="middle" fill={COLORS.textPrimary} fontSize="30" fontWeight="900">
          YAPAY ZEKÂ
        </text>
        <rect x="910" y="260" width="260" height="170" rx="22" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="4" />
        <text x="1040" y="355" textAnchor="middle" fill="#6ee7b7" fontSize="32" fontWeight="900">
          SONUÇ ✓
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <g transform={`translate(${panX}, 0)`}>
        <DarkSceneHeader
          title="Veri → Girdi → Yapay Zekâ → Sonuç"
          subtitle="Ham bilgi sisteme işlenmek üzere verildiğinde girdi olur"
          thumbnail={thumbnail}
        />

        {/* Top example pills */}
        <g transform="translate(210, 142)" opacity={0.45 + 0.55 * examplesIn}>
          {[
            { x: 0, label: 'Sesli Asistan' },
            { x: 300, label: 'Yüz Tanıma' },
            { x: 600, label: 'Öneri Sistemi' },
          ].map((ex) => (
            <g key={ex.label} transform={`translate(${ex.x}, 0)`}>
              <rect width="260" height="44" rx="22" fill={COLORS.surface} stroke={COLORS.borderSubtle} strokeWidth="2" />
              <circle cx="28" cy="22" r="7" fill={COLORS.data} />
              <text x="48" y="28" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
                {ex.label}
              </text>
            </g>
          ))}
        </g>

        {/* Left: Raw measurements (VERİ) */}
        <g transform="translate(95, 225)">
          <rect width="280" height="230" rx="24" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
          <text x="140" y="40" textAnchor="middle" fill={COLORS.data} fontSize="22" fontWeight="900">
            VERİ (Ham Bilgi)
          </text>
          <g transform="translate(26, 62)">
            {[
              { x: 0, y: 0, val: '24 °C' },
              { x: 120, y: 0, val: '%62 Nem' },
              { x: 0, y: 72, val: '18:30' },
              { x: 120, y: 72, val: '320 lx' },
            ].map((item) => (
              <g key={item.val} transform={`translate(${item.x}, ${item.y})`}>
                <rect width="108" height="54" rx="14" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2" />
                <text x="54" y="34" textAnchor="middle" fill={COLORS.textPrimary} fontSize="18" fontWeight="800">
                  {item.val}
                </text>
              </g>
            ))}
          </g>
        </g>

        {/* Moving packet transforming from VERİ to GİRDİ */}
        <line
          x1="380"
          y1="340"
          x2="515"
          y2="340"
          stroke={flowStopped > 0.3 ? COLORS.err : COLORS.data}
          strokeWidth="5"
          strokeDasharray={flowStopped > 0.3 ? '8 8' : undefined}
        />
        {flowStopped < 0.4 && (
          <g transform={`translate(${packetX}, 340)`}>
            <rect
              x="-54"
              y="-26"
              width="108"
              height="52"
              rx="14"
              fill={transformToInput > 0.5 ? COLORS.okFill : COLORS.dataFill}
              stroke={transformToInput > 0.5 ? COLORS.ok : COLORS.data}
              strokeWidth="2.5"
            />
            <text y="6" textAnchor="middle" fill={COLORS.textPrimary} fontSize="17" fontWeight="900">
              {transformToInput > 0.5 ? 'GİRDİ' : 'VERİ'}
            </text>
          </g>
        )}
        {flowStopped >= 0.4 && (
          <g transform="translate(448, 340)">
            <circle r="22" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="3" />
            <text y="7" textAnchor="middle" fill="#fca5a5" fontSize="22" fontWeight="900">
              ✕
            </text>
          </g>
        )}

        {/* Center: Yapay Zekâ */}
        <g transform="translate(520, 232)">
          <rect width="260" height="216" rx="26" fill={COLORS.surfaceAlt} stroke={COLORS.data} strokeWidth="3.5" />
          <text x="130" y="52" textAnchor="middle" fill={COLORS.textPrimary} fontSize="24" fontWeight="900">
            YAPAY ZEKÂ
          </text>
          <text x="130" y="84" textAnchor="middle" fill={COLORS.textSecondary} fontSize="16" fontWeight="600">
            Kendi kendine düşünmez
          </text>
          <rect x="35" y="114" width="190" height="62" rx="14" fill="#081223" stroke={COLORS.borderSubtle} strokeWidth="2" />
          <text x="130" y="151" textAnchor="middle" fill={flowStopped > 0.4 ? '#fca5a5' : COLORS.data} fontSize="16" fontWeight="800">
            {flowStopped > 0.4 ? 'Veri Akışı Kesildi!' : 'Girdi İşleniyor...'}
          </text>
        </g>

        {/* Output arrow & box */}
        <line
          x1="785"
          y1="340"
          x2="905"
          y2="340"
          stroke={flowStopped > 0.4 ? COLORS.err : COLORS.ok}
          strokeWidth="5"
          strokeDasharray={flowStopped > 0.4 ? '8 8' : undefined}
        />

        <g transform="translate(910, 232)">
          <rect
            width="270"
            height="216"
            rx="24"
            fill={flowStopped > 0.4 ? COLORS.surface : COLORS.okFill}
            stroke={flowStopped > 0.4 ? COLORS.err : COLORS.ok}
            strokeWidth="3.5"
          />
          <text x="135" y="52" textAnchor="middle" fill={flowStopped > 0.4 ? '#fca5a5' : '#6ee7b7'} fontSize="22" fontWeight="900">
            SONUÇ
          </text>
          {flowStopped > 0.4 ? (
            <g>
              <rect x="40" y="88" width="190" height="84" rx="14" fill="#081223" stroke={COLORS.err} strokeWidth="2" strokeDasharray="6 6" />
              <text x="135" y="136" textAnchor="middle" fill="#fca5a5" fontSize="16" fontWeight="800">
                Sonuç Kutusu Boş ✕
              </text>
            </g>
          ) : (
            <g>
              <rect x="35" y="88" width="200" height="84" rx="14" fill="#081223" stroke={COLORS.ok} strokeWidth="2" />
              <text x="135" y="124" textAnchor="middle" fill={COLORS.textPrimary} fontSize="18" fontWeight="800">
                Sulama Başlatıldı ✓
              </text>
              <text x="135" y="152" textAnchor="middle" fill="#6ee7b7" fontSize="14" fontWeight="700">
                Doğru karar üretildi
              </text>
            </g>
          )}
        </g>

        {/* Bottom: Question + 3s Thinking Ring + Answer */}
        <g transform="translate(140, 488)">
          <rect width="1000" height="104" rx="22" fill={COLORS.surface} stroke={answerCue > 0.2 ? COLORS.ok : COLORS.warn} strokeWidth="2.5" />
          <text x="36" y="42" fill={COLORS.textPrimary} fontSize="20" fontWeight="900">
            Soru: Ham bir sıcaklık ölçümü ne zaman girdi olur?
          </text>
          {answerCue > 0.2 ? (
            <text x="36" y="78" fill="#6ee7b7" fontSize="20" fontWeight="800">
              Cevap: İşlenmek üzere sisteme verildiğinde ✓
            </text>
          ) : (
            <text x="36" y="78" fill="#fcd34d" fontSize="17" fontWeight="700">
              Düşün ve cevabını tahmin et...
            </text>
          )}
          {showThinking && <ThinkingRing x={855} y={52} totalSec={3} progress01={thinkWindowRatio} />}
          {answerCue > 0.2 && <StatusBadge x={775} y={35} kind="ok" label="Doğru Yanıt ✓" />}
        </g>
      </g>
    </svg>
  );
}

/** Sahne 3: Beş girdi türü */
export function V2Scene03FiveInputTypes(props: PreviewSceneProps) {
  const { sceneTime, durationSec, thumbnail } = props;
  const textCue = cueProgress(props, 'metin', 0.06, 0.18, 0.7);
  const imageCue = cueProgress(props, 'görsel', 0.18, 0.3, 0.7);
  const audioCue = cueProgress(props, 'ses girdisidir', 0.3, 0.42, 0.7);
  const numCue = cueProgress(props, 'sayısal', 0.42, 0.54, 0.7);
  const sensorCue = cueProgress(props, 'sensör', 0.54, 0.66, 0.7);
  const seraCue = easeOutCubic(cueProgress(props, 'Akıllı serada', 0.66, 0.78, 0.8));
  const askCue = cueProgress(props, 'hangi girdiyi', 0.8, 0.83, 0.3);
  const answerCue = easeOutBack(cueProgress(props, 'Ses girdisi', 0.91, 0.98, 0.6));

  const thinkWindowRatio =
    askCue > 0 && answerCue <= 0.02
      ? Math.min(1, Math.max(0, (sceneTime - durationSec * 0.82) / 3.0))
      : 0;
  const showThinking = askCue > 0.1 && answerCue <= 0.05;

  const gates = [
    { id: 'text', title: 'Metin', sample: '“Soru yazılıyor...”', x: 110, y: 165, active: textCue },
    { id: 'image', title: 'Görsel', sample: 'Bitki fotoğrafı', x: 110, y: 295, active: imageCue },
    { id: 'audio', title: 'Ses', sample: 'Sesli komut', x: 110, y: 425, active: audioCue },
    { id: 'numeric', title: 'Sayısal', sample: '24 °C · Puan: 92', x: 930, y: 165, active: numCue },
    { id: 'sensor', title: 'Sensör', sample: 'Sıcaklık · Nem · Işık', x: 930, y: 295, active: sensorCue },
  ];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <circle cx="640" cy="360" r="110" fill={COLORS.surfaceAlt} stroke={COLORS.data} strokeWidth="5" />
        <text x="640" y="370" textAnchor="middle" fill={COLORS.textPrimary} fontSize="26" fontWeight="900">
          5 GİRDİ TÜRÜ
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <DarkSceneHeader
        title="Metin · Görsel · Ses · Sayısal · Sensör"
        subtitle="Farklı kaynaklardan gelen veriler aynı sistemde birleşebilir"
        thumbnail={thumbnail}
      />

      {/* Center Core */}
      <g transform="translate(640, 325)">
        <circle r="92" fill={COLORS.surfaceAlt} stroke={COLORS.data} strokeWidth="4" />
        <circle r="68" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2" strokeDasharray="8 6" />
        <text y="-6" textAnchor="middle" fill={COLORS.textPrimary} fontSize="20" fontWeight="900">
          YAPAY ZEKÂ
        </text>
        <text y="22" textAnchor="middle" fill={COLORS.data} fontSize="14" fontWeight="700">
          ÇEKİRDEĞİ
        </text>
      </g>

      {/* Five Gates */}
      {gates.map((g) => {
        const isLeft = g.x < 500;
        const startX = isLeft ? g.x + 240 : g.x;
        const endX = isLeft ? 548 : 732;
        const packetX = lerp(startX, endX, g.active);
        const packetY = lerp(g.y + 46, 325, g.active);
        return (
          <g key={g.id}>
            <line
              x1={startX}
              y1={g.y + 46}
              x2={endX}
              y2="325"
              stroke={g.active > 0.1 ? COLORS.data : COLORS.borderSubtle}
              strokeWidth={g.active > 0.1 ? 3.5 : 2}
            />
            <g transform={`translate(${g.x}, ${g.y})`}>
              <rect
                width="240"
                height="92"
                rx="18"
                fill={COLORS.surface}
                stroke={g.active > 0.1 ? COLORS.data : COLORS.borderSubtle}
                strokeWidth="3"
              />
              <text x="20" y="36" fill={COLORS.data} fontSize="21" fontWeight="900">
                {g.title}
              </text>
              <text x="20" y="66" fill={COLORS.textSecondary} fontSize="15" fontWeight="600">
                {g.sample}
              </text>
              {/* Animated sound wave bars on audio gate */}
              {g.id === 'audio' && g.active > 0.1 && (
                <g transform="translate(175, 52)">
                  {[0, 10, 20, 30].map((bx, i) => (
                    <rect
                      key={bx}
                      x={bx}
                      y={-6 - ((i % 2) * 8 + g.active * 6)}
                      width="5"
                      height={14 + ((i % 2) * 12 + g.active * 10)}
                      rx="2.5"
                      fill={COLORS.data}
                    />
                  ))}
                </g>
              )}
            </g>
            {g.active > 0.05 && g.active < 0.95 && <DataPacket x={packetX} y={packetY} />}
          </g>
        );
      })}

      {/* Smart Greenhouse cutaway (bottom-right) */}
      <g transform="translate(860, 420)">
        <rect
          width="330"
          height="146"
          rx="20"
          fill={seraCue > 0.2 ? COLORS.okFill : COLORS.surface}
          stroke={seraCue > 0.2 ? COLORS.ok : COLORS.borderSubtle}
          strokeWidth="3"
        />
        <text x="20" y="32" fill="#6ee7b7" fontSize="18" fontWeight="900">
          Akıllı Sera (Çoklu Girdi)
        </text>
        <g transform="translate(20, 52)">
          {[
            { x: 0, label: 'Sıcaklık', val: '26 °C' },
            { x: 98, label: 'Nem', val: '%68' },
            { x: 196, label: 'Işık', val: '750 lx' },
          ].map((s) => (
            <g key={s.label} transform={`translate(${s.x}, 0)`}>
              <rect width="88" height="72" rx="12" fill="#081223" stroke={COLORS.ok} strokeWidth="2" />
              <text x="44" y="28" textAnchor="middle" fill={COLORS.textSecondary} fontSize="13" fontWeight="700">
                {s.label}
              </text>
              <text x="44" y="54" textAnchor="middle" fill={COLORS.textPrimary} fontSize="16" fontWeight="900">
                {s.val}
              </text>
            </g>
          ))}
        </g>
      </g>

      {/* Bottom Question + 3s Thinking Ring + Answer */}
      <g transform="translate(110, 535)">
        <rect width="720" height="76" rx="18" fill={COLORS.surface} stroke={answerCue > 0.2 ? COLORS.ok : COLORS.warn} strokeWidth="2.5" />
        <text x="24" y="32" fill={COLORS.textPrimary} fontSize="18" fontWeight="900">
          Şimdi sen söyle: Sesli asistan hangi girdiyi kullanır?
        </text>
        <text x="24" y="58" fill={answerCue > 0.2 ? '#6ee7b7' : '#fcd34d'} fontSize="17" fontWeight="800">
          {answerCue > 0.2 ? 'Cevap: Ses girdisi ✓' : '3 saniye düşün...'}
        </text>
        {showThinking && <ThinkingRing x={600} y={38} totalSec={3} progress01={thinkWindowRatio} />}
      </g>
    </svg>
  );
}

/** Sahne 4: Kaliteli veri */
export function V2Scene04DataQuality(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const accCue = easeOutCubic(cueProgress(props, 'doğru', 0.1, 0.34, 0.75));
  const cloudCue = easeOutCubic(cueProgress(props, 'bulutlu havada', 0.38, 0.7, 0.9));
  const recencyCue = easeOutCubic(cueProgress(props, 'güncel', 0.72, 0.95, 0.8));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg accent={COLORS.ok} />
        <rect x="130" y="210" width="1020" height="290" rx="26" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="4" />
        <text x="640" y="365" textAnchor="middle" fill={COLORS.textPrimary} fontSize="42" fontWeight="900">
          Doğru · Çeşitli · Güncel · Net
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg accent={COLORS.ok} />
      <DarkSceneHeader
        title="Doğru · Çeşitli · Güncel · Net"
        subtitle="Yapay zekânın başarısı verinin kalitesine bağlıdır"
        accent={COLORS.ok}
        thumbnail={thumbnail}
      />

      {/* Station 1: Doğruluk */}
      <g transform="translate(80, 170)">
        <rect width="340" height="390" rx="22" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="3" />
        <text x="170" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="22" fontWeight="900">
          1. Doğruluk Filtresi
        </text>
        <g transform={`translate(28, ${lerp(82, 118, accCue)})`}>
          <rect width="284" height="86" rx="16" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="2.5" />
          <text x="20" y="36" fill="#fca5a5" fontSize="17" fontWeight="800">
            Hatalı Bilgi ✕
          </text>
          <text x="20" y="64" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
            Filtrede durduruldu
          </text>
        </g>
        <g transform="translate(28, 240)">
          <rect width="284" height="92" rx="16" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="2.5" />
          <text x="20" y="38" fill="#6ee7b7" fontSize="17" fontWeight="800">
            Gerçek Veri ✓
          </text>
          <text x="20" y="66" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
            Doğrulandı ve geçti
          </text>
        </g>
      </g>

      {/* Station 2: Çeşitlilik (Split screen: Sunny vs Cloudy) */}
      <g transform="translate(460, 170)">
        <rect width="360" height="390" rx="22" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
        <text x="180" y="42" textAnchor="middle" fill={COLORS.data} fontSize="22" fontWeight="900">
          2. Çeşitlilik Testi
        </text>

        <rect x="24" y="72" width="150" height="224" rx="16" fill="#172845" stroke={COLORS.warn} strokeWidth="2" />
        <circle cx="99" cy="118" r="22" fill="#fbbf24" />
        <text x="99" y="168" textAnchor="middle" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          Yalnız Güneşli
        </text>
        <text x="99" y="218" textAnchor="middle" fill="#fcd34d" fontSize="34" fontWeight="900">
          ?
        </text>
        <text x="99" y="254" textAnchor="middle" fill={COLORS.textSecondary} fontSize="13" fontWeight="700">
          Bulutta zorlanır
        </text>

        <rect x="186" y="72" width="150" height="224" rx="16" fill={cloudCue > 0.3 ? COLORS.okFill : '#172845'} stroke={COLORS.ok} strokeWidth="2.5" />
        <path d="M 235 126 Q 245 102 268 108 Q 285 98 294 116 Q 305 120 296 134 L 236 134 Z" fill="#cbd5e1" />
        <text x="261" y="168" textAnchor="middle" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          Farklı Açılar
        </text>
        <text x="261" y="220" textAnchor="middle" fill="#6ee7b7" fontSize="34" fontWeight="900">
          ✓
        </text>
        <text x="261" y="254" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">
          Bulutta da tanır
        </text>

        <StatusBadge x={52} y={320} kind="data" label="Güneşli + Bulutlu = Güçlü Model" />
      </g>

      {/* Station 3: Güncellik ve Netlik */}
      <g transform="translate(860, 170)">
        <rect width="340" height="390" rx="22" fill={COLORS.surface} stroke={COLORS.warn} strokeWidth="3" />
        <text x="170" y="42" textAnchor="middle" fill="#fcd34d" fontSize="22" fontWeight="900">
          3. Güncel ve Net
        </text>
        <g transform="translate(28, 86)" opacity={0.55 + 0.45 * recencyCue}>
          <rect width="284" height="106" rx="16" fill={COLORS.warnFill} stroke={COLORS.warn} strokeWidth="2.5" />
          <text x="20" y="38" fill="#fcd34d" fontSize="18" fontWeight="900">
            ! Eski Tarihli Veri
          </text>
          <text x="20" y="68" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
            Bugünkü durumu yansıtmıyor
          </text>
        </g>
        <g transform="translate(28, 224)">
          <rect width="284" height="114" rx="16" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="2.5" />
          <text x="20" y="40" fill="#6ee7b7" fontSize="18" fontWeight="900">
            ✓ Güncel ve Net
          </text>
          <text x="20" y="72" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
            Bulanık olmayan, yeni örnekler
          </text>
        </g>
      </g>
    </svg>
  );
}
