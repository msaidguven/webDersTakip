'use client';

import type { SlideDeckSlide } from '@/app/src/lib/topicSlideDeck';
import type { SlideAccent } from '@/app/src/components/questionPlayer/QuestionPlayerParts';

interface SlideConceptIllustrationProps {
  slide: SlideDeckSlide;
  topicTitle?: string;
  eyebrowText?: string;
  accent: SlideAccent;
}

type IllustrationTheme =
  | 'verify'
  | 'ai-data'
  | 'search'
  | 'chart-table'
  | 'science'
  | 'math'
  | 'history'
  | 'concept';

function detectIllustrationTheme(
  slide: SlideDeckSlide,
  topicTitle = '',
  eyebrowText = '',
): IllustrationTheme {
  const slideText = `${slide.heading} ${slide.bullets.join(' ')} ${(slide.recap?.tags ?? []).join(' ')}`.toLocaleLowerCase('tr-TR');
  const contextText = `${topicTitle} ${eyebrowText}`.toLocaleLowerCase('tr-TR');

  if (/(doğrula|teyit|nesnel|öznel|güvenilir|kaynak|yanlış bilgi|ayrıştır)/.test(slideText)) {
    return 'verify';
  }
  if (/(kaydet|tablo|grafik|çizelge|e-tablo|klasör|sütun|satır)/.test(slideText)) {
    return 'chart-table';
  }
  if (/(arama|anahtar kelime|araştır|arama motoru|filtre|ulaşma)/.test(slideText)) {
    return 'search';
  }
  if (/(yapay zek|veri|girdi|etiket|prompt|komut|algoritma|model|tahmin)/.test(slideText)) {
    return 'ai-data';
  }
  if (/(fen|ışık|yansıma|enerji|hücre|madde|kuvvet|elektrik|uzay)/.test(`${slideText} ${contextText}`)) {
    return 'science';
  }
  if (/(matematik|kesir|açı|üçgen|sayı|oran|denklem|alan|çevre)/.test(`${slideText} ${contextText}`)) {
    return 'math';
  }
  if (/(tarih|inkılap|antlaşma|savaş|harita|coğrafya|osmanlı|cumhuriyet)/.test(`${slideText} ${contextText}`)) {
    return 'history';
  }
  if (/(yapay zek|bilişim|yazılım)/.test(contextText)) {
    return 'ai-data';
  }
  return 'concept';
}

export function SlideConceptIllustration({
  slide,
  topicTitle,
  eyebrowText,
  accent,
}: SlideConceptIllustrationProps) {
  const theme = detectIllustrationTheme(slide, topicTitle, eyebrowText);

  return (
    <div
      className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden p-4"
      style={{
        background: `linear-gradient(155deg, ${accent.soft} 0%, #f8fafc 55%, #ffffff 100%)`,
      }}
    >
      {/* Arka plan yumuşak ışık halkaları */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full blur-2xl opacity-50"
        style={{ background: accent.from }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-40 w-40 rounded-full blur-2xl opacity-30"
        style={{ background: accent.to }}
      />

      {theme === 'verify' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          {/* Ana doğrulama kartı */}
          <rect x="28" y="28" width="304" height="256" rx="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          {/* Üst tarayıcı şeridi */}
          <rect x="28" y="28" width="304" height="40" rx="24" fill="#f1f5f9" />
          <rect x="28" y="52" width="304" height="16" fill="#f1f5f9" />
          <circle cx="52" cy="48" r="5" fill="#f87171" />
          <circle cx="68" cy="48" r="5" fill="#fbbf24" />
          <circle cx="84" cy="48" r="5" fill="#34d399" />
          <rect x="106" y="40" width="160" height="16" rx="8" fill="#ffffff" stroke="#cbd5e1" strokeWidth="1.2" />
          <text x="186" y="51" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="700">resmi-kaynak.gov.tr</text>

          {/* Sol: Nesnel / Doğrulanmış */}
          <rect x="48" y="88" width="124" height="114" rx="16" fill="#ecfdf5" stroke="#10b981" strokeWidth="2" />
          <circle cx="110" cy="124" r="20" fill="#10b981" />
          <path d="M101 124 L107 130 L120 117" fill="none" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="110" y="164" textAnchor="middle" fill="#065f46" fontSize="13" fontWeight="800">NESNEL</text>
          <text x="110" y="182" textAnchor="middle" fill="#047857" fontSize="10" fontWeight="600">Kanıtlanabilir</text>

          {/* Sağ: Öznel / Şüpheli */}
          <rect x="188" y="88" width="124" height="114" rx="16" fill="#fff1f2" stroke="#f43f5e" strokeWidth="2" strokeDasharray="5 4" />
          <circle cx="250" cy="124" r="20" fill="#f43f5e" />
          <path d="M250 115 V126 M250 133 V134" stroke="#ffffff" strokeWidth="3.5" strokeLinecap="round" />
          <text x="250" y="164" textAnchor="middle" fill="#9f1239" fontSize="13" fontWeight="800">ÖZNEL</text>
          <text x="250" y="182" textAnchor="middle" fill="#be123c" fontSize="10" fontWeight="600">Kişisel Görüş</text>

          {/* Alt kalkan rozeti */}
          <rect x="48" y="218" width="264" height="44" rx="14" fill={accent.soft} stroke={accent.bar} strokeWidth="1.5" />
          <circle cx="74" cy="240" r="12" fill={accent.bar} />
          <path d="M69 240 L73 244 L80 236" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <text x="96" y="237" fill="#0f172a" fontSize="11.5" fontWeight="800">Güvenilir Kaynak Teyidi</text>
          <text x="96" y="251" fill="#475569" fontSize="9.5" fontWeight="600">En az 2 resmî veya bilimsel kaynak</text>
        </svg>
      )}

      {theme === 'ai-data' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          {/* Girdi kartları (Sol) */}
          <g>
            <rect x="24" y="42" width="104" height="52" rx="14" fill="#ffffff" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="48" cy="68" r="12" fill="#e0f2fe" />
            <rect x="42" y="62" width="12" height="12" rx="2" fill="#0284c7" />
            <text x="68" y="65" fill="#0f172a" fontSize="11" fontWeight="800">Görsel</text>
            <text x="68" y="79" fill="#64748b" fontSize="9" fontWeight="600">Piksel verisi</text>

            <rect x="24" y="112" width="104" height="52" rx="14" fill="#ffffff" stroke="#8b5cf6" strokeWidth="2" />
            <circle cx="48" cy="138" r="12" fill="#ede9fe" />
            <path d="M44 138 V134 M48 142 V132 M52 140 V136" stroke="#7c3aed" strokeWidth="2.5" strokeLinecap="round" />
            <text x="68" y="135" fill="#0f172a" fontSize="11" fontWeight="800">Ses</text>
            <text x="68" y="149" fill="#64748b" fontSize="9" fontWeight="600">Dalga / Komut</text>

            <rect x="24" y="182" width="104" height="52" rx="14" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
            <circle cx="48" cy="208" r="12" fill="#d1fae5" />
            <path d="M42 204 H54 M42 209 H52 M42 214 H50" stroke="#059669" strokeWidth="2.2" strokeLinecap="round" />
            <text x="68" y="205" fill="#0f172a" fontSize="11" fontWeight="800">Metin</text>
            <text x="68" y="219" fill="#64748b" fontSize="9" fontWeight="600">Soru / Prompt</text>
          </g>

          {/* Akış çizgileri */}
          <path d="M132 68 C160 68, 155 138, 184 138" fill="none" stroke="#38bdf8" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M132 138 L184 138" fill="none" stroke="#8b5cf6" strokeWidth="2.5" strokeDasharray="5 4" />
          <path d="M132 208 C160 208, 155 138, 184 138" fill="none" stroke="#10b981" strokeWidth="2.5" strokeDasharray="5 4" />

          {/* Yapay Zekâ Çekirdeği (Orta-Sağ) */}
          <rect x="186" y="76" width="150" height="124" rx="26" fill="#0f172a" stroke={accent.bar} strokeWidth="3" />
          <circle cx="261" cy="126" r="28" fill={accent.bar} opacity="0.22" />
          <circle cx="261" cy="126" r="18" fill={accent.bar} />
          <text x="261" y="131" textAnchor="middle" fill="#ffffff" fontSize="13" fontWeight="900">YZ</text>
          <text x="261" y="168" textAnchor="middle" fill="#f8fafc" fontSize="12" fontWeight="800">Örüntü İşleme</text>
          <text x="261" y="184" textAnchor="middle" fill="#94a3b8" fontSize="9.5" fontWeight="600">Veri → Model → Karar</text>

          {/* Alt Kalite Çubuğu */}
          <rect x="24" y="252" width="312" height="38" rx="12" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1.5" />
          <text x="40" y="275" fill="#0f172a" fontSize="11" fontWeight="800">Veri Kalitesi:</text>
          <rect x="128" y="264" width="144" height="12" rx="6" fill="#e2e8f0" />
          <rect x="128" y="264" width="122" height="12" rx="6" fill={accent.bar} />
          <text x="284" y="275" fill={accent.bar} fontSize="11" fontWeight="900">Yüksek</text>
        </svg>
      )}

      {theme === 'search' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          <rect x="26" y="30" width="308" height="260" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          {/* Arama çubuğu */}
          <rect x="44" y="50" width="272" height="42" rx="21" fill="#f8fafc" stroke={accent.bar} strokeWidth="2.5" />
          <circle cx="70" cy="71" r="9" fill="none" stroke={accent.bar} strokeWidth="2.5" />
          <line x1="76" y1="77" x2="82" y2="83" stroke={accent.bar} strokeWidth="2.5" strokeLinecap="round" />
          <text x="94" y="75" fill="#0f172a" fontSize="12" fontWeight="700">&quot;yapay zekâ veri&quot; site:gov.tr</text>

          {/* Filtre çipleri */}
          <rect x="44" y="106" width="76" height="24" rx="12" fill={accent.soft} stroke={accent.bar} strokeWidth="1.2" />
          <text x="82" y="121" textAnchor="middle" fill={accent.bar} fontSize="10" fontWeight="800">Tırnak &quot; &quot;</text>
          <rect x="128" y="106" width="78" height="24" rx="12" fill="#f1f5f9" />
          <text x="167" y="121" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Akademik</text>
          <rect x="214" y="106" width="72" height="24" rx="12" fill="#f1f5f9" />
          <text x="250" y="121" textAnchor="middle" fill="#475569" fontSize="10" fontWeight="700">Güncel</text>

          {/* Sonuç kartları */}
          <rect x="44" y="144" width="272" height="56" rx="14" fill="#f0fdf4" stroke="#86efac" strokeWidth="1.8" />
          <circle cx="66" cy="172" r="10" fill="#16a34a" />
          <path d="M62 172 L65 175 L71 169" fill="none" stroke="#ffffff" strokeWidth="2.2" strokeLinecap="round" />
          <text x="86" y="167" fill="#0f172a" fontSize="11.5" fontWeight="800">Resmî &amp; Güvenilir Kaynak</text>
          <text x="86" y="184" fill="#15803d" fontSize="9.5" fontWeight="600">Doğrulanmış anahtar kelime eşleşmesi</text>

          <rect x="44" y="212" width="272" height="56" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
          <rect x="58" y="228" width="120" height="10" rx="5" fill="#cbd5e1" />
          <rect x="58" y="245" width="200" height="8" rx="4" fill="#e2e8f0" />
        </svg>
      )}

      {theme === 'chart-table' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          <rect x="26" y="28" width="308" height="262" rx="22" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          {/* Tablo satırları */}
          <rect x="44" y="48" width="272" height="28" rx="8" fill={accent.bar} />
          <text x="64" y="66" fill="#ffffff" fontSize="11" fontWeight="800">Kaynak</text>
          <text x="172" y="66" fill="#ffffff" fontSize="11" fontWeight="800">Tarih</text>
          <text x="256" y="66" fill="#ffffff" fontSize="11" fontWeight="800">Durum</text>

          <rect x="44" y="82" width="272" height="26" rx="6" fill="#f8fafc" />
          <rect x="58" y="91" width="84" height="8" rx="4" fill="#94a3b8" />
          <rect x="172" y="91" width="48" height="8" rx="4" fill="#cbd5e1" />
          <rect x="254" y="88" width="46" height="14" rx="7" fill="#dcfce7" />

          <rect x="44" y="114" width="272" height="26" rx="6" fill="#ffffff" />
          <rect x="58" y="123" width="96" height="8" rx="4" fill="#94a3b8" />
          <rect x="172" y="123" width="48" height="8" rx="4" fill="#cbd5e1" />
          <rect x="254" y="120" width="46" height="14" rx="7" fill="#dbeafe" />

          {/* Alt Sütun Grafiği */}
          <rect x="44" y="156" width="272" height="114" rx="14" fill="#f8fafc" stroke="#e2e8f0" strokeWidth="1.5" />
          <rect x="74" y="210" width="28" height="42" rx="6" fill="#38bdf8" />
          <rect x="122" y="182" width="28" height="70" rx="6" fill={accent.bar} />
          <rect x="170" y="196" width="28" height="56" rx="6" fill="#8b5cf6" />
          <rect x="218" y="170" width="28" height="82" rx="6" fill="#10b981" />
          <rect x="266" y="200" width="28" height="52" rx="6" fill="#f59e0b" />
          <text x="180" y="266" textAnchor="middle" fill="#64748b" fontSize="9.5" fontWeight="700">Veri Görselleştirme &amp; Kayıt</text>
        </svg>
      )}

      {theme === 'science' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          <rect x="30" y="30" width="300" height="260" rx="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="180" cy="148" r="68" fill={accent.soft} />
          <ellipse cx="180" cy="148" rx="88" ry="30" fill="none" stroke={accent.bar} strokeWidth="3" transform="rotate(-25 180 148)" />
          <ellipse cx="180" cy="148" rx="88" ry="30" fill="none" stroke="#8b5cf6" strokeWidth="3" transform="rotate(25 180 148)" />
          <circle cx="180" cy="148" r="18" fill={accent.bar} />
          <circle cx="248" cy="116" r="7" fill="#0ea5e9" />
          <circle cx="112" cy="180" r="7" fill="#10b981" />
          <text x="180" y="256" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">Bilimsel Gözlem &amp; Analiz</text>
        </svg>
      )}

      {theme === 'math' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          <rect x="30" y="30" width="300" height="260" rx="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <polygon points="90,220 90,90 245,220" fill={accent.soft} stroke={accent.bar} strokeWidth="3.5" strokeLinejoin="round" />
          <rect x="90" y="200" width="20" height="20" fill="none" stroke={accent.bar} strokeWidth="2.5" />
          <circle cx="250" cy="110" r="38" fill="#ede9fe" stroke="#7c3aed" strokeWidth="3" />
          <path d="M250 110 L250 72 A38 38 0 0 1 288 110 Z" fill="#7c3aed" opacity="0.7" />
          <text x="180" y="260" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">Matematiksel İlişki &amp; Model</text>
        </svg>
      )}

      {theme === 'history' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          <rect x="30" y="30" width="300" height="260" rx="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <line x1="70" y1="155" x2="290" y2="155" stroke={accent.bar} strokeWidth="4" strokeLinecap="round" />
          <circle cx="100" cy="155" r="14" fill={accent.bar} />
          <circle cx="180" cy="155" r="14" fill="#f59e0b" />
          <circle cx="260" cy="155" r="14" fill="#10b981" />
          <rect x="66" y="96" width="68" height="34" rx="10" fill={accent.soft} />
          <rect x="146" y="182" width="68" height="34" rx="10" fill="#fef3c7" />
          <rect x="226" y="96" width="68" height="34" rx="10" fill="#d1fae5" />
          <text x="180" y="260" textAnchor="middle" fill="#334155" fontSize="13" fontWeight="800">Zaman Çizelgesi &amp; Bağlam</text>
        </svg>
      )}

      {theme === 'concept' && (
        <svg viewBox="0 0 360 320" className="relative z-[1] h-full w-full max-h-[280px] drop-shadow-sm" aria-hidden="true">
          <rect x="30" y="30" width="300" height="260" rx="24" fill="#ffffff" stroke="#e2e8f0" strokeWidth="2" />
          <circle cx="180" cy="145" r="44" fill={accent.bar} />
          <text x="180" y="150" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="900">ANA FİKİR</text>
          <line x1="142" y1="120" x2="96" y2="86" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="218" y1="120" x2="264" y2="86" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="142" y1="170" x2="96" y2="206" stroke="#cbd5e1" strokeWidth="3" />
          <line x1="218" y1="170" x2="264" y2="206" stroke="#cbd5e1" strokeWidth="3" />
          <circle cx="88" cy="80" r="24" fill={accent.soft} stroke={accent.bar} strokeWidth="2.5" />
          <circle cx="272" cy="80" r="24" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2.5" />
          <circle cx="88" cy="212" r="24" fill="#dcfce7" stroke="#10b981" strokeWidth="2.5" />
          <circle cx="272" cy="212" r="24" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2.5" />
          <text x="180" y="264" textAnchor="middle" fill="#334155" fontSize="12.5" fontWeight="800">Kavram İlişkileri</text>
        </svg>
      )}
    </div>
  );
}
