'use client';

import React from 'react';
import { cueProgress, easeInOutCubic, easeOutCubic, lerp, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { COLORS, DarkGridBg, DarkSceneHeader, StatusBadge } from './shared';

/** Sahne 5: Etiket ve miktar */
export function V2Scene05LabelAndQuantity(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const fixLabel = easeOutCubic(cueProgress(props, 'yanlış etiket', 0.16, 0.36, 0.8));
  const countUp = easeInOutCubic(cueProgress(props, 'beş yüz bin', 0.44, 0.72, 1.1));
  const sealRemoved = easeOutCubic(cueProgress(props, 'yalnız çok', 0.78, 0.96, 0.85));

  const currentCount = Math.round(lerp(100, 500000, countUp));
  const formattedCount = currentCount.toLocaleString('tr-TR');
  const trustLevel = sealRemoved > 0.3 ? lerp(94, 34, sealRemoved) : lerp(46, 94, countUp);

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="160" y="210" width="960" height="290" rx="26" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={COLORS.data} fontSize="48" fontWeight="900">
          100 → 500.000
        </text>
        <text x="640" y="408" textAnchor="middle" fill="#6ee7b7" fontSize="28" fontWeight="800">
          Doğru Etiketli Eğitim Veri Seti
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <DarkSceneHeader
        title="Eğitim veri seti"
        subtitle="100 → 500.000 doğru etiketli resim"
        thumbnail={thumbnail}
      />

      {/* Left: Labeling Table */}
      <g transform="translate(80, 175)">
        <rect width="540" height="400" rx="24" fill={COLORS.surface} stroke={COLORS.borderSubtle} strokeWidth="3" />
        <text x="270" y="44" textAnchor="middle" fill={COLORS.data} fontSize="22" fontWeight="900">
          Etiket Masası
        </text>

        {/* Leaf 1: Correct */}
        <g transform="translate(34, 80)">
          <rect width="224" height="190" rx="18" fill={COLORS.surfaceAlt} stroke={COLORS.ok} strokeWidth="2.5" />
          <path d="M 112 36 C 148 54 152 104 112 128 C 72 104 76 54 112 36 Z" fill="#10b981" />
          <line x1="112" y1="48" x2="112" y2="128" stroke="#063329" strokeWidth="3" />
          <rect x="28" y="138" width="168" height="36" rx="10" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="2" />
          <text x="112" y="162" textAnchor="middle" fill="#6ee7b7" fontSize="16" fontWeight="800">
            Çınar Yaprağı ✓
          </text>
        </g>

        {/* Leaf 2: Wrong label corrected */}
        <g transform="translate(282, 80)">
          <rect
            width="224"
            height="190"
            rx="18"
            fill={COLORS.surfaceAlt}
            stroke={fixLabel > 0.5 ? COLORS.ok : COLORS.err}
            strokeWidth="2.5"
          />
          <path d="M 112 36 C 138 48 144 98 112 128 C 80 98 86 48 112 36 Z" fill="#34d399" />
          <line x1="112" y1="48" x2="112" y2="128" stroke="#063329" strokeWidth="3" />
          <rect
            x="24"
            y="138"
            width="176"
            height="36"
            rx="10"
            fill={fixLabel > 0.5 ? COLORS.okFill : COLORS.errFill}
            stroke={fixLabel > 0.5 ? COLORS.ok : COLORS.err}
            strokeWidth="2"
          />
          <text
            x="112"
            y="162"
            textAnchor="middle"
            fill={fixLabel > 0.5 ? '#6ee7b7' : '#fca5a5'}
            fontSize="16"
            fontWeight="800"
          >
            {fixLabel > 0.5 ? 'Meşe Yaprağı ✓' : 'Taş Etiketi ✕'}
          </text>
        </g>

        <StatusBadge x={72} y={314} kind="data" label="Doğru etiket = doğru öğrenme" />
      </g>

      {/* Right: Dataset Volume & Trust Meter */}
      <g transform="translate(660, 175)">
        <rect width="540" height="400" rx="24" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="3" />
        <text x="270" y="44" textAnchor="middle" fill={COLORS.textPrimary} fontSize="22" fontWeight="900">
          Eğitim Veri Seti Miktarı
        </text>

        {/* Big counter */}
        <rect x="44" y="76" width="452" height="106" rx="18" fill="#081223" stroke={COLORS.data} strokeWidth="2.5" />
        <text x="270" y="136" textAnchor="middle" fill={COLORS.data} fontSize="48" fontWeight="900">
          {formattedCount}
        </text>
        <text x="270" y="166" textAnchor="middle" fill={COLORS.textSecondary} fontSize="15" fontWeight="700">
          Örnek Resim Sayısı
        </text>

        {/* Seal */}
        <g transform="translate(44, 206)">
          <rect
            width="452"
            height="58"
            rx="14"
            fill={sealRemoved > 0.3 ? COLORS.errFill : COLORS.okFill}
            stroke={sealRemoved > 0.3 ? COLORS.err : COLORS.ok}
            strokeWidth="2.5"
          />
          <text
            x="226"
            y="36"
            textAnchor="middle"
            fill={sealRemoved > 0.3 ? '#fca5a5' : '#6ee7b7'}
            fontSize="18"
            fontWeight="900"
          >
            {sealRemoved > 0.3 ? '✕ Doğru Etiket Mührü Kaldırıldı' : '✓ Doğru Etiketli Veri Mührü'}
          </text>
        </g>

        {/* Trust bar */}
        <g transform="translate(44, 294)">
          <text x="0" y="0" fill={COLORS.textSecondary} fontSize="16" fontWeight="800">
            Sistem Güvenilirliği: %{Math.round(trustLevel)}
          </text>
          <rect x="0" y="16" width="452" height="24" rx="12" fill="#081223" stroke={COLORS.borderSubtle} strokeWidth="2" />
          <rect
            x="4"
            y="20"
            width={Math.max(24, (444 * trustLevel) / 100)}
            height="16"
            rx="8"
            fill={sealRemoved > 0.3 ? COLORS.err : COLORS.ok}
          />
          <text x="0" y="68" fill={sealRemoved > 0.3 ? '#fca5a5' : COLORS.textMuted} fontSize="15" fontWeight="700">
            {sealRemoved > 0.3
              ? '! Çok veri tek başına yetmez, doğru etiket şarttır.'
              : 'Doğru etiketli veri arttıkça güven artar.'}
          </text>
        </g>
      </g>
      {/* Keep progress used smoothly */}
      <g opacity={segment(progress, 0, 1) >= 0 ? 1 : 1} />
    </svg>
  );
}

/** Sahne 6: Net komut */
export function V2Scene06ClearPrompt(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const vagueIn = easeOutCubic(cueProgress(props, 'Yarın gel', 0.06, 0.32, 0.8));
  const timeIn = easeOutCubic(cueProgress(props, 'saat on dörtte', 0.34, 0.56, 0.75));
  const placeIn = easeOutCubic(cueProgress(props, 'kütüphaneye', 0.48, 0.72, 0.75));
  const multiSourceIn = easeOutCubic(cueProgress(props, 'farklı kaynaklardan', 0.76, 0.96, 0.75));
  const camFocusX = lerp(36, -36, easeInOutCubic(cueProgress(props, 'saat on dörtte', 0.3, 0.65, 0.9)));

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="140" y="180" width="440" height="360" rx="28" fill={COLORS.surface} stroke={COLORS.err} strokeWidth="4" />
        <text x="360" y="370" textAnchor="middle" fill="#fca5a5" fontSize="32" fontWeight="900">
          “Yarın gel” ✕
        </text>
        <rect x="700" y="180" width="440" height="360" rx="28" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="4" />
        <text x="920" y="370" textAnchor="middle" fill="#6ee7b7" fontSize="26" fontWeight="900">
          14.00 · Kütüphane ✓
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <g transform={`translate(${camFocusX}, 0)`}>
        <DarkSceneHeader
          title="Net komut"
          subtitle="Gereken ayrıntıyı ekle, gereksiz olanı çıkar"
          thumbnail={thumbnail}
        />

        {/* Left Phone: Vague Prompt */}
        <g transform="translate(150, 155)">
          <rect width="420" height="395" rx="34" fill={COLORS.surface} stroke={COLORS.err} strokeWidth="3.5" />
          <rect x="150" y="18" width="120" height="10" rx="5" fill={COLORS.borderSubtle} />
          <text x="210" y="60" textAnchor="middle" fill="#fca5a5" fontSize="18" fontWeight="800">
            Eksik Komut ✕
          </text>

          <rect x="36" y="86" width="348" height="68" rx="18" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2" />
          <text x="210" y="128" textAnchor="middle" fill={COLORS.textPrimary} fontSize="24" fontWeight="900">
            “Yarın gel”
          </text>

          <g transform="translate(36, 182)" opacity={0.6 + 0.4 * vagueIn}>
            <rect width="164" height="122" rx="18" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="2" />
            <text x="82" y="52" textAnchor="middle" fill="#fca5a5" fontSize="36" fontWeight="900">
              ?
            </text>
            <text x="82" y="92" textAnchor="middle" fill={COLORS.textSecondary} fontSize="16" fontWeight="700">
              Saat belli değil
            </text>
          </g>
          <g transform="translate(220, 182)" opacity={0.6 + 0.4 * vagueIn}>
            <rect width="164" height="122" rx="18" fill={COLORS.errFill} stroke={COLORS.err} strokeWidth="2" />
            <text x="82" y="52" textAnchor="middle" fill="#fca5a5" fontSize="36" fontWeight="900">
              ?
            </text>
            <text x="82" y="92" textAnchor="middle" fill={COLORS.textSecondary} fontSize="16" fontWeight="700">
              Yer belli değil
            </text>
          </g>

          <StatusBadge x={76} y={332} kind="err" label="Belirsizlik sürüyor" />
        </g>

        {/* Right Phone: Clear Prompt */}
        <g transform="translate(710, 155)">
          <rect width="420" height="395" rx="34" fill={COLORS.surface} stroke={COLORS.ok} strokeWidth="3.5" />
          <rect x="150" y="18" width="120" height="10" rx="5" fill={COLORS.borderSubtle} />
          <text x="210" y="60" textAnchor="middle" fill="#6ee7b7" fontSize="18" fontWeight="800">
            Net Komut ✓
          </text>

          <rect x="28" y="86" width="364" height="78" rx="18" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="2.5" />
          <text x="210" y="120" textAnchor="middle" fill={COLORS.textPrimary} fontSize="20" fontWeight="900">
            “Yarın saat 14.00’te
          </text>
          <text x="210" y="146" textAnchor="middle" fill={COLORS.textPrimary} fontSize="20" fontWeight="900">
            kütüphaneye gel”
          </text>

          <g transform="translate(36, 182)">
            <rect
              width="164"
              height="122"
              rx="18"
              fill={timeIn > 0.2 ? COLORS.okFill : COLORS.surfaceAlt}
              stroke={COLORS.ok}
              strokeWidth="2.5"
            />
            <text x="82" y="52" textAnchor="middle" fill="#6ee7b7" fontSize="28" fontWeight="900">
              14.00
            </text>
            <text x="82" y="92" textAnchor="middle" fill={COLORS.textSecondary} fontSize="16" fontWeight="700">
              Saat Net ✓
            </text>
          </g>

          <g transform="translate(220, 182)">
            <rect
              width="164"
              height="122"
              rx="18"
              fill={placeIn > 0.2 ? COLORS.okFill : COLORS.surfaceAlt}
              stroke={COLORS.ok}
              strokeWidth="2.5"
            />
            <text x="82" y="52" textAnchor="middle" fill="#6ee7b7" fontSize="22" fontWeight="900">
              Kütüphane
            </text>
            <text x="82" y="92" textAnchor="middle" fill={COLORS.textSecondary} fontSize="16" fontWeight="700">
              Yer Net ✓
            </text>
          </g>

          <StatusBadge x={72} y={332} kind="ok" label="Belirsizlik kalmadı" />
        </g>

        {/* Multi-source reminder */}
        <g transform="translate(415, 572)" opacity={0.45 + 0.55 * multiSourceIn}>
          <StatusBadge x={0} y={0} kind="data" label="Veriyi farklı kaynaklardan toplamak da önemlidir" />
        </g>
      </g>
    </svg>
  );
}

/** Sahne 7: Aracını seç (kazanım a) */
export function V2Scene07ChooseYourTool(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const searchCue = cueProgress(props, 'Arama motoru', 0.08, 0.24, 0.7);
  const officialCue = cueProgress(props, 'Resmî kurum', 0.24, 0.44, 0.75);
  const surveyCue = cueProgress(props, 'anketle', 0.48, 0.68, 0.75);
  const aiWarnCue = easeOutCubic(cueProgress(props, 'doğrulaman', 0.74, 0.96, 0.85));

  const tools = [
    { name: 'Arama motoru', sub: 'Hızlı ama kontrol şart', x: 70, y: 175, kind: 'warn' as const, active: searchCue },
    { name: 'Resmî kurum sitesi', sub: 'Güvenilir kaynak', x: 355, y: 175, kind: 'ok' as const, active: officialCue },
    { name: 'Akademik yayın ve tez', sub: 'Bilimsel kaynak', x: 640, y: 175, kind: 'ok' as const, active: officialCue },
    { name: 'Kütüphane kitabı', sub: 'Basılı güvenilir bilgi', x: 925, y: 175, kind: 'ok' as const, active: officialCue },
    { name: 'İstatistik ekranı', sub: 'Sayısal kanıtlar', x: 70, y: 295, kind: 'ok' as const, active: officialCue },
    { name: 'Anket', sub: 'Kendi verini topla', x: 355, y: 295, kind: 'data' as const, active: surveyCue },
    { name: 'Tablolama programı', sub: 'Veriyi düzenle', x: 640, y: 295, kind: 'data' as const, active: surveyCue },
    { name: 'Yapay zekâ aracı', sub: '! Doğrula', x: 925, y: 295, kind: 'warn' as const, active: aiWarnCue },
  ];

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="130" y="180" width="1020" height="340" rx="26" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="4" />
        <text x="640" y="340" textAnchor="middle" fill={COLORS.textPrimary} fontSize="40" fontWeight="900">
          Bilgi Toplama Araç Çantası
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <DarkSceneHeader
        title="Aracını seç"
        subtitle="Bilgi toplamadan önce ihtiyacına uygun aracı belirle"
        thumbnail={thumbnail}
      />

      {/* 8 Tool Cards */}
      {tools.map((t) => {
        const stroke =
          t.kind === 'ok' ? COLORS.ok : t.kind === 'warn' ? COLORS.warn : COLORS.data;
        const fill = t.active > 0.1 ? COLORS.surfaceAlt : COLORS.surface;
        return (
          <g key={t.name} transform={`translate(${t.x}, ${t.y})`}>
            <rect width="265" height="96" rx="18" fill={fill} stroke={stroke} strokeWidth="2.8" />
            <text x="18" y="38" fill={COLORS.textPrimary} fontSize="18" fontWeight="800">
              {t.name}
            </text>
            <text x="18" y="68" fill={t.kind === 'warn' ? '#fcd34d' : t.kind === 'ok' ? '#6ee7b7' : COLORS.data} fontSize="14" fontWeight="700">
              {t.sub}
            </text>
          </g>
        );
      })}

      {/* 3 Task Matches */}
      <g transform="translate(70, 435)">
        <text x="0" y="-12" fill={COLORS.textSecondary} fontSize="16" fontWeight="800">
          GÖREV EŞLEŞMELERİ
        </text>
        {[
          { x: 0, task: '“Sınıfın en sevdiği meyve”', match: '→ Anket ✓', color: COLORS.data },
          { x: 385, task: '“Deprem verisi”', match: '→ Resmî kurum ✓', color: COLORS.ok },
          { x: 770, task: '“Topladığımı düzenle”', match: '→ Tablolama ✓', color: COLORS.data },
        ].map((m) => (
          <g key={m.task} transform={`translate(${m.x}, 4)`}>
            <rect width="360" height="106" rx="18" fill={COLORS.surfaceAlt} stroke={m.color} strokeWidth="2.5" />
            <text x="20" y="42" fill={COLORS.textPrimary} fontSize="17" fontWeight="800">
              {m.task}
            </text>
            <text x="20" y="76" fill={m.color} fontSize="19" fontWeight="900">
              {m.match}
            </text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/** Sahne 8: Anahtar sözcük (kazanım b) */
export function V2Scene08KeywordSearch(props: PreviewSceneProps) {
  const { thumbnail } = props;
  const broadCue = easeOutCubic(cueProgress(props, 'yalnızca', 0.06, 0.34, 0.8));
  const focusedCue = easeOutCubic(cueProgress(props, 'Yapay zekâ girdi', 0.36, 0.72, 1.0));
  const compareCue = easeOutCubic(cueProgress(props, 'tek kaynakla', 0.74, 0.96, 0.8));

  const fullFocused = 'yapay zekâ girdi türleri';
  const typedFocused = fullFocused.slice(0, Math.max(1, Math.round(fullFocused.length * focusedCue)));
  const typedBroad = 'girdi'.slice(0, Math.max(1, Math.round(5 * Math.min(1, broadCue * 2))));
  const queryText = focusedCue > 0.05 ? typedFocused : typedBroad;

  if (thumbnail) {
    return (
      <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
        <DarkGridBg />
        <rect x="180" y="180" width="920" height="90" rx="45" fill={COLORS.surface} stroke={COLORS.data} strokeWidth="4" />
        <text x="250" y="236" fill={COLORS.textPrimary} fontSize="30" fontWeight="800">
          yapay zekâ girdi türleri
        </text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none">
      <DarkGridBg />
      <DarkSceneHeader
        title="Anahtar sözcük"
        subtitle="Konuyla doğrudan ilgili sözcükler seç ve tek kaynakla yetinme"
        thumbnail={thumbnail}
      />

      {/* Search Bar */}
      <g transform="translate(210, 165)">
        <rect width="860" height="74" rx="37" fill={COLORS.surfaceAlt} stroke={focusedCue > 0.2 ? COLORS.ok : COLORS.warn} strokeWidth="3.5" />
        <circle cx="48" cy="37" r="14" fill="none" stroke={COLORS.data} strokeWidth="3.5" />
        <line x1="58" y1="47" x2="70" y2="59" stroke={COLORS.data} strokeWidth="3.5" strokeLinecap="round" />
        <text x="92" y="45" fill={COLORS.textPrimary} fontSize="26" fontWeight="800">
          {queryText}
        </text>
        <rect x="650" y="17" width="186" height="40" rx="20" fill={focusedCue > 0.2 ? COLORS.okFill : COLORS.warnFill} />
        <text x="743" y="43" textAnchor="middle" fill={focusedCue > 0.2 ? '#6ee7b7' : '#fcd34d'} fontSize="15" fontWeight="800">
          {focusedCue > 0.2 ? 'Daraltılmış Arama ✓' : 'Çok Geniş !'}
        </text>
      </g>

      {/* Left Column: Broad noisy cards */}
      <g transform="translate(110, 275)" opacity={focusedCue > 0.35 ? 0.55 : 1}>
        <text x="0" y="0" fill="#fcd34d" fontSize="18" fontWeight="900">
          “girdi” → Konu Dışı Sonuçlar !
        </text>
        {[
          { y: 20, title: 'Klavye tuş girişi', badge: 'Konu dışı ✕' },
          { y: 120, title: 'Muhasebe defter girdisi', badge: 'Konu dışı ✕' },
          { y: 220, title: 'Oyun kumandası girişi', badge: 'Konu dışı ✕' },
        ].map((item, idx) => (
          <g key={item.title} transform={`translate(${broadCue > 0.4 ? idx * 6 : 0}, ${item.y})`}>
            <rect width="460" height="82" rx="16" fill={COLORS.surface} stroke={COLORS.warn} strokeWidth="2.2" />
            <text x="20" y="36" fill={COLORS.textPrimary} fontSize="18" fontWeight="800">
              {item.title}
            </text>
            <text x="20" y="64" fill="#fca5a5" fontSize="14" fontWeight="700">
              {item.badge}
            </text>
          </g>
        ))}
      </g>

      {/* Right Column: Focused & Two-source comparison */}
      <g transform="translate(650, 275)">
        <text x="0" y="0" fill="#6ee7b7" fontSize="18" fontWeight="900">
          “yapay zekâ girdi türleri” → İki Kaynak Karşılaştırması ✓
        </text>
        <g transform="translate(0, 20)">
          <rect width="520" height="132" rx="18" fill={COLORS.okFill} stroke={COLORS.ok} strokeWidth="2.5" />
          <text x="22" y="38" fill="#6ee7b7" fontSize="17" fontWeight="900">
            1. Kaynak: Resmî Öğretim İçeriği ✓
          </text>
          <text x="22" y="70" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
            Metin, görsel, ses, sayısal ve sensör girdileri
          </text>
          <text x="22" y="100" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
            Konuyla doğrudan eşleşen özet
          </text>
        </g>

        <g transform="translate(0, 172)" opacity={0.6 + 0.4 * compareCue}>
          <rect width="520" height="132" rx="18" fill={COLORS.dataFill} stroke={COLORS.data} strokeWidth="2.5" />
          <text x="22" y="38" fill={COLORS.data} fontSize="17" fontWeight="900">
            2. Kaynak: Akademik Yayın Karşılaştırması ✓
          </text>
          <text x="22" y="70" fill={COLORS.textPrimary} fontSize="17" fontWeight="700">
            Çoklu sensör ve görüntü işleme örnekleri
          </text>
          <text x="22" y="100" fill={COLORS.textSecondary} fontSize="14" fontWeight="600">
            Bilgiler çapraz kontrol edildi
          </text>
        </g>
      </g>
    </svg>
  );
}
