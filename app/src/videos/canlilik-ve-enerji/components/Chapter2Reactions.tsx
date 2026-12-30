import React from 'react';
import { PALETTE, easeInOutCubic, easeOutCubic, lerp, segProgress } from '../sceneUtils';

interface Props {
  cue: string;
  p: number;
  t: number;
}

export function Chapter2Reactions({ cue, p, t }: Props) {
  if (cue === 'ch2-endergonic') {
    const draw = easeInOutCubic(segProgress(p, 0, 0.75));
    const ballT = (t * 0.4) % 1;
    const bx = lerp(540, 1080, ballT);
    const by = lerp(500, 260, easeInOutCubic(ballT));

    return (
      <g>
        {/* Eksenler */}
        <line x1={495} y1={560} x2={1160} y2={560} stroke={PALETTE.inkSoft} strokeWidth={4} strokeLinecap="round" />
        <line x1={495} y1={560} x2={495} y2={165} stroke={PALETTE.inkSoft} strokeWidth={4} strokeLinecap="round" />
        <text x={476} y={190} textAnchor="end" fontSize={18} fontWeight={700} fill={PALETTE.inkMuted}>
          Enerji
        </text>
        <text x={1150} y={596} textAnchor="end" fontSize={18} fontWeight={700} fill={PALETTE.inkMuted}>
          Tepkime Yönü
        </text>

        {/* Yükselen endergonik eğri */}
        <path
          d="M530 500 C670 500 710 260 1100 260"
          fill="none"
          stroke={PALETTE.emerald}
          strokeWidth={8}
          strokeLinecap="round"
          opacity={Math.max(0.4, draw)}
        />

        {/* Dışarıdan gelen enerji okları */}
        {[0, 1, 2].map((i) => {
          const shift = Math.sin(t * 3.5 + i) * 8;
          return (
            <g key={i} transform={`translate(${660 + i * 70}, ${420 - i * 48 + shift})`}>
              <line x1={-34} y1={-34} x2={0} y2={0} stroke={PALETTE.amber} strokeWidth={5} strokeLinecap="round" />
              <circle cx={-38} cy={-38} r={7} fill={PALETTE.amberBright} />
            </g>
          );
        })}

        {/* Hareket eden enerji paketi */}
        <circle cx={bx} cy={by} r={18} fill={PALETTE.emeraldBright} stroke={PALETTE.emerald} strokeWidth={4} />

        {/* Etiketler */}
        <g transform="translate(595, 442)">
          <rect x={-72} y={-24} width={144} height={44} rx={12} fill={PALETTE.surface} stroke={PALETTE.border} strokeWidth={2} />
          <text x={0} y={5} textAnchor="middle" fontSize={18} fontWeight={700} fill={PALETTE.ink}>Düşük Enerji</text>
        </g>
        <g transform="translate(1035, 200)">
          <rect x={-82} y={-24} width={164} height={44} rx={12} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={2.5} />
          <text x={0} y={5} textAnchor="middle" fontSize={18} fontWeight={800} fill={PALETTE.emerald}>Yüksek Enerji</text>
        </g>
        <text x={820} y={635} textAnchor="middle" fontSize={21} fontWeight={800} fill={PALETTE.emerald}>
          + Dışarıdan Serbest Enerji Girişi
        </text>
      </g>
    );
  }

  if (cue === 'ch2-anabolism') {
    const join = (Math.sin(t * 1.9) + 1) / 2;
    const cards = [
      { title: 'Protein Sentezi', desc: 'Amino asit → Protein', x: 585, color: PALETTE.emerald },
      { title: 'DNA Replikasyonu', desc: 'Kopyalama süreci', x: 835, color: PALETTE.indigoBright },
      { title: 'Aktif Taşıma', desc: 'Zardan enerjiyle geçiş', x: 1085, color: PALETTE.amber },
    ];

    return (
      <g>
        {/* Üstte birleşen küçük moleküller -> büyük molekül */}
        <g transform="translate(835, 235)">
          <rect x={-290} y={-68} width={580} height={136} rx={24} fill={PALETTE.surface} stroke={PALETTE.emerald} strokeWidth={3} />
          <circle cx={lerp(-180, -68, join)} cy={0} r={24} fill={PALETTE.emeraldBright} />
          <circle cx={0} cy={0} r={24} fill={PALETTE.emerald} />
          <circle cx={lerp(180, 68, join)} cy={0} r={24} fill={PALETTE.emeraldBright} />
          <text x={0} y={52} textAnchor="middle" fontSize={19} fontWeight={800} fill={PALETTE.emerald}>
            Anabolizma (Yapım): Küçük → Büyük
          </text>
        </g>

        {/* 3 örnek kartı */}
        {cards.map((c, i) => {
          const appear = easeOutCubic(segProgress(p, i * 0.16, i * 0.16 + 0.4));
          return (
            <g key={c.title} transform={`translate(${c.x}, 465) scale(${lerp(0.9, 1, appear)})`} opacity={Math.max(0.3, appear)}>
              <rect x={-114} y={-102} width={228} height={204} rx={22} fill={PALETTE.surface} stroke={c.color} strokeWidth={3.5} />
              <circle cx={0} cy={-38} r={28} fill={c.color} opacity={0.16} stroke={c.color} strokeWidth={3} />
              <circle cx={0} cy={-38} r={10} fill={c.color} />
              <text x={0} y={24} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.ink}>
                {c.title}
              </text>
              <text x={0} y={56} textAnchor="middle" fontSize={17} fontWeight={600} fill={PALETTE.inkMuted}>
                {c.desc}
              </text>
            </g>
          );
        })}
      </g>
    );
  }

  if (cue === 'ch2-exergonic') {
    const ballT = (t * 0.42) % 1;
    const bx = lerp(540, 1080, ballT);
    const by = lerp(255, 500, easeInOutCubic(ballT));
    const wave = (t * 40) % 28;

    return (
      <g>
        <line x1={495} y1={560} x2={1160} y2={560} stroke={PALETTE.inkSoft} strokeWidth={4} strokeLinecap="round" />
        <line x1={495} y1={560} x2={495} y2={165} stroke={PALETTE.inkSoft} strokeWidth={4} strokeLinecap="round" />
        <text x={476} y={190} textAnchor="end" fontSize={18} fontWeight={700} fill={PALETTE.inkMuted}>
          Enerji
        </text>
        <text x={1150} y={596} textAnchor="end" fontSize={18} fontWeight={700} fill={PALETTE.inkMuted}>
          Tepkime Yönü
        </text>

        {/* İnen ekzergonik eğri */}
        <path
          d="M530 255 C710 255 760 500 1100 500"
          fill="none"
          stroke={PALETTE.coral}
          strokeWidth={8}
          strokeLinecap="round"
        />

        {/* Dışarı salınan enerji okları */}
        {[0, 1, 2].map((i) => (
          <g key={i} transform={`translate(${760 + i * 75}, ${355 + i * 38})`}>
            <line x1={0} y1={0} x2={44 + wave * 0.5} y2={-44 - wave * 0.5} stroke={PALETTE.coralBright} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
            <circle cx={48 + wave * 0.5} cy={-48 - wave * 0.5} r={7} fill={PALETTE.amberBright} />
          </g>
        ))}

        <circle cx={bx} cy={by} r={18} fill={PALETTE.coralBright} stroke={PALETTE.coral} strokeWidth={4} />

        <g transform="translate(615, 200)">
          <rect x={-96} y={-24} width={192} height={44} rx={12} fill={PALETTE.coralSoft} stroke={PALETTE.coral} strokeWidth={2.5} />
          <text x={0} y={5} textAnchor="middle" fontSize={18} fontWeight={800} fill={PALETTE.coral}>Hücresel Solunum</text>
        </g>

        <text x={820} y={635} textAnchor="middle" fontSize={21} fontWeight={800} fill={PALETTE.coral}>
          Dış Çevreye Serbest Enerji Salınır
        </text>
      </g>
    );
  }

  // ch2-coupling: Enerji Eşleşmesi
  const flow = (t * 60) % 40;
  return (
    <g>
      {/* Sol: Ekzergonik */}
      <g transform="translate(600, 390)">
        <circle cx={0} cy={0} r={128} fill={PALETTE.coralSoft} stroke={PALETTE.coral} strokeWidth={5} />
        <text x={0} y={-20} textAnchor="middle" fontSize={24} fontWeight={800} fill={PALETTE.coral}>
          Ekzergonik
        </text>
        <text x={0} y={14} textAnchor="middle" fontSize={19} fontWeight={700} fill={PALETTE.inkSoft}>
          (Yıkım / Katabolizma)
        </text>
        <text x={0} y={52} textAnchor="middle" fontSize={18} fontWeight={800} fill={PALETTE.coral}>
          Enerji Salar ↓
        </text>
      </g>

      {/* Sağ: Endergonik */}
      <g transform="translate(1060, 390)">
        <circle cx={0} cy={0} r={128} fill={PALETTE.emeraldSoft} stroke={PALETTE.emerald} strokeWidth={5} />
        <text x={0} y={-20} textAnchor="middle" fontSize={24} fontWeight={800} fill={PALETTE.emerald}>
          Endergonik
        </text>
        <text x={0} y={14} textAnchor="middle" fontSize={19} fontWeight={700} fill={PALETTE.inkSoft}>
          (Yapım / Anabolizma)
        </text>
        <text x={0} y={52} textAnchor="middle" fontSize={18} fontWeight={800} fill={PALETTE.emerald}>
          Enerji Alır ↑
        </text>
      </g>

      {/* Ortadaki enerji köprüsü */}
      <path
        d="M736 390 L924 390"
        stroke={PALETTE.amber}
        strokeWidth={12}
        strokeLinecap="round"
        strokeDasharray="18 22"
        strokeDashoffset={-flow}
      />
      <g transform="translate(830, 315)">
        <rect x={-96} y={-28} width={192} height={56} rx={16} fill={PALETTE.amberSoft} stroke={PALETTE.amber} strokeWidth={3} />
        <text x={0} y={7} textAnchor="middle" fontSize={20} fontWeight={800} fill={PALETTE.ink}>
          İtici Güç
        </text>
      </g>
      <text x={830} y={592} textAnchor="middle" fontSize={22} fontWeight={800} fill={PALETTE.inkSoft}>
        Birbirine Bağımlı Enerji Eşleşmesi
      </text>
    </g>
  );
}
