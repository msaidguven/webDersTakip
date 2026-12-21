'use client';
import React from 'react';
import { cueProgress, easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import {
  IconChart,
  IconGear,
  IconGlobe,
  IconImage,
  IconMic,
  IconMusic,
  IconPen,
  IconSpeaker,
  IconStar,
} from './VectorIcons';

function GridBg({ color = '#0284c7' }: { color?: string }) {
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

/* Scene 6 — Yaygın Yapay Zekâ Araç Türleri (8 düğümlü canlı veri ağı) */
export function Scene06ToolTypesNetwork(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const orbitDeg = progress * 48;
  const dashOffset = -(progress * 240);

  const nodes = [
    { label: 'Sesli Asistan', sub: 'Komut anlar, alarm kurar', x: 220, y: 215, color: '#0284c7', bg: '#f0f9ff', Icon: IconMic, cue: 'sesli' },
    { label: 'Öneri Sistemi', sub: 'İçerik listesi önerir', x: 485, y: 165, color: '#2563eb', bg: '#eff6ff', Icon: IconStar, cue: 'öneri' },
    { label: 'Metin Üretici', sub: 'Yazı, özet, fikir', x: 795, y: 165, color: '#7c3aed', bg: '#f5f3ff', Icon: IconPen, cue: 'metin' },
    { label: 'Görsel Üretici', sub: 'Tarif edilen resmi çizer', x: 1060, y: 215, color: '#9333ea', bg: '#faf5ff', Icon: IconImage, cue: 'görsel' },
    { label: 'Çeviri Aracı', sub: 'Deyimlerde kontrol gerekir', x: 1060, y: 505, color: '#d97706', bg: '#fffbeb', Icon: IconGlobe, cue: 'çeviri' },
    { label: 'Seslendirme', sub: 'Yazıyı sese dönüştürür', x: 795, y: 555, color: '#0891b2', bg: '#ecfeff', Icon: IconSpeaker, cue: 'seslendirme' },
    { label: 'Müzik Aracı', sub: 'Melodi ve şarkı taslağı', x: 485, y: 555, color: '#db2777', bg: '#fdf2f8', Icon: IconMusic, cue: 'müzik' },
    { label: 'Veri Analizi', sub: 'Sayısal ilişki bulur', x: 220, y: 505, color: '#059669', bg: '#ecfdf5', Icon: IconChart, cue: 'veri' },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yaygın Yapay Zekâ Araç Türleri">
      <GridBg color="#0284c7" />
      {!thumbnail && (
        <g transform="translate(640, 62)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="38" fontWeight="800">Yaygın Yapay Zekâ Araç Türleri</text>
        </g>
      )}

      {/* Animated radial connections + traveling data pulses */}
      {nodes.map((n, idx) => {
        const pulseT = (progress * 2.2 + idx * 0.125) % 1;
        const px = 640 + (n.x - 640) * pulseT;
        const py = 360 + (n.y - 360) * pulseT;
        return (
          <g key={`line-${n.label}`}>
            <line
              x1="640"
              y1="360"
              x2={n.x}
              y2={n.y}
              stroke={n.color}
              strokeWidth={3}
              strokeDasharray="10 8"
              strokeDashoffset={dashOffset}
              opacity={0.75}
            />
            {!thumbnail && (
              <circle cx={px} cy={py} r="5.5" fill={n.color} opacity={0.9} />
            )}
          </g>
        );
      })}

      {/* Center hub with subtle orbital ring */}
      <g transform="translate(640, 360)">
        <circle
          r="102"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.5"
          strokeDasharray="14 10"
          transform={`rotate(${orbitDeg})`}
          opacity="0.7"
        />
        <circle r="86" fill="#0284c7" stroke="#e0f2fe" strokeWidth="8" />
        <text y="-10" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">YAPAY ZEKÂ</text>
        <text y="18" textAnchor="middle" fill="#e0f2fe" fontSize="20" fontWeight="700">ARAÇLARI</text>
      </g>

      {/* Outer nodes (always crisp opacity: 1) */}
      {nodes.map((n) => (
        <g key={n.label} transform={`translate(${n.x}, ${n.y})`}>
          <rect
            x="-126"
            y="-52"
            width="252"
            height="104"
            rx="20"
            fill={n.bg}
            fillOpacity="0.98"
            stroke={n.color}
            strokeWidth="3"
          />
          <circle cx="-84" cy="0" r="24" fill="#ffffff" stroke={n.color} strokeWidth="2" />
          <n.Icon x={-84} y={0} size={28} color={n.color} />
          <text x="-48" y="-8" fill="#0f172a" fontSize="18.5" fontWeight="800">{n.label}</text>
          <text x="-48" y="20" fill="#475569" fontSize="13.5" fontWeight="600">{n.sub}</text>
        </g>
      ))}
    </svg>
  );
}

/* Scene 7 — İhtiyaca Uygun Araç Seçimi */
export function Scene07ToolSelection(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const dashOffset = -(progress * 160);
  const flow1 = cueProgress(props, 'bilgi', 0.14, 0.44, 0.9);
  const flow2 = cueProgress(props, 'afiş', 0.34, 0.64, 0.9);
  const criteria = [
    'Kullanım kolaylığı',
    'Hız',
    'Doğruluk',
    'Desteklenen diller',
    'Yaş sınırı',
    'Veri saklama koşulları',
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İhtiyaca Uygun Araç Seçimi">
      <GridBg color="#059669" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">İhtiyaca Uygun Araç Seçimi</text>
          <text y="30" fill="#047857" fontSize="19" fontWeight="600">Önce ihtiyacı tanımla, sonra ölçütlere bak</text>
        </g>
      )}

      {/* Left: Need node + 2 animated branches */}
      <path d="M294 316 C355 316, 350 226, 420 226" fill="none" stroke="#2563eb" strokeWidth="4" strokeDasharray="10 6" strokeDashoffset={dashOffset} />
      <path d="M294 316 C355 316, 350 406, 420 406" fill="none" stroke="#7c3aed" strokeWidth="4" strokeDasharray="10 6" strokeDashoffset={dashOffset} />
      {flow1 > 0.05 && <circle cx={294 + flow1 * 126} cy={316 - flow1 * 90} r="7" fill="#2563eb" />}
      {flow2 > 0.05 && <circle cx={294 + flow2 * 126} cy={316 + flow2 * 90} r="7" fill="#7c3aed" />}

      <g transform="translate(76, 240)">
        <rect width="218" height="152" rx="24" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <text x="109" y="54" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800">1. ADIM</text>
        <text x="109" y="92" textAnchor="middle" fill="#0f172a" fontSize="27" fontWeight="800">İhtiyaç</text>
        <text x="109" y="122" textAnchor="middle" fill="#065f46" fontSize="15" fontWeight="600">Ne yapmak istiyorum?</text>
      </g>

      <g transform="translate(420, 158)">
        <rect width="340" height="136" rx="22" fill="#eff6ff" fillOpacity="0.98" stroke="#2563eb" strokeWidth="3" />
        <text x="26" y="38" fill="#1e40af" fontSize="14" fontWeight="800">GÜNEŞ SİSTEMİ HAKKINDA BİLGİ</text>
        <text x="26" y="74" fill="#0f172a" fontSize="24" fontWeight="800">Bilgi Edinmek</text>
        <text x="26" y="108" fill="#1d4ed8" fontSize="18" fontWeight="700">→ Metin aracı seçilir</text>
      </g>

      <g transform="translate(420, 338)">
        <rect width="340" height="136" rx="22" fill="#f5f3ff" fillOpacity="0.98" stroke="#7c3aed" strokeWidth="3" />
        <text x="26" y="38" fill="#5b21b6" fontSize="14" fontWeight="800">AYNI KONUDA AFİŞ</text>
        <text x="26" y="74" fill="#0f172a" fontSize="24" fontWeight="800">Afiş Tasarlamak</text>
        <text x="26" y="108" fill="#6d28d9" fontSize="18" fontWeight="700">→ Görsel aracı seçilir</text>
      </g>

      {/* Warning banner */}
      <g transform="translate(76, 520)">
        <rect width="684" height="86" rx="20" fill="#fef2f2" fillOpacity="0.98" stroke="#ef4444" strokeWidth="3" />
        <text x="34" y="51" fill="#b91c1c" fontSize="26" fontWeight="800">✕</text>
        <text x="72" y="42" fill="#b91c1c" fontSize="16" fontWeight="800">DİKKAT</text>
        <text x="72" y="68" fill="#7f1d1d" fontSize="20" fontWeight="700">Popüler olmak, bir aracı seçmek için geçerli gerekçe değildir.</text>
      </g>

      {/* Right: 6 Criteria checklist */}
      <g transform="translate(822, 146)">
        <rect width="382" height="460" rx="26" fill="#f8fafc" fillOpacity="0.98" stroke="#059669" strokeWidth="3" />
        <text x="191" y="46" textAnchor="middle" fill="#047857" fontSize="20" fontWeight="800">SEÇİM ÖLÇÜTLERİ</text>
        {criteria.map((c, idx) => (
          <g key={c} transform={`translate(28, ${72 + idx * 60})`}>
            <rect
              width="326"
              height="48"
              rx="14"
              fill="#ecfdf5"
              stroke="#10b981"
              strokeWidth="2.5"
            />
            <circle cx="28" cy="24" r="12" fill="#10b981" />
            <text x="28" y="29" textAnchor="middle" fill="#ffffff" fontSize="14" fontWeight="800">✓</text>
            <text x="52" y="30" fill="#0f172a" fontSize="18" fontWeight="700">{c}</text>
          </g>
        ))}
      </g>
    </svg>
  );
}

/* Scene 8 — Sen Olsan: Okul Panosu İçin Araç Seçimi */
export function Scene08CheckSchoolBoard({ progress, thumbnail }: PreviewSceneProps) {
  const thinkPct = Math.min(1, progress / 0.44);
  const a1 = easeOutBack(segment(progress, 0.5, 0.74));
  const a2 = easeOutBack(segment(progress, 0.72, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Sen Olsan: Okul Panosu">
      <GridBg color="#d97706" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <rect x="-140" y="-34" width="280" height="36" rx="18" fill="#d97706" />
          <text y="-10" fill="#ffffff" fontSize="16" fontWeight="800">SEN OLSAN?</text>
        </g>
      )}

      <g transform="translate(130, 108)">
        <rect width="1020" height="162" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="510" y="54" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="800">
          Çevre kirliliği konulu bir okul panosu hazırlıyorsun.
        </text>
        <text x="510" y="96" textAnchor="middle" fill="#b45309" fontSize="24" fontWeight="800">
          Hem bilgilendirici yazı hem dikkat çekici resim için hangi araçları seçerdin?
        </text>
        <rect x="190" y="124" width="640" height="12" rx="6" fill="#fde68a" />
        <rect x="190" y="124" width={640 * thinkPct} height="12" rx="6" fill="#d97706" />
      </g>

      <g transform={`translate(130, ${326 + (1 - a1) * 18})`} opacity={a1 > 0.04 ? 1 : 0}>
        <rect width="486" height="276" rx="26" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3.5" />
        <text x="42" y="54" fill="#1e40af" fontSize="16" fontWeight="800">BİLGİLENDİRİCİ YAZI</text>
        <IconPen x={56} y={92} size={30} color="#2563eb" />
        <text x="82" y="102" fill="#0f172a" fontSize="30" fontWeight="800">Metin Üretici</text>
        <text x="42" y="160" fill="#334155" fontSize="21" fontWeight="700">
          Kirlilik hakkındaki temel verileri
        </text>
        <text x="42" y="194" fill="#334155" fontSize="21" fontWeight="700">
          düzenli paragraflar hâline getirmek
        </text>
        <text x="42" y="228" fill="#1d4ed8" fontSize="21" fontWeight="800">
          için seçilir.
        </text>
      </g>

      <g transform={`translate(664, ${326 + (1 - a2) * 18})`} opacity={a2 > 0.04 ? 1 : 0}>
        <rect width="486" height="276" rx="26" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3.5" />
        <text x="42" y="54" fill="#047857" fontSize="16" fontWeight="800">DİKKAT ÇEKİCİ RESİM</text>
        <IconImage x={56} y={92} size={30} color="#059669" />
        <text x="82" y="102" fill="#0f172a" fontSize="30" fontWeight="800">Görsel Üretici</text>
        <text x="42" y="160" fill="#334155" fontSize="21" fontWeight="700">
          Panoda ilgi toplayacak özgün bir
        </text>
        <text x="42" y="194" fill="#334155" fontSize="21" fontWeight="700">
          doğa manzarası tasarlamak
        </text>
        <text x="42" y="228" fill="#047857" fontSize="21" fontWeight="800">
          için tercih edilir.
        </text>
      </g>

      {progress < 0.46 && (
        <text x="640" y="458" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="700">
          Hangi araç ve neden? Biraz düşün...
        </text>
      )}
    </svg>
  );
}

/* Scene 9 — Girdi ve Çıktı İlişkisi */
export function Scene09InputOutput({ progress, thumbnail }: PreviewSceneProps) {
  const inP = easeOutBack(segment(progress, 0.0, 0.34));
  const midP = easeOutCubic(segment(progress, 0.28, 0.68));
  const outP = easeOutBack(segment(progress, 0.62, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Girdi ve Çıktı İlişkisi">
      <GridBg color="#0891b2" />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Girdi ve Çıktı İlişkisi</text>
          <text y="32" fill="#0e7490" fontSize="20" fontWeight="600">Yapay zekâ araçları, aldıkları girdiye göre çıktı üretir</text>
        </g>
      )}

      {/* Flow arrows */}
      <line x1="392" y1="350" x2="490" y2="350" stroke="#0891b2" strokeWidth="6" />
      <polygon points="484,338 504,350 484,362" fill="#0891b2" />
      <line x1="788" y1="350" x2="886" y2="350" stroke="#10b981" strokeWidth="6" />
      <polygon points="880,338 900,350 880,362" fill="#10b981" />

      {/* Moving packet */}
      <circle
        cx={midP < 0.5 ? 392 + midP * 2 * 100 : 788 + (midP - 0.5) * 2 * 100}
        cy="350"
        r="11"
        fill={midP < 0.5 ? '#0891b2' : '#10b981'}
        opacity={midP > 0.02 && midP < 0.98 ? 1 : 0}
      />

      {/* Input box */}
      <g transform={`translate(90, 210) scale(${0.92 + inP * 0.08})`}>
        <rect width="302" height="280" rx="26" fill="#ecfeff" fillOpacity="0.96" stroke="#0891b2" strokeWidth="3.5" />
        <text x="151" y="48" textAnchor="middle" fill="#0e7490" fontSize="16" fontWeight="800">BAŞLANGIÇ</text>
        <text x="151" y="92" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="800">Girdi</text>
        <text x="151" y="138" textAnchor="middle" fill="#334155" fontSize="18" fontWeight="600">Araca verdiğimiz:</text>
        {['Komut', 'Metin', 'Görsel', 'Ses'].map((t, i) => (
          <g key={t} transform={`translate(${i % 2 === 0 ? 34 : 158}, ${160 + Math.floor(i / 2) * 48})`}>
            <rect width="110" height="36" rx="18" fill="#ffffff" stroke="#06b6d4" strokeWidth="2" />
            <text x="55" y="24" textAnchor="middle" fill="#0e7490" fontSize="16" fontWeight="800">{t}</text>
          </g>
        ))}
      </g>

      {/* AI tool box */}
      <g transform="translate(504, 224)">
        <rect width="284" height="252" rx="26" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3.5" />
        <circle cx="142" cy="96" r="46" fill="#dbeafe" stroke="#2563eb" strokeWidth="4" />
        <g transform={`translate(142, 96) rotate(${progress * 180})`}>
          <IconGear x={0} y={0} size={42} color="#2563eb" />
        </g>
        <text x="142" y="178" textAnchor="middle" fill="#0f172a" fontSize="24" fontWeight="800">Yapay Zekâ Aracı</text>
        <text x="142" y="210" textAnchor="middle" fill="#1e40af" fontSize="17" fontWeight="700">Veriyi işler</text>
      </g>

      {/* Output box */}
      <g transform={`translate(900, 210) scale(${0.92 + outP * 0.08})`}>
        <rect width="290" height="280" rx="26" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3.5" />
        <text x="145" y="48" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800">SONUÇ</text>
        <text x="145" y="92" textAnchor="middle" fill="#0f172a" fontSize="34" fontWeight="800">Çıktı</text>
        <circle cx="145" cy="166" r="40" fill="#d1fae5" stroke="#10b981" strokeWidth="3" />
        <text x="145" y="178" textAnchor="middle" fill="#047857" fontSize="34" fontWeight="800">✓</text>
        <text x="145" y="240" textAnchor="middle" fill="#065f46" fontSize="18" fontWeight="700">İşlenmiş sonuç</text>
      </g>

      {/* Bottom takeaway */}
      <g transform="translate(640, 586)" textAnchor="middle" opacity={outP > 0.08 ? 1 : 0}>
        <rect x="-350" y="-34" width="700" height="66" rx="33" fill="#0891b2" />
        <text y="8" fill="#ffffff" fontSize="23" fontWeight="800">
          Net girdi  →  Daha işe yarar çıktı
        </text>
      </g>
    </svg>
  );
}

/* Scene 10 — İyi Bir Komut (Prompt) Nasıl Yazılır? (Canlı Prompt-Çıktı Simülasyonu) */
export function Scene10PromptComparison(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const parts = ['Konu', 'İstenen biçim', 'Ton', 'Sınırlamalar'];
  const cityBuild = easeOutCubic(cueProgress(props, 'gelecekteki', 0.44, 0.88, 1.8));
  const flyerX = 36 + cityBuild * 110;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="İyi Bir Komut Nasıl Yazılır?">
      <GridBg color="#7c3aed" />
      {!thumbnail && (
        <g transform="translate(640, 72)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="40" fontWeight="800">İyi Bir Komut (Prompt) Nasıl Yazılır?</text>
          <text y="30" fill="#5b21b6" fontSize="19" fontWeight="600">Sonucun kalitesi, komutun kalitesine bağlıdır</text>
        </g>
      )}

      {/* Top pill strip: 4 prompt parts */}
      <g transform="translate(130, 126)">
        {parts.map((label, idx) => (
          <g key={label} transform={`translate(${idx * 260}, 0)`}>
            <rect width="236" height="54" rx="27" fill="#7c3aed" stroke="#7c3aed" strokeWidth="2.5" />
            <text x="118" y="34" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">
              {idx + 1}. {label}
            </text>
          </g>
        ))}
      </g>

      {/* Weak prompt row */}
      <g transform="translate(76, 224)">
        <rect width="460" height="168" rx="24" fill="#fef2f2" fillOpacity="0.98" stroke="#ef4444" strokeWidth="3" />
        <text x="30" y="42" fill="#b91c1c" fontSize="15" fontWeight="800">✕ BELİRSİZ KOMUT</text>
        <text x="30" y="102" fill="#0f172a" fontSize="34" fontWeight="800">“Şehir çiz”</text>
        <text x="30" y="138" fill="#7f1d1d" fontSize="17" fontWeight="600">Ayrıntı yok, yönlendirme eksik</text>

        <line x1="460" y1="84" x2="626" y2="84" stroke="#ef4444" strokeWidth="5" strokeDasharray="10 8" strokeDashoffset={-(progress * 140)} />
        <polygon points="620,72 640,84 620,96" fill="#ef4444" />

        <g transform="translate(640, 0)">
          <rect width="488" height="168" rx="24" fill="#fff1f2" fillOpacity="0.98" stroke="#e11d48" strokeWidth="3" />
          {/* Blurry/vague wireframe city preview */}
          <rect x="28" y="24" width="144" height="120" rx="16" fill="#ffe4e6" stroke="#fb7185" strokeWidth="2" strokeDasharray="6 4" />
          <rect x="48" y="76" width="22" height="54" rx="3" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="82" y="58" width="26" height="72" rx="3" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" />
          <rect x="118" y="84" width="28" height="46" rx="3" fill="none" stroke="#f43f5e" strokeWidth="2" strokeDasharray="4 4" />
          <text x="100" y="96" textAnchor="middle" fill="#e11d48" fontSize="28" fontWeight="800">?</text>
          <text x="196" y="52" fill="#be123c" fontSize="15" fontWeight="800">ÇIKTI</text>
          <text x="196" y="94" fill="#0f172a" fontSize="27" fontWeight="800">Belirsiz Sonuç</text>
          <text x="196" y="130" fill="#881337" fontSize="17.5" fontWeight="600">Amaçtan uzak, rastgele taslak</text>
        </g>
      </g>

      {/* Strong prompt row */}
      <g transform="translate(76, 434)">
        <rect width="460" height="196" rx="24" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <text x="30" y="40" fill="#047857" fontSize="15" fontWeight="800">✓ NET KOMUT</text>
        <text x="30" y="82" fill="#0f172a" fontSize="22" fontWeight="800">“Gelecekteki şehri yüksek binalar</text>
        <text x="30" y="112" fill="#0f172a" fontSize="22" fontWeight="800">ve uçan araçlarla parlak</text>
        <text x="30" y="142" fill="#0f172a" fontSize="22" fontWeight="800">renklerde tasvir et.”</text>
        <text x="30" y="174" fill="#065f46" fontSize="16" fontWeight="700">Konu, nesne ve renkler açık</text>

        <line x1="460" y1="98" x2="626" y2="98" stroke="#10b981" strokeWidth="5" />
        <polygon points="620,86 640,98 620,110" fill="#10b981" />

        <g transform="translate(640, 0)">
          <rect width="488" height="196" rx="24" fill="#f0fdf4" fillOpacity="0.98" stroke="#059669" strokeWidth="3" />
          {/* Live growing futuristic city illustration */}
          <rect x="28" y="34" width="144" height="128" rx="16" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
          <rect x="44" y={162 - 74 * cityBuild} width="24" height={74 * cityBuild} rx="4" fill="#0284c7" />
          <rect x="76" y={162 - 102 * cityBuild} width="32" height={102 * cityBuild} rx="4" fill="#2563eb" />
          <rect x="116" y={162 - 84 * cityBuild} width="36" height={84 * cityBuild} rx="4" fill="#7c3aed" />
          <g transform={`translate(${flyerX}, 54)`} opacity={cityBuild > 0.2 ? 1 : 0}>
            <ellipse cx="0" cy="0" rx="16" ry="5.5" fill="#f59e0b" />
            <ellipse cx="0" cy="-3" rx="8" ry="3" fill="#fef3c7" />
          </g>
          <text x="196" y="68" fill="#047857" fontSize="15" fontWeight="800">ÇIKTI</text>
          <text x="196" y="108" fill="#0f172a" fontSize="26" fontWeight="800">Amaca Yakın Görsel</text>
          <text x="196" y="144" fill="#065f46" fontSize="18" fontWeight="600">İşe yarar ve net çıktı</text>
        </g>
      </g>
    </svg>
  );
}
