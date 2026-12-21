'use client';
import React from 'react';
import { cueProgress, easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { IconHumanMind, IconImage, IconRobot } from './VectorIcons';

function GridBg({ color = '#2563eb' }: { color?: string }) {
  return (
    <g opacity="0.09">
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={`v-${i}`} x1={i * 100} y1="0" x2={i * 100} y2="720" stroke={color} strokeWidth="1" />
      ))}
      {Array.from({ length: 8 }).map((_, i) => (
        <line key={`h-${i}`} x1="0" y1={i * 100} x2="1280" y2={i * 100} stroke={color} strokeWidth="1" />
      ))}
    </g>
  );
}

/* Scene 11 — Aşamalı Geliştirme ve Kişisel Veri */
export function Scene11IterativeRefinement(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const flow1 = cueProgress(props, 'incele', 0.2, 0.5, 0.9);
  const flow2 = cueProgress(props, 'düzeltme', 0.45, 0.75, 0.9);
  const warn = easeOutCubic(segment(progress, 0.72, 0.96));

  const steps = [
    { x: 96, step: '1. ADIM', title: 'İlk Komut', desc: 'Komutu yaz ve\nilk çıktıyı al.', color: '#2563eb', bg: '#eff6ff' },
    { x: 472, step: '2. ADIM', title: 'İlk Çıktıyı İncele', desc: 'Eksik veya fazla\nkısımları denetle.', color: '#7c3aed', bg: '#f5f3ff' },
    { x: 848, step: '3. ADIM', title: 'Düzeltme Komutu', desc: '“Metni yarıya indir”\ngibi komutlarla geliştir.', color: '#059669', bg: '#ecfdf5' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Aşamalı Geliştirme ve Kişisel Veri">
      <GridBg color="#2563eb" />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Aşamalı Geliştirme ve Kişisel Veri</text>
          <text y="32" fill="#1e40af" fontSize="20" fontWeight="600">İstediğimiz sonuca çoğu zaman tek komutla ulaşamayız</text>
        </g>
      )}

      {/* Connecting arrows + animated flow dots */}
      <line x1="432" y1="306" x2="466" y2="306" stroke="#2563eb" strokeWidth="6" />
      <polygon points="460,294 478,306 460,318" fill="#2563eb" />
      {flow1 > 0.05 && <circle cx={432 + flow1 * 34} cy="306" r="7" fill="#2563eb" />}
      <line x1="808" y1="306" x2="842" y2="306" stroke="#059669" strokeWidth="6" />
      <polygon points="836,294 854,306 836,318" fill="#059669" />
      {flow2 > 0.05 && <circle cx={808 + flow2 * 34} cy="306" r="7" fill="#059669" />}

      {steps.map((st) => (
        <g key={st.title} transform={`translate(${st.x}, 182)`}>
          <rect width="336" height="248" rx="26" fill={st.bg} fillOpacity="0.98" stroke={st.color} strokeWidth="3" />
          <rect x="28" y="28" width="112" height="34" rx="17" fill={st.color} />
          <text x="84" y="51" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">{st.step}</text>
          <text x="28" y="106" fill="#0f172a" fontSize="27" fontWeight="800">{st.title}</text>
          {st.desc.split('\n').map((line, i) => (
            <text key={line} x="28" y={154 + i * 32} fill="#334155" fontSize="21" fontWeight="600">{line}</text>
          ))}
        </g>
      ))}

      {/* Warning banner */}
      <g transform={`translate(96, ${486 + (1 - warn) * 16})`} opacity={warn > 0.04 ? 1 : 0}>
        <rect width="526" height="122" rx="24" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="3.5" />
        <text x="34" y="50" fill="#b91c1c" fontSize="16" fontWeight="800">✕ GİZLİLİK KURALI</text>
        <text x="34" y="88" fill="#0f172a" fontSize="24" fontWeight="800">Komutlara kişisel veri yazma!</text>
      </g>

      <g transform={`translate(658, ${486 + (1 - warn) * 16})`} opacity={warn > 0.04 ? 1 : 0}>
        <rect width="526" height="122" rx="24" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="34" y="50" fill="#b45309" fontSize="16" fontWeight="800">⚠ İFADE KURALI</text>
        <text x="34" y="88" fill="#0f172a" fontSize="24" fontWeight="800">Çelişkili ifadelerden kaçın!</text>
      </g>
    </svg>
  );
}

/* Scene 12 — Yaratıcı Süreçte İnsanın Rolü */
export function Scene12HumanCreativity({ progress, thumbnail }: PreviewSceneProps) {
  const aiIn = easeOutCubic(segment(progress, 0.0, 0.44));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yaratıcı Süreçte İnsanın Rolü">
      <GridBg color="#7c3aed" />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Yaratıcı Süreçte İnsanın Rolü</text>
          <text y="32" fill="#5b21b6" fontSize="20" fontWeight="600">Yaratıcı sürecin sahibi yapay zekâ mıdır, insan mı?</text>
        </g>
      )}

      {/* Left: AI ideas */}
      <g transform={`translate(${90 - (1 - aiIn) * 20}, 168)`}>
        <rect width="480" height="390" rx="26" fill="#f5f3ff" fillOpacity="0.96" stroke="#8b5cf6" strokeWidth="3" />
        <text x="240" y="48" textAnchor="middle" fill="#5b21b6" fontSize="18" fontWeight="800">YAPAY ZEKÂ: FİKİR / TASLAK</text>

        <g transform="translate(36, 78)">
          <rect width="408" height="106" rx="18" fill="#ffffff" stroke="#c4b5fd" strokeWidth="2" />
          <IconRobot x={52} y={53} size={38} color="#7c3aed" />
          <text x="88" y="48" fill="#0f172a" fontSize="21" fontWeight="800">“Bir robotun rüya gördüğü an”</text>
          <text x="88" y="78" fill="#5b21b6" fontSize="16" fontWeight="600">Hikâye için ilham verebilir</text>
        </g>

        <g transform="translate(36, 206)">
          <rect width="408" height="106" rx="18" fill="#ffffff" stroke="#c4b5fd" strokeWidth="2" />
          <IconImage x={52} y={53} size={36} color="#7c3aed" />
          <text x="88" y="48" fill="#0f172a" fontSize="21" fontWeight="800">“Doğada fantastik bir sahne”</text>
          <text x="88" y="78" fill="#5b21b6" fontSize="16" fontWeight="600">Görsel taslak sunabilir</text>
        </g>

        <text x="240" y="356" textAnchor="middle" fill="#6d28d9" fontSize="18" fontWeight="800">
          Yaratıcı sürecin sahibi değildir
        </text>
      </g>

      {/* Center arrow */}
      <line x1="576" y1="364" x2="676" y2="364" stroke="#059669" strokeWidth="6" />
      <polygon points="670,352 690,364 670,376" fill="#059669" />

      {/* Right: Human creator — always crisp, fixed scale */}
      <g transform="translate(696, 168)">
        <rect width="494" height="390" rx="26" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <text x="247" y="48" textAnchor="middle" fill="#047857" fontSize="18" fontWeight="800">ASIL KAYNAK: İNSAN</text>
        <circle cx="247" cy="126" r="46" fill="#d1fae5" stroke="#10b981" strokeWidth="3.5" />
        <IconHumanMind x={247} y={126} size={44} color="#059669" />

        {['Karakterleri tasarlar', 'Olay akışını kurgular', 'Ana fikri ve yönetimi üstlenir'].map((item, i) => (
          <g key={item} transform={`translate(52, ${198 + i * 56})`}>
            <rect width="390" height="44" rx="14" fill="#ffffff" stroke="#10b981" strokeWidth="2" />
            <text x="26" y="29" fill="#047857" fontSize="18" fontWeight="800">✓</text>
            <text x="58" y="29" fill="#0f172a" fontSize="20" fontWeight="700">{item}</text>
          </g>
        ))}
      </g>

      <g transform="translate(640, 626)" textAnchor="middle">
        <rect x="-360" y="-28" width="720" height="54" rx="27" fill="#059669" />
        <text y="6" fill="#ffffff" fontSize="20" fontWeight="800">
          Fikri kurgulayan ve yöneten her zaman kullanıcıdır.
        </text>
      </g>
    </svg>
  );
}

/* Scene 13 — Düşün: Komut Hazırla (Uzay Manzarası) */
export function Scene13CheckSpacePrompt({ progress, thumbnail }: PreviewSceneProps) {
  const thinkPct = Math.min(1, progress / 0.42);
  const ansA = easeOutBack(segment(progress, 0.48, 0.76));
  const ansB = easeOutBack(segment(progress, 0.72, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün: Uzay Manzarası Komutu">
      <GridBg color="#7c3aed" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <rect x="-150" y="-34" width="300" height="36" rx="18" fill="#7c3aed" />
          <text y="-10" fill="#ffffff" fontSize="16" fontWeight="800">GÖREV: KOMUT HAZIRLA</text>
        </g>
      )}

      <g transform="translate(130, 108)">
        <rect width="1020" height="148" rx="26" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3.5" />
        <text x="510" y="54" textAnchor="middle" fill="#0f172a" fontSize="27" fontWeight="800">
          Fantastik bir uzay manzarası için konu, nesneler ve renkleri
        </text>
        <text x="510" y="92" textAnchor="middle" fill="#5b21b6" fontSize="25" fontWeight="800">
          içeren net bir komut nasıl yazılır?
        </text>
        <rect x="190" y="114" width="640" height="12" rx="6" fill="#ddd6fe" />
        <rect x="190" y="114" width={640 * thinkPct} height="12" rx="6" fill="#7c3aed" />
      </g>

      {/* Example prompt illustration */}
      <g transform={`translate(130, ${294 + (1 - ansA) * 18})`} opacity={ansA > 0.04 ? 1 : 0}>
        <defs>
          <linearGradient id="spaceSky" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#c084fc" />
            <stop offset="55%" stopColor="#fb923c" />
            <stop offset="100%" stopColor="#fef3c7" />
          </linearGradient>
        </defs>
        <rect width="380" height="290" rx="24" fill="url(#spaceSky)" stroke="#7c3aed" strokeWidth="3.5" />
        {/* Ringed planet */}
        <ellipse cx="268" cy="108" rx="76" ry="18" fill="none" stroke="#ffffff" strokeWidth="6" transform="rotate(-14 268 108)" opacity="0.85" />
        <circle cx="268" cy="108" r="42" fill="#6366f1" stroke="#e0e7ff" strokeWidth="3" />
        {/* Ground */}
        <path d="M0 228 Q190 198 380 228 L380 290 L0 290 Z" fill="#fef3c7" stroke="#f59e0b" strokeWidth="2" />
        {/* Glass dome research base */}
        <path d="M88 228 A74 74 0 0 1 236 228 Z" fill="#e0f2fe" fillOpacity="0.88" stroke="#0284c7" strokeWidth="3" />
        <rect x="116" y="196" width="92" height="32" rx="6" fill="#0284c7" />
        <rect x="132" y="204" width="16" height="16" rx="2" fill="#e0f2fe" />
        <rect x="156" y="204" width="16" height="16" rx="2" fill="#e0f2fe" />
        <rect x="180" y="204" width="16" height="16" rx="2" fill="#e0f2fe" />
      </g>

      {/* Answer breakdown */}
      <g transform="translate(550, 294)">
        <g transform={`translate(0, ${(1 - ansA) * 16})`} opacity={ansA > 0.04 ? 1 : 0}>
          <rect width="600" height="134" rx="22" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3" />
          <text x="30" y="42" fill="#1e40af" fontSize="16" fontWeight="800">ÖRNEK KOMUT — NESNE &amp; MEKÂN</text>
          <text x="30" y="82" fill="#0f172a" fontSize="22" fontWeight="800">Halkalı bir gezegenin yüzeyinde duran</text>
          <text x="30" y="112" fill="#1e40af" fontSize="22" fontWeight="800">cam fanuslu bir araştırma üssü...</text>
        </g>

        <g transform={`translate(0, ${156 + (1 - ansB) * 16})`} opacity={ansB > 0.04 ? 1 : 0}>
          <rect width="600" height="134" rx="22" fill="#fff7ed" fillOpacity="0.96" stroke="#ea580c" strokeWidth="3" />
          <text x="30" y="42" fill="#c2410c" fontSize="16" fontWeight="800">ÖRNEK KOMUT — RENK &amp; ATMOSFER</text>
          <text x="30" y="82" fill="#0f172a" fontSize="22" fontWeight="800">...mor ve turuncu gökyüzü ışıkları altında</text>
          <text x="30" y="112" fill="#c2410c" fontSize="22" fontWeight="800">detaylı olarak çiz.</text>
        </g>
      </g>

      {progress < 0.44 && (
        <text x="640" y="446" textAnchor="middle" fill="#5b21b6" fontSize="26" fontWeight="700">
          Konu, nesneler ve renkleri düşün...
        </text>
      )}
    </svg>
  );
}

/* Scene 14 — Uygunluk ve Verimlilik Değerlendirmesi */
export function Scene14EfficiencyEval(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const barFill = easeOutCubic(cueProgress(props, 'hızlı', 0.35, 0.85, 1.4));
  const qs = [
    'Kullanımı kolay mıydı?',
    'İşlem ne kadar sürdü?',
    'Komutu ne kadar anladı?',
    'Sonucu doğru muydu?',
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Uygunluk ve Verimlilik Değerlendirmesi">
      <GridBg color="#059669" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">Uygunluk ve Verimlilik</text>
          <text y="32" fill="#047857" fontSize="20" fontWeight="600">Verimlilik sadece hız demek değildir</text>
        </g>
      )}

      {/* Left: 4 evaluation questions */}
      <g transform="translate(88, 158)">
        <rect width="480" height="444" rx="26" fill="#f8fafc" fillOpacity="0.96" stroke="#64748b" strokeWidth="3" />
        <text x="240" y="48" textAnchor="middle" fill="#334155" fontSize="19" fontWeight="800">DEĞERLENDİRME SORULARI</text>
        {qs.map((q, i) => (
          <g key={q} transform={`translate(34, ${80 + i * 86})`}>
            <rect width="412" height="66" rx="18" fill="#eff6ff" stroke="#2563eb" strokeWidth="2.5" />
            <circle cx="36" cy="33" r="16" fill="#2563eb" />
            <text x="36" y="39" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">{i + 1}</text>
            <text x="68" y="40" fill="#0f172a" fontSize="21" fontWeight="700">{q}</text>
          </g>
        ))}
      </g>

      {/* Right top: Fast but wrong + animated efficiency gauge */}
      <g transform="translate(624, 158)">
        <rect width="568" height="202" rx="26" fill="#fef2f2" fillOpacity="0.98" stroke="#ef4444" strokeWidth="3" />
        <rect x="34" y="28" width="176" height="34" rx="17" fill="#ef4444" />
        <text x="122" y="51" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">✕ VERİMLİ DEĞİL</text>
        <text x="34" y="102" fill="#0f172a" fontSize="27" fontWeight="800">Hızlı ama hatalı çıktı</text>
        <text x="34" y="136" fill="#7f1d1d" fontSize="19" fontWeight="600">Çok düzeltme gerektirir, zaman kaybettirir.</text>
        <rect x="34" y="158" width="500" height="14" rx="7" fill="#fecaca" />
        <rect x="34" y="158" width={140 * Math.max(0.25, barFill)} height="14" rx="7" fill="#ef4444" />
      </g>

      {/* Right bottom: Less fix, right result + animated efficiency gauge */}
      <g transform="translate(624, 400)">
        <rect width="568" height="202" rx="26" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <rect x="34" y="28" width="144" height="34" rx="17" fill="#10b981" />
        <text x="106" y="51" textAnchor="middle" fill="#ffffff" fontSize="15" fontWeight="800">✓ VERİMLİ</text>
        <text x="34" y="102" fill="#0f172a" fontSize="27" fontWeight="800">Az düzeltmeyle doğru sonuç</text>
        <text x="34" y="136" fill="#065f46" fontSize="19" fontWeight="600">İki aracı karşılaştırırken bu ölçüte bakarız.</text>
        <rect x="34" y="158" width="500" height="14" rx="7" fill="#bbf7d0" />
        <rect x="34" y="158" width={460 * Math.max(0.3, Math.min(1, progress * 1.4))} height="14" rx="7" fill="#10b981" />
      </g>
    </svg>
  );
}

/* Scene 15 — Düşün: On Saniyede Hazırlanan Ödev */
export function Scene15CheckTenSecondHomework({ progress, thumbnail }: PreviewSceneProps) {
  const thinkPct = Math.min(1, progress / 0.44);
  const a1 = easeOutBack(segment(progress, 0.48, 0.72));
  const a2 = easeOutBack(segment(progress, 0.72, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün: On Saniyede Ödev">
      <GridBg color="#dc2626" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <rect x="-150" y="-34" width="300" height="36" rx="18" fill="#dc2626" />
          <text y="-10" fill="#ffffff" fontSize="16" fontWeight="800">DÜŞÜN VE KARAR VER</text>
        </g>
      )}

      <g transform="translate(130, 108)">
        <rect width="1020" height="162" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="510" y="56" textAnchor="middle" fill="#0f172a" fontSize="27" fontWeight="800">
          ⏱ Bir araç fen ödevini 10 saniyede hazırladı.
        </text>
        <text x="510" y="96" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="800">
          Bu, aracın kesinlikle verimli çalıştığını gösterir mi?
        </text>
        <rect x="190" y="124" width="640" height="12" rx="6" fill="#fde68a" />
        <rect x="190" y="124" width={640 * thinkPct} height="12" rx="6" fill="#d97706" />
      </g>

      <g transform={`translate(130, ${326 + (1 - a1) * 18})`} opacity={a1 > 0.04 ? 1 : 0}>
        <rect width="450" height="270" rx="26" fill="#fef2f2" fillOpacity="0.96" stroke="#ef4444" strokeWidth="4" />
        <circle cx="225" cy="96" r="48" fill="#ef4444" />
        <text x="225" y="114" textAnchor="middle" fill="#ffffff" fontSize="48" fontWeight="800">✕</text>
        <text x="225" y="190" textAnchor="middle" fill="#b91c1c" fontSize="34" fontWeight="800">Hayır, göstermez!</text>
        <text x="225" y="230" textAnchor="middle" fill="#7f1d1d" fontSize="19" fontWeight="700">Hız tek başına yeterli değildir</text>
      </g>

      <g transform={`translate(620, ${326 + (1 - a2) * 18})`} opacity={a2 > 0.04 ? 1 : 0}>
        <rect width="530" height="270" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="42" y="54" fill="#b45309" fontSize="16" fontWeight="800">NEDEN?</text>
        <text x="42" y="102" fill="#0f172a" fontSize="26" fontWeight="800">Bilimsel hata veya uydurma</text>
        <text x="42" y="136" fill="#0f172a" fontSize="26" fontWeight="800">bilgi içerebilir.</text>
        <text x="42" y="192" fill="#78350f" fontSize="20" fontWeight="700">
          Hataları ayıklamak çok zaman alırsa
        </text>
        <text x="42" y="224" fill="#78350f" fontSize="20" fontWeight="700">
          çalışma genel olarak verimsiz hâle gelir.
        </text>
      </g>

      {progress < 0.46 && (
        <text x="640" y="458" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="700">
          Biraz düşün...
        </text>
      )}
    </svg>
  );
}
