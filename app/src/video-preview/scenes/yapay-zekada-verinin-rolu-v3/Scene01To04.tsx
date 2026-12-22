'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutBack, easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  AiCore25D,
  BirdIcon,
  CatIcon,
  DataParticleStream,
  DogIcon,
  LAB_COLORS,
  LabBackground,
  LabHeader,
  PlantIcon,
  ThinkingCountdown,
} from './shared';

/** SAHNE 1 – BİR YAPAY ZEKÂ NASIL ÖĞRENİR? */
export function V3Scene01HowAiLearns(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const photoSend = easeInOutCubic(cueProgress(props, 'bitki fotoğrafı', 0.05, 0.24, 0.9));
  const scanT = cueProgress(props, 'tarayıp', 0.2, 0.38, 0.8);
  const questionIn = easeOutBack(cueProgress(props, 'nasıl öğrenir', 0.32, 0.48, 0.8));
  const streamT = cueProgress(props, 'fotoğraflara', 0.45, 0.82, 1.2);
  const camZoom = easeOutCubic(segment(progress, 0.28, 0.72));
  const titleIn = easeOutBack(cueProgress(props, 'keşfedelim', 0.68, 0.88, 0.8));

  const camScale = lerp(0.95, 1.04, camZoom);
  const sentPhotoX = lerp(220, 520, photoSend);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground />
        <AiCore25D x={640} y={350} scale={1.25} />
        <g transform="translate(220, 350)">
          <rect x="-85" y="-85" width="170" height="170" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="4" />
          <PlantIcon scale={1.8} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground />
      <g transform={`translate(640, 350) scale(${camScale}) translate(-640, -350)`}>
        <LabHeader
          title="Bir Yapay Zekâ Nasıl Öğrenir?"
          subtitle="Dijital Laboratuvar · Veriden Öğrenmeye"
          thumbnail={thumbnail}
        />

        {/* Sol: Öğrenci ekranı */}
        <g transform="translate(190, 320)">
          <rect x="-118" y="-110" width="236" height="220" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.teal} strokeWidth="3" />
          <rect x="-98" y="-88" width="196" height="130" rx="14" fill="#07132c" stroke={LAB_COLORS.border} strokeWidth="2" />
          <g transform="translate(0, -24)">
            <PlantIcon scale={1.2} />
          </g>
          <text y="74" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="16" fontWeight="800">
            Öğrenci Ekranı
          </text>
          <text y="96" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="13" fontWeight="700">
            Bitki Fotoğrafı Gönderildi
          </text>
        </g>

        {/* Hareket eden bitki fotoğrafı kartı */}
        {photoSend > 0.02 && photoSend < 0.98 && (
          <g transform={`translate(${sentPhotoX}, 320)`}>
            <rect x="-44" y="-44" width="88" height="88" rx="16" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2.5" />
            <PlantIcon scale={0.85} />
          </g>
        )}

        {/* Merkez: 2.5D Yapay Zekâ İşlem Merkezi */}
        <AiCore25D x={640} y={320} scale={1.15} pulse={progress * 2} />

        {/* Tarama ışını */}
        {scanT > 0.05 && scanT < 0.95 && (
          <rect
            x="570"
            y={255 + scanT * 120}
            width="140"
            height="8"
            rx="4"
            fill={LAB_COLORS.yellowBright}
          />
        )}

        {/* Sağ: Dört veri kaynağından merkeze akan parçacıklar */}
        {[
          { x: 1060, y: 185, label: 'Fotoğraflar', color: LAB_COLORS.cyan, tag: 'IMG' },
          { x: 1060, y: 275, label: 'Yazılar', color: LAB_COLORS.purple, tag: 'TXT' },
          { x: 1060, y: 365, label: 'Sayılar', color: LAB_COLORS.green, tag: '123' },
          { x: 1060, y: 455, label: 'Ses Dalgaları', color: LAB_COLORS.yellowBright, tag: 'SES' },
        ].map((item, idx) => (
          <g key={item.label}>
            <DataParticleStream
              x1={item.x - 105}
              y1={item.y}
              x2={722}
              y2={320}
              t={streamT > 0 ? progress * 2.2 + idx * 0.2 : 0}
              color={item.color}
              count={3}
            />
            <g transform={`translate(${item.x}, ${item.y})`}>
              <rect x="-105" y="-30" width="210" height="60" rx="16" fill={LAB_COLORS.panel} stroke={item.color} strokeWidth="2.5" />
              <rect x="-90" y="-16" width="44" height="32" rx="8" fill={item.color} fillOpacity="0.2" stroke={item.color} strokeWidth="1.5" />
              <text x="-68" y="5" textAnchor="middle" fill={item.color} fontSize="13" fontWeight="900">
                {item.tag}
              </text>
              <text x="-30" y="6" fill={LAB_COLORS.textPrimary} fontSize="16" fontWeight="800">
                {item.label}
              </text>
            </g>
          </g>
        ))}

        {/* Merak sorusu bandı */}
        <g transform={`translate(640, 505) scale(${lerp(0.92, 1, questionIn)})`}>
          <rect x="-410" y="-28" width="820" height="56" rx="16" fill={LAB_COLORS.purpleFill} stroke={LAB_COLORS.purple} strokeWidth="2.5" />
          <text y="6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="20" fontWeight="800">
            “Bir bilgisayar, gördüğü şeyin ne olduğunu nasıl öğrenir?”
          </text>
        </g>

        {/* Alt başlık & konu başlığı */}
        <g transform={`translate(640, 610)`} opacity={lerp(0.85, 1, titleIn)}>
          <rect x="-490" y="-44" width="980" height="88" rx="22" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="3" />
          <text y="-8" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="28" fontWeight="900" letterSpacing="1.2">
            YAPAY ZEKÂDA VERİNİN ROLÜ
          </text>
          <text y="24" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="17" fontWeight="700">
            Yapay zekâ nasıl öğrenir, doğru bilgiye nasıl ulaşır?
          </text>
        </g>
      </g>
    </svg>
  );
}

/** SAHNE 2 – VERİ, GİRDİ VE ETİKETLEME */
export function V3Scene02DataInputLabeling(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const labelDrop = easeOutBack(cueProgress(props, 'etiketleme', 0.06, 0.28, 0.9));
  const transferT = easeInOutCubic(cueProgress(props, 'girdi', 0.28, 0.54, 1.0));
  const wrongReveal = easeOutCubic(cueProgress(props, 'yanlışlıkla', 0.54, 0.7, 0.7));
  const thinkT = segment(progress, 0.65, 0.8);
  const answerReveal = easeOutBack(cueProgress(props, 'Kediyi köpek', 0.8, 0.94, 0.7));

  const movingPhotoX = lerp(230, 560, transferT);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground accent={LAB_COLORS.purple} />
        <g transform="translate(320, 350)">
          <rect x="-120" y="-120" width="240" height="240" rx="24" fill={LAB_COLORS.panel} stroke={LAB_COLORS.purple} strokeWidth="4" />
          <CatIcon scale={2.1} />
        </g>
        <g transform="translate(960, 350)">
          <rect x="-120" y="-120" width="240" height="240" rx="24" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="4" />
          <DogIcon scale={2.1} />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground accent={LAB_COLORS.purple} />
      <LabHeader
        title="Veri, Girdi ve Etiketleme"
        subtitle="Ham veriden sisteme gönderilen girdiye"
        thumbnail={thumbnail}
        accent={LAB_COLORS.purple}
      />

      {/* Üst bölüm: 3 Hayvan Kartı + Etiketleme */}
      {[
        { x: 185, title: 'Kedi', Icon: CatIcon, color: LAB_COLORS.cyan },
        { x: 405, title: 'Köpek', Icon: DogIcon, color: LAB_COLORS.purple },
        { x: 625, title: 'Kuş', Icon: BirdIcon, color: LAB_COLORS.green },
      ].map((card, i) => {
        const dropY = lerp(-34, 0, clamp01(labelDrop * 1.3 - i * 0.15));
        return (
          <g key={card.title} transform={`translate(${card.x}, 215)`}>
            <rect x="-90" y="-82" width="180" height="164" rx="20" fill={LAB_COLORS.panel} stroke={card.color} strokeWidth="2.5" />
            <g transform="translate(0, -16)">
              <card.Icon scale={1.35} />
            </g>
            {/* Etiket bandı */}
            <g transform={`translate(0, ${44 + dropY})`} opacity={labelDrop > 0.05 ? 1 : 0}>
              <rect x="-66" y="-18" width="132" height="36" rx="18" fill={card.color} />
              <text y="6" textAnchor="middle" fill="#061024" fontSize="16" fontWeight="900">
                Etiket: {card.title}
              </text>
            </g>
          </g>
        );
      })}

      {/* Sağ Üst: 4 Kavram Tanım Kartı */}
      <g transform="translate(995, 215)">
        <rect x="-220" y="-82" width="440" height="164" rx="20" fill={LAB_COLORS.panelAlt} stroke={LAB_COLORS.border} strokeWidth="2.5" />
        {[
          { k: 'Veri:', v: 'Ham bilgi veya değer', y: -46, c: LAB_COLORS.cyan },
          { k: 'Girdi:', v: 'Sisteme işlenmek üzere verilen veri', y: -14, c: LAB_COLORS.teal },
          { k: 'Etiketleme:', v: 'Veriye doğru tanımlayıcı isim verme', y: 18, c: LAB_COLORS.purple },
          { k: 'Doğrulama:', v: 'Güvenilir kaynaklardan kontrol', y: 50, c: LAB_COLORS.green },
        ].map((row) => (
          <g key={row.k} transform={`translate(-195, ${row.y})`}>
            <text fill={row.c} fontSize="15" fontWeight="800">
              {row.k}
            </text>
            <text x="100" fill={LAB_COLORS.textPrimary} fontSize="14.5" fontWeight="600">
              {row.v}
            </text>
          </g>
        ))}
      </g>

      {/* Orta şerit: Aynı fotoğrafın Veri -> Girdi -> İşlem -> Sonuç aktarımı */}
      <g transform="translate(0, 395)">
        <rect x="85" y="-56" width="290" height="112" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="2.5" />
        <text x="230" y="-26" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="15" fontWeight="800">
          1. Bilgisayarda Saklanan = VERİ
        </text>
        <text x="230" y="34" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
          Henüz sisteme gönderilmemiş ham dosya
        </text>

        <DataParticleStream x1={385} y1={0} x2={520} y2={0} t={progress * 2} color={LAB_COLORS.cyan} count={3} />

        {/* Hareket eden fotoğraf */}
        <g transform={`translate(${movingPhotoX}, -2)`}>
          <rect x="-32" y="-24" width="64" height="48" rx="10" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
          <CatIcon scale={0.55} />
        </g>

        <rect x="520" y="-56" width="320" height="112" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.purple} strokeWidth="2.5" />
        <text x="680" y="-26" textAnchor="middle" fill={LAB_COLORS.purple} fontSize="15" fontWeight="800">
          2. Sisteme Gönderilen = GİRDİ
        </text>
        <text x="680" y="6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="700">
          Girdi → İşlem → Sonuç
        </text>
        <text x="680" y="34" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
          Örüntüler öğrenilir ve tahmin üretilir
        </text>

        <DataParticleStream x1={850} y1={0} x2={935} y2={0} t={progress * 2} color={LAB_COLORS.green} count={2} />

        <rect x="935" y="-56" width="260" height="112" rx="18" fill={LAB_COLORS.greenFill} stroke={LAB_COLORS.green} strokeWidth="2.5" />
        <text x="1065" y="-10" textAnchor="middle" fill="#6ee7b7" fontSize="17" fontWeight="900">
          SONUÇ: KEDİ ✓
        </text>
        <text x="1065" y="22" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="700">
          Doğru etiket = Doğru öğrenme
        </text>
      </g>

      {/* Alt şerit: Yanlış etiketleme animasyonu + Öğrenci sorusu */}
      <g transform="translate(85, 575)">
        <rect x="0" y="-65" width="545" height="130" rx="20" fill={LAB_COLORS.redFill} stroke={LAB_COLORS.red} strokeWidth="2.5" />
        <g transform="translate(75, 0)">
          <CatIcon scale={1.15} />
        </g>
        <rect x="145" y="-42" width="160" height="34" rx="12" fill={LAB_COLORS.red} />
        <text x="225" y="-20" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">
          Etiket: Köpek ✕
        </text>
        <text x="145" y="18" fill="#fecaca" fontSize="14" fontWeight="700">
          Yanlış etiket → Sistem kediyi köpek sanır!
        </text>
        {wrongReveal > 0.2 && (
          <g transform="translate(335, -42)">
            <rect x="0" y="0" width="185" height="34" rx="12" fill={LAB_COLORS.green} />
            <text x="92" y="22" textAnchor="middle" fill="#06281e" fontSize="14" fontWeight="900">
              Doğrusu: Kedi ✓
            </text>
          </g>
        )}
      </g>

      {/* Sağ alt: Öğrenci Sorusu ve Cevap */}
      <g transform="translate(665, 575)">
        <rect x="0" y="-65" width="530" height="130" rx="20" fill={LAB_COLORS.panelAlt} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
        <text x="24" y="-32" fill={LAB_COLORS.yellowBright} fontSize="15" fontWeight="800">
          Soru: Kedi fotoğrafına yanlışlıkla “köpek” yazarsak ne olur?
        </text>
        {answerReveal < 0.1 ? (
          <ThinkingCountdown x={265} y={18} progress={thinkT} label="Düşünme Süresi" />
        ) : (
          <g transform="translate(24, 2)" opacity={answerReveal}>
            <rect x="0" y="-12" width="482" height="52" rx="14" fill={LAB_COLORS.greenFill} stroke={LAB_COLORS.green} strokeWidth="2" />
            <text x="241" y="20" textAnchor="middle" fill="#6ee7b7" fontSize="16" fontWeight="800">
              Cevap: Yapay zekâ kediyi köpek sanmayı öğrenir!
            </text>
          </g>
        )}
      </g>
    </svg>
  );
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

/** SAHNE 3 – YAPAY ZEKÂNIN BEŞ FARKLI GİRDİSİ */
export function V3Scene03FiveInputTypes(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const textT = cueProgress(props, 'metin girdisidir', 0.04, 0.22, 1.0);
  const visualT = cueProgress(props, 'görsel girdi', 0.2, 0.4, 1.0);
  const audioT = cueProgress(props, 'ses girdisine', 0.38, 0.58, 1.0);
  const numericT = cueProgress(props, 'sayısal veridir', 0.56, 0.74, 1.0);
  const sensorT = cueProgress(props, 'sensör girdisi', 0.72, 0.9, 1.0);
  const allMerge = easeOutCubic(cueProgress(props, 'birlikte kullanabilir', 0.84, 0.98, 0.8));

  const typedText = 'Yarın saat 14.00’te kütüphaneye gitmemi hatırlat.';
  const visibleChars = Math.max(8, Math.floor(typedText.length * Math.min(1, textT * 1.4 + 0.2)));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground />
        <AiCore25D x={640} y={360} scale={1.15} />
        {['Metin', 'Görsel', 'Ses', 'Sayısal', 'Sensör'].map((lbl, idx) => (
          <g key={lbl} transform={`translate(${180 + idx * 230}, 150)`}>
            <rect x="-80" y="-34" width="160" height="68" rx="16" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="3" />
            <text y="8" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="22" fontWeight="800">
              {lbl}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground />
      <LabHeader
        title="Yapay Zekânın Beş Farklı Girdisi"
        subtitle="Metin · Görsel · Ses · Sayısal · Sensör"
        thumbnail={thumbnail}
      />

      {/* A. Metin Girdisi (Sol Üst) */}
      <g transform="translate(245, 215)">
        <rect x="-185" y="-82" width="370" height="164" rx="20" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="2.5" />
        <text x="-162" y="-50" fill={LAB_COLORS.cyan} fontSize="16" fontWeight="900">
          A. METİN GİRDİSİ
        </text>
        <rect x="-162" y="-34" width="324" height="58" rx="12" fill="#061024" stroke={LAB_COLORS.border} strokeWidth="1.5" />
        <text x="-148" y="-8" fill={LAB_COLORS.textPrimary} fontSize="13" fontWeight="600">
          {typedText.slice(0, Math.min(28, visibleChars))}
        </text>
        <text x="-148" y="12" fill={LAB_COLORS.textPrimary} fontSize="13" fontWeight="600">
          {visibleChars > 28 ? typedText.slice(28, visibleChars) : ''}
        </text>
        <text x="-162" y="56" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
          Yazılı sorular, cümleler ve komutlar
        </text>
      </g>

      {/* B. Görsel Girdi (Orta Üst) */}
      <g transform="translate(640, 215)">
        <rect x="-185" y="-82" width="370" height="164" rx="20" fill={LAB_COLORS.panel} stroke={LAB_COLORS.purple} strokeWidth="2.5" />
        <text x="-162" y="-50" fill={LAB_COLORS.purple} fontSize="16" fontWeight="900">
          B. GÖRSEL GİRDİ
        </text>
        <rect x="-162" y="-34" width="110" height="94" rx="12" fill="#061024" stroke={LAB_COLORS.purple} strokeWidth="1.5" />
        <g transform="translate(-107, 14)">
          <PlantIcon scale={0.95} />
        </g>
        {/* Tarama çizgisi */}
        <line
          x1="-156"
          y1={-24 + ((progress * 2.5 + visualT) % 1) * 76}
          x2="-58"
          y2={-24 + ((progress * 2.5 + visualT) % 1) * 76}
          stroke={LAB_COLORS.cyan}
          strokeWidth="3"
        />
        <text x="-34" y="-8" fill={LAB_COLORS.textPrimary} fontSize="14" fontWeight="700">
          • Bitki teşhis taraması
        </text>
        <text x="-34" y="18" fill={LAB_COLORS.textPrimary} fontSize="14" fontWeight="700">
          • Yüz tanıma analizi
        </text>
        <text x="-34" y="46" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
          Kamera görüntüsü işlenir
        </text>
      </g>

      {/* C. Ses Girdisi (Sağ Üst) */}
      <g transform="translate(1035, 215)">
        <rect x="-185" y="-82" width="370" height="164" rx="20" fill={LAB_COLORS.panel} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
        <text x="-162" y="-50" fill={LAB_COLORS.yellowBright} fontSize="16" fontWeight="900">
          C. SES GİRDİSİ
        </text>
        {/* Mikrofon ikonu */}
        <rect x="-158" y="-24" width="22" height="36" rx="11" fill={LAB_COLORS.yellowBright} />
        <path d="M-165,-4 A18,18 0 0,0 -129,-4" fill="none" stroke={LAB_COLORS.yellowBright} strokeWidth="3" />
        <line x1="-147" y1="14" x2="-147" y2="26" stroke={LAB_COLORS.yellowBright} strokeWidth="3" />
        {/* Ses dalgaları */}
        <g transform="translate(-105, -2)">
          {Array.from({ length: 12 }).map((_, i) => {
            const h = 10 + Math.abs(Math.sin(progress * 10 + i * 0.7 + audioT * 3)) * 32;
            return (
              <rect
                key={i}
                x={i * 14}
                y={-h / 2}
                width="8"
                height={h}
                rx="4"
                fill={LAB_COLORS.yellowBright}
              />
            );
          })}
        </g>
        <text x="-162" y="54" fill={LAB_COLORS.textPrimary} fontSize="14" fontWeight="700">
          “Bugün hava nasıl?” (Konuşma / ses kaydı)
        </text>
      </g>

      {/* D. Sayısal Veri (Sol Alt) */}
      <g transform="translate(245, 445)">
        <rect x="-185" y="-92" width="370" height="184" rx="20" fill={LAB_COLORS.panel} stroke={LAB_COLORS.green} strokeWidth="2.5" />
        <text x="-162" y="-60" fill={LAB_COLORS.green} fontSize="16" fontWeight="900">
          D. SAYISAL VERİ
        </text>
        {[24, 28, 31, 35].map((num, idx) => {
          const offsetY = Math.sin(progress * 6 + idx + numericT * 2) * 4;
          return (
            <g key={num} transform={`translate(${-130 + idx * 82}, ${-10 + offsetY})`}>
              <rect x="-32" y="-26" width="64" height="52" rx="12" fill={LAB_COLORS.greenFill} stroke={LAB_COLORS.green} strokeWidth="2" />
              <text y="8" textAnchor="middle" fill="#6ee7b7" fontSize="22" fontWeight="900">
                {num}
              </text>
            </g>
          );
        })}
        <text x="-162" y="45" fill={LAB_COLORS.textPrimary} fontSize="14" fontWeight="700">
          Örnek ölçüm değerleri
        </text>
        <text x="-162" y="68" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
          Sıcaklık, anket puanı, istatistik
        </text>
      </g>

      {/* Merkez: 5 Girdiyi Toplayan Yapay Zekâ Çekirdeği */}
      <AiCore25D x={640} y={450} scale={0.95} pulse={progress * 2.5} label="ÇOKLU GİRDİ MERKEZİ" />

      {/* Akış parçacıkları */}
      <DataParticleStream x1={430} y1={260} x2={570} y2={400} t={progress * 2} color={LAB_COLORS.cyan} count={3} />
      <DataParticleStream x1={640} y1={297} x2={640} y2={375} t={progress * 2} color={LAB_COLORS.purple} count={2} />
      <DataParticleStream x1={850} y1={260} x2={710} y2={400} t={progress * 2} color={LAB_COLORS.yellowBright} count={3} />
      <DataParticleStream x1={430} y1={450} x2={555} y2={450} t={progress * 2} color={LAB_COLORS.green} count={3} />
      <DataParticleStream x1={850} y1={450} x2={725} y2={450} t={progress * 2} color={LAB_COLORS.teal} count={3} />

      {/* E. Sensör Bilgisi – Akıllı Sera Simülasyonu (Sağ Alt) */}
      <g transform="translate(1035, 445)">
        <rect x="-185" y="-92" width="370" height="184" rx="20" fill={LAB_COLORS.panel} stroke={LAB_COLORS.teal} strokeWidth="2.5" />
        <text x="-162" y="-60" fill={LAB_COLORS.cyan} fontSize="16" fontWeight="900">
          E. SENSÖR BİLGİSİ (AKILLI SERA)
        </text>
        {[
          { lbl: 'Sıcaklık', val: `${Math.round(24 + Math.sin(progress * 4 + sensorT) * 2)}°C`, x: -115 },
          { lbl: 'Nem', val: `%${Math.round(62 + Math.cos(progress * 4 + sensorT) * 3)}`, x: 0 },
          { lbl: 'Işık', val: `${Math.round(780 + Math.sin(progress * 3) * 25)} lx`, x: 115 },
        ].map((s) => (
          <g key={s.lbl} transform={`translate(${s.x}, -4)`}>
            <rect x="-48" y="-34" width="96" height="68" rx="12" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
            <text y="-8" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="12" fontWeight="700">
              {s.lbl}
            </text>
            <text y="18" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="18" fontWeight="900">
              {s.val}
            </text>
          </g>
        ))}
        <text x="0" y="64" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
          Çevreden otomatik ölçülen veriler sisteme aktarılır
        </text>
      </g>

      {/* Alt Özet Vurgu */}
      <g transform="translate(640, 635)" opacity={lerp(0.9, 1, allMerge)}>
        <rect x="-440" y="-26" width="880" height="52" rx="16" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2.5" />
        <text y="6" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="19" fontWeight="800">
          “Bir yapay zekâ, birden fazla girdi türünü birlikte kullanabilir.”
        </text>
      </g>
    </svg>
  );
}

/** SAHNE 4 – VERİ KALİTESİ VE EĞİTİM VERİ SETİ */
export function V3Scene04DataQualityAndDataset(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const compareT = easeInOutCubic(cueProgress(props, 'bulutlu', 0.05, 0.34, 1.0));
  const poolT = easeOutCubic(cueProgress(props, 'eğitim veri seti', 0.55, 0.78, 0.9));
  const countNum = Math.round(lerp(100, 500000, easeOutCubic(segment(progress, 0.62, 0.85))));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <LabBackground accent={LAB_COLORS.green} />
        <rect x="260" y="200" width="760" height="320" rx="28" fill={LAB_COLORS.panel} stroke={LAB_COLORS.green} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={LAB_COLORS.green} fontSize="42" fontWeight="900">
          EĞİTİM VERİ SETİ
        </text>
        <text x="640" y="400" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="26" fontWeight="700">
          Çok veri değil, kaliteli ve çeşitli veri!
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <LabBackground accent={LAB_COLORS.green} />
      <LabHeader
        title="Veri Kalitesi ve Eğitim Veri Seti"
        subtitle="Bitki Tanıma Sistemi · Kalite ve Çeşitlilik"
        thumbnail={thumbnail}
        accent={LAB_COLORS.green}
      />

      {/* Üst: Güneşli vs Çeşitli Koşullar Karşılaştırması */}
      <g transform="translate(80, 195)">
        <rect x="0" y="-64" width="535" height="128" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.yellow} strokeWidth="2.5" />
        <text x="20" y="-34" fill={LAB_COLORS.yellowBright} fontSize="15" fontWeight="800">
          Sadece Güneşli Fotoğraflar
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${65 + i * 95}, 12)`}>
            <rect x="-34" y="-34" width="68" height="68" rx="12" fill="#0c2044" stroke={LAB_COLORS.yellow} strokeWidth="1.8" />
            <circle cx="18" cy="-18" r="7" fill={LAB_COLORS.yellowBright} />
            <PlantIcon scale={0.7} />
          </g>
        ))}
        <rect x="340" y="-18" width="175" height="54" rx="12" fill={LAB_COLORS.redFill} stroke={LAB_COLORS.red} strokeWidth="2" />
        <text x="427" y="6" textAnchor="middle" fill="#fca5a5" fontSize="13" fontWeight="800">
          Bulutlu/Gölgeli:
        </text>
        <text x="427" y="25" textAnchor="middle" fill="#fecaca" fontSize="14" fontWeight="900">
          Tanıyamadı ?
        </text>
      </g>

      <g transform="translate(665, 195)">
        <rect x="0" y="-64" width="535" height="128" rx="18" fill={LAB_COLORS.panel} stroke={LAB_COLORS.green} strokeWidth="2.5" />
        <text x="20" y="-34" fill={LAB_COLORS.green} fontSize="15" fontWeight="800">
          Güneşli + Bulutlu + Gölgeli + Farklı Açılar
        </text>
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${65 + i * 95}, 12)`}>
            <rect x="-34" y="-34" width="68" height="68" rx="12" fill="#082e2a" stroke={LAB_COLORS.green} strokeWidth="1.8" />
            <PlantIcon scale={0.7} sunny={i === 0} />
          </g>
        ))}
        <rect x="340" y="-18" width="175" height="54" rx="12" fill={LAB_COLORS.greenFill} stroke={LAB_COLORS.green} strokeWidth="2" />
        <text x="427" y="6" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="800">
          Her koşulda:
        </text>
        <text x="427" y="25" textAnchor="middle" fill="#a7f3d0" fontSize="14" fontWeight="900">
          Doğru Tanıdı ✓
        </text>
      </g>

      {/* Orta: 4 Veri Kalite Ölçütü */}
      {[
        { x: 215, title: '1. Doğruluk', desc: 'Yanlış bilgi elenir', badge: '✕ → ✓', color: LAB_COLORS.red },
        { x: 498, title: '2. Çeşitlilik', desc: 'Farklı ışık ve açılar', badge: '☀ ☁ ☂', color: LAB_COLORS.cyan },
        { x: 781, title: '3. Güncellik', desc: 'Eski veri yerine yeni', badge: '2020 → 2026', color: LAB_COLORS.yellowBright },
        { x: 1065, title: '4. Doğru Etiket', desc: 'Hatalı etiket düzeltilir', badge: 'Etiket ✓', color: LAB_COLORS.green },
      ].map((q) => (
        <g key={q.title} transform={`translate(${q.x}, 350)`}>
          <rect x="-132" y="-58" width="264" height="116" rx="18" fill={LAB_COLORS.panelAlt} stroke={q.color} strokeWidth="2.5" />
          <text y="-24" textAnchor="middle" fill={q.color} fontSize="17" fontWeight="900">
            {q.title}
          </text>
          <rect x="-78" y="-8" width="156" height="28" rx="14" fill="#071226" stroke={q.color} strokeWidth="1.5" />
          <text y="11" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="13" fontWeight="800">
            {q.badge}
          </text>
          <text y="42" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
            {q.desc}
          </text>
        </g>
      ))}

      {/* Alt: Eğitim Veri Seti Havuzu + Temsili Miktar Karşılaştırması */}
      <g transform="translate(640, 540)">
        <rect x="-560" y="-92" width="1120" height="184" rx="22" fill={LAB_COLORS.panel} stroke={LAB_COLORS.cyan} strokeWidth="2.5" />

        {/* Sol: Eğitim Veri Seti havuzu */}
        <g transform="translate(-310, 0)">
          <rect x="-220" y="-70" width="440" height="140" rx="16" fill={LAB_COLORS.cyanFill} stroke={LAB_COLORS.cyan} strokeWidth="2" />
          <text y="-38" textAnchor="middle" fill={LAB_COLORS.cyan} fontSize="17" fontWeight="900">
            EĞİTİM VERİ SETİ HAVUZU
          </text>
          <text y="-10" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="26" fontWeight="900">
            {countNum.toLocaleString('tr-TR')} Fotoğraf
          </text>
          <text y="20" textAnchor="middle" fill={LAB_COLORS.textSecondary} fontSize="13" fontWeight="600">
            (Temsili karşılaştırma: 100 vs 500.000)
          </text>
          <text y="46" textAnchor="middle" fill="#6ee7b7" fontSize="13" fontWeight="700">
            Fazla ve çeşitli örnek öğrenmeyi destekler
          </text>
        </g>

        <DataParticleStream x1={-75} y1={0} x2={55} y2={0} t={progress * 2 + poolT + compareT} color={LAB_COLORS.yellowBright} count={3} />

        {/* Sağ: Yanlış etiketli çok veri uyarısı */}
        <g transform="translate(295, 0)">
          <rect x="-235" y="-70" width="470" height="140" rx="16" fill={LAB_COLORS.redFill} stroke={LAB_COLORS.red} strokeWidth="2" />
          <text y="-38" textAnchor="middle" fill="#fca5a5" fontSize="16" fontWeight="900">
            ⚠ DİKKAT: Yanlış Etiketli 500.000 Veri!
          </text>
          <text y="-8" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="700">
            Yanlış, tekrarlı veya tek tip veri çok olsa bile
          </text>
          <text y="16" textAnchor="middle" fill={LAB_COLORS.textPrimary} fontSize="15" fontWeight="700">
            sistem hatalı öğrenir!
          </text>
          <rect x="-190" y="30" width="380" height="30" rx="15" fill={LAB_COLORS.yellowBright} />
          <text y="50" textAnchor="middle" fill="#061024" fontSize="15" fontWeight="900">
            “Çok veri değil, kaliteli ve çeşitli veri!”
          </text>
        </g>
      </g>
    </svg>
  );
}
