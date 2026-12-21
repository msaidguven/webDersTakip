'use client';
import React from 'react';
import { cueProgress, easeOutBack, easeOutCubic, segment } from '../../timeline';
import type { PreviewSceneProps } from '../../types';
import { IconAlarm, IconAppliance, IconBolt, IconTarget, IconTool } from './VectorIcons';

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

/* Scene 1 — Merak Uyandıran Giriş */
export function Scene01HookIntro({ progress, thumbnail }: PreviewSceneProps) {
  const voiceIn = easeOutBack(segment(progress, 0.0, 0.24));
  const imageIn = easeOutBack(segment(progress, 0.18, 0.44));
  const qIn = easeOutCubic(segment(progress, 0.38, 0.6));
  const kt1 = easeOutCubic(segment(progress, 0.64, 0.82));
  const kt2 = easeOutCubic(segment(progress, 0.78, 0.96));
  const wave = Math.sin(progress * Math.PI * 10) * 6;

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Araçları Giriş">
      <defs>
        <radialGradient id="yza1Glow" cx="50%" cy="46%" r="48%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#e0f2fe" stopOpacity="0" />
        </radialGradient>
      </defs>
      <GridBg />
      <circle cx="640" cy="340" r="320" fill="url(#yza1Glow)" />

      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="46" fontWeight="800">Yapay Zekâ Araçları</text>
          <text y="34" fill="#0369a1" fontSize="20" fontWeight="600">6. Sınıf • Bilişim Teknolojileri ve Yazılım</text>
        </g>
      )}

      {/* Left card: Talking to alarm */}
      <g transform={`translate(${120 - (1 - voiceIn) * 28}, 168) scale(${0.92 + voiceIn * 0.08})`}>
        <rect width="380" height="230" rx="24" fill="#f0f9ff" fillOpacity="0.96" stroke="#0284c7" strokeWidth="3" />
        <circle cx="96" cy="115" r="52" fill="#e0f2fe" stroke="#0284c7" strokeWidth="3" />
        <IconAlarm x={96} y={115} size={48} color="#0284c7" />
        <path
          d={`M164 115 q14 ${-16 + wave} 28 0 t28 0`}
          fill="none"
          stroke="#0284c7"
          strokeWidth="4"
          strokeLinecap="round"
        />
        <text x="242" y="92" fill="#0369a1" fontSize="18" fontWeight="800">SESLİ KOMUT</text>
        <text x="242" y="122" fill="#0f172a" fontSize="21" fontWeight="700">“Alarm kur!”</text>
        <text x="242" y="150" fill="#475569" fontSize="15" fontWeight="600">Konuşarak görev</text>
      </g>

      {/* Center badge */}
      <g transform={`translate(640, 282) scale(${0.9 + qIn * 0.1})`}>
        <circle r="54" fill="#0284c7" stroke="#e0f2fe" strokeWidth="6" />
        <text y="-4" textAnchor="middle" fill="#ffffff" fontSize="19" fontWeight="800">YAPAY</text>
        <text y="20" textAnchor="middle" fill="#e0f2fe" fontSize="19" fontWeight="800">ZEKÂ</text>
      </g>

      {/* Right card: Text to image */}
      <g transform={`translate(${780 + (1 - imageIn) * 28}, 168) scale(${0.92 + imageIn * 0.08})`}>
        <rect width="380" height="230" rx="24" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3" />
        <rect x="28" y="34" width="150" height="162" rx="18" fill="#ede9fe" stroke="#8b5cf6" strokeWidth="2.5" />
        <circle cx="82" cy="86" r="18" fill="#f59e0b" />
        <path d="M36 176 L88 122 L124 156 L148 134 L170 176 Z" fill="#7c3aed" opacity="0.85" />
        <text x="202" y="88" fill="#5b21b6" fontSize="18" fontWeight="800">YAZIDAN GÖRSEL</text>
        <text x="202" y="120" fill="#0f172a" fontSize="19" fontWeight="700">“Dağlarda gün batımı”</text>
        <text x="202" y="150" fill="#475569" fontSize="15" fontWeight="600">Ekranda beliren resim</text>
      </g>

      {/* Curiosity question */}
      <g transform="translate(640, 456)" textAnchor="middle">
        <rect x="-470" y="-36" width="940" height="68" rx="18" fill="#ffffff" fillOpacity="0.96" stroke="#0369a1" strokeWidth="2.5" />
        <text y="6" fill="#0f172a" fontSize="22" fontWeight="700">
          Yapay zekâ araçları nedir ve onları doğru kullanmak için neleri bilmeliyiz?
        </text>
      </g>

      {/* Key takeaways */}
      <g transform={`translate(170, ${534 + (1 - kt1) * 16})`} opacity={kt1 > 0.05 ? 1 : 0}>
        <rect width="450" height="92" rx="20" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3" />
        <circle cx="52" cy="46" r="24" fill="#10b981" />
        <text x="52" y="54" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">◎</text>
        <text x="94" y="42" fill="#047857" fontSize="15" fontWeight="800">HEDEF 1</text>
        <text x="94" y="68" fill="#0f172a" fontSize="20" fontWeight="700">Aracı amacına göre seçmek</text>
      </g>

      <g transform={`translate(660, ${534 + (1 - kt2) * 16})`} opacity={kt2 > 0.05 ? 1 : 0}>
        <rect width="450" height="92" rx="20" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3" />
        <circle cx="52" cy="46" r="24" fill="#d97706" />
        <text x="52" y="54" textAnchor="middle" fill="#ffffff" fontSize="22" fontWeight="800">✓</text>
        <text x="94" y="42" fill="#b45309" fontSize="15" fontWeight="800">HEDEF 2</text>
        <text x="94" y="68" fill="#0f172a" fontSize="20" fontWeight="700">Güvenle ve eleştirel kullanmak</text>
      </g>
    </svg>
  );
}

/* Scene 2 — Yapay Zekâ Aracı Nedir? */
export function Scene02WhatIsAiTool({ progress, thumbnail }: PreviewSceneProps) {
  const toolIn = easeOutBack(segment(progress, 0.0, 0.28));
  const tasksIn = easeOutCubic(segment(progress, 0.16, 0.45));
  const devIn = easeOutCubic(segment(progress, 0.42, 0.68));
  const specIn = easeOutCubic(segment(progress, 0.68, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekâ Aracı Nedir?">
      <GridBg color="#2563eb" />
      {!thumbnail && (
        <g transform="translate(640, 82)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Yapay Zekâ Aracı Nedir?</text>
          <text y="32" fill="#1e40af" fontSize="20" fontWeight="600">Belirli görevler için geliştirilmiş dijital uygulamalar</text>
        </g>
      )}

      {/* Connections */}
      <path d="M368 330 L470 330" stroke="#2563eb" strokeWidth="4" strokeDasharray="10 8" />
      <path d="M810 330 L912 330" stroke="#059669" strokeWidth="4" strokeDasharray="10 8" />

      {/* Moving packet on left connection */}
      {devIn > 0.05 && (
        <circle cx={368 + Math.min(1, (devIn - 0.05) * 1.15) * 102} cy="330" r="9" fill="#2563eb" />
      )}
      {specIn > 0.05 && (
        <circle cx={810 + Math.min(1, (specIn - 0.05) * 1.15) * 102} cy="330" r="9" fill="#059669" />
      )}

      {/* Left label */}
      <g transform="translate(362, 268)" textAnchor="middle">
        <rect x="-4" y="0" width="118" height="36" rx="18" fill="#eff6ff" stroke="#2563eb" strokeWidth="2" />
        <text x="55" y="23" fill="#1e40af" fontSize="14" fontWeight="800">İnternetle</text>
      </g>

      {/* Node 1: Devices */}
      <g transform={`translate(${76 - (1 - devIn) * 20}, 200)`}>
        <rect width="292" height="260" rx="24" fill="#f8fafc" fillOpacity="0.96" stroke="#64748b" strokeWidth="3" />
        <text x="146" y="44" textAnchor="middle" fill="#334155" fontSize="16" fontWeight="800">KULLANIM CİHAZI</text>
        <g transform="translate(38, 70)">
          <rect width="216" height="44" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="108" y="29" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Bilgisayar</text>
        </g>
        <g transform="translate(38, 126)">
          <rect width="216" height="44" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="108" y="29" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Tablet</text>
        </g>
        <g transform="translate(38, 182)">
          <rect width="216" height="44" rx="12" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="108" y="29" textAnchor="middle" fill="#0f172a" fontSize="18" fontWeight="700">Telefon</text>
        </g>
      </g>

      {/* Node 2: AI Tool */}
      <g transform={`translate(470, 186) scale(${0.92 + toolIn * 0.08})`}>
        <rect width="340" height="288" rx="26" fill="#eff6ff" fillOpacity="0.96" stroke="#2563eb" strokeWidth="3.5" />
        <rect x="64" y="34" width="212" height="36" rx="18" fill="#1d4ed8" />
        <text x="170" y="58" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">YAPAY ZEKÂ ARACI</text>
        <text x="170" y="114" textAnchor="middle" fill="#0f172a" fontSize="22" fontWeight="800">Dijital Uygulama</text>
        <text x="170" y="144" textAnchor="middle" fill="#1e3a8a" fontSize="16" fontWeight="600">İnternet bağlantısıyla çalışır</text>

        <g transform="translate(26, 174)" opacity={1}>
          {[
            { x: 0, y: 0, t: 'Metin' },
            { x: 100, y: 0, t: 'Görsel' },
            { x: 200, y: 0, t: 'Ses' },
            { x: 34, y: 46, t: 'Çeviri' },
            { x: 146, y: 46, t: 'Veri Analizi' },
          ].map((chip) => (
            <g key={chip.t} transform={`translate(${chip.x}, ${chip.y})`}>
              <rect
                width={chip.t === 'Veri Analizi' ? 114 : 88}
                height="34"
                rx="17"
                fill={tasksIn > 0.3 ? '#dbeafe' : '#ffffff'}
                stroke="#2563eb"
                strokeWidth={tasksIn > 0.3 ? 2.5 : 2}
              />
              <text x={chip.t === 'Veri Analizi' ? 57 : 44} y="22" textAnchor="middle" fill="#1e40af" fontSize="14" fontWeight="800">{chip.t}</text>
            </g>
          ))}
        </g>
      </g>

      {/* Node 3: Specific Task */}
      <g transform={`translate(${912 + (1 - specIn) * 20}, 200)`}>
        <rect width="292" height="260" rx="24" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3" />
        <text x="146" y="44" textAnchor="middle" fill="#047857" fontSize="16" fontWeight="800">BELİRLİ GÖREV</text>
        <circle cx="146" cy="112" r="40" fill="#d1fae5" stroke="#10b981" strokeWidth="3" />
        <IconTarget x={146} y={112} size={42} color="#059669" />
        <text x="146" y="182" textAnchor="middle" fill="#0f172a" fontSize="20" fontWeight="800">Özel Olarak Geliştirilir</text>
        <text x="146" y="210" textAnchor="middle" fill="#065f46" fontSize="16" fontWeight="600">Her araç her işi yapmaz</text>
      </g>

      {/* Bottom Rule Pill */}
      <g transform="translate(640, 560)" textAnchor="middle" opacity={specIn > 0.1 ? 1 : 0}>
        <rect x="-380" y="-32" width="760" height="62" rx="31" fill="#1d4ed8" />
        <text y="6" fill="#ffffff" fontSize="21" fontWeight="800">
          Kural: Her araç, kendi görevi için özel olarak tasarlanmıştır.
        </text>
      </g>
    </svg>
  );
}

/* Scene 3 — Teknoloji ile Araç Arasındaki Fark */
export function Scene03TechVsTool(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const flowTop = cueProgress(props, 'altyapı', 0.15, 0.5, 1.2);
  const flowBot = cueProgress(props, 'elektrik', 0.48, 0.85, 1.2);
  const dashOffset = -(progress * 180);

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Teknoloji ile Araç Farkı">
      <GridBg color="#7c3aed" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Teknoloji mi, Araç mı?</text>
          <text y="32" fill="#5b21b6" fontSize="20" fontWeight="600">Altyapı ile doğrudan kullandığımız uygulama arasındaki fark</text>
        </g>
      )}

      {/* Row 1: AI Concept */}
      <g transform="translate(110, 162)">
        <rect width="420" height="176" rx="24" fill="#f5f3ff" fillOpacity="0.98" stroke="#7c3aed" strokeWidth="3" />
        <text x="28" y="42" fill="#5b21b6" fontSize="15" fontWeight="800">TEMEL ALTYAPI</text>
        <text x="28" y="84" fill="#0f172a" fontSize="27" fontWeight="800">Yapay Zekâ Teknolojisi</text>
        <text x="28" y="120" fill="#4c1d95" fontSize="17" fontWeight="600">Arka planda çalışan sistem ve yöntemler</text>
      </g>

      <path d="M530 250 L740 250" stroke="#7c3aed" strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={dashOffset} />
      <polygon points="736,240 756,250 736,260" fill="#7c3aed" />
      {flowTop > 0.05 && (
        <circle cx={530 + Math.min(1, flowTop) * 206} cy="250" r="8" fill="#7c3aed" />
      )}
      <rect x="556" y="206" width="166" height="32" rx="16" fill="#ede9fe" stroke="#7c3aed" strokeWidth="2" />
      <text x="639" y="227" textAnchor="middle" fill="#5b21b6" fontSize="14" fontWeight="800">Üzerine kurulur</text>

      <g transform="translate(756, 162)">
        <rect width="414" height="176" rx="24" fill="#eff6ff" fillOpacity="0.98" stroke="#2563eb" strokeWidth="3" />
        <text x="28" y="42" fill="#1e40af" fontSize="15" fontWeight="800">KULLANDIĞIMIZ PROGRAM</text>
        <text x="28" y="84" fill="#0f172a" fontSize="27" fontWeight="800">Yapay Zekâ Aracı</text>
        <text x="28" y="120" fill="#1e3a8a" fontSize="17" fontWeight="600">Ekranda doğrudan kullandığımız uygulama</text>
      </g>

      {/* Equals divider */}
      <text x="640" y="384" textAnchor="middle" fill="#64748b" fontSize="18" fontWeight="800">
        GÜNLÜK HAYAT BENZETMESİ
      </text>

      {/* Row 2: Electricity Analogy */}
      <g transform="translate(110, 406)">
        <rect width="420" height="176" rx="24" fill="#fffbeb" fillOpacity="0.98" stroke="#d97706" strokeWidth="3" />
        <text x="28" y="42" fill="#b45309" fontSize="15" fontWeight="800">BENZETME: TEKNOLOJİ</text>
        <IconBolt x={44} y={84} size={28} color="#d97706" />
        <text x="68" y="92" fill="#0f172a" fontSize="27" fontWeight="800">Elektrik Altyapısı</text>
        <text x="28" y="128" fill="#78350f" fontSize="17" fontWeight="600">Şehre dağılan görünmez güç ağı</text>
      </g>

      <path d="M530 494 L740 494" stroke="#d97706" strokeWidth="4" strokeDasharray="10 8" strokeDashoffset={dashOffset} />
      <polygon points="736,484 756,494 736,504" fill="#d97706" />
      {flowBot > 0.05 && (
        <circle cx={530 + Math.min(1, flowBot) * 206} cy="494" r="8" fill="#d97706" />
      )}
      <rect x="572" y="450" width="134" height="32" rx="16" fill="#fef3c7" stroke="#d97706" strokeWidth="2" />
      <text x="639" y="471" textAnchor="middle" fill="#b45309" fontSize="14" fontWeight="800">Güç sağlar</text>

      <g transform="translate(756, 406)">
        <rect width="414" height="176" rx="24" fill="#ecfdf5" fillOpacity="0.98" stroke="#10b981" strokeWidth="3" />
        <text x="28" y="42" fill="#047857" fontSize="15" fontWeight="800">BENZETME: ARAÇ</text>
        <IconAppliance x={44} y={84} size={28} color="#059669" />
        <text x="68" y="92" fill="#0f172a" fontSize="25" fontWeight="800">Tost Makinesi / Süpürge</text>
        <text x="28" y="128" fill="#065f46" fontSize="17" fontWeight="600">Belirli bir işi yapan somut ev aleti</text>
      </g>
    </svg>
  );
}

/* Scene 4 — Yapay Zekânın Öncüleri */
export function Scene04Pioneers(props: PreviewSceneProps) {
  const { progress, thumbnail } = props;
  const railGrow = easeOutCubic(segment(progress, 0.0, 0.72));
  const pioneers = [
    {
      x: 88,
      year: '1950',
      name: 'Alan Turing',
      title: 'Taklit Oyunu',
      desc: '“Makineler düşünebilir mi?”\nsorusunu sordu ve taklit\noyunu fikrini geliştirdi.',
      color: '#0284c7',
      bg: '#f0f9ff',
      cue: 'Turing',
      s: 0.14,
      e: 0.42,
    },
    {
      x: 465,
      year: '1956',
      name: 'John McCarthy',
      title: 'Yapay Zekâ Terimi',
      desc: 'Dartmouth Konferansı\nhazırlığında “yapay zekâ”\nterimini ilk kez kullandı.',
      color: '#7c3aed',
      bg: '#f5f3ff',
      cue: 'McCarthy',
      s: 0.42,
      e: 0.7,
    },
    {
      x: 842,
      year: 'ImageNet',
      name: 'Fei-Fei Li',
      title: 'Görüntü Tanıma',
      desc: 'Büyük görsel veri kümeleriyle\nbilgisayarların görüntüleri\ntanımasının önünü açtı.',
      color: '#059669',
      bg: '#ecfdf5',
      cue: 'Fei',
      s: 0.68,
      e: 1.0,
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Yapay Zekânın Öncüleri">
      <GridBg color="#0369a1" />
      {!thumbnail && (
        <g transform="translate(640, 78)" textAnchor="middle">
          <text y="0" fill="#0f172a" fontSize="42" fontWeight="800">Yapay Zekânın Öncüleri</text>
          <text y="32" fill="#0369a1" fontSize="20" fontWeight="600">Bilim insanlarının sistemli çalışmalarıyla gelişti</text>
        </g>
      )}

      {/* Timeline rail */}
      <line x1="140" y1="168" x2="1140" y2="168" stroke="#cbd5e1" strokeWidth="5" strokeLinecap="round" />
      <line
        x1="140"
        y1="168"
        x2={140 + 1000 * railGrow}
        y2="168"
        stroke="#0284c7"
        strokeWidth="5"
        strokeLinecap="round"
      />

      {pioneers.map((person) => {
        const dotPop = easeOutBack(cueProgress(props, person.cue, person.s, person.e, 0.55));
        return (
          <g key={person.name}>
            <circle
              cx={person.x + 175}
              cy="168"
              r={10 + dotPop * 4}
              fill={person.color}
              stroke="#ffffff"
              strokeWidth="4"
            />

            <g transform={`translate(${person.x}, 196)`}>
              <rect
                width="350"
                height="390"
                rx="26"
                fill={person.bg}
                fillOpacity="0.98"
                stroke={person.color}
                strokeWidth="3"
              />
              <rect x="112" y="24" width="126" height="34" rx="17" fill={person.color} />
              <text x="175" y="47" textAnchor="middle" fill="#ffffff" fontSize="16" fontWeight="800">{person.year}</text>

              {/* Representative avatar (non-photographic) */}
              <circle cx="175" cy="126" r="46" fill="#ffffff" stroke={person.color} strokeWidth="3" />
              <circle cx="175" cy="112" r="16" fill={person.color} />
              <path d="M144 156 C148 134, 202 134, 206 156" fill={person.color} />

              <text x="175" y="210" textAnchor="middle" fill="#0f172a" fontSize="26" fontWeight="800">{person.name}</text>
              <text x="175" y="238" textAnchor="middle" fill={person.color} fontSize="18" fontWeight="700">{person.title}</text>
              {person.desc.split('\n').map((line, idx) => (
                <text key={line} x="175" y={282 + idx * 28} textAnchor="middle" fill="#334155" fontSize="18" fontWeight="600">
                  {line}
                </text>
              ))}
            </g>
          </g>
        );
      })}

      <text x="640" y="644" textAnchor="middle" fill="#64748b" fontSize="16" fontWeight="700">
        Görseller temsilidir.
      </text>
    </svg>
  );
}

/* Scene 5 — Düşün: Teknoloji ve Araç Farkı */
export function Scene05CheckTechVsTool({ progress, thumbnail }: PreviewSceneProps) {
  const thinkPct = Math.min(1, progress / 0.44);
  const showA = easeOutBack(segment(progress, 0.48, 0.72));
  const showB = easeOutBack(segment(progress, 0.72, 0.96));

  return (
    <svg viewBox="0 0 1280 720" className="h-full w-full select-none" aria-label="Düşün: Teknoloji ve Araç Farkı">
      <GridBg color="#d97706" />
      {!thumbnail && (
        <g transform="translate(640, 74)" textAnchor="middle">
          <rect x="-150" y="-34" width="300" height="36" rx="18" fill="#d97706" />
          <text y="-10" fill="#ffffff" fontSize="16" fontWeight="800">DÜŞÜNME ZAMANI</text>
        </g>
      )}

      {/* Question Card */}
      <g transform="translate(130, 108)">
        <rect width="1020" height="156" rx="26" fill="#fffbeb" fillOpacity="0.96" stroke="#d97706" strokeWidth="3.5" />
        <text x="510" y="62" textAnchor="middle" fill="#0f172a" fontSize="27" fontWeight="800">
          Yapay zekâ teknolojisi ile yapay zekâ aracı arasındaki fark,
        </text>
        <text x="510" y="102" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="800">
          elektrik şebekesi ve ev aleti benzetmesiyle nasıl açıklanır?
        </text>

        {/* Think progress bar */}
        <rect x="190" y="124" width="640" height="12" rx="6" fill="#fde68a" />
        <rect x="190" y="124" width={640 * thinkPct} height="12" rx="6" fill="#d97706" />
      </g>

      {/* Answer A */}
      <g transform={`translate(130, ${328 + (1 - showA) * 20})`} opacity={showA > 0.04 ? 1 : 0}>
        <rect width="486" height="270" rx="26" fill="#f5f3ff" fillOpacity="0.96" stroke="#7c3aed" strokeWidth="3.5" />
        <circle cx="62" cy="64" r="30" fill="#7c3aed" />
        <IconBolt x={62} y={64} size={26} color="#ffffff" />
        <text x="112" y="58" fill="#5b21b6" fontSize="16" fontWeight="800">CEVAP • 1</text>
        <text x="112" y="88" fill="#0f172a" fontSize="28" fontWeight="800">Teknoloji</text>
        <text x="42" y="152" fill="#334155" fontSize="22" fontWeight="700">
          Şehirdeki elektrik altyapısı gibi
        </text>
        <text x="42" y="186" fill="#334155" fontSize="22" fontWeight="700">
          arka planda çalışan görünmez
        </text>
        <text x="42" y="220" fill="#5b21b6" fontSize="23" fontWeight="800">
          bir güçtür.
        </text>
      </g>

      {/* Answer B */}
      <g transform={`translate(664, ${328 + (1 - showB) * 20})`} opacity={showB > 0.04 ? 1 : 0}>
        <rect width="486" height="270" rx="26" fill="#ecfdf5" fillOpacity="0.96" stroke="#10b981" strokeWidth="3.5" />
        <circle cx="62" cy="64" r="30" fill="#10b981" />
        <IconTool x={62} y={64} size={26} color="#ffffff" />
        <text x="112" y="58" fill="#047857" fontSize="16" fontWeight="800">CEVAP • 2</text>
        <text x="112" y="88" fill="#0f172a" fontSize="28" fontWeight="800">Araç</text>
        <text x="42" y="152" fill="#334155" fontSize="22" fontWeight="700">
          Altyapıyı kullanarak belirli bir
        </text>
        <text x="42" y="186" fill="#334155" fontSize="22" fontWeight="700">
          işi yapan tost makinesi ya da
        </text>
        <text x="42" y="220" fill="#047857" fontSize="23" fontWeight="800">
          süpürge gibi somut uygulamadır.
        </text>
      </g>

      {progress < 0.46 && (
        <text x="640" y="458" textAnchor="middle" fill="#b45309" fontSize="26" fontWeight="700">
          Birkaç saniye düşün...
        </text>
      )}
    </svg>
  );
}
