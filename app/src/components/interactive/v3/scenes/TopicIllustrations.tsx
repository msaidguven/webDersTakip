'use client';

// Hazır Görsel Sahne Kütüphanesi (v3.4 Tema Motoru):
// CSS kutularının tek başına anlatamadığı fiziksel nesne/devre/kesitleri net,
// yüksek kontrastlı ve mobil uyumlu vektör illüstrasyonlarla çizer.
// AI yalnızca hangi illüstrasyonun seçileceğini ve numaralı etiket kutularını üretir.

export type TopicIllustrationId =
  | 'test_circuit'
  | 'cable_cross_section'
  | 'safety_gear'
  | 'search_bar';

const MAX_CUSTOM_SVG = 14_000;

export function cleanCustomSvg(value: unknown): string | null {
  if (typeof value !== 'string') return null;
  const start = value.indexOf('<svg');
  const end = value.lastIndexOf('</svg>');
  if (start < 0 || end < start) return null;
  let svg = value
    .slice(start, end + 6)
    .replace(/<\/?(script|style|foreignObject|image|use|iframe|object|embed)\b[^>]*>/gi, '');
  svg = svg.replace(/\s(on\w+|href|xlink:href)\s*=\s*(['"]).*?\2/gi, '');
  if (!/^<svg\b[\s\S]*<\/svg>$/.test(svg) || svg.length > MAX_CUSTOM_SVG) return null;
  // Merkezi responsive boyutlandırma: sabit width/height yerine sarmalayıcıya uysun.
  svg = svg.replace(/<svg\b([^>]*)>/i, (_m, attrs: string) => {
    const cleaned = attrs
      .replace(/\s(width|height|class|style)\s*=\s*(['"]).*?\2/gi, '')
      .trim();
    const hasViewBox = /\bviewBox\s*=/i.test(cleaned);
    return `<svg ${cleaned}${hasViewBox ? '' : ' viewBox="0 0 560 180"'} class="h-auto w-full max-w-[520px]">`;
  });
  return svg;
}

export function CustomSvgIllustration({ svg, label }: { svg: string; label: string }) {
  return (
    <div
      className="flex w-full items-center justify-center [&>svg]:h-auto [&>svg]:max-h-[clamp(130px,24dvh,240px)] [&>svg]:w-auto [&>svg]:max-w-full"
      role="img"
      aria-label={label}
      // cleanCustomSvg() tarafından script, style, foreignObject ve event handler'lar temizlenir.
      dangerouslySetInnerHTML={{ __html: svg }}
    />
  );
}

export function resolveIllustrationId(
  explicit?: string,
  hintText?: string,
): TopicIllustrationId | null {
  if (
    explicit === 'test_circuit' ||
    explicit === 'cable_cross_section' ||
    explicit === 'safety_gear' ||
    explicit === 'search_bar'
  ) {
    return explicit;
  }
  const text = (hintText ?? '').toLocaleLowerCase('tr-TR');
  if (!text) return null;
  if (/test\s*devre|basit.*devre|pil.*ampul|iletkenlik.*test|devre.*eleman/.test(text)) {
    return 'test_circuit';
  }
  if (/kablo|yalıtkan.*kılıf|bakır\s*tel|kesit/.test(text)) {
    return 'cable_cross_section';
  }
  if (/koruyucu\s*ekipman|eldiven.*ayakkab|izole\s*hal|iş\s*güvenliği/.test(text)) {
    return 'safety_gear';
  }
  if (/arama\s*(motor|çubuğ)/.test(text)) {
    return 'search_bar';
  }
  return null;
}

export function TopicIllustration({ id }: { id: TopicIllustrationId }) {
  if (id === 'test_circuit') {
    return (
      <svg
        viewBox="0 0 560 210"
        className="h-auto w-full max-w-[520px]"
        role="img"
        aria-label="Pil, ampul, anahtar ve açık test uçlarından oluşan iletkenlik test devresi"
      >
        {/* Devre kabloları */}
        <path
          d="M 110 72 L 110 42 L 228 42"
          fill="none"
          stroke="#1E293B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 292 42 L 450 42 L 450 74"
          fill="none"
          stroke="#1E293B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 110 144 L 110 172 L 226 172"
          fill="none"
          stroke="#1E293B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M 450 132 L 450 172 L 334 172"
          fill="none"
          stroke="#1E293B"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* 1. Pil (Sol) */}
        <g>
          <rect x="82" y="72" width="56" height="72" rx="10" fill="#FEF3C7" stroke="#1E293B" strokeWidth="3" />
          <rect x="82" y="72" width="56" height="22" rx="8" fill="#F59E0B" stroke="#1E293B" strokeWidth="3" />
          <rect x="100" y="64" width="20" height="8" rx="3" fill="#94A3B8" stroke="#1E293B" strokeWidth="2.5" />
          <text x="110" y="88" textAnchor="middle" fontSize="14" fontWeight="900" fill="#FFFFFF">+</text>
          <text x="110" y="135" textAnchor="middle" fontSize="15" fontWeight="900" fill="#92400E">−</text>
          <text x="110" y="114" textAnchor="middle" fontSize="12" fontWeight="800" fill="#1E293B">PİL</text>
        </g>

        {/* Anahtar (Üst Orta) */}
        <g>
          <rect x="218" y="20" width="84" height="36" rx="10" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
          <circle cx="232" cy="42" r="5" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="288" cy="42" r="5" fill="#2563EB" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="236" y1="39" x2="282" y2="27" stroke="#2563EB" strokeWidth="4" strokeLinecap="round" />
          <text x="260" y="72" textAnchor="middle" fontSize="11" fontWeight="800" fill="#475569">Anahtar</text>
        </g>

        {/* Ampul (Sağ) */}
        <g>
          <circle cx="450" cy="94" r="30" fill="#FEF9C3" stroke="#1E293B" strokeWidth="3" />
          <path
            d="M 439 102 Q 444 82 450 96 Q 456 82 461 102"
            fill="none"
            stroke="#D97706"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <rect x="436" y="120" width="28" height="16" rx="4" fill="#CBD5E1" stroke="#1E293B" strokeWidth="2.5" />
          <text x="488" y="98" textAnchor="start" fontSize="12" fontWeight="800" fill="#475569">Ampul</text>
        </g>

        {/* Açık Test Uçları (Alt Orta) */}
        <g>
          <rect
            x="228"
            y="148"
            width="104"
            height="46"
            rx="12"
            fill="#EFF6FF"
            stroke="#2563EB"
            strokeWidth="2.5"
            strokeDasharray="5,4"
          />
          <circle cx="226" cy="172" r="7" fill="#EA580C" stroke="#1E293B" strokeWidth="2.5" />
          <circle cx="334" cy="172" r="7" fill="#EA580C" stroke="#1E293B" strokeWidth="2.5" />
          <text x="280" y="169" textAnchor="middle" fontSize="11" fontWeight="900" fill="#1E40AF">
            TEST UÇLARI
          </text>
          <text x="280" y="185" textAnchor="middle" fontSize="10" fontWeight="700" fill="#3B82F6">
            (Madde buraya)
          </text>
        </g>
      </svg>
    );
  }

  if (id === 'cable_cross_section') {
    return (
      <svg
        viewBox="0 0 540 160"
        className="h-auto w-full max-w-[480px]"
        role="img"
        aria-label="Dışı plastik yalıtkan kılıf, içi bakır iletken tel olan kablo kesiti"
      >
        {/* Dış plastik yalıtkan kılıf */}
        <rect x="40" y="42" width="280" height="76" rx="18" fill="#2563EB" stroke="#1E293B" strokeWidth="3" />
        <rect x="40" y="52" width="280" height="14" rx="7" fill="#60A5FA" opacity="0.45" />
        <text x="175" y="86" textAnchor="middle" fontSize="15" fontWeight="900" fill="#FFFFFF">
          Plastik Yalıtkan Kılıf
        </text>

        {/* İçten çıkan bakır iletken teller */}
        <rect x="320" y="56" width="110" height="48" rx="6" fill="#FDBA74" stroke="#1E293B" strokeWidth="2.5" />
        <line x1="320" y1="68" x2="490" y2="68" stroke="#C2410C" strokeWidth="6" strokeLinecap="round" />
        <line x1="320" y1="80" x2="500" y2="80" stroke="#EA580C" strokeWidth="6" strokeLinecap="round" />
        <line x1="320" y1="92" x2="485" y2="92" stroke="#C2410C" strokeWidth="6" strokeLinecap="round" />
        <text x="415" y="128" textAnchor="middle" fontSize="13" fontWeight="900" fill="#9A3412">
          Bakır Tel (İletken)
        </text>
      </svg>
    );
  }

  if (id === 'safety_gear') {
    return (
      <svg
        viewBox="0 0 560 170"
        className="h-auto w-full max-w-[520px]"
        role="img"
        aria-label="Yalıtkan eldiven, izole ayakkabı ve izole halıdan oluşan koruyucu ekipmanlar"
      >
        {/* 1. Yalıtkan Eldiven */}
        <g>
          <rect x="36" y="18" width="144" height="134" rx="16" fill="#F3E8FF" stroke="#1E293B" strokeWidth="2.5" />
          <path
            d="M 88 92 L 88 54 C 88 49 95 49 95 54 L 95 76 L 98 46 C 98 41 106 41 106 46 L 106 74 L 110 44 C 110 39 118 39 118 44 L 118 75 L 122 50 C 122 45 130 45 130 50 L 130 92 C 130 105 122 114 108 114 C 95 114 88 105 88 92 Z"
            fill="#F59E0B"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <text x="108" y="138" textAnchor="middle" fontSize="12" fontWeight="900" fill="#6B21A8">
            Yalıtkan Eldiven
          </text>
        </g>

        {/* 2. İzole Ayakkabı */}
        <g>
          <rect x="208" y="18" width="144" height="134" rx="16" fill="#DBEAFE" stroke="#1E293B" strokeWidth="2.5" />
          <path
            d="M 248 56 L 274 56 L 278 88 L 312 94 C 318 95 322 100 322 106 L 322 112 L 246 112 Z"
            fill="#2563EB"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="244" y="108" width="80" height="8" rx="4" fill="#F59E0B" stroke="#1E293B" strokeWidth="2" />
          <text x="280" y="138" textAnchor="middle" fontSize="12" fontWeight="900" fill="#1E40AF">
            İzole Ayakkabı
          </text>
        </g>

        {/* 3. İzole Halı / Sehpa */}
        <g>
          <rect x="380" y="18" width="144" height="134" rx="16" fill="#FEF3C7" stroke="#1E293B" strokeWidth="2.5" />
          <polygon
            points="406,96 426,72 498,72 478,96"
            fill="#FB923C"
            stroke="#1E293B"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <rect x="406" y="96" width="72" height="12" rx="3" fill="#EA580C" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="422" y1="84" x2="484" y2="84" stroke="#FFFBEB" strokeWidth="2.5" strokeDasharray="6,4" />
          <text x="452" y="138" textAnchor="middle" fontSize="12" fontWeight="900" fill="#92400E">
            İzole Halı / Sehpa
          </text>
        </g>
      </svg>
    );
  }

  // search_bar
  return (
    <svg
      viewBox="0 0 560 90"
      className="h-auto w-full max-w-[520px]"
      role="img"
      aria-label="Arama çubuğu ve üzerindeki araç simgeleri"
    >
      <rect x="16" y="14" width="528" height="62" rx="31" fill="#FFFFFF" stroke="#1E293B" strokeWidth="3" />
      <text x="50" y="53" textAnchor="middle" fontSize="24" fontWeight="900" fill="#2563EB">G</text>
      <line x1="74" y1="28" x2="74" y2="62" stroke="#E2E8F0" strokeWidth="2" />
      <text x="96" y="51" fontSize="18" fontWeight="700" fill="#334155">iklim değişikliği</text>
      <rect x="336" y="27" width="38" height="36" rx="10" fill="#FEF3C7" stroke="#D97706" strokeWidth="2" />
      <rect x="345" y="37" width="20" height="16" rx="3" fill="none" stroke="#B45309" strokeWidth="2" />
      <rect x="384" y="27" width="38" height="36" rx="10" fill="#FFE4E6" stroke="#E11D48" strokeWidth="2" />
      <circle cx="403" cy="43" r="6" fill="#E11D48" />
      <rect x="432" y="27" width="38" height="36" rx="10" fill="#F3E8FF" stroke="#7C3AED" strokeWidth="2" />
      <circle cx="451" cy="45" r="7" fill="none" stroke="#7C3AED" strokeWidth="2.5" />
      <rect x="480" y="25" width="48" height="40" rx="20" fill="#10B981" stroke="#1E293B" strokeWidth="2" />
      <circle cx="502" cy="43" r="8" fill="none" stroke="#FFFFFF" strokeWidth="2.5" />
      <line x1="508" y1="49" x2="514" y2="55" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}
