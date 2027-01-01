'use client';

import React from 'react';
import type { VideoFrameContext } from '@/app/src/video-core/types';
import { PALETTE } from '../data';
import { easeInOutCubic, easeOutCubic, lerp, segProgress } from '../sceneUtils';

interface SceneProps {
  cue: string;
  progress: number;
  frame: VideoFrameContext;
}

type SubSceneProps = Omit<SceneProps, 'cue'>;

export function Chapter2Scenes({ cue, progress, frame }: SceneProps) {
  switch (cue) {
    case 'ch2-core':
      return <CorePracticesScene progress={progress} frame={frame} />;
    case 'ch2-hydro-agri':
      return <HydroponicAgrivoltaicScene progress={progress} frame={frame} />;
    default:
      return <CorePracticesScene progress={progress} frame={frame} />;
  }
}

function SceneHeader({ eyebrow, title, accent = PALETTE.amber }: { eyebrow: string; title: string; accent?: string }) {
  return (
    <g transform="translate(64, 42)">
      <rect width={Math.max(170, eyebrow.length * 10 + 30)} height="30" rx="15" fill={accent} />
      <text
        x={Math.max(170, eyebrow.length * 10 + 30) / 2}
        y="20"
        textAnchor="middle"
        fill={PALETTE.inkLight}
        fontSize="13"
        fontWeight="900"
        letterSpacing="1.2"
      >
        {eyebrow}
      </text>
      <text x="0" y="66" fill={PALETTE.ink} fontSize="34" fontWeight="900">
        {title}
      </text>
    </g>
  );
}

/**
 * ch2-core: Organik tarım, iyi tarım, sözleşmeli tarım ve kırsal kalkınma
 * Düz kart yerine her biri kendi fiziksel mini sahnesiyle çizilen 4 tarımsal parsel.
 */
function CorePracticesScene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch2-core-2';
  const reveal = (idx: number) =>
    isSecond ? easeOutCubic(segProgress(progress, idx * 0.16, idx * 0.16 + 0.35)) : 1;

  const items = [
    {
      title: 'Organik Tarım',
      desc: 'Sentetik kimyasal yerine doğal yöntemlerle sağlıklı toprak ve ürün üretimi.',
      accent: PALETTE.green,
      bg: '#EAF4ED',
      art: (
        <g transform="translate(68, 72)">
          <rect x="-54" y="20" width="108" height="24" rx="8" fill={PALETTE.soil} />
          <path d="M 0 22 V -24" stroke={PALETTE.green} strokeWidth="5" strokeLinecap="round" />
          <path d="M 0 2 C -32 0, -34 -26, -6 -28 C -2 -14, 0 -4, 0 2 Z" fill={PALETTE.greenLight} />
          <path d="M 0 -6 C 32 -8, 34 -34, 6 -36 C 2 -22, 0 -12, 0 -6 Z" fill={PALETTE.green} />
          {/* Uğur böceği (doğal denge) */}
          <circle cx="-26" cy="14" r="6" fill={PALETTE.terracotta} />
          <circle cx="-22" cy="13" r="2.2" fill={PALETTE.ink} />
        </g>
      ),
    },
    {
      title: 'İyi Tarım Uygulamaları',
      desc: 'Çevreye, insan ve hayvan sağlığına duyarlı, kayıtlı ve sertifikalı üretim.',
      accent: PALETTE.blueWater,
      bg: '#E8F2F8',
      art: (
        <g transform="translate(68, 72)">
          {/* Onay kalkanı & yaprak */}
          <path
            d="M 0 -42 L 36 -28 V 4 C 36 28, 18 42, 0 48 C -18 42, -36 28, -36 4 V -28 Z"
            fill={PALETTE.blueWater}
            stroke={PALETTE.ink}
            strokeWidth="2.5"
          />
          <path
            d="M -14 2 L -3 14 L 18 -12"
            fill="none"
            stroke={PALETTE.inkLight}
            strokeWidth="6.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </g>
      ),
    },
    {
      title: 'Sözleşmeli Tarım',
      desc: 'Üretici ve alıcı arasında önceden yapılan anlaşmayla planlı ve güvenceli üretim.',
      accent: PALETTE.amber,
      bg: '#F8F0DF',
      art: (
        <g transform="translate(68, 72)">
          {/* Belge + İmza + Çiftlik bağı */}
          <rect x="-34" y="-40" width="68" height="82" rx="10" fill={PALETTE.surface} stroke={PALETTE.amber} strokeWidth="3.5" />
          <line x1="-20" y1="-20" x2="20" y2="-20" stroke={PALETTE.inkSoft} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="-20" y1="-6" x2="20" y2="-6" stroke={PALETTE.inkSoft} strokeWidth="3.5" strokeLinecap="round" />
          <line x1="-20" y1="8" x2="8" y2="8" stroke={PALETTE.inkSoft} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="16" cy="24" r="11" fill={PALETTE.amber} />
          <path d="M 11 24 L 15 28 L 22 20" fill="none" stroke={PALETTE.inkLight} strokeWidth="2.8" strokeLinecap="round" />
        </g>
      ),
    },
    {
      title: 'Kırsal Kalkınma',
      desc: 'Yerel üreticinin gelirini ve köy yaşamının niteliğini güçlendiren yatırımlar.',
      accent: PALETTE.slate,
      bg: '#E6EEF5',
      art: (
        <g transform="translate(68, 72)">
          {/* Küçük çiftlik evi + silo + tarla */}
          <rect x="-52" y="28" width="104" height="16" rx="6" fill={PALETTE.green} />
          <rect x="-26" y="-4" width="46" height="34" fill={PALETTE.surface} stroke={PALETTE.ink} strokeWidth="2.5" />
          <polygon points="-32,-4 -3,-32 26,-4" fill={PALETTE.terracotta} stroke={PALETTE.ink} strokeWidth="2.5" />
          <rect x="-10" y="10" width="14" height="20" fill={PALETTE.soil} />
          {/* Silo */}
          <rect x="24" y="-18" width="22" height="48" rx="8" fill={PALETTE.slateLight} stroke={PALETTE.ink} strokeWidth="2.5" />
        </g>
      ),
    },
  ];

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch2-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch2-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 02 • TEMEL YAKLAŞIMLAR"
        title="Çevre Dostu ve Verimli Tarım Uygulamaları"
      />

      {/* 2x2 Fiziksel Saha Parselleri */}
      <g transform="translate(64, 152)">
        {items.map((item, idx) => {
          const col = idx % 2;
          const row = Math.floor(idx / 2);
          const x = col * 588;
          const y = row * 240;
          const t = reveal(idx);
          return (
            <g
              key={item.title}
              transform={`translate(${x}, ${y + (1 - t) * 12})`}
              opacity={0.76 + 0.24 * t}
            >
              <rect
                width="560"
                height="214"
                rx="24"
                fill={PALETTE.surface}
                stroke={item.accent}
                strokeWidth="3.5"
              />
              {/* Sol mini sahne dairesi */}
              <rect x="22" y="26" width="136" height="162" rx="18" fill={item.bg} />
              <g transform="translate(22, 34)">{item.art}</g>

              {/* Sağ başlık & kısa açıklama */}
              <rect x="180" y="34" width="40" height="6" rx="3" fill={item.accent} />
              <text x="180" y="74" fill={PALETTE.ink} fontSize="26" fontWeight="900">
                {item.title}
              </text>
              <foreignObject x="180" y="92" width="352" height="96">
                <div style={{ color: PALETTE.inkSoft, fontSize: '19px', fontWeight: 700, lineHeight: 1.38 }}>
                  {item.desc}
                </div>
              </foreignObject>
            </g>
          );
        })}
      </g>

      {/* Alt şerit amaç vurgusu */}
      <g transform="translate(240, 646)">
        <rect width="800" height="44" rx="22" fill={PALETTE.ink} />
        <text x="400" y="28" textAnchor="middle" fill={PALETTE.inkLight} fontSize="16" fontWeight="800">
          Ortak Hedef: Çevreye verilen zararı en aza indirmek + birim alandan yüksek verim
        </text>
      </g>
    </svg>
  );
}

/**
 * ch2-hydro-agri: Solda hidroponik (topraksız borulu besin çözeltisi),
 * Sağda agrivoltaik (güneş panelleri altında tarım — İstanbul Komşuköy).
 */
function HydroponicAgrivoltaicScene({ progress, frame }: SubSceneProps) {
  const isSecond = frame.sentence?.id === 'ch2-ha-2';
  const flow = (frame.sentenceTimeSec * 48) % 100;
  const sunShift = easeInOutCubic(isSecond ? segProgress(progress, 0.05, 0.85) : 0.3);

  return (
    <svg viewBox="0 0 1280 720" className="w-full h-full block" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="tu-ch2-ha-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={PALETTE.bgTop} />
          <stop offset="100%" stopColor={PALETTE.bgBottom} />
        </linearGradient>
      </defs>
      <rect width="1280" height="720" fill="url(#tu-ch2-ha-bg)" />

      <SceneHeader
        eyebrow="BÖLÜM 02 • YENİLİKÇİ YÖNTEMLER"
        title="Hidroponik ve Agrivoltaik Sistemler"
      />

      {/* SOL: HİDROPONİK (Topraksız Borulu Sistem Kesiti) */}
      <g transform="translate(64, 152)">
        <rect
          width="558"
          height="508"
          rx="26"
          fill={PALETTE.surface}
          stroke={!isSecond ? PALETTE.blueWater : PALETTE.borderDark}
          strokeWidth={!isSecond ? 4 : 2.5}
        />
        <rect x="24" y="22" width="166" height="30" rx="15" fill={PALETTE.blueWater} />
        <text x="107" y="42" textAnchor="middle" fill={PALETTE.inkLight} fontSize="13" fontWeight="900">
          TOPRAKSIZ TARIM
        </text>
        <text x="24" y="88" fill={PALETTE.ink} fontSize="28" fontWeight="900">
          Hidroponik Sistem
        </text>

        {/* Fiziksel Hidroponik Kesit */}
        <g transform="translate(36, 128)">
          {/* İskelet ayakları */}
          <rect x="34" y="210" width="12" height="72" rx="4" fill="#64748B" />
          <rect x="440" y="210" width="12" height="72" rx="4" fill="#64748B" />

          {/* Üst boru (besin çözeltisi) */}
          <rect x="18" y="84" width="450" height="44" rx="16" fill={PALETTE.blueWaterPale} stroke={PALETTE.blueWater} strokeWidth="3.5" />
          {/* Akan su dalgası */}
          <line
            x1="34"
            y1="108"
            x2="452"
            y2="108"
            stroke={PALETTE.blueWaterLight}
            strokeWidth="8"
            strokeDasharray="24 18"
            strokeDashoffset={-flow}
            strokeLinecap="round"
          />

          {/* Alt boru */}
          <rect x="18" y="182" width="450" height="44" rx="16" fill={PALETTE.blueWaterPale} stroke={PALETTE.blueWater} strokeWidth="3.5" />
          <line
            x1="34"
            y1="206"
            x2="452"
            y2="206"
            stroke={PALETTE.blueWaterLight}
            strokeWidth="8"
            strokeDasharray="24 18"
            strokeDashoffset={flow}
            strokeLinecap="round"
          />

          {/* Geri dönüş tankı & pompa */}
          <rect x="172" y="256" width="144" height="58" rx="12" fill={PALETTE.blueWater} stroke={PALETTE.ink} strokeWidth="2.5" />
          <text x="244" y="284" textAnchor="middle" fill={PALETTE.inkLight} fontSize="13" fontWeight="900">
            BESİN ÇÖZELTİSİ
          </text>
          <text x="244" y="302" textAnchor="middle" fill="#DDF0FB" fontSize="11" fontWeight="700">
            Devridaim Tankı
          </text>

          {/* Yan borular */}
          <path d="M 468 106 H 486 V 204 H 468" fill="none" stroke={PALETTE.blueWater} strokeWidth="8" strokeLinejoin="round" />
          <path d="M 172 284 H 80 V 226" fill="none" stroke={PALETTE.blueWater} strokeWidth="7" strokeLinejoin="round" />

          {/* Borulara oturan bitkiler + su içi kökler */}
          {[92, 188, 284, 380].map((px, i) => (
            <g key={px}>
              {/* Üst sıra */}
              <path d={`M ${px} 88 V 114 M ${px} 96 L ${px - 10} 116 M ${px} 96 L ${px + 10} 116`} stroke="#F5EFE6" strokeWidth="2.5" />
              <rect x={px - 16} y="76" width="32" height="14" rx="4" fill="#475569" />
              <path d={`M ${px} 76 C ${px - 28} 60, ${px - 26} 28, ${px - 4} 38`} fill={PALETTE.green} />
              <path d={`M ${px} 76 C ${px + 28} 60, ${px + 26} 28, ${px + 4} 38`} fill={PALETTE.greenLight} />
              {/* Alt sıra */}
              <path d={`M ${px} 186 V 212 M ${px} 194 L ${px - 9} 214 M ${px} 194 L ${px + 9} 214`} stroke="#F5EFE6" strokeWidth="2.5" />
              <rect x={px - 16} y="174" width="32" height="14" rx="4" fill="#475569" />
              <path d={`M ${px} 174 C ${px - 24} 158, ${px - 24} 134, ${px - 3} ${142 + (i % 2) * 3}`} fill={PALETTE.green} />
              <path d={`M ${px} 174 C ${px + 24} 158, ${px + 24} 134, ${px + 3} ${142 + (i % 2) * 3}`} fill={PALETTE.greenLight} />
            </g>
          ))}
        </g>

        <text x="36" y="482" fill={PALETTE.inkSoft} fontSize="16" fontWeight="700">
          Topraksız ortamda besinli su devridaimi ile yüksek tasarruf sağlar.
        </text>
      </g>

      {/* SAĞ: AGRİVOLTAİK (Güneş Panelleri + Altında Tarım — Komşuköy) */}
      <g transform="translate(658, 152)">
        <rect
          width="558"
          height="508"
          rx="26"
          fill={PALETTE.surface}
          stroke={isSecond ? PALETTE.amber : PALETTE.borderDark}
          strokeWidth={isSecond ? 4 : 2.5}
        />
        <rect x="24" y="22" width="194" height="30" rx="15" fill={PALETTE.amber} />
        <text x="121" y="42" textAnchor="middle" fill={PALETTE.inkLight} fontSize="13" fontWeight="900">
          GÜNEŞ + TARIM BİRLİKTE
        </text>
        <text x="24" y="88" fill={PALETTE.ink} fontSize="28" fontWeight="900">
          Agrivoltaik Sistem
        </text>

        {/* Fiziksel Agrivoltaik Çiftlik Sahnesi */}
        <g transform="translate(36, 128)">
          {/* Gökyüzü paneli */}
          <rect x="0" y="0" width="486" height="278" rx="18" fill="#DFECEF" />
          {/* Hareket eden güneş */}
          <g transform={`translate(${lerp(360, 420, sunShift)}, 52)`}>
            <circle r="36" fill={PALETTE.amberLight} opacity="0.32" />
            <circle r="22" fill={PALETTE.amber} />
          </g>
          {/* Güneş ışınları */}
          <g stroke={PALETTE.amberLight} strokeWidth="2.5" strokeDasharray="6 6" opacity="0.8">
            <line x1={lerp(345, 405, sunShift)} y1="76" x2="145" y2="145" />
            <line x1={lerp(360, 420, sunShift)} y1="84" x2="310" y2="145" />
          </g>

          {/* Toprak */}
          <rect x="0" y="226" width="486" height="52" rx="0" fill={PALETTE.soil} />
          <rect x="0" y="218" width="486" height="16" fill={PALETTE.green} />

          {/* Panellerin taşıyıcı direkleri ve güneş panelleri */}
          {[96, 268].map((px) => (
            <g key={px}>
              <rect x={px + 42} y="138" width="10" height="90" fill="#334155" />
              <polygon
                points={`${px - 10},138 ${px + 106},102 ${px + 126},134 ${px + 10},170`}
                fill={PALETTE.slate}
                stroke="#E2ECF4"
                strokeWidth="2.5"
              />
              <line x1={px + 48} y1="120" x2={px + 68} y2="152" stroke="#9FC2DF" strokeWidth="1.6" />
              <line x1={px + 2} y1="154" x2={px + 116} y2="118" stroke="#9FC2DF" strokeWidth="1.6" />
            </g>
          ))}

          {/* Altında gölgede büyüyen ekinler */}
          {[42, 86, 130, 174, 218, 262, 306, 350, 394, 438].map((ex, i) => (
            <g key={ex} transform={`translate(${ex}, 218)`}>
              <path d="M 0 0 V -22" stroke={PALETTE.green} strokeWidth="3.5" />
              <ellipse cx="-8" cy={-16 - (i % 2) * 3} rx="8" ry="4.5" transform="rotate(-28 -8 -16)" fill={PALETTE.greenLight} />
              <ellipse cx="8" cy={-18 - (i % 2) * 3} rx="8" ry="4.5" transform="rotate(28 8 -18)" fill={PALETTE.green} />
            </g>
          ))}

          {/* İstanbul Komşuköy Rozeti */}
          <g transform="translate(18, 18)">
            <rect width="236" height="38" rx="19" fill={PALETTE.ink} />
            <text x="118" y="24" textAnchor="middle" fill={PALETTE.inkLight} fontSize="14" fontWeight="900">
              Örnek: İstanbul Komşuköy
            </text>
          </g>
        </g>

        <text x="36" y="482" fill={PALETTE.inkSoft} fontSize="16" fontWeight="700">
          Güneş panelleri elektrik üretirken altındaki ekinler gölgede büyür.
        </text>
      </g>
    </svg>
  );
}
