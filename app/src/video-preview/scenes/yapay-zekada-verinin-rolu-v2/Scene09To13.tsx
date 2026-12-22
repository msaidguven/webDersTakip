'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { COLORS, DarkGridBg, DarkSceneHeader, DogIllustration, StatusBadge, ThinkingRing } from './shared';

/** Sahne 9: Doğrulama kapısı (kazanım c) */
export function V2Scene09VerificationGate(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const likesCue = easeOutCubic(cueProgress(props, 'çok paylaşılan', 0.05, 0.26, 0.8));
  const compareCue = easeOutCubic(cueProgress(props, 'karşılaştırmaktır', 0.26, 0.46, 0.8));
  const afadCue = cueProgress(props, 'AFAD', 0.46, 0.58, 0.6);
  const saglikCue = cueProgress(props, 'Sağlık', 0.54, 0.66, 0.6);
  const btkCue = cueProgress(props, 'BTK', 0.62, 0.74, 0.6);
  const socialCue = easeOutCubic(cueProgress(props, 'Sosyal medyada', 0.74, 0.96, 0.85));

  const likesCount = Math.round(lerp(120, 48500, likesCue)).toLocaleString('tr-TR');

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg accent={COLORS.ok} />
        <rect x="210" y="210" width="860" height="280" rx="26" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={COLORS.textPrimary} fontSize="42" fontWeight="900">
          Çok paylaşılmış ≠ Doğru
        </text>
        <text x="640" y="406" textAnchor="middle" fill="#6ee7b7" fontSize="24" fontWeight="800">
          AFAD · Sağlık Bakanlığı · BTK
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg accent={COLORS.ok} />
      <DarkSceneHeader
        title="Çok paylaşılmış ≠ Doğru"
        subtitle="Bilgiyi resmî ve bilimsel kaynaklarla karşılaştırarak doğrula"
        accent={COLORS.ok}
        thumbnail={thumbnail}
      />

      {/* Left: Popularity ≠ Truth */}
      <g transform="translate(80, 175)">
        <rect width="340" height="390" rx="22" fill={COLORS.surface} stroke={COLORS.err} strokeWidth="3" />
        <text x="170" y="42" textAnchor="middle" fill="#fca5a5" fontSize="20" fontWeight="900">
          Popüler İddia Kartı
        </text>
        <rect x="28" y="68" width="284" height="118" rx="16" fill={COLORS.surfaceAlt} stroke={COLORS.borderSubtle} strokeWidth="2" />
        <text x="170" y="112" textAnchor="middle" fill={COLORS.textPrimary} fontSize="20" fontWeight="800">
          “Kesin bilgi, hemen paylaş!”
        </text>
        <text x="170" y="152" textAnchor="middle" fill={COLORS.warn} fontSize="22" fontWeight="900">
          ♥ {likesCount} Beğeni
        </text>
        <rect x="28" y="216" width="284" height="90" rx="16" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="2.5" />
        <text x="170" y="256" textAnchor="middle" fill="#fca5a5" fontSize="20" fontWeight="900">
          Kapı Açılmadı ✕
        </text>
        <text x="170" y="284" textAnchor="middle" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
          Beğeni sayısı doğruluğu kanıtlamaz
        </text>
      </g>

      {/* Bottom Social Media verification banner */}
      <g transform="translate(80, 580)" opacity={0.45 + 0.55 * socialCue}>
        <rect width="1120" height="58" rx="16" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="2.5" />
        <text x="560" y="36" textAnchor="middle" fill="#6ee7b7" fontSize="17" fontWeight="800">
          Sosyal medya iddiası → Yapay zekâya vermeden önce resmî ve akademik kaynaklardan kontrol et ✓
        </text>
      </g>

      {/* Center: Verification Gate */}
      <g transform="translate(460, 175)">
        <rect width="340" height="390" rx="22" fill={COLORS.surfaceAlt} stroke={COLORS.ok} strokeWidth="3" />
        <text x="170" y="42" textAnchor="middle" fill="#6ee7b7" fontSize="20" fontWeight="900">
          Doğrulama Kapısı
        </text>
        <rect x="28" y="76" width="284" height="116" rx="16" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="2" />
        <text x="170" y="122" textAnchor="middle" fill="#fca5a5" fontSize="18" fontWeight="800">
          Kaynakla Uyuşmadı ✕
        </text>
        <text x="170" y="152" textAnchor="middle" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
          Geçiş engellendi
        </text>

        <rect
          x="28"
          y="214"
          width="284"
          height="120"
          rx="16"
          fill={compareCue > 0.2 ? COLORS.okFill : COLORS.surface}
          stroke={COLORS.ok}
          strokeWidth="2.5"
        />
        <text x="170" y="262" textAnchor="middle" fill="#6ee7b7" fontSize="19" fontWeight="900">
          Resmî Kaynakla Uyuştu ✓
        </text>
        <text x="170" y="294" textAnchor="middle" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
          Doğrulandı ve onaylandı
        </text>
      </g>

      {/* Right: 3 Official Matches */}
      <g transform="translate(840, 175)">
        <rect width="360" height="390" rx="22" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
        <text x="180" y="42" textAnchor="middle" fill={COLORS.data} fontSize="20" fontWeight="900">
          Güvenilir Kurum Eşleşmeleri
        </text>
        {[
          { y: 74, topic: 'Afet', org: 'AFAD ✓', active: afadCue },
          { y: 180, topic: 'Sağlık', org: 'Sağlık Bakanlığı ✓', active: saglikCue },
          { y: 286, topic: 'Dijital güvenlik', org: 'BTK ✓', active: btkCue },
        ].map((item) => (
          <g key={item.topic} transform={`translate(24, ${item.y})`}>
            <rect
              width="312"
              height="82"
              rx="16"
              fill={item.active > 0.1 ? COLORS.okFill : COLORS.surfaceAlt}
              stroke={item.active > 0.1 ? COLORS.ok : COLORS.borderSubtle}
              strokeWidth="2.5"
            />
            <text x="20" y="34" fill={COLORS.textSecondary} fontSize="15" fontWeight="700">
              {item.topic}
            </text>
            <text x="20" y="64" fill="#6ee7b7" fontSize="21" fontWeight="900">
              → {item.org}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 10: Nesnel, öznel, yanlış */
export function V2Scene10ObjectiveSubjectiveFalse(props: PreviewSceneProps) {
  const { progress, sceneTime, durationSec, thumbnail } = props;
  const cactusAsk = cueProgress(props, 'uyum sağlar', 0.04, 0.08, 0.3);
  const cactusMove = easeInOutCubic(cueProgress(props, 'nesnel bilgidir', 0.18, 0.3, 0.8));
  const tulipAsk = cueProgress(props, 'güzel çiçektir', 0.32, 0.36, 0.3);
  const tulipMove = easeInOutCubic(cueProgress(props, 'öznel', 0.48, 0.6, 0.8));
  const mushroomAsk = cueProgress(props, 'Mantarlar bitkidir', 0.62, 0.66, 0.3);
  const mushroomMove = easeInOutCubic(cueProgress(props, 'yanlış', 0.78, 0.88, 0.8));

  const activeThinking =
    cactusAsk > 0.1 && cactusMove <= 0.05
      ? { label: '1. Kart: Nesnel mi, Öznel mi, Yanlış mı?', ratio: Math.min(1, Math.max(0, (sceneTime - durationSec * 0.07) / 3.0)) }
      : tulipAsk > 0.1 && tulipMove <= 0.05
        ? { label: '2. Kart: Nesnel mi, Öznel mi, Yanlış mı?', ratio: Math.min(1, Math.max(0, (sceneTime - durationSec * 0.35) / 3.0)) }
        : mushroomAsk > 0.1 && mushroomMove <= 0.05
          ? { label: '3. Kart: Nesnel mi, Öznel mi, Yanlış mı?', ratio: Math.min(1, Math.max(0, (sceneTime - durationSec * 0.65) / 3.0)) }
          : null;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg accent={COLORS.warn} />
        {[
          { x: 110, label: 'Nesnel ✓', c: COLORS.ok },
          { x: 470, label: 'Öznel !', c: COLORS.warn },
          { x: 830, label: 'Yanlış ✕', c: COLORS.err },
        ].map((b) => (
          <g key={b.label} transform={`translate(${b.x}, 240)`}>
            <rect width="340" height="220" rx="22" fill={COLORS.surface} stroke={b.c} strokeWidth="4" />
            <text x="170" y="122" textAnchor="middle" fill={COLORS.textPrimary} fontSize="34" fontWeight="900">
              {b.label}
            </text>
          </g>
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg accent={COLORS.warn} />
      <DarkSceneHeader
        title="Sıra sende: Nesnel · Öznel · Yanlış"
        subtitle="Görüşler kanıtlanmış bilgi gibi eğitim verisine eklenmemelidir"
        accent={COLORS.warn}
        thumbnail={thumbnail}
      />

      {/* Think timer badge */}
      {activeThinking && (
        <ThinkingRing x={640} y={335} totalSec={3} progress01={activeThinking.ratio} label="3 sn Düşün" />
      )}
      <g opacity={progress >= 0 ? 1 : 1} />

      {/* 3 Target Boxes at bottom */}
      {[
        { x: 90, title: 'NESNEL ✓', desc: 'Kanıtlanabilir bilgi', fill: COLORS.okFill, stroke: COLORS.ok, text: '#6ee7b7' },
        { x: 470, title: 'ÖZNEL !', desc: 'Kişisel görüş · Gerçek gibi ekleme', fill: COLORS.warnFill, stroke: COLORS.warn, text: '#fcd34d' },
        { x: 850, title: 'YANLIŞ ✕', desc: 'Bilimsel olarak hatalı', fill: COLORS.errFill, stroke: COLORS.err, text: '#fca5a5' },
      ].map((box) => (
        <g key={box.title} transform={`translate(${box.x}, 405)`}>
          <rect width="340" height="175" rx="22" fill={box.fill} stroke={box.stroke} strokeWidth="3" />
          <text x="170" y="40" textAnchor="middle" fill={box.text} fontSize="21" fontWeight="900">
            {box.title}
          </text>
          <text x="170" y="66" textAnchor="middle" fill={COLORS.textSecondary} fontSize="14" fontWeight="700">
            {box.desc}
          </text>
        </g>
      ))}

      {/* Card 1: Cactus -> Nesnel */}
      <g transform={`translate(${lerp(90, 110, cactusMove)}, ${lerp(178, 480, cactusMove)})`}>
        <rect width="300" height="90" rx="18" fill={COLORS.surface} stroke={cactusMove > 0.5 ? COLORS.ok : COLORS.data} strokeWidth="2.5" />
        {/* Cactus icon */}
        <g transform="translate(36, 48)">
          <rect x="-7" y="-24" width="14" height="44" rx="7" fill="#10b981" />
          <path d="M -7 -4 L -18 -4 L -18 -16" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
          <path d="M 7 -10 L 18 -10 L 18 -20" fill="none" stroke="#10b981" strokeWidth="6" strokeLinecap="round" />
        </g>
        <text x="68" y="40" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          Kaktüs çöl iklimine
        </text>
        <text x="68" y="62" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          uyum sağlar.
        </text>
      </g>

      {/* Card 2: Tulip -> Öznel */}
      <g transform={`translate(${lerp(490, 490, tulipMove)}, ${lerp(178, 480, tulipMove)})`}>
        <rect width="300" height="90" rx="18" fill={COLORS.surface} stroke={tulipMove > 0.5 ? COLORS.warn : COLORS.data} strokeWidth="2.5" />
        {/* Tulip icon */}
        <g transform="translate(36, 50)">
          <line x1="0" y1="-4" x2="0" y2="20" stroke="#10b981" strokeWidth="4" />
          <path d="M -12 -16 C -12 4 12 4 12 -16 L 6 -6 L 0 -18 L -6 -6 Z" fill="#f43f5e" />
        </g>
        <text x="68" y="40" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          Lale en güzel
        </text>
        <text x="68" y="62" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          çiçektir.
        </text>
      </g>

      {/* Card 3: Mushroom -> Yanlış */}
      <g transform={`translate(${lerp(890, 870, mushroomMove)}, ${lerp(178, 480, mushroomMove)})`}>
        <rect width="300" height="90" rx="18" fill={COLORS.surface} stroke={mushroomMove > 0.5 ? COLORS.err : COLORS.data} strokeWidth="2.5" />
        {/* Mushroom icon */}
        <g transform="translate(36, 50)">
          <rect x="-5" y="-4" width="10" height="22" rx="4" fill="#e2e8f0" />
          <path d="M -18 -2 C -18 -22 18 -22 18 -2 Z" fill="#f59e0b" />
        </g>
        <text x="68" y="40" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          Mantarlar
        </text>
        <text x="68" y="62" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
          bitkidir.
        </text>
      </g>
    </svg>
  );
}

/** Sahne 11: Kaydet ve düzenle (kazanım ç) */
export function V2Scene11SaveAndOrganize(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const rowsIn = easeOutCubic(cueProgress(props, 'kaydet', 0.12, 0.46, 0.8));
  const colHighlight = cueProgress(props, 'sütun', 0.48, 0.72, 0.75);
  const rowHighlight = cueProgress(props, 'satıra', 0.72, 0.96, 0.75);

  const missingResolved = rowsIn > 0.75;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="130" y="190" width="1020" height="330" rx="22" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={COLORS.textPrimary} fontSize="36" fontWeight="900">
          Sütun = bilgi türü · Satır = tek kayıt
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <DarkSceneHeader
        title="Sütun = bilgi türü · Satır = tek kayıt"
        subtitle="Doğruladığın bilgiyi kaynak adı ve erişim tarihiyle kaydet"
        thumbnail={thumbnail}
      />

      <g transform="translate(80, 168)">
        {/* Table container */}
        <rect width="1120" height="404" rx="22" fill={COLORS.surface} stroke={COLORS.borderSubtle} strokeWidth="3" />

        {/* Header Row */}
        <rect
          x="16"
          y="16"
          width="1088"
          height="64"
          rx="14"
          fill={colHighlight > 0.2 ? COLORS.dataFill : COLORS.surfaceAlt}
          stroke={colHighlight > 0.2 ? COLORS.data : COLORS.borderSubtle}
          strokeWidth="2.5"
        />
        {[
          { x: 40, label: 'Bilgi' },
          { x: 450, label: 'Tür' },
          { x: 640, label: 'Kaynak' },
          { x: 910, label: 'Erişim tarihi' },
        ].map((h) => (
          <text key={h.label} x={h.x} y="55" fill={COLORS.data} fontSize="20" fontWeight="900">
            {h.label}
          </text>
        ))}

        {/* Row 1 */}
        <g transform="translate(16, 98)">
          <rect
            width="1088"
            height="82"
            rx="14"
            fill={rowHighlight > 0.2 ? COLORS.okFill : '#0a162a'}
            stroke={rowHighlight > 0.2 ? COLORS.ok : COLORS.borderSubtle}
            strokeWidth="2"
          />
          <text x="24" y="48" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
            Örnek: Kaktüs çöl iklimine uyum sağlar.
          </text>
          <text x="434" y="48" fill="#6ee7b7" fontSize="17" fontWeight="800">
            Nesnel ✓
          </text>
          <text x="624" y="48" fill={COLORS.textSecondary} fontSize="17" fontWeight="700">
            Örnek Kurum Kaynağı
          </text>
          <text x="894" y="48" fill={COLORS.textSecondary} fontSize="17" fontWeight="700">
            Örnek Tarih
          </text>
        </g>

        {/* Row 2 (Missing source -> yellow warning -> completed) */}
        <g transform="translate(16, 196)">
          <rect
            width="1088"
            height="82"
            rx="14"
            fill={missingResolved ? '#0a162a' : COLORS.warnFill}
            stroke={missingResolved ? COLORS.ok : COLORS.warn}
            strokeWidth="2.5"
          />
          <text x="24" y="48" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
            Örnek: Sensörler ortam verisi toplar.
          </text>
          <text x="434" y="48" fill="#6ee7b7" fontSize="17" fontWeight="800">
            Nesnel ✓
          </text>
          <text x="624" y="48" fill={missingResolved ? '#6ee7b7' : '#fcd34d'} fontSize="17" fontWeight="800">
            {missingResolved ? 'Örnek Akademik Kaynak ✓' : '! Kaynak Eksik'}
          </text>
          <text x="894" y="48" fill={COLORS.textSecondary} fontSize="17" fontWeight="700">
            Örnek Tarih
          </text>
        </g>

        {/* Row 3 */}
        <g transform="translate(16, 294)">
          <rect width="1088" height="82" rx="14" fill="#0a162a" stroke={COLORS.borderSubtle} strokeWidth="2" />
          <text x="24" y="48" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
            Örnek: Afet bilgisi resmî kaynaktan teyit edilir.
          </text>
          <text x="434" y="48" fill="#6ee7b7" fontSize="17" fontWeight="800">
            Nesnel ✓
          </text>
          <text x="624" y="48" fill={COLORS.textSecondary} fontSize="17" fontWeight="700">
            Örnek Resmî Kurum
          </text>
          <text x="894" y="48" fill={COLORS.textSecondary} fontSize="17" fontWeight="700">
            Örnek Tarih
          </text>
        </g>
      </g>
    </svg>
  );
}

/** Sahne 12: Grafik ipucu */
export function V2Scene12ChartClue(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const imbalanceCue = easeOutCubic(cueProgress(props, 'yüzde doksanı', 0.14, 0.44, 0.85));
  const balanceCue = easeInOutCubic(cueProgress(props, 'dengeyi', 0.52, 0.78, 0.9));
  const retestCue = easeOutCubic(cueProgress(props, 'doğrulamanın', 0.78, 0.96, 0.8));

  const dogBarH = lerp(24, 180, balanceCue);
  const catPct = Math.round(lerp(90, 50, balanceCue));
  const dogPct = Math.round(lerp(10, 50, balanceCue));
  const pieAngle = lerp(36, 180, balanceCue); // degrees for dog slice

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg accent={COLORS.ok} />
        <rect x="130" y="180" width="1020" height="350" rx="26" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="4" />
        <text x="640" y="330" textAnchor="middle" fill={COLORS.textPrimary} fontSize="38" fontWeight="900">
          %90 kedi · %10 köpek → %50 · %50
        </text>
        <text x="640" y="395" textAnchor="middle" fill="#6ee7b7" fontSize="26" fontWeight="800">
          Bu örnekte: KÖPEK ✓
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg accent={COLORS.ok} />
      <DarkSceneHeader
        title={`%90 kedi · %10 köpek → %${catPct} · %${dogPct}`}
        subtitle="Örnek veri · Grafik çizmek verileri doğrulamanın yerini tutmaz"
        accent={COLORS.ok}
        thumbnail={thumbnail}
      />

      {/* Left: Bar Chart + Pie Chart */}
      <g transform="translate(80, 175)">
        <rect width="670" height="405" rx="24" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
        <text x="28" y="40" fill={COLORS.data} fontSize="18" fontWeight="900">
          Örnek Veri Dağılımı
        </text>

        {/* Bar chart */}
        <g transform="translate(46, 86)">
          <line x1="0" y1="220" x2="250" y2="220" stroke={COLORS.borderSubtle} strokeWidth="3" />
          {/* Cat bar (90) */}
          <rect
            x="36"
            y={220 - lerp(20, 180, imbalanceCue)}
            width="64"
            height={lerp(20, 180, imbalanceCue)}
            rx="8"
            fill={COLORS.data}
          />
          <text x="68" y="246" textAnchor="middle" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
            Kedi (90)
          </text>
          {/* Dog bar (10 -> 90) */}
          <rect
            x="144"
            y={220 - dogBarH}
            width="64"
            height={dogBarH}
            rx="8"
            fill={balanceCue > 0.4 ? COLORS.ok : COLORS.warn}
          />
          <text x="176" y="246" textAnchor="middle" fill={COLORS.textPrimary} fontSize="15" fontWeight="800">
            Köpek ({Math.round(lerp(10, 90, balanceCue))})
          </text>
        </g>

        {/* Pie chart */}
        <g transform="translate(495, 210)">
          <circle r="92" fill={COLORS.data} />
          {/* Dog slice arc */}
          <path
            d={`M 0 0 L 0 -92 A 92 92 0 ${pieAngle > 180 ? 1 : 0} 1 ${
              Math.sin((pieAngle * Math.PI) / 180) * 92
            } ${-Math.cos((pieAngle * Math.PI) / 180) * 92} Z`}
            fill={balanceCue > 0.4 ? COLORS.ok : COLORS.warn}
          />
          <circle r="36" fill={COLORS.surface} />
          <text y="6" textAnchor="middle" fill={COLORS.textPrimary} fontSize="16" fontWeight="900">
            %{catPct}/%{dogPct}
          </text>
        </g>

        <StatusBadge x={28} y={346} kind="warn" label="! Grafik çizmek veriyi doğrulamaz" />
      </g>

      {/* Right: Retest AI Box */}
      <g transform="translate(785, 175)">
        <rect width="415" height="405" rx="24" fill={COLORS.surfaceAlt} stroke={balanceCue > 0.5 ? COLORS.ok : COLORS.warn} strokeWidth="3.5" />
        <text x="207" y="42" textAnchor="middle" fill={COLORS.textPrimary} fontSize="20" fontWeight="900">
          Yeniden Tarama
        </text>
        <g transform="translate(207, 162)">
          <DogIllustration scale={1.35} />
        </g>
        <rect
          x="36"
          y="258"
          width="343"
          height="108"
          rx="18"
          fill={balanceCue > 0.45 ? COLORS.okFill : COLORS.errFill}
          stroke={balanceCue > 0.45 ? COLORS.ok : COLORS.err}
          strokeWidth="2.5"
        />
        <text x="207" y="294" textAnchor="middle" fill={COLORS.textSecondary} fontSize="14" fontWeight="700">
          Bu örnekte sistem sonucu:
        </text>
        <text x="207" y="338" textAnchor="middle" fill={balanceCue > 0.45 ? '#6ee7b7' : '#fca5a5'} fontSize="34" fontWeight="900">
          {balanceCue > 0.45 ? 'KÖPEK ✓' : 'KEDİ ✕'}
        </text>
        <g opacity={retestCue} />
      </g>
    </svg>
  );
}

/** Sahne 13: Veri yolculuğu ve soru */
export function V2Scene13JourneyAndQuestion(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const travel = easeInOutCubic(segment(progress, 0.04, 0.56));
  const questionCue = easeOutCubic(cueProgress(props, 'Şimdi düşün', 0.58, 0.82, 0.9));

  const stops = [
    { label: 'Araç seç', x: 110 },
    { label: 'Bul', x: 300 },
    { label: 'Doğrula', x: 490 },
    { label: 'Kaydet', x: 680 },
    { label: 'Grafikle kontrol et', x: 890 },
    { label: 'Yapay zekâya ver', x: 1110 },
  ];

  const cardX = lerp(110, 1110, travel);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="140" y="210" width="1000" height="280" rx="26" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={COLORS.textPrimary} fontSize="36" fontWeight="900">
          Yanlış veri mi, eksik veri mi?
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <DarkSceneHeader
        title="Veri yolculuğu ve düşünme sorusu"
        subtitle="Araç seç → Bul → Doğrula → Kaydet → Grafikle kontrol et → Yapay zekâya ver"
        thumbnail={thumbnail}
      />

      {/* Roadmap line */}
      <line x1="110" y1="225" x2="1110" y2="225" stroke={COLORS.borderSubtle} strokeWidth="5" />
      <line x1="110" y1="225" x2={cardX} y2="225" stroke={COLORS.ok} strokeWidth="5" />

      {stops.map((s, idx) => {
        const passed = cardX >= s.x - 10;
        return (
          <g key={s.label} transform={`translate(${s.x}, 225)`}>
            <circle r="20" fill={passed ? COLORS.okFill : COLORS.surface} stroke={passed ? COLORS.ok : COLORS.data} strokeWidth="3" />
            <text y="6" textAnchor="middle" fill={COLORS.textPrimary} fontSize="14" fontWeight="900">
              {idx + 1}
            </text>
            <text y="48" textAnchor="middle" fill={passed ? '#6ee7b7' : COLORS.textSecondary} fontSize="15" fontWeight="800">
              {s.label}
            </text>
          </g>
        );
      })}

      {/* Traveling data card */}
      <g transform={`translate(${cardX}, 168)`}>
        <rect x="-26" y="-16" width="52" height="32" rx="10" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2.5" />
        <text y="5" textAnchor="middle" fill={COLORS.textPrimary} fontSize="12" fontWeight="900">
          VERİ
        </text>
      </g>

      {/* Balanced Scale & Open-ended Question (remains level, no single right answer) */}
      <g transform="translate(240, 325)" opacity={0.45 + 0.55 * questionCue}>
        <rect width="800" height="250" rx="26" fill={COLORS.surface} stroke={COLORS.warn} strokeWidth="3.5" />

        {/* Level balance scale */}
        <g transform="translate(400, 92)">
          <line x1="0" y1="-26" x2="0" y2="34" stroke={COLORS.textSecondary} strokeWidth="4" />
          <rect x="-34" y="34" width="68" height="10" rx="5" fill={COLORS.textSecondary} />
          {/* Horizontal level beam */}
          <line x1="-150" y1="-16" x2="150" y2="-16" stroke={COLORS.warn} strokeWidth="4" />
          {/* Left pan */}
          <rect x="-220" y="-4" width="140" height="44" rx="12" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="2.5" />
          <text x="-150" y="24" textAnchor="middle" fill="#fca5a5" fontSize="16" fontWeight="900">
            Yanlış Veri ✕
          </text>
          {/* Right pan */}
          <rect x="80" y="-4" width="140" height="44" rx="12" fill={COLORS.warnFill} stroke={COLORS.warn} strokeWidth="2.5" />
          <text x="150" y="24" textAnchor="middle" fill="#fcd34d" fontSize="16" fontWeight="900">
            Eksik Veri !
          </text>
        </g>

        <text x="400" y="182" textAnchor="middle" fill={COLORS.textPrimary} fontSize="26" fontWeight="900">
          Yanlış veri mi, eksik veri mi?
        </text>
        <text x="400" y="218" textAnchor="middle" fill={COLORS.textSecondary} fontSize="17" fontWeight="700">
          Cevabını bir örnekle açıkla.
        </text>
      </g>
    </svg>
  );
}

/** Sahne 14: Kendini dene */
export function V2Scene14TestYourself(props: PreviewSceneProps) {
  const { progress, sceneTime, durationSec, thumbnail } = props;
  const q1Ask = cueProgress(props, 'nem değeri', 0.04, 0.1, 0.3);
  const q1Ans = easeOutCubic(cueProgress(props, 'Sensör bilgisi', 0.22, 0.3, 0.6));
  const q2Ask = cueProgress(props, 'ne yazmalıyız', 0.33, 0.39, 0.3);
  const q2Ans = easeOutCubic(cueProgress(props, 'Kaynak adı', 0.5, 0.58, 0.6));
  const q3Ask = cueProgress(props, 'hangi grafiği', 0.61, 0.67, 0.3);
  const q3Ans = easeOutCubic(cueProgress(props, 'Pasta grafiği', 0.78, 0.86, 0.6));
  const closingIn = easeOutCubic(cueProgress(props, 'tamamladın', 0.88, 0.98, 0.7));

  const q1Think = q1Ask > 0.1 && q1Ans <= 0.05 ? Math.min(1, Math.max(0, (sceneTime - durationSec * 0.1) / 4.0)) : null;
  const q2Think = q2Ask > 0.1 && q2Ans <= 0.05 ? Math.min(1, Math.max(0, (sceneTime - durationSec * 0.38) / 4.0)) : null;
  const q3Think = q3Ask > 0.1 && q3Ans <= 0.05 ? Math.min(1, Math.max(0, (sceneTime - durationSec * 0.66) / 4.0)) : null;

  const cards = [
    {
      num: '1. Soru',
      q: 'Bir sensörün ölçtüğü nem değeri hangi girdi türüdür?',
      a: 'Sensör bilgisi ✓',
      ans: q1Ans,
      think: q1Think,
      x: 70,
    },
    {
      num: '2. Soru',
      q: 'Bir bilgiyi kaydederken yanına ne yazmalıyız?',
      a: 'Kaynak adı ve erişim tarihi ✓',
      ans: q2Ans,
      think: q2Think,
      x: 455,
    },
    {
      num: '3. Soru',
      q: 'Bir kategorinin payını görmek için hangi grafiği kullanırız?',
      a: 'Pasta grafiği ✓',
      ans: q3Ans,
      think: q3Think,
      x: 840,
    },
  ];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg accent={COLORS.ok} />
        <rect x="160" y="200" width="960" height="300" rx="28" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={COLORS.textPrimary} fontSize="42" fontWeight="900">
          Kendini Dene · 3 Kontrol Sorusu
        </text>
        <text x="640" y="405" textAnchor="middle" fill="#6ee7b7" fontSize="26" fontWeight="800">
          ✓ Sensör bilgisi · ✓ Kaynak & Tarih · ✓ Pasta grafiği
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg accent={COLORS.ok} />
      <DarkSceneHeader
        title="Kendini dene"
        subtitle="Her soru için 4 saniye düşün, ardından cevabı kontrol et"
        accent={COLORS.ok}
        thumbnail={thumbnail}
      />

      {cards.map((c) => {
        const revealed = c.ans > 0.2;
        return (
          <g key={c.num} transform={`translate(${c.x}, 168)`}>
            <rect
              width="365"
              height="340"
              rx="24"
              fill={revealed ? COLORS.okFill : COLORS.surface}
              stroke={revealed ? COLORS.ok : c.think !== null ? COLORS.warn : COLORS.data}
              strokeWidth="3"
            />
            <rect x="24" y="24" width="106" height="34" rx="17" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2" />
            <text x="77" y="46" textAnchor="middle" fill={COLORS.data} fontSize="15" fontWeight="900">
              {c.num}
            </text>

            <foreignObject x="24" y="76" width="317" height="110">
              <div
                style={{
                  color: '#f8fafc',
                  fontSize: '20px',
                  lineHeight: '1.35',
                  fontWeight: 800,
                  fontFamily: 'system-ui, -apple-system, sans-serif',
                }}
              >
                {c.q}
              </div>
            </foreignObject>

            {c.think !== null && <ThinkingRing x={182} y={248} totalSec={4} progress01={c.think} />}

            {revealed && (
              <g transform="translate(24, 212)">
                <rect width="317" height="96" rx="16" fill="#081223" stroke={COLORS.ok} strokeWidth="2.5" />
                <text x="158" y="34" textAnchor="middle" fill={COLORS.textSecondary} fontSize="13" fontWeight="700">
                  CEVAP
                </text>
                <text x="158" y="68" textAnchor="middle" fill="#6ee7b7" fontSize="20" fontWeight="900">
                  {c.a}
                </text>
              </g>
            )}
          </g>
        );
      })}

      {/* Closing Banner: 3 checkmarks merge into topic title */}
      <g transform="translate(140, 540)" opacity={0.45 + 0.55 * closingIn}>
        <rect width="1000" height="84" rx="22" fill={COLORS.surfaceAlt} stroke={COLORS.ok} strokeWidth="3" />
        <text x="500" y="38" textAnchor="middle" fill="#6ee7b7" fontSize="21" fontWeight="900">
          ✓ Tanı   ·   ✓ Doğrula   ·   ✓ Kaydet
        </text>
        <text x="500" y="66" textAnchor="middle" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
          Yapay Zekâda Verinin Rolü — Veri yolculuğunu tamamladın!
        </text>
      </g>
      <g opacity={progress >= 0 ? 1 : 1} />
    </svg>
  );
}
